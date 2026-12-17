import { z } from "zod";
import { request } from "@/lib/http";
import { subscriptionStatus } from "@/features/billing/status";

const latestSubscriptionSchema = z.object({
    id: z.string(),
    status: subscriptionStatus,
    planName: z.string(),
    currentPeriodEnd: z.string(),
    cancelAt: z.string().nullable(),
});
export type LatestSubscription = z.infer<typeof latestSubscriptionSchema>;

export const customerSchema = z.object({
    id: z.string(),
    email: z.string(),
    name: z.string().nullable(),
    subscription: latestSubscriptionSchema.nullable(),
});
export type Customer = z.infer<typeof customerSchema>;

export type CustomerInput = { email: string; name?: string };

export const customersApi = {
    list: (projectId: string) =>
        request(
            `/projects/${projectId}/customers`,
            z.object({ customers: z.array(customerSchema) }),
        ).then((r) => r.customers),

    create: (projectId: string, input: CustomerInput) =>
        request(`/projects/${projectId}/customers`, z.unknown(), {
            method: "POST",
            json: input,
        }),

    /** A single-use link to the hosted billing portal, valid for 15 minutes. */
    portalLink: (projectId: string, customerId: string) =>
        request(
            `/projects/${projectId}/customers/${customerId}/portal-link`,
            z.object({ portalUrl: z.string().url() }),
            { method: "POST" },
        ).then((r) => r.portalUrl),
};

export const customerForm = z.object({
    email: z.string().trim().email("Enter a valid email address"),
    name: z
        .string()
        .trim()
        .transform((v) => v || undefined),
}) satisfies z.ZodType<CustomerInput, z.ZodTypeDef, unknown>;

/** A customer's subscriptions are started and stopped from this page. */
export const subscriptionsApi = {
    /** Creates a hosted checkout with the project's payment provider. */
    checkout: (projectId: string, input: { customerId: string; planId: string }) =>
        request(
            `/projects/${projectId}/checkout`,
            z.object({ checkoutUrl: z.string().url() }),
            { method: "POST", json: input },
        ).then((r) => r.checkoutUrl),

    cancel: (projectId: string, subscriptionId: string, atPeriodEnd: boolean) =>
        request(`/projects/${projectId}/subscriptions/${subscriptionId}/cancel`, z.unknown(), {
            method: "POST",
            json: { atPeriodEnd },
        }),
};
