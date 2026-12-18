"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Twelve weeks of an example project: each row is a customer, the band is
 * their subscription (purple while on trial, sky once paying) and each dot
 * is a billing event. The slider replays the twelve weeks. Illustrative
 * data, labelled as such on the page.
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

type Standing = "paying" | "trial" | "lapsed" | "not_joined";

const within = (span: [number, number] | undefined, week: number) =>
    !!span && span[0] <= week && week < span[1];

/** Where a customer stands during a given week (0-based), read from its spans. */
function standing(row: Row, week: number): Standing {
    if (within(row.trial, week)) return "trial";
    if (within(row.active, week)) return "paying";
    const joined = Math.min(row.trial?.[0] ?? WEEKS, row.active?.[0] ?? WEEKS);
    return joined <= week ? "lapsed" : "not_joined";
}

const SUMMARY = [
    { key: "paying", label: "Paying", dot: "bg-sky" },
    { key: "trial", label: "On trial", dot: "bg-purple" },
    { key: "lapsed", label: "Lapsed", dot: "bg-muted-foreground" },
] as const;

/** A span cut off at the end of the selected week, so scrubbing replays history. */
function visibleSpan(span: [number, number], week: number) {
    const end = Math.min(span[1], week + 1);
    return end > span[0] ? { left: pct(span[0]), width: pct(end - span[0]) } : null;
}

function Band({ span, week, tint }: { span?: [number, number]; week: number; tint: string }) {
    const visible = span && visibleSpan(span, week);
    if (!visible) return null;
    return (
        <span
            className={cn(
                "absolute inset-y-1 rounded-full transition-[width] duration-200 ease-[var(--ease-out)]",
                tint,
            )}
            style={visible}
        />
    );
}

export function SubscriptionTimeline() {
    const [week, setWeek] = useState(WEEKS - 1);
    const [playing, setPlaying] = useState(false);
    const [focus, setFocus] = useState<{ name: string; event: Event } | null>(null);

    // While replaying, step one week at a time and stop on the last one.
    useEffect(() => {
        if (!playing) return;
        const id = setTimeout(() => {
            const next = week + 1;
            setWeek(next);
            if (next >= WEEKS - 1) setPlaying(false);
        }, 400);
        return () => clearTimeout(id);
    }, [playing, week]);

    function play() {
        setWeek(0);
        setPlaying(true);
    }

    const counts = ROWS.reduce<Record<Standing, number>>(
        (acc, row) => ({ ...acc, [standing(row, week)]: acc[standing(row, week)] + 1 }),
        { paying: 0, trial: 0, lapsed: 0, not_joined: 0 },
    );
    const customers = ROWS.length - counts.not_joined;

    return (
        <figure className="min-w-0">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                    <p className="text-[13px] text-muted-foreground tabular-nums">
                        Example project, week {week + 1}
                    </p>
                    <p className="mt-1 font-serif text-[28px] leading-[1.2] tabular-nums">
                        {customers} {customers === 1 ? "customer" : "customers"}
                    </p>
                </div>
                <dl className="flex gap-6 text-[13px]">
                    {SUMMARY.map((item) => (
                        <div key={item.key}>
                            <dt className="flex items-center gap-1.5 text-muted-foreground">
                                <span aria-hidden className={cn("size-2 rounded-full", item.dot)} />
                                {item.label}
                            </dt>
                            <dd className="mt-0.5 tabular-nums">{counts[item.key]}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="relative flex flex-col gap-1.5" onMouseLeave={() => setFocus(null)}>
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 left-[5.25rem]"
                >
                    <span
                        className="absolute inset-y-0 w-px bg-foreground transition-[left] duration-200 ease-[var(--ease-out)]"
                        style={{ left: pct(week + 1) }}
                    />
                </div>
                {ROWS.map((row) => (
                    <div key={row.name} className="flex items-center gap-3">
                        <span className="w-[4.5rem] shrink-0 truncate text-[13px] text-muted-foreground">
                            {row.name}
                        </span>
                        <div className="relative h-6 flex-1">
                            <Band span={row.trial} week={week} tint="bg-purple-tint" />
                            <Band span={row.active} week={week} tint="bg-sky-tint" />
                            {row.events
                                .filter((event) => event.week <= week)
                                .map((event) => {
                                    const active =
                                        focus?.name === row.name && focus.event === event;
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

            <div className="mt-4 flex items-center gap-3">
                <button
                    type="button"
                    onClick={play}
                    disabled={playing}
                    className="w-[4.5rem] shrink-0 text-left text-[13px] text-muted-foreground transition-colors hover:text-foreground disabled:text-foreground"
                >
                    {playing ? "Playing" : "Replay"}
                </button>
                <input
                    type="range"
                    min={0}
                    max={WEEKS}
                    value={week + 1}
                    onChange={(e) => {
                        setPlaying(false);
                        setWeek(Math.max(1, Number(e.target.value)) - 1);
                    }}
                    aria-label="Week"
                    aria-valuetext={`Week ${week + 1}`}
                    className="h-6 min-w-0 flex-1 cursor-pointer accent-[var(--foreground)]"
                />
            </div>
            <div className="mt-1 flex pl-[5.25rem] text-[13px] text-muted-foreground">
                {[2, 4, 6, 8, 10, 12].map((w) => (
                    <span key={w} className="flex-1 whitespace-nowrap text-right tabular-nums">
                        <span className={w % 4 === 0 ? "" : "hidden sm:inline"}>Wk {w}</span>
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
