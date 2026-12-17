import type { Analytics } from "./api";

export type SetupStep = { title: string; body: string; href: string; done: boolean };

/** The path from an empty project to a first real payment, in order. */
export function setupSteps(
    slug: string,
    facts: {
        providers: number;
        plans: number;
        apiKeys: number;
        analytics: Analytics;
    },
): SetupStep[] {
    const base = `/dashboard/${slug}`;
    const { analytics } = facts;
    return [
        {
            title: "Connect a payment provider",
            body: "Add your Stripe test keys so PocketStrip can take payments.",
            href: `${base}/settings`,
            done: facts.providers > 0,
        },
        {
            title: "Create a plan",
            body: "Set a price, how often it bills, and the features it unlocks.",
            href: `${base}/plans`,
            done: facts.plans > 0,
        },
        {
            title: "Add a customer",
            body: "Create one here, or from your app with the SDK.",
            href: `${base}/customers`,
            done: analytics.totalCustomers > 0,
        },
        {
            title: "Run a test checkout",
            body: "Pay with card 4242 4242 4242 4242 and watch the subscription go live.",
            href: `${base}/customers`,
            done: analytics.activeSubscriptions + analytics.trialingSubscriptions > 0,
        },
        {
            title: "Create an API key",
            body: "Connect your own app with the SDK.",
            href: `${base}/developers`,
            done: facts.apiKeys > 0,
        },
    ];
}
