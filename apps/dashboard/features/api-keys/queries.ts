"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiKeysApi } from "./api";

export const apiKeyKeys = {
    list: (projectId: string) => ["projects", projectId, "api-keys"] as const,
};

export function useApiKeys(projectId: string) {
    return useQuery({
        queryKey: apiKeyKeys.list(projectId),
        queryFn: () => apiKeysApi.list(projectId),
    });
}

export function useCreateApiKey(projectId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (name: string) => apiKeysApi.create(projectId, name),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: apiKeyKeys.list(projectId) }),
    });
}
