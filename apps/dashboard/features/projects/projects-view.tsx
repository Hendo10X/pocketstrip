"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/field";
import { Notice, PageHeader } from "@/components/page";
import { parseForm, type FieldErrors } from "@/lib/forms";
import { useCreateProject, useProjects } from "./queries";

const projectForm = z.object({
    name: z.string().trim().min(1, "Give the project a name"),
});

function CreateProjectDialog({ onClose }: { onClose: () => void }) {
    const router = useRouter();
    const createProject = useCreateProject();
    const [errors, setErrors] = useState<FieldErrors>({});

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, projectForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        createProject.mutate(parsed.data.name, {
            onSuccess: (project) => router.push(`/dashboard/${project.slug}`),
            onError: (err) => toast.error(err.message),
        });
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New project</DialogTitle>
                    <DialogDescription>
                        One project per product. Each has its own plans, customers and keys.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                    <Field id="project-name" label="Name" error={errors.name}>
                        <Input
                            id="project-name"
                            name="name"
                            placeholder="Acme"
                            aria-invalid={!!errors.name}
                            autoFocus
                        />
                    </Field>
                    <Button type="submit" className="mt-2" disabled={createProject.isPending}>
                        {createProject.isPending ? "Creating project…" : "Create project"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export function ProjectsView() {
    const projects = useProjects();
    const [creating, setCreating] = useState(false);
    const newProject = <Button onClick={() => setCreating(true)}>New project</Button>;

    return (
        <>
            <PageHeader
                title="Projects"
                description="Each project is a separate billing setup with its own plans, customers and keys."
                action={projects.data?.length ? newProject : undefined}
            />

            {projects.isPending ? (
                <Skeleton className="h-32" />
            ) : projects.isError ? (
                <Notice title="Projects didn't load" body={projects.error.message} />
            ) : projects.data.length === 0 ? (
                <Notice
                    title="Start with a project"
                    body="Create one for the product you want to charge for. It takes a few seconds."
                    action={newProject}
                />
            ) : (
                <ul className="-mx-3 flex flex-col">
                    {projects.data.map(({ project, role }) => (
                        <li key={project.id}>
                            <Link
                                href={`/dashboard/${project.slug}`}
                                className="group flex items-center gap-4 rounded-lg px-3 py-3 transition-colors duration-150 hover:bg-surface"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium">{project.name}</p>
                                    <p className="truncate text-[13px] text-muted-foreground">
                                        {role === "owner" ? "You own this project" : `You're ${role === "admin" ? "an admin" : "a viewer"}`}
                                    </p>
                                </div>
                                <HugeiconsIcon
                                    icon={ArrowRight01Icon}
                                    size={18}
                                    className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:text-foreground"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {creating && <CreateProjectDialog onClose={() => setCreating(false)} />}
        </>
    );
}
