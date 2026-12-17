import { z } from "zod";

export const subscriptionStatus = z.enum([
    "trialing",
    "active",
    "past_due",
    "cancelled",
    "expired",
]);
export type SubscriptionStatus = z.infer<typeof subscriptionStatus>;

export const invoiceStatus = z.enum(["paid", "failed"]);
export type InvoiceStatus = z.infer<typeof invoiceStatus>;

export type BillingStatus = SubscriptionStatus | InvoiceStatus;

/**
 * Each tone has exactly one meaning: good is sky, trial is purple, needs
 * attention is red, finished is grey. Orange is never a status.
 */
type Tone = "good" | "trial" | "attention" | "finished";

const STATUS: Record<BillingStatus, { label: string; tone: Tone }> = {
    active: { label: "Active", tone: "good" },
    paid: { label: "Paid", tone: "good" },
    trialing: { label: "On trial", tone: "trial" },
    past_due: { label: "Past due", tone: "attention" },
    failed: { label: "Failed", tone: "attention" },
    cancelled: { label: "Cancelled", tone: "finished" },
    expired: { label: "Expired", tone: "finished" },
};

export function describeStatus(status: BillingStatus) {
    return STATUS[status];
}

/** A subscription that still bills or grants access. */
export function isLive(status: SubscriptionStatus) {
    return status === "active" || status === "trialing" || status === "past_due";
}
