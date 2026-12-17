import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/logo";

/*
 * Landing page type scale: 40px serif headline, 16px body and section names,
 * 14px for the small print. Sections separate by space alone.
 */

const CONCEPTS = [
    {
        name: "Plans",
        body: "What you sell: a price, how often it bills, an optional trial, and the features it unlocks.",
    },
    {
        name: "Customers",
        body: "The people paying you, created from your app or from the dashboard.",
    },
    {
        name: "Subscriptions",
        body: "Started, renewed, failed and cancelled for you, straight from your provider's webhooks.",
    },
    {
        name: "Access",
        body: "One call tells your app whether a customer can use a feature, and how much of it.",
    },
];

const GUARANTEES = [
    "Renewals land on the right day, even when a month is shorter.",
    "Every webhook is verified, and a retried one is never counted twice.",
    "Provider keys are checked when you add them and encrypted before they're stored.",
    "Stripe and Paystack sit behind the same API, so switching is a setting.",
];

const EXAMPLE = `const { hasAccess, limit } = await pocket.access(customerId, "seats");`;

function Header() {
    return (
        <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
            <Logo />
            <nav className="flex items-center gap-1">
                <Link href="/sign-in" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                    Sign in
                </Link>
                <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
                    Get started
                </Link>
            </nav>
        </header>
    );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h2 className="mb-6 font-sans text-base font-medium">{children}</h2>;
}

export function Landing() {
    return (
        <div className="text-base">
            <Header />

            <main className="mx-auto w-full max-w-5xl px-5 sm:px-8">
                <section className="grid items-center gap-10 pt-12 pb-20 md:grid-cols-[1fr_minmax(0,26rem)] md:pt-24 md:pb-28">
                    <div className="max-w-[34rem]">
                        <h1 className="text-[34px] leading-[1.15] sm:text-[40px]">
                            Subscription billing on the payment provider you already use
                        </h1>
                        <p className="mt-5 text-muted-foreground">
                            PocketStrip handles plans, customers, renewals and feature access
                            through one small API, on top of Stripe or Paystack. Your provider
                            keeps the money; you keep your weekends.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-2">
                            <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
                                Get started
                            </Link>
                            <Link
                                href="/sign-in"
                                className={buttonVariants({ variant: "secondary", size: "lg" })}
                            >
                                Sign in
                            </Link>
                        </div>
                    </div>
                    <Image
                        src="/pocket.svg"
                        alt=""
                        width={520}
                        height={439}
                        priority
                        className="mx-auto h-auto w-full max-w-[22rem] md:max-w-none"
                    />
                </section>

                <section className="pb-20 md:pb-28">
                    <SectionTitle>Four ideas, and that&apos;s the whole model</SectionTitle>
                    <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                        {CONCEPTS.map((concept) => (
                            <div key={concept.name}>
                                <dt className="font-medium">{concept.name}</dt>
                                <dd className="mt-1 text-muted-foreground">{concept.body}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="pb-20 md:pb-28">
                    <SectionTitle>Gate a feature with one call</SectionTitle>
                    <pre className="overflow-x-auto rounded-xl bg-surface p-5 font-mono text-sm leading-relaxed sm:p-6">
                        <code>{EXAMPLE}</code>
                    </pre>
                </section>

                <section className="pb-20 md:pb-28">
                    <SectionTitle>Careful about the parts that usually break</SectionTitle>
                    <ul className="flex max-w-[40rem] flex-col gap-3 text-muted-foreground">
                        {GUARANTEES.map((line) => (
                            <li key={line} className="flex gap-3">
                                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brand" />
                                {line}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="rounded-2xl bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
                    <h2 className="text-[40px] leading-[1.15]">Run a test checkout today</h2>
                    <p className="mx-auto mt-4 max-w-[36rem] text-muted-foreground">
                        Create an account, paste your Stripe test keys, and watch a subscription
                        go live in a few minutes.
                    </p>
                    <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "mt-8" })}>
                        Get started
                    </Link>
                </section>
            </main>

            <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-4 px-5 py-10 text-sm text-muted-foreground sm:px-8">
                <span>PocketStrip</span>
                <span>Billing for developers who would rather be building.</span>
            </footer>
        </div>
    );
}
