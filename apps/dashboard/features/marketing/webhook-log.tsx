"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Outcome = "recorded" | "trial" | "failed" | "duplicate";

const OUTCOME: Record<Outcome, { dot: string; label: (text: string) => string }> = {
    recorded: { dot: "bg-sky", label: (t) => t },
    trial: { dot: "bg-purple", label: (t) => t },
    failed: { dot: "bg-danger", label: (t) => t },
    duplicate: { dot: "bg-muted-foreground", label: () => "Already seen, ignored" },
};

type Delivery = { id: number; time: string; event: string; outcome: Outcome; text: string };

const INITIAL: Delivery[] = [
    {
        id: 1,
        time: "09:12:04",
        event: "checkout.session.completed",
        outcome: "trial",
        text: "Trial started for Ada",
    },
    {
        id: 2,
        time: "09:40:51",
        event: "invoice.paid",
        outcome: "recorded",
        text: "Renewal recorded for Grace",
    },
    {
        id: 3,
        time: "10:02:17",
        event: "invoice.payment_failed",
        outcome: "failed",
        text: "Alan marked past due",
    },
    {
        id: 4,
        time: "10:31:09",
        event: "invoice.paid",
        outcome: "recorded",
        text: "Alan back to active",
    },
];

/** A provider retrying a delivery it already made: PocketStrip records it once. */
export function WebhookLog() {
    const [rows, setRows] = useState(INITIAL);

    function retry() {
        setRows((current) => [
            ...current,
            {
                id: current.length + 1,
                time: "10:31:42",
                event: "invoice.paid",
                outcome: "duplicate",
                text: "",
            },
        ]);
    }

    return (
        <div className="min-w-0">
            <ul className="flex flex-col">
                <AnimatePresence initial={false}>
                    {rows.map((row) => (
                        <motion.li
                            key={row.id}
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                            className="overflow-hidden"
                        >
                            <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[5.5rem_15rem_1fr] sm:items-center">
                                <span className="font-mono text-[13px] text-muted-foreground tabular-nums">
                                    {row.time}
                                </span>
                                <span className="truncate font-mono text-[13px]">{row.event}</span>
                                <span className="col-span-2 flex items-center gap-2 text-[13px] sm:col-span-1">
                                    <span
                                        aria-hidden
                                        className={cn(
                                            "size-2 shrink-0 rounded-full",
                                            OUTCOME[row.outcome].dot,
                                        )}
                                    />
                                    {OUTCOME[row.outcome].label(row.text)}
                                </span>
                            </div>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Button variant="secondary" size="sm" onClick={retry} disabled={rows.length >= 7}>
                    Resend the last delivery
                </Button>
                <span className="text-[13px] text-muted-foreground">
                    Providers retry. Your records shouldn&apos;t double.
                </span>
            </div>
        </div>
    );
}
