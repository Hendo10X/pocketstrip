import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { SiteNav } from "./site-nav";
import { SubscriptionTimeline } from "./subscription-timeline";
import { RevenueChart } from "./revenue-chart";
import { RenewalDemo } from "./renewal-demo";
import { CodeSample } from "./code-sample";
import { WebhookLog } from "./webhook-log";

/*
 * One centred reading column under a top bar. Each section opens with a
 * centred serif heading and lead, then shows the thing working.
 * Type scale: 40px hero, 28px headings, 15px body, 13px detail.
 */

function Section({
    id,
    title,
    children,
    body,
}: {
    id: string;
    title: string;
    body: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <section id={id} className="scroll-mt-20 py-16 sm:py-20">
            <h2 className="text-center text-[28px] leading-[1.25]">{title}</h2>
            <p className="mx-auto mt-3 max-w-[34rem] text-center text-muted-foreground text-balance">{body}</p>
            <div className="mt-10">{children}</div>
        </section>
    );
}

const PROVIDERS = [
    {
        name: "Stripe",
        region: "Cards and wallets worldwide",
        features: [
            ["Hosted checkout", true],
            ["Automatic renewals", true],
            ["Failed payments marked past due", true],
            ["Cancel now or at period end", true],
        ],
    },
    {
        name: "Paystack",
        region: "Cards and bank payments across Africa",
        features: [
            ["Hosted checkout", true],
            ["Failed payments marked past due", true],
            ["Cancel a subscription", true],
            ["Automatic renewals, coming next", false],
        ],
    },
] as const;

function Providers() {
    return (
        <div className="grid gap-2 sm:grid-cols-2">
            {PROVIDERS.map((provider) => (
                <div key={provider.name} className="rounded-xl bg-surface p-5">
                    <p className="font-medium">{provider.name}</p>
                    <p className="text-[13px] text-muted-foreground">{provider.region}</p>
                    <ul className="mt-5 flex flex-col gap-2 text-[13px]">
                        {provider.features.map(([feature, ready]) => (
                            <li key={feature} className="flex items-center gap-2">
                                <span
                                    aria-hidden
                                    className={cn(
                                        "size-2 shrink-0 rounded-full",
                                        ready ? "bg-sky" : "bg-muted-foreground",
                                    )}
                                />
                                <span className={ready ? "" : "text-muted-foreground"}>
                                    {feature}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export function Landing() {
    return (
        <div className="text-[15px] leading-[1.55]">
            <SiteNav />

            <main className="px-5 sm:px-8">
                <section className="mx-auto max-w-[44rem] pt-12 pb-14 text-center sm:pt-24 sm:pb-16">
                    <h1 className="text-[34px] leading-[1.15] sm:text-[44px]">
                        Subscription billing on the provider you already use
                    </h1>
                    <p className="mx-auto mt-5 max-w-[34rem] text-muted-foreground text-balance">
                        Plans, customers, renewals and feature access through one small API, running
                        on your own Stripe or Paystack account. The money goes straight to you; the
                        bookkeeping stops being your job.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        <Link href="/sign-up" className={buttonVariants()}>
                            Get started
                        </Link>
                        <Link href="/sign-in" className={buttonVariants({ variant: "secondary" })}>
                            Sign in
                        </Link>
                    </div>
                </section>

                <section
                    aria-label="Twelve weeks of an example project"
                    className="mx-auto grid max-w-5xl items-center gap-8 rounded-2xl bg-surface p-5 sm:p-10 md:grid-cols-[15rem_1fr]"
                >
                    <Image
                        src="/pocket.svg"
                        alt=""
                        width={520}
                        height={439}
                        priority
                        className="mx-auto h-auto w-40 md:w-full"
                    />
                    <div className="min-w-0 rounded-xl bg-background p-4 sm:p-5">
                        <SubscriptionTimeline />
                    </div>
                </section>

                <div className="mx-auto max-w-[46rem]">
                    <Section
                        id="revenue"
                        title="Know your revenue the moment it moves"
                        body="Monthly recurring revenue, trials and new subscriptions are worked out from real payment events, so the number on your dashboard is the number in your bank."
                    >
                        <RevenueChart />
                    </Section>

                    <Section
                        id="renewals"
                        title="Renewals that land on the right day"
                        body="Month-end subscriptions are where homemade billing slips. A customer who signs up on the 31st should never be charged in the wrong month."
                    >
                        <RenewalDemo />
                    </Section>

                    <Section
                        id="access"
                        title="Gate any feature with one call"
                        body="Plans carry the features they unlock, with limits where you need them. Your server asks PocketStrip, and the answer follows the subscription automatically."
                    >
                        <CodeSample />
                    </Section>

                    <Section
                        id="webhooks"
                        title="Every webhook, counted exactly once"
                        body="Each delivery is verified with your provider's signing secret and remembered, so a retried event can't record a payment twice."
                    >
                        <WebhookLog />
                    </Section>

                    <Section
                        id="providers"
                        title="Bring the provider you already use"
                        body="Keys are checked with the provider when you add them, then encrypted before they're stored. Switching providers is a setting, not a rewrite."
                    >
                        <Providers />
                    </Section>

                    <section className="mt-4 rounded-2xl bg-brand px-6 py-12 text-center sm:px-10 sm:py-14">
                        <h2 className="text-[28px] leading-[1.25] text-brand-foreground">
                            Run your first test checkout today
                        </h2>
                        <p className="mx-auto mt-3 max-w-[30rem] text-brand-foreground text-balance">
                            Create an account, paste your Stripe test keys, and watch a subscription
                            go live in a few minutes.
                        </p>
                        <Link
                            href="/sign-up"
                            className={buttonVariants({
                                variant: "inverse",
                                className: "mt-7",
                            })}
                        >
                            Create an account
                        </Link>
                    </section>

                    <footer className="flex flex-col items-center gap-3 py-12 text-center text-[13px] text-muted-foreground">
                        <span>
                            PocketStrip, subscription billing for developers.
                        </span>
                        <span className="flex gap-4">
                            <Link href="/sign-in" className="hover:text-foreground">
                                Sign in
                            </Link>
                            <Link href="/sign-up" className="hover:text-foreground">
                                Create an account
                            </Link>
                        </span>
                    </footer>
                </div>
            </main>
        </div>
    );
}
