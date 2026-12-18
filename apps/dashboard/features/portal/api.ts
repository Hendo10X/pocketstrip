import { z } from "zod";
import { request } from "@/lib/http";
import { subscriptionStatus } from "@/features/billing/status";

const portalSchema = z.object({
    customer: z.object({ email: z.string(), name: z.string().nullable() }),
    subscriptions: z.array(
        z.object({
            id: z.string(),
            status: subscriptionStatus,
            currentPeriodEnd: z.string(),
            cancelAt: z.string().nullable(),
            planName: z.string(),
            price: z.number().int(),
            currency: z.string(),
            billingInterval: z.string(),
        }),
    ),
});
export type Portal = z.infer<typeof portalSchema>;

export const portalApi = {
    /** Portal links are single-use; the token is the only credential. */
    get: (token: string) =>
        request(`/portal/${encodeURIComponent(token)}`, portalSchema, { cache: "no-store" }),
};
