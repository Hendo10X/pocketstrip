"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { providersApi, type ConnectInput, type ProviderName } from "./api";

export const providerKeys = {
    list: (projectId: string) => ["projects", projectId, "providers"] as const,
};

export function useProviders(projectId: string) {
    return useQuery({
        queryKey: providerKeys.list(projectId),
        queryFn: () => providersApi.list(projectId),
    });
}

function useRefreshProviders(projectId: string) {
    const queryClient = useQueryClient();
    return () => queryClient.invalidateQueries({ queryKey: providerKeys.list(projectId) });
}

export function useConnectProvider(projectId: string) {
    const refresh = useRefreshProviders(projectId);
    return useMutation({
        mutationFn: (input: { provider: ProviderName } & ConnectInput) => {
            const { provider, ...rest } = input;
            return providersApi.connect(projectId, provider, rest);
        },
        onSuccess: refresh,
    });
}

export function useDisconnectProvider(projectId: string) {
    const refresh = useRefreshProviders(projectId);
    return useMutation({
        mutationFn: (provider: ProviderName) => providersApi.disconnect(projectId, provider),
        onSuccess: refresh,
    });
}
