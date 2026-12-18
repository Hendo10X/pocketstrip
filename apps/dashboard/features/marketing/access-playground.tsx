"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Segmented } from "./segmented";

/*
 * Build a plan, then ask about it the way your server would. The answer
 * follows the rules of GET /v1/customers/:id/access (apps/api/routes/v1.ts):
 * only active or trialing subscriptions count, the feature must be in the
 * plan, and the limit comes from the plan's feature.
 */

type Feature = "seats" | "exports" | "sso";
type Customer = "active" | "trialing" | "past_due" | "none";

const FEATURES: { key: Feature; label: string; short: string; limited: boolean }[] = [
    { key: "seats", label: "Team seats", short: "Seats", limited: true },
    { key: "exports", label: "CSV exports", short: "Exports", limited: false },
    { key: "sso", label: "Single sign-on", short: "SSO", limited: false },
];

const CUSTOMERS = [
    { value: "active", label: "Paying" },
    { value: "trialing", label: "On trial" },
    { value: "past_due", label: "Past due" },
    { value: "none", label: "No plan" },
] as const;

const INTERVALS = [
    { value: "month", label: "Monthly" },
    { value: "year", label: "Yearly" },
] as const;

type Answer = { hasAccess: boolean; reason: string; limit: number | null };

function check(
    customer: Customer,
    feature: Feature,
    included: Record<Feature, boolean>,
    seats: number,
): Answer {
    if (customer !== "active" && customer !== "trialing") {
        return { hasAccess: false, reason: "no_active_subscription", limit: null };
    }
    if (!included[feature]) {
        return { hasAccess: false, reason: "feature_not_in_plan", limit: null };
    }
    return {
        hasAccess: true,
        reason: customer === "trialing" ? "on_trial" : "active_subscription",
        limit: feature === "seats" ? seats : null,
    };
}

/** What your app would do with the answer, in plain words. */
function nextMove(answer: Answer) {
    if (answer.hasAccess) {
        return answer.limit === null
            ? "Show the feature."
            : `Show the feature, up to ${answer.limit} ${answer.limit === 1 ? "seat" : "seats"}.`;
    }
    return answer.reason === "feature_not_in_plan"
        ? "Offer an upgrade to a plan that includes it."
        : "Ask them to subscribe or update their card.";
}

function Toggle({
    checked,
    onChange,
    label,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
}) {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className="flex min-w-0 items-center gap-3 text-left"
        >
            <span
                aria-hidden
                className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-md transition-colors duration-150",
                    checked ? "bg-foreground text-background" : "bg-background",
                )}
            >
                {checked && <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} />}
            </span>
            <span className={checked ? "" : "text-muted-foreground"}>{label}</span>
        </button>
    );
}

function Stepper({ value, onChange }: { value: number; onChange: (value: number) => void }) {
    const button =
        "flex size-7 items-center justify-center rounded-md bg-background transition-[scale] active:scale-[0.94] disabled:text-muted-foreground";
    return (
        <div className="flex items-center gap-2">
            <button
                type="button"
                aria-label="Fewer seats"
                disabled={value <= 1}
                onClick={() => onChange(value - 1)}
                className={button}
            >
                <HugeiconsIcon icon={MinusSignIcon} size={14} />
            </button>
            <span className="w-6 text-center text-[13px] tabular-nums" aria-live="polite">
                {value}
            </span>
            <button
                type="button"
                aria-label="More seats"
                disabled={value >= 99}
                onClick={() => onChange(value + 1)}
                className={button}
            >
                <HugeiconsIcon icon={PlusSignIcon} size={14} />
            </button>
        </div>
    );
}

function Json({ answer }: { answer: Answer }) {
    const value = (v: boolean | string | number | null) =>
        typeof v === "string" ? (
            <span className="text-purple">&quot;{v}&quot;</span>
        ) : (
            <span>{String(v)}</span>
        );
    return (
        <pre className="overflow-x-auto font-mono text-[13px] leading-6">
            <code>
                {"{\n"}
                {"  hasAccess: "}
                {value(answer.hasAccess)}
                {",\n  reason: "}
                {value(answer.reason)}
                {",\n  limit: "}
                {value(answer.limit)}
                {"\n}"}
            </code>
        </pre>
    );
}

export function AccessPlayground() {
    const [price, setPrice] = useState("29");
    const [interval, setBillingInterval] = useState<"month" | "year">("month");
    const [included, setIncluded] = useState<Record<Feature, boolean>>({
        seats: true,
        exports: true,
        sso: false,
    });
    const [seats, setSeats] = useState(5);
    const [customer, setCustomer] = useState<Customer>("active");
    const [feature, setFeature] = useState<Feature>("seats");

    const answer = check(customer, feature, included, seats);
    const amount = Number(price) || 0;

    return (
        <div className="grid min-w-0 gap-2 md:grid-cols-2">
            <div className="rounded-xl bg-surface p-5">
                <p className="text-[13px] text-muted-foreground">Your plan</p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-serif text-[22px]">Pro</span>
                    <span className="text-muted-foreground tabular-nums">
                        ${amount} a {interval}
                    </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                    <label className="flex h-9 items-center gap-1 rounded-lg bg-background px-3">
                        <span className="text-muted-foreground">$</span>
                        <input
                            inputMode="numeric"
                            value={price}
                            onChange={(e) =>
                                setPrice(e.target.value.replace(/\D/g, "").slice(0, 5))
                            }
                            aria-label="Price"
                            className="w-14 bg-transparent tabular-nums outline-none"
                        />
                    </label>
                    <Segmented
                        label="Billing interval"
                        options={INTERVALS}
                        value={interval}
                        onChange={setBillingInterval}
                    />
                </div>

                <ul className="mt-6 flex flex-col gap-3">
                    {FEATURES.map((f) => (
                        <li key={f.key} className="flex min-h-7 items-center justify-between gap-4">
                            <Toggle
                                label={f.label}
                                checked={included[f.key]}
                                onChange={(checked) =>
                                    setIncluded((cur) => ({ ...cur, [f.key]: checked }))
                                }
                            />
                            {f.limited && included[f.key] && (
                                <Stepper value={seats} onChange={setSeats} />
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex min-w-0 flex-col rounded-xl bg-surface p-5">
                <p className="text-[13px] text-muted-foreground">The customer is</p>
                <div className="mt-2">
                    <Segmented
                        label="Customer status"
                        options={CUSTOMERS}
                        value={customer}
                        onChange={setCustomer}
                    />
                </div>
                <p className="mt-5 text-[13px] text-muted-foreground">Your server asks about</p>
                <div className="mt-2">
                    <Segmented
                        label="Feature"
                        options={FEATURES.map((f) => ({ value: f.key, label: f.short }))}
                        value={feature}
                        onChange={setFeature}
                    />
                </div>

                <div className="mt-5 rounded-lg bg-background px-4 py-3">
                    <p className="font-mono text-[13px] text-muted-foreground [overflow-wrap:anywhere]">
                        await pocket.access(customerId, &quot;{feature}&quot;)
                    </p>
                    <Json answer={answer} />
                </div>
                <p className="mt-3 flex items-center gap-2 text-[13px]">
                    <span
                        aria-hidden
                        className={cn(
                            "size-2 shrink-0 rounded-full transition-colors duration-200",
                            answer.hasAccess ? "bg-sky" : "bg-muted-foreground",
                        )}
                    />
                    {nextMove(answer)}
                </p>
            </div>
        </div>
    );
}
