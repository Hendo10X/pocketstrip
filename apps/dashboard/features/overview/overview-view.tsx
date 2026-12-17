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

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <div className="min-w-0">
            <dt className="text-[13px] text-muted-foreground">{label}</dt>
            <dd className="mt-1 truncate font-serif text-[28px] leading-[1.2] tabular-nums">
                {value}
            </dd>
        </div>
    );
}

function Stats({ analytics }: { analytics: Analytics }) {
    return (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            <Stat label="Monthly revenue" value={formatMoney(analytics.mrr, analytics.currency)} />
            <Stat label="Active" value={String(analytics.activeSubscriptions)} />
            <Stat label="On trial" value={String(analytics.trialingSubscriptions)} />
            <Stat label="Customers" value={String(analytics.totalCustomers)} />
        </dl>
    );
}

function Setup({ steps }: { steps: SetupStep[] }) {
    const next = steps.findIndex((s) => !s.done);
    return (
        <ol className="-mx-3 flex flex-col">
            {steps.map((step, i) => {
                const isNext = i === next;
                return (
                    <li
                        key={step.title}
                        className={cn(
                            "flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg px-3 py-3",
                            isNext && "bg-surface",
                        )}
                    >
                        <span
                            aria-hidden
                            className={cn(
                                "flex size-5 shrink-0 items-center justify-center rounded-full",
                                step.done
                                    ? "bg-foreground text-background"
                                    : "ring-1 ring-muted-foreground ring-inset",
                            )}
                        >
                            {step.done && <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} />}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className={cn("font-medium", step.done && "text-muted-foreground")}>
                                {step.title}
                                <span className="sr-only">{step.done ? ", done" : ""}</span>
                            </p>
                            {!step.done && (
                                <p className="text-[13px] text-muted-foreground">{step.body}</p>
                            )}
                        </div>
                        {isNext && (
                            <Link href={step.href} className={buttonVariants({ size: "sm" })}>
                                Start
                            </Link>
                        )}
                    </li>
                );
            })}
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

    const loaded =
        analytics.data && providers.data && plans.data && apiKeys.data && payments.data;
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
                <Skeleton className="h-16" />
                <Skeleton className="mt-12 h-48" />
            </>
        );
    }

    const steps = setupSteps(project.slug, {
        providers: providers.data.providers.length,
        plans: plans.data.length,
        apiKeys: apiKeys.data.length,
        analytics: analytics.data,
    });
    const setupDone = steps.every((s) => s.done);

    return (
        <>
            <PageHeader title={project.name} />
            <Stats analytics={analytics.data} />

            {!setupDone && (
                <Section
                    title="Get set up"
                    className="mt-14"
                    aside={
                        <span className="text-[13px] text-muted-foreground tabular-nums">
                            {steps.filter((s) => s.done).length} of {steps.length} done
                        </span>
                    }
                >
                    <Setup steps={steps} />
                </Section>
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
