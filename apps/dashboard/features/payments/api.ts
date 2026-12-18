import { z } from "zod";
import { request } from "@/lib/http";
import { invoiceStatus } from "@/features/billing/status";

export const invoiceSchema = z.object({
    id: z.string(),
    amount: z.number().int(),
    currency: z.string(),
    status: invoiceStatus,
    paidAt: z.string().nullable(),
    createdAt: z.string(),
    customerEmail: z.string(),
    customerName: z.string().nullable(),
});
export type Invoice = z.infer<typeof invoiceSchema>;

export const paymentsApi = {
    list: (projectId: string) =>
        request(
            `/projects/${projectId}/invoices`,
            z.object({ invoices: z.array(invoiceSchema) }),
        ).then((r) => r.invoices),
};
