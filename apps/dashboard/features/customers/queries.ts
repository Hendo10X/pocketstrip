"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { customersApi, subscriptionsApi, type CustomerInput } from "./api";

export const customerKeys = {
    list: (projectId: string) => ["projects", projectId, "customers"] as const,
};

export function useCustomers(projectId: string) {
    return useQuery({
        queryKey: customerKeys.list(projectId),
        queryFn: () => customersApi.list(projectId),
    });
}

function useRefreshCustomers(projectId: string) {
    const queryClient = useQueryClient();
    return () => queryClient.invalidateQueries({ queryKey: customerKeys.list(projectId) });
}

export function useCreateCustomer(projectId: string) {
    const refresh = useRefreshCustomers(projectId);
    return useMutation({
        mutationFn: (input: CustomerInput) => customersApi.create(projectId, input),
        onSuccess: refresh,
    });
}

export function usePortalLink(projectId: string) {
    return useMutation({
        mutationFn: (customerId: string) => customersApi.portalLink(projectId, customerId),
    });
}

export function useCheckout(projectId: string) {
    return useMutation({
        mutationFn: (input: { customerId: string; planId: string }) =>
            subscriptionsApi.checkout(projectId, input),
    });
}

export function useCancelSubscription(projectId: string) {
    const refresh = useRefreshCustomers(projectId);
    return useMutation({
        mutationFn: (input: { subscriptionId: string; atPeriodEnd: boolean }) =>
            subscriptionsApi.cancel(projectId, input.subscriptionId, input.atPeriodEnd),
        onSuccess: refresh,
    });
}
