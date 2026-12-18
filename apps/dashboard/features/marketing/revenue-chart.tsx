"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Weekly MRR for an example project, split into revenue carried over from
 * last week (sky) and revenue new this week (purple). Illustrative data.
 */
const MRR = [8200, 8580, 8900, 9350, 9600, 10010, 10340, 10800, 11320, 11610, 12030, 12480];
const NEW = [450, 520, 410, 560, 380, 520, 460, 590, 640, 420, 560, 600];
const MAX = 14000;
const TICKS = [0, 5000, 10000];

const dollars = (n: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(n);
const compact = (n: number) => (n === 0 ? "$0" : `$${n / 1000}K`);

export function RevenueChart() {
    const last = MRR.length - 1;
    const [week, setWeek] = useState(last);
    const growth = Math.round(((MRR[last]! - MRR[0]!) / MRR[0]!) * 100);

    return (
        <figure className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <div>
                    <p className="text-[13px] text-muted-foreground">
                        Monthly recurring revenue, week {week + 1}
                    </p>
                    <p className="mt-1 font-serif text-[28px] leading-[1.2] tabular-nums">
                        {dollars(MRR[week]!)}
                    </p>
                </div>
                <dl className="flex gap-6 text-[13px]">
                    <div>
                        <dt className="flex items-center gap-1.5 text-muted-foreground">
                            <span aria-hidden className="size-2 rounded-full bg-sky" />
                            Carried over
                        </dt>
                        <dd className="mt-0.5 tabular-nums">{dollars(MRR[week]! - NEW[week]!)}</dd>
                    </div>
                    <div>
                        <dt className="flex items-center gap-1.5 text-muted-foreground">
                            <span aria-hidden className="size-2 rounded-full bg-purple" />
                            New this week
                        </dt>
                        <dd className="mt-0.5 tabular-nums">+{dollars(NEW[week]!)}</dd>
                    </div>
                </dl>
            </div>

            <div className="relative mt-6 h-52 pl-10" onMouseLeave={() => setWeek(last)}>
                {TICKS.map((tick) => (
                    <div
                        key={tick}
                        className="absolute inset-x-0 flex items-center gap-2"
                        style={{ bottom: `${(tick / MAX) * 100}%` }}
                    >
                        <span className="w-8 translate-y-1/2 text-right text-[13px] text-muted-foreground tabular-nums">
                            {compact(tick)}
                        </span>
                        <span className="h-px flex-1 bg-border" />
                    </div>
                ))}
                <div className="relative flex h-full items-end">
                    {MRR.map((total, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`Week ${i + 1}: ${dollars(total)}, ${dollars(NEW[i]!)} new`}
                            onMouseEnter={() => setWeek(i)}
                            onFocus={() => setWeek(i)}
                            className="flex h-full flex-1 flex-col items-center justify-end px-[2px]"
                        >
                            <span
                                className={cn(
                                    "flex w-full max-w-6 flex-col gap-[2px] transition-transform duration-200 ease-[var(--ease-out)]",
                                    week === i && "scale-x-110",
                                )}
                                style={{ height: `${(total / MAX) * 100}%` }}
                            >
                                <span
                                    className="rounded-t-[4px] bg-purple"
                                    style={{ height: `${(NEW[i]! / total) * 100}%` }}
                                />
                                <span className="flex-1 bg-sky" />
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="mt-2 flex pl-10 text-[13px] text-muted-foreground">
                {MRR.map((_, i) => (
                    <span
                        key={i}
                        className="flex flex-1 justify-center whitespace-nowrap tabular-nums"
                    >
                        {(i + 1) % 4 === 0
                            ? `Wk ${i + 1}`
                            : (i + 1) % 2 === 0 && (
                                  <span className="hidden sm:inline">Wk {i + 1}</span>
                              )}
                    </span>
                ))}
            </div>
            <figcaption className="mt-4 text-[13px] text-muted-foreground">
                Example project. Up {growth}% over twelve weeks, every number computed from
                subscription events rather than estimated.
            </figcaption>
        </figure>
    );
}
