"use client";

import { useQuery } from "@tanstack/react-query";
import { paymentsApi } from "./api";

export const paymentKeys = {
    list: (projectId: string) => ["projects", projectId, "payments"] as const,
};

export function usePayments(projectId: string) {
    return useQuery({
        queryKey: paymentKeys.list(projectId),
        queryFn: () => paymentsApi.list(projectId),
    });
}
