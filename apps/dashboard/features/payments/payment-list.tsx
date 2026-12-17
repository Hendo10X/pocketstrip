import { List, ListRow, RowTitle } from "@/components/page";
import { formatDate, formatMoney } from "@/lib/format";
import { StatusText } from "@/features/billing/status-text";
import type { Invoice } from "./api";

/** Payments as rows: who paid and when, the amount, and how it went. */
export function PaymentList({ invoices }: { invoices: Invoice[] }) {
    return (
        <List>
            {invoices.map((invoice) => (
                <ListRow key={invoice.id} className="flex-nowrap">
                    <RowTitle
                        title={invoice.customerName ?? invoice.customerEmail}
                        detail={formatDate(invoice.paidAt ?? invoice.createdAt)}
                    />
                    <div className="shrink-0 text-right">
                        <p className="tabular-nums">
                            {formatMoney(invoice.amount, invoice.currency)}
                        </p>
                        <StatusText status={invoice.status} className="justify-end" />
                    </div>
                </ListRow>
            ))}
        </List>
    );
}
