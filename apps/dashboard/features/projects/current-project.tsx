"use client";

import { createContext, useContext } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Notice } from "@/components/page";
import { ApiError } from "@/lib/http";
import { canManage, type Project, type Role } from "./api";
import { useProjectBySlug } from "./queries";

type CurrentProject = { project: Project; role: Role; canManage: boolean };

const Context = createContext<CurrentProject | null>(null);

/**
 * Loads the project named in the URL once, and only renders its pages when it
 * exists. Pages below read it with `useCurrentProject()` and never see a
 * half-loaded project.
 */
export function CurrentProjectProvider({
    slug,
    children,
}: {
    slug: string;
    children: React.ReactNode;
}) {
    const { data, isPending, error } = useProjectBySlug(slug);

    if (isPending) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-9 w-48" />
                <Skeleton className="h-40" />
            </div>
        );
    }

    if (error) {
        const missing =
            error instanceof ApiError && (error.status === 404 || error.status === 403);
        return missing ? (
            <Notice
                title="Project not found"
                body="It may have been deleted, or your account doesn't have access to it."
            />
        ) : (
            <Notice title="This project didn't load" body={error.message} />
        );
    }

    return (
        <Context value={{ ...data, canManage: canManage(data.role) }}>
            {children}
        </Context>
    );
}

export function useCurrentProject() {
    const value = useContext(Context);
    if (!value) {
        throw new Error("useCurrentProject must be used inside CurrentProjectProvider");
    }
    return value;
}
