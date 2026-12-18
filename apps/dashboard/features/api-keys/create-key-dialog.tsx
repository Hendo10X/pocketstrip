"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/field";
import { CopyField } from "@/components/copy-field";
import { parseForm, type FieldErrors } from "@/lib/forms";
import { apiKeyForm } from "./api";
import { useCreateApiKey } from "./queries";

/** Naming the key, then showing it exactly once. */
type Step = { kind: "naming" } | { kind: "created"; key: string };

export function CreateKeyDialog({
    projectId,
    onClose,
}: {
    projectId: string;
    onClose: () => void;
}) {
    const createKey = useCreateApiKey(projectId);
    const [step, setStep] = useState<Step>({ kind: "naming" });
    const [errors, setErrors] = useState<FieldErrors>({});

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, apiKeyForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        createKey.mutate(parsed.data.name, {
            onSuccess: (key) => setStep({ kind: "created", key }),
            onError: (err) => toast.error(err.message),
        });
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                {step.kind === "naming" ? (
                    <>
                        <DialogHeader>
                            <DialogTitle>New API key</DialogTitle>
                            <DialogDescription>
                                Your server uses it to call PocketStrip with the SDK.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                            <Field id="key-name" label="Name" error={errors.name}>
                                <Input
                                    id="key-name"
                                    name="name"
                                    placeholder="Production server"
                                    aria-invalid={!!errors.name}
                                    autoFocus
                                />
                            </Field>
                            <Button type="submit" className="mt-2" disabled={createKey.isPending}>
                                {createKey.isPending ? "Creating key…" : "Create key"}
                            </Button>
                        </form>
                    </>
                ) : (
                    <>
                        <DialogHeader>
                            <DialogTitle>Copy your key now</DialogTitle>
                            <DialogDescription>
                                This is the only time it&apos;s shown. Keep it in your
                                server&apos;s environment, never in browser code.
                            </DialogDescription>
                        </DialogHeader>
                        <CopyField value={step.key} label="API key" />
                        <Button variant="secondary" onClick={onClose}>
                            Done
                        </Button>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
