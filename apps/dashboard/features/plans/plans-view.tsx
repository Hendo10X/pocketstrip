"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { List, ListRow, Notice, PageHeader, RowTitle } from "@/components/page";
import { formatMoney } from "@/lib/format";
import { useCurrentProject } from "@/features/projects/current-project";
import type { Plan } from "./api";
import { usePlans } from "./queries";
import { CreatePlanDialog } from "./create-plan-dialog";

function describePlan(plan: Plan) {
    const parts = [`${formatMoney(plan.price, plan.currency)} a ${plan.billingInterval}`];
    if (plan.trialDays > 0) parts.push(`${plan.trialDays}-day trial`);
    if (plan.features.length > 0) {
        parts.push(
            plan.features
                .map((f) => (f.limit === null ? f.key : `${f.key} ${f.limit}`))
                .join(", "),
        );
    }
    return parts.join(" · ");
}

export function PlansView() {
    const { project, canManage } = useCurrentProject();
    const plans = usePlans(project.id);
    const [creating, setCreating] = useState(false);

    const newPlan = canManage && (
        <Button onClick={() => setCreating(true)}>New plan</Button>
    );

    return (
        <>
            <PageHeader
                title="Plans"
                description="What you sell: a price, how often it bills, an optional trial, and the features it unlocks."
                action={plans.data?.length ? newPlan : undefined}
            />

            {plans.isPending ? (
                <Skeleton className="h-32" />
            ) : plans.isError ? (
                <Notice title="Plans didn't load" body={plans.error.message} />
            ) : plans.data.length === 0 ? (
                <Notice
                    title="No plans yet"
                    body="Create a plan to start selling. Features you add here are what your app checks with the access API."
                    action={newPlan}
                />
            ) : (
                <List>
                    {plans.data.map((plan) => (
                        <ListRow key={plan.id}>
                            <RowTitle title={plan.name} detail={describePlan(plan)} />
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={async () => {
                                    await navigator.clipboard.writeText(plan.id);
                                    toast.success("Plan ID copied");
                                }}
                            >
                                Copy ID
                            </Button>
                        </ListRow>
                    ))}
                </List>
            )}

            <CreatePlanDialog
                projectId={project.id}
                open={creating}
                onOpenChange={setCreating}
            />
        </>
    );
}
