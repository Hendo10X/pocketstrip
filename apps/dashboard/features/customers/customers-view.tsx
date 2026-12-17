"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { List, ListRow, Notice, PageHeader, RowTitle } from "@/components/page";
import { formatDate } from "@/lib/format";
import { isLive } from "@/features/billing/status";
import { StatusText } from "@/features/billing/status-text";
import { useCurrentProject } from "@/features/projects/current-project";
import type { Customer, LatestSubscription } from "./api";
import { useCustomers, usePortalLink } from "./queries";
import { AddCustomerDialog } from "./add-customer-dialog";
import { CheckoutDialog } from "./checkout-dialog";
import { CancelDialog } from "./cancel-dialog";

/** At most one dialog is open, and each carries exactly what it needs. */
type OpenDialog =
    | { kind: "none" }
    | { kind: "add" }
    | { kind: "checkout"; customer: Customer }
    | { kind: "cancel"; customer: Customer; subscription: LatestSubscription };

function renewalLine(sub: LatestSubscription) {
    if (!isLive(sub.status)) return sub.planName;
    if (sub.status === "past_due") return `${sub.planName}, payment overdue`;
    return sub.cancelAt
        ? `${sub.planName}, ends ${formatDate(sub.cancelAt)}`
        : `${sub.planName}, renews ${formatDate(sub.currentPeriodEnd)}`;
}

export function CustomersView() {
    const { project, canManage } = useCurrentProject();
    const customers = useCustomers(project.id);
    const portalLink = usePortalLink(project.id);
    const [dialog, setDialog] = useState<OpenDialog>({ kind: "none" });
    const close = () => setDialog({ kind: "none" });

    function copyPortalLink(customerId: string) {
        portalLink.mutate(customerId, {
            onSuccess: async (url) => {
                await navigator.clipboard.writeText(url);
                toast.success("Portal link copied. It works once, for 15 minutes.");
            },
            onError: (err) => toast.error(err.message),
        });
    }

    const addCustomer = canManage && (
        <Button onClick={() => setDialog({ kind: "add" })}>New customer</Button>
    );

    return (
        <>
            <PageHeader
                title="Customers"
                description="The people who pay you. Start a test checkout to see the whole flow end to end."
                action={customers.data?.length ? addCustomer : undefined}
            />

            {customers.isPending ? (
                <Skeleton className="h-40" />
            ) : customers.isError ? (
                <Notice title="Customers didn't load" body={customers.error.message} />
            ) : customers.data.length === 0 ? (
                <Notice
                    title="No customers yet"
                    body="Add one here to try a checkout, or create them from your app with the SDK."
                    action={addCustomer}
                />
            ) : (
                <List>
                    {customers.data.map((customer) => {
                        const sub = customer.subscription;
                        const live = sub !== null && isLive(sub.status);
                        return (
                            <ListRow key={customer.id}>
                                <RowTitle
                                    title={customer.name ?? customer.email}
                                    detail={customer.name ? customer.email : undefined}
                                />
                                <div className="w-full min-w-0 sm:w-56">
                                    {sub ? (
                                        <>
                                            <StatusText status={sub.status} />
                                            <p className="truncate text-[13px] text-muted-foreground">
                                                {renewalLine(sub)}
                                            </p>
                                        </>
                                    ) : (
                                        <p className="text-[13px] text-muted-foreground">
                                            No subscription
                                        </p>
                                    )}
                                </div>
                                {canManage && (
                                    <div className="-ml-3 flex gap-1 sm:ml-0 sm:w-44 sm:justify-end">
                                        {!live && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    setDialog({ kind: "checkout", customer })
                                                }
                                            >
                                                Checkout
                                            </Button>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            disabled={portalLink.isPending}
                                            onClick={() => copyPortalLink(customer.id)}
                                        >
                                            Portal link
                                        </Button>
                                        {live && !sub.cancelAt && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    setDialog({
                                                        kind: "cancel",
                                                        customer,
                                                        subscription: sub,
                                                    })
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </ListRow>
                        );
                    })}
                </List>
            )}

            {dialog.kind === "add" && (
                <AddCustomerDialog projectId={project.id} onClose={close} />
            )}
            {dialog.kind === "checkout" && (
                <CheckoutDialog
                    projectId={project.id}
                    slug={project.slug}
                    customer={dialog.customer}
                    onClose={close}
                />
            )}
            {dialog.kind === "cancel" && (
                <CancelDialog
                    projectId={project.id}
                    customer={dialog.customer}
                    subscription={dialog.subscription}
                    onClose={close}
                />
            )}
        </>
    );
}
