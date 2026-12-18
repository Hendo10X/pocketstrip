import { z } from "zod";
import { request } from "@/lib/http";

export const providerName = z.enum(["stripe", "paystack"]);
export type ProviderName = z.infer<typeof providerName>;

const connectionSchema = z.object({
    id: z.string(),
    provider: providerName,
    isDefault: z.boolean(),
    keyHint: z.string(),
    hasWebhookSecret: z.boolean(),
    createdAt: z.string(),
});
export type Connection = z.infer<typeof connectionSchema>;

const providersSchema = z.object({
    providers: z.array(connectionSchema),
    webhookUrls: z.object({ stripe: z.string(), paystack: z.string() }),
});

export const PROVIDERS: Record<
    ProviderName,
    { name: string; description: string; caveat?: string }
> = {
    stripe: {
        name: "Stripe",
        description: "Cards and subscriptions worldwide. The easiest way to test.",
    },
    paystack: {
        name: "Paystack",
        description: "Cards and bank payments across Africa.",
        caveat: "Paystack takes the first payment only for now. Renewals aren't automatic yet.",
    },
};

export const STRIPE_EVENTS = [
    "checkout.session.completed",
    "invoice.paid",
    "invoice.payment_failed",
    "customer.subscription.deleted",
];

export type ConnectInput = {
    secretKey: string;
    webhookSecret?: string;
    isDefault: boolean;
};

export const providersApi = {
    list: (projectId: string) =>
        request(`/projects/${projectId}/providers`, providersSchema),

    connect: (projectId: string, provider: ProviderName, input: ConnectInput) =>
        request(`/projects/${projectId}/providers/${provider}`, z.unknown(), {
            method: "PUT",
            json: input,
        }),

    disconnect: (projectId: string, provider: ProviderName) =>
        request(`/projects/${projectId}/providers/${provider}`, z.unknown(), {
            method: "DELETE",
        }),
};

/** Stripe signs webhooks with a secret of its own; Paystack reuses the key. */
export function connectForm(provider: ProviderName) {
    const secretKey = z
        .string()
        .trim()
        .regex(/^(sk|rk)_(test|live)_/, "Paste a secret key that starts with sk_test_ or sk_live_");
    const isDefault = z
        .string()
        .optional()
        .transform((v) => v === "on");

    return provider === "stripe"
        ? z.object({
              secretKey,
              isDefault,
              webhookSecret: z
                  .string()
                  .trim()
                  .startsWith("whsec_", "Paste the signing secret that starts with whsec_"),
          })
        : z.object({ secretKey, isDefault });
}
