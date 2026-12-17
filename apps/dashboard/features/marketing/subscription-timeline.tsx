"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Twelve weeks of an example project: each row is a customer, the band is
 * their subscription (purple while on trial, sky once paying) and each dot
 * is a billing event. Illustrative data, labelled as such on the page.
 */

type Event = { week: number; kind: "trial" | "paid" | "failed" };
type Row = {
    name: string;
    trial?: [number, number];
    active?: [number, number];
    events: Event[];
};

const WEEKS = 12;

const ROWS: Row[] = [
    {
        name: "Ada",
        trial: [0, 2],
        active: [2, 12],
        events: [
            { week: 0, kind: "trial" },
            { week: 2, kind: "paid" },
            { week: 6, kind: "paid" },
            { week: 10, kind: "paid" },
        ],
    },
    {
        name: "Grace",
        active: [0, 12],
        events: [
            { week: 1, kind: "paid" },
            { week: 5, kind: "paid" },
            { week: 9, kind: "paid" },
        ],
    },
    {
        name: "Alan",
        active: [1, 12],
        events: [
            { week: 1, kind: "paid" },
            { week: 5, kind: "paid" },
            { week: 9, kind: "failed" },
            { week: 10, kind: "paid" },
        ],
    },
    {
        name: "Katherine",
        trial: [3, 5],
        active: [5, 12],
        events: [
            { week: 3, kind: "trial" },
            { week: 5, kind: "paid" },
            { week: 9, kind: "paid" },
        ],
    },
    {
        name: "Linus",
        active: [0, 7],
        events: [
            { week: 3, kind: "paid" },
            { week: 7, kind: "failed" },
        ],
    },
    {
        name: "Mary",
        trial: [6, 8],
        active: [8, 12],
        events: [
            { week: 6, kind: "trial" },
            { week: 8, kind: "paid" },
        ],
    },
    {
        name: "Edsger",
        active: [0, 12],
        events: [
            { week: 0, kind: "paid" },
            { week: 4, kind: "paid" },
            { week: 8, kind: "paid" },
        ],
    },
    { name: "Barbara", trial: [9, 12], events: [{ week: 9, kind: "trial" }] },
];

const EVENT = {
    trial: { label: "Trial started", dot: "bg-purple" },
    paid: { label: "Payment received", dot: "bg-sky" },
    failed: { label: "Payment failed", dot: "bg-danger" },
} as const;

const pct = (week: number) => `${(week / WEEKS) * 100}%`;

/** Where each customer stands at the end of the timeline, counted from ROWS. */
const endsAt = (span: [number, number] | undefined) => span?.[1] === WEEKS;
const SUMMARY = [
    { label: "Paying", dot: "bg-sky", count: ROWS.filter((r) => endsAt(r.active)).length },
    { label: "On trial", dot: "bg-purple", count: ROWS.filter((r) => endsAt(r.trial)).length },
    {
        label: "Lapsed",
        dot: "bg-muted-foreground",
        count: ROWS.filter((r) => !endsAt(r.active) && !endsAt(r.trial)).length,
    },
];

export function SubscriptionTimeline() {
    const [focus, setFocus] = useState<{ name: string; event: Event } | null>(null);

    return (
        <figure className="min-w-0">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                    <p className="text-[13px] text-muted-foreground">
                        Example project, week {WEEKS}
                    </p>
                    <p className="mt-1 font-serif text-[28px] leading-[1.2]">
                        {ROWS.length} customers
                    </p>
                </div>
                <dl className="flex gap-6 text-[13px]">
                    {SUMMARY.map((item) => (
                        <div key={item.label}>
                            <dt className="flex items-center gap-1.5 text-muted-foreground">
                                <span aria-hidden className={cn("size-2 rounded-full", item.dot)} />
                                {item.label}
                            </dt>
                            <dd className="mt-0.5 tabular-nums">{item.count}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="flex flex-col gap-1.5" onMouseLeave={() => setFocus(null)}>
                {ROWS.map((row) => (
                    <div key={row.name} className="flex items-center gap-3">
                        <span className="w-[4.5rem] shrink-0 truncate text-[13px] text-muted-foreground">
                            {row.name}
                        </span>
                        <div className="relative h-6 flex-1">
                            {row.trial && (
                                <span
                                    className="absolute inset-y-1 rounded-full bg-purple-tint"
                                    style={{
                                        left: pct(row.trial[0]),
                                        width: pct(row.trial[1] - row.trial[0]),
                                    }}
                                />
                            )}
                            {row.active && (
                                <span
                                    className="absolute inset-y-1 rounded-full bg-sky-tint"
                                    style={{
                                        left: pct(row.active[0]),
                                        width: pct(row.active[1] - row.active[0]),
                                    }}
                                />
                            )}
                            {row.events.map((event) => {
                                const active = focus?.name === row.name && focus.event === event;
                                return (
                                    <button
                                        key={`${event.kind}-${event.week}`}
                                        type="button"
                                        aria-label={`${row.name}, week ${event.week + 1}: ${EVENT[event.kind].label}`}
                                        onMouseEnter={() => setFocus({ name: row.name, event })}
                                        onFocus={() => setFocus({ name: row.name, event })}
                                        className="absolute top-1/2 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                                        style={{ left: `calc(${pct(event.week)} + 6px)` }}
                                    >
                                        <span
                                            className={cn(
                                                "size-2.5 rounded-full ring-2 ring-background transition-transform duration-150 ease-[var(--ease-out)]",
                                                EVENT[event.kind].dot,
                                                active && "scale-150",
                                            )}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-2 flex pl-[5.25rem] text-[13px] text-muted-foreground">
                {[2, 4, 6, 8, 10, 12].map((week) => (
                    <span key={week} className="flex-1 whitespace-nowrap text-right tabular-nums">
                        <span className={week % 4 === 0 ? "" : "hidden sm:inline"}>Wk {week}</span>
                    </span>
                ))}
            </div>

            <figcaption className="mt-4 flex min-h-5 flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-muted-foreground">
                {focus ? (
                    <span className="text-foreground">
                        {focus.name}, week {focus.event.week + 1}: {EVENT[focus.event.kind].label}
                    </span>
                ) : (
                    Object.values(EVENT).map((e) => (
                        <span key={e.label} className="flex items-center gap-1.5">
                            <span aria-hidden className={cn("size-2 rounded-full", e.dot)} />
                            {e.label}
                        </span>
                    ))
                )}
            </figcaption>
        </figure>
    );
}
