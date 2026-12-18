import { formatDate, formatMoney } from "@/lib/format";
import { Notice } from "@/components/page";
import { StatusText } from "@/features/billing/status-text";
import type { Portal } from "./api";

export function PortalView({ portal }: { portal: Portal }) {
    return (
        <>
            <h1 className="text-[28px] leading-[1.2]">Your subscription</h1>
            <p className="mt-2 break-words text-muted-foreground">{portal.customer.email}</p>

            <div className="mt-8 flex flex-col gap-2">
                {portal.subscriptions.length === 0 ? (
                    <Notice
                        title="No subscriptions"
                        body="There's nothing billing on this account right now."
                    />
                ) : (
                    portal.subscriptions.map((sub) => (
                        <div key={sub.id} className="rounded-xl bg-surface p-5">
                            <div className="flex items-baseline justify-between gap-4">
                                <p className="min-w-0 truncate font-medium">{sub.planName}</p>
                                <StatusText status={sub.status} />
                            </div>
                            <p className="mt-1 text-muted-foreground tabular-nums">
                                {formatMoney(sub.price, sub.currency)} a {sub.billingInterval}
                            </p>
                            <p className="mt-4 text-[13px] text-muted-foreground">
                                {sub.cancelAt
                                    ? `Ends on ${formatDate(sub.cancelAt)}`
                                    : `Renews on ${formatDate(sub.currentPeriodEnd)}`}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </>
    );
}
