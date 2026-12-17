"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Notice, PageHeader } from "@/components/page";
import { useCurrentProject } from "@/features/projects/current-project";
import { usePayments } from "./queries";
import { PaymentList } from "./payment-list";

export function PaymentsView() {
    const { project } = useCurrentProject();
    const payments = usePayments(project.id);

    return (
        <>
            <PageHeader
                title="Payments"
                description="Every successful and failed charge, recorded from your provider's webhooks."
            />
            {payments.isPending ? (
                <Skeleton className="h-40" />
            ) : payments.isError ? (
                <Notice title="Payments didn't load" body={payments.error.message} />
            ) : payments.data.length === 0 ? (
                <Notice
                    title="No payments yet"
                    body="They appear here once a customer finishes checkout and your provider tells PocketStrip."
                />
            ) : (
                <PaymentList invoices={payments.data} />
            )}
        </>
    );
}
