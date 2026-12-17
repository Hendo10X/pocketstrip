import { z } from "zod";
import { request } from "@/lib/http";

export const CURRENCIES = ["usd", "ngn", "eur", "gbp"] as const;
export const INTERVALS = ["month", "year"] as const;

const featureSchema = z.object({ key: z.string(), limit: z.number().nullable() });
export type Feature = z.infer<typeof featureSchema>;

export const planSchema = z.object({
    id: z.string(),
    name: z.string(),
    price: z.number().int(),
    currency: z.string(),
    billingInterval: z.enum(INTERVALS),
    trialDays: z.number().int(),
    features: z.array(featureSchema),
});
export type Plan = z.infer<typeof planSchema>;

export type PlanInput = {
    name: string;
    price: number;
    currency: (typeof CURRENCIES)[number];
    billingInterval: (typeof INTERVALS)[number];
    trialDays: number;
    features: { key: string; limit?: number }[];
};

export const plansApi = {
    list: (projectId: string) =>
        request(
            `/projects/${projectId}/plans`,
            z.object({ plans: z.array(planSchema) }),
        ).then((r) => r.plans),

    create: (projectId: string, input: PlanInput) =>
        request(`/projects/${projectId}/plans`, z.unknown(), {
            method: "POST",
            json: input,
        }),
};
