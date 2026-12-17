"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/field";
import { formatMoney } from "@/lib/format";
import { usePlans } from "@/features/plans/queries";
import type { Customer } from "./api";
import { useCheckout } from "./queries";

export function CheckoutDialog({
    projectId,
    slug,
    customer,
    onClose,
}: {
    projectId: string;
    slug: string;
    customer: Customer;
    onClose: () => void;
}) {
    const plans = usePlans(projectId);
    const checkout = useCheckout(projectId);
    const [planId, setPlanId] = useState<string | null>(null);
    const selectedPlanId = planId ?? plans.data?.[0]?.id ?? "";

    function submit(e: React.FormEvent) {
        e.preventDefault();
        // Open the tab during the click so popup blockers allow it.
        const tab = window.open("about:blank", "_blank");
        checkout.mutate(
            { customerId: customer.id, planId: selectedPlanId },
            {
                onSuccess: (url) => {
                    if (tab) tab.location.href = url;
                    else window.location.href = url;
                    onClose();
                },
                onError: (err) => {
                    tab?.close();
                    toast.error(err.message);
                },
            },
        );
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Start a checkout</DialogTitle>
                    <DialogDescription>
                        Opens your provider&apos;s hosted checkout for {customer.email} in a
                        new tab. In Stripe test mode, pay with card 4242 4242 4242 4242.
                    </DialogDescription>
                </DialogHeader>

                {plans.data?.length === 0 ? (
                    <p className="text-muted-foreground">
                        Create a plan first, then come back here.{" "}
                        <Link
                            href={`/dashboard/${slug}/plans`}
                            className="text-foreground underline underline-offset-4"
                        >
                            Go to plans
                        </Link>
                    </p>
                ) : (
                    <form onSubmit={submit} className="flex flex-col gap-4">
                        <Field id="checkout-plan" label="Plan">
                            <NativeSelect
                                id="checkout-plan"
                                value={selectedPlanId}
                                onChange={(e) => setPlanId(e.target.value)}
                                disabled={plans.isPending}
                            >
                                {plans.data?.map((plan) => (
                                    <option key={plan.id} value={plan.id}>
                                        {plan.name}, {formatMoney(plan.price, plan.currency)} a{" "}
                                        {plan.billingInterval}
                                    </option>
                                ))}
                            </NativeSelect>
                        </Field>
                        <Button
                            type="submit"
                            className="mt-2"
                            disabled={checkout.isPending || !selectedPlanId}
                        >
                            {checkout.isPending ? "Creating checkout…" : "Open checkout"}
                        </Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
