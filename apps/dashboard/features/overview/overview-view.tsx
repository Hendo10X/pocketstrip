"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Notice, PageHeader, Section } from "@/components/page";
import { useCurrentProject } from "@/features/projects/current-project";
import { useProviders } from "@/features/providers/queries";
import { usePlans } from "@/features/plans/queries";
import { useApiKeys } from "@/features/api-keys/queries";
import { usePayments } from "@/features/payments/queries";
import { PaymentList } from "@/features/payments/payment-list";
import type { Analytics } from "./api";
import { useAnalytics } from "./queries";
import { setupSteps, type SetupStep } from "./setup-steps";

/** Live subscriptions split into paying (sky) and trialling (purple). */
function SubscriptionMix({ analytics }: { analytics: Analytics }) {
    const paying = analytics.activeSubscriptions;
    const trialling = analytics.trialingSubscriptions;

    if (paying + trialling === 0) {
        return (
            <div>
                <div className="h-3 rounded-full bg-surface" />
                <p className="mt-3 text-[13px] text-muted-foreground">
                    No live subscriptions yet. They appear here after a first checkout.
                </p>
            </div>
        );
    }

    return (
        <div
            role="img"
            aria-label={`${paying} paying and ${trialling} on trial`}
            className="flex h-3 gap-[2px]"
        >
            {paying > 0 && <span className="rounded-full bg-sky" style={{ flexGrow: paying }} />}
            {trialling > 0 && (
                <span className="rounded-full bg-purple" style={{ flexGrow: trialling }} />
            )}
        </div>
    );
}

function Figure({ label, value, dot }: { label: string; value: number; dot?: string }) {
    return (
        <div>
            <dt className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                {dot && <span aria-hidden className={cn("size-2 rounded-full", dot)} />}
                {label}
            </dt>
            <dd className="mt-0.5 tabular-nums">{value}</dd>
        </div>
    );
}

function Numbers({ analytics }: { analytics: Analytics }) {
    return (
        <section aria-label="Key numbers" className="rounded-2xl bg-surface p-2 sm:p-3">
            <div className="rounded-xl bg-background p-5 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
                    <div>
                        <p className="text-[13px] text-muted-foreground">
                            Monthly recurring revenue
                        </p>
                        <p className="mt-1 font-serif text-[36px] leading-[1.15] tabular-nums">
                            {formatMoney(analytics.mrr, analytics.currency)}
                        </p>
                    </div>
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex">
                        <Figure label="Paying" value={analytics.activeSubscriptions} dot="bg-sky" />
                        <Figure
                            label="On trial"
                            value={analytics.trialingSubscriptions}
                            dot="bg-purple"
                        />
                        <Figure
                            label="New this month"
                            value={analytics.newSubscriptionsThisPeriod}
                        />
                        <Figure label="Customers" value={analytics.totalCustomers} />
                    </dl>
                </div>
                <div className="mt-8">
                    <SubscriptionMix analytics={analytics} />
                </div>
            </div>
        </section>
    );
}

/** The next thing to do, in the brand colour: the page's one call to action. */
function NextStep({ step, position, total }: { step: SetupStep; position: number; total: number }) {
    return (
        <section className="mt-6 rounded-2xl bg-brand px-6 py-8 text-center text-brand-foreground sm:px-10 sm:py-10">
            <p className="text-[13px] tabular-nums">
                Step {position} of {total}
            </p>
            <h2 className="mt-2 text-[28px] leading-[1.25]">{step.title}</h2>
            <p className="mx-auto mt-2 max-w-[30rem] text-balance">{step.body}</p>
            <Link
                href={step.href}
                className={buttonVariants({ variant: "inverse", className: "mt-6" })}
            >
                Start
            </Link>
        </section>
    );
}

function SetupList({ steps }: { steps: SetupStep[] }) {
    return (
        <ol className="flex flex-col gap-3">
            {steps.map((step) => (
                <li key={step.title} className="flex items-center gap-3">
                    <span
                        aria-hidden
                        className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full",
                            step.done
                                ? "bg-foreground text-background"
                                : "ring-1 ring-muted-foreground ring-inset",
                        )}
                    >
                        {step.done && (
                            <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} />
                        )}
                    </span>
                    <span className={step.done ? "text-muted-foreground" : ""}>
                        {step.title}
                        <span className="sr-only">{step.done ? ", done" : ""}</span>
                    </span>
                </li>
            ))}
        </ol>
    );
}

export function OverviewView() {
    const { project } = useCurrentProject();
    const analytics = useAnalytics(project.id);
    const providers = useProviders(project.id);
    const plans = usePlans(project.id);
    const apiKeys = useApiKeys(project.id);
    const payments = usePayments(project.id);

    const loaded = analytics.data && providers.data && plans.data && apiKeys.data && payments.data;
    const failed = [analytics, providers, plans, apiKeys, payments].find((q) => q.isError);

    if (failed?.error) {
        return (
            <>
                <PageHeader title={project.name} />
                <Notice title="The overview didn't load" body={failed.error.message} />
            </>
        );
    }

    if (!loaded) {
        return (
            <>
                <PageHeader title={project.name} />
                <Skeleton className="h-52 rounded-2xl" />
                <Skeleton className="mt-14 h-40" />
            </>
        );
    }

    const steps = setupSteps(project.slug, {
        providers: providers.data.providers.length,
        plans: plans.data.length,
        apiKeys: apiKeys.data.length,
        analytics: analytics.data,
    });
    const nextIndex = steps.findIndex((s) => !s.done);
    const next = steps[nextIndex];
    const doneCount = steps.filter((s) => s.done).length;

    return (
        <>
            <PageHeader
                title={project.name}
                description="Live numbers, worked out from your provider's payment events."
            />
            <Numbers analytics={analytics.data} />

            {next && (
                <>
                    <NextStep step={next} position={nextIndex + 1} total={steps.length} />
                    <Section
                        title="Getting set up"
                        className="mt-14"
                        aside={
                            <span className="text-[13px] text-muted-foreground tabular-nums">
                                {doneCount} of {steps.length} done
                            </span>
                        }
                    >
                        <SetupList steps={steps} />
                    </Section>
                </>
            )}

            <Section
                title="Latest payments"
                className="mt-14"
                aside={
                    payments.data.length > 0 && (
                        <Link
                            href={`/dashboard/${project.slug}/payments`}
                            className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                        >
                            See all
                        </Link>
                    )
                }
            >
                {payments.data.length === 0 ? (
                    <Notice
                        title="No payments yet"
                        body="They show up here as soon as a checkout completes."
                    />
                ) : (
                    <PaymentList invoices={payments.data.slice(0, 5)} />
                )}
            </Section>
        </>
    );
}
