import { z } from "zod";
import { request } from "@/lib/http";

const analyticsSchema = z.object({
    mrr: z.number(),
    currency: z.string(),
    activeSubscriptions: z.number(),
    trialingSubscriptions: z.number(),
    totalCustomers: z.number(),
    newSubscriptionsThisPeriod: z.number(),
});
export type Analytics = z.infer<typeof analyticsSchema>;

export const analyticsApi = {
    get: (projectId: string) =>
        request(`/projects/${projectId}/analytics`, analyticsSchema),
};
