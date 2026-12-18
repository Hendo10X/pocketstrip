"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * Month-end renewals: what JavaScript's Date#setMonth produces next to what
 * PocketStrip's billing code produces (apps/api/lib/billing.ts). The naive
 * date is computed live; PocketStrip's dates are its known outputs.
 */
const CASES = [
    { start: [2027, 0, 31], pocket: "Feb 28, 2027" },
    { start: [2028, 0, 30], pocket: "Feb 29, 2028" },
    { start: [2027, 2, 31], pocket: "Apr 30, 2027" },
    { start: [2027, 4, 31], pocket: "Jun 30, 2027" },
    { start: [2027, 7, 31], pocket: "Sep 30, 2027" },
] as const;

const format = (d: Date, year = true) =>
    d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        ...(year && { year: "numeric" }),
    });

function naiveNextMonth([y, m, d]: readonly [number, number, number]) {
    const date = new Date(y, m, d);
    date.setMonth(date.getMonth() + 1);
    return format(date);
}

function Result({ label, value, tone }: { label: string; value: string; tone: "bad" | "good" }) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-lg bg-surface px-4 py-3">
            <span className="flex items-center gap-2 text-muted-foreground">
                <span
                    aria-hidden
                    className={cn("size-2 rounded-full", tone === "good" ? "bg-sky" : "bg-danger")}
                />
                {label}
            </span>
            <span className="relative h-6 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={value}
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="block tabular-nums"
                    >
                        {value}
                    </motion.span>
                </AnimatePresence>
            </span>
        </div>
    );
}

export function RenewalDemo() {
    const [index, setIndex] = useState(0);
    const current = CASES[index]!;
    const [y, m, d] = current.start;

    return (
        <div className="min-w-0">
            <p className="text-[13px] text-muted-foreground">Subscribed on</p>
            <div role="radiogroup" aria-label="Start date" className="mt-2 flex flex-wrap gap-1">
                {CASES.map((c, i) => {
                    const [cy, cm, cd] = c.start;
                    return (
                        <button
                            key={c.pocket}
                            type="button"
                            role="radio"
                            aria-checked={i === index}
                            onClick={() => setIndex(i)}
                            className={cn(
                                "h-8 rounded-md px-3 text-[13px] transition-colors duration-150",
                                i === index
                                    ? "bg-foreground text-background"
                                    : "bg-surface text-foreground hover:brightness-[0.97]",
                            )}
                        >
                            {format(new Date(cy, cm, cd), cm === 0 && cd === 30)}
                        </button>
                    );
                })}
            </div>
            <p className="mt-6 text-[13px] text-muted-foreground">
                Renews on, one month after {format(new Date(y, m, d))}
            </p>
            <div className="mt-2 flex flex-col gap-1">
                <Result label="Plain date math" value={naiveNextMonth(current.start)} tone="bad" />
                <Result label="PocketStrip" value={current.pocket} tone="good" />
            </div>
        </div>
    );
}
