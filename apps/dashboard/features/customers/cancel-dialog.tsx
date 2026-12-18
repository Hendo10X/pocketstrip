"use client";

import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import type { Customer, LatestSubscription } from "./api";
import { useCancelSubscription } from "./queries";

const WHEN = [
    {
        atPeriodEnd: true,
        title: "At the end of the billing period",
        body: "They keep access until then. Usually the kinder choice.",
    },
    {
        atPeriodEnd: false,
        title: "Right now",
        body: "Access ends immediately and billing stops.",
    },
] as const;

export function CancelDialog({
    projectId,
    customer,
    subscription,
    onClose,
}: {
    projectId: string;
    customer: Customer;
    subscription: LatestSubscription;
    onClose: () => void;
}) {
    const cancel = useCancelSubscription(projectId);
    const [atPeriodEnd, setAtPeriodEnd] = useState(true);

    function confirm() {
        cancel.mutate(
            { subscriptionId: subscription.id, atPeriodEnd },
            {
                onSuccess: () => {
                    toast.success(
                        atPeriodEnd
                            ? "Subscription will end with this billing period"
                            : "Subscription cancelled",
                    );
                    onClose();
                },
                onError: (err) => toast.error(err.message),
            },
        );
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Cancel {subscription.planName}</DialogTitle>
                    <DialogDescription>
                        For {customer.name ?? customer.email}. Choose when it ends.
                    </DialogDescription>
                </DialogHeader>

                <div role="radiogroup" aria-label="When to cancel" className="flex flex-col gap-1">
                    {WHEN.map((option) => {
                        const checked = atPeriodEnd === option.atPeriodEnd;
                        return (
                            <button
                                key={String(option.atPeriodEnd)}
                                type="button"
                                role="radio"
                                aria-checked={checked}
                                onClick={() => setAtPeriodEnd(option.atPeriodEnd)}
                                className={cn(
                                    "flex gap-3 rounded-lg p-3 text-left transition-colors duration-150",
                                    checked ? "bg-surface" : "hover:bg-surface",
                                )}
                            >
                                <span
                                    aria-hidden
                                    className={cn(
                                        "mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-muted-foreground transition-shadow",
                                        checked && "ring-foreground",
                                    )}
                                >
                                    <span
                                        className={cn(
                                            "size-2 rounded-full bg-foreground transition-transform duration-150 ease-[var(--ease-out)]",
                                            checked ? "scale-100" : "scale-0",
                                        )}
                                    />
                                </span>
                                <span>
                                    <span className="block font-medium">{option.title}</span>
                                    <span className="block text-[13px] text-muted-foreground">
                                        {option.body}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button variant="secondary" onClick={onClose}>
                        Keep subscription
                    </Button>
                    <Button variant="destructive" onClick={confirm} disabled={cancel.isPending}>
                        {cancel.isPending ? "Cancelling…" : "Cancel subscription"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
