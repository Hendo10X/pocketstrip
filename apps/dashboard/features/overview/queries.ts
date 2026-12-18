"use client";

import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "./api";

export const analyticsKeys = {
    summary: (projectId: string) => ["projects", projectId, "analytics"] as const,
};

export function useAnalytics(projectId: string) {
    return useQuery({
        queryKey: analyticsKeys.summary(projectId),
        queryFn: () => analyticsApi.get(projectId),
    });
}
