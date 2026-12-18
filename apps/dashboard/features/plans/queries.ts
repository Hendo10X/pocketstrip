"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { plansApi, type PlanInput } from "./api";

export const planKeys = {
    list: (projectId: string) => ["projects", projectId, "plans"] as const,
};

export function usePlans(projectId: string) {
    return useQuery({
        queryKey: planKeys.list(projectId),
        queryFn: () => plansApi.list(projectId),
    });
}

export function useCreatePlan(projectId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: PlanInput) => plansApi.create(projectId, input),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: planKeys.list(projectId) }),
    });
}
