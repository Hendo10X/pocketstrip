"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "./api";

export const projectKeys = {
    list: ["projects", "list"] as const,
    bySlug: (slug: string) => ["projects", "by-slug", slug] as const,
};

export function useProjects() {
    return useQuery({ queryKey: projectKeys.list, queryFn: projectsApi.list });
}

export function useProjectBySlug(slug: string | undefined) {
    return useQuery({
        queryKey: projectKeys.bySlug(slug ?? ""),
        queryFn: () => projectsApi.bySlug(slug ?? ""),
        enabled: !!slug,
        retry: false,
    });
}

export function useCreateProject() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: projectsApi.create,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: projectKeys.list }),
    });
}
