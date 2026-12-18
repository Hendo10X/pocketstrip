"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { StatusText } from "@/features/billing/status-text";
import type { SubscriptionStatus } from "@/features/billing/status";

/*
 * The transitions the API's webhook handler makes (apps/api/routes/
 * webhook-handler.ts), and the access rule from /v1 access checks: only an
 * active or trialing subscription grants features.
 */

type State = SubscriptionStatus | "none";
type Transition = { label: string; to: State; note: string };

const TRANSITIONS: Record<State, Transition[]> = {
    none: [
        {
            label: "Checkout with a trial",
            to: "trialing",
            note: "Checkout completed, trial started",
        },
        { label: "Checkout", to: "active", note: "Checkout completed, first payment taken" },
    ],
    trialing: [
        { label: "Trial ends, payment succeeds", to: "active", note: "Invoice paid" },
        { label: "Payment fails", to: "past_due", note: "Payment failed" },
        { label: "Cancel", to: "cancelled", note: "Subscription cancelled" },
    ],
    active: [
        { label: "Renewal paid", to: "active", note: "Invoice paid, period extended" },
        { label: "Payment fails", to: "past_due", note: "Payment failed" },
        { label: "Cancel", to: "cancelled", note: "Subscription cancelled" },
    ],
    past_due: [
        { label: "Retry succeeds", to: "active", note: "Invoice paid" },
        { label: "Cancel", to: "cancelled", note: "Subscription cancelled" },
    ],
    cancelled: [],
    expired: [],
};

const hasAccess = (state: State) => state === "active" || state === "trialing";

type LogEntry = { id: number; note: string; to: State };

export function LifecycleDemo() {
    const [state, setState] = useState<State>("none");
    const [log, setLog] = useState<LogEntry[]>([]);

    function apply(t: Transition) {
        setState(t.to);
        setLog((current) => [{ id: current.length + 1, note: t.note, to: t.to }, ...current]);
    }

    function reset() {
        setState("none");
        setLog([]);
    }

    const access = hasAccess(state);
    const moves = TRANSITIONS[state];

    return (
        <div className="grid min-w-0 gap-2 md:grid-cols-2">
            <div className="flex flex-col rounded-xl bg-surface p-5">
                <p className="text-[13px] text-muted-foreground">Subscription status</p>
                <div className="relative mt-2 h-9 overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.div
                            key={`${state}-${log.length}`}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-100%" }}
                            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                            className="flex h-9 items-center"
                        >
                            {state === "none" ? (
                                <span className="font-serif text-[22px]">No subscription</span>
                            ) : (
                                <StatusText status={state} size="lg" />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
                <p className="mt-1 flex items-center gap-2 text-[13px]">
                    <span
                        aria-hidden
                        className={cn(
                            "size-2 rounded-full transition-colors duration-200",
                            access ? "bg-sky" : "bg-muted-foreground",
                        )}
                    />
                    {access ? "Access checks return true" : "Access checks return false"}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {moves.map((t) => (
                        <Button
                            key={t.label}
                            variant="secondary"
                            size="sm"
                            onClick={() => apply(t)}
                            className="bg-background"
                        >
                            {t.label}
                        </Button>
                    ))}
                    {moves.length === 0 && (
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={reset}
                            className="bg-background"
                        >
                            Start again
                        </Button>
                    )}
                </div>
            </div>

            <div className="rounded-xl bg-surface p-5">
                <p className="text-[13px] text-muted-foreground">What PocketStrip recorded</p>
                {log.length === 0 ? (
                    <p className="mt-3 text-[13px] text-muted-foreground">
                        Pick an event to send it through.
                    </p>
                ) : (
                    <ul className="mt-3 flex flex-col">
                        <AnimatePresence initial={false}>
                            {log.slice(0, 5).map((entry) => (
                                <motion.li
                                    key={entry.id}
                                    initial={{ height: 0 }}
                                    animate={{ height: "auto" }}
                                    exit={{ height: 0 }}
                                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                                    className="overflow-hidden"
                                >
                                    <div className="flex items-center justify-between gap-4 py-1.5 text-[13px]">
                                        <span className="min-w-0">{entry.note}</span>
                                        {entry.to !== "none" && (
                                            <StatusText
                                                status={entry.to}
                                                className="text-muted-foreground"
                                            />
                                        )}
                                    </div>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>
                )}
            </div>
        </div>
    );
}
