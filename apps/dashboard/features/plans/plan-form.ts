import { z } from "zod";
import { CURRENCIES, INTERVALS, type PlanInput } from "./api";

/** "reports, seats:5" → [{ key: "reports" }, { key: "seats", limit: 5 }] */
export function parseFeatures(input: string): PlanInput["features"] {
    return input
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
            const [key = "", limit] = part.split(":").map((s) => s.trim());
            const parsed = limit ? Number.parseInt(limit, 10) : Number.NaN;
            return Number.isFinite(parsed) ? { key, limit: parsed } : { key };
        })
        .filter((f) => f.key.length > 0);
}

const wholeNumber = (message: string) =>
    z
        .string()
        .trim()
        .transform((v) => (v === "" ? 0 : Number(v)))
        .refine((n) => Number.isInteger(n) && n >= 0, message);

/** The create-plan form, from raw input strings to the API's plan input. */
export const planForm = z.object({
    name: z.string().trim().min(1, "Give the plan a name"),
    price: z
        .string()
        .trim()
        .min(1, "Enter a price")
        .transform(Number)
        .refine((n) => Number.isFinite(n) && n >= 0, "Enter a price of 0 or more")
        .transform((n) => Math.round(n * 100)),
    currency: z.enum(CURRENCIES),
    billingInterval: z.enum(INTERVALS),
    trialDays: wholeNumber("Use a whole number of days"),
    features: z.string().transform(parseFeatures),
}) satisfies z.ZodType<PlanInput, z.ZodTypeDef, unknown>;
