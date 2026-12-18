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
import { parseForm, type FieldErrors } from "@/lib/forms";
import { customerForm } from "./api";
import { useCreateCustomer } from "./queries";

export function AddCustomerDialog({
    projectId,
    onClose,
}: {
    projectId: string;
    onClose: () => void;
}) {
    const createCustomer = useCreateCustomer(projectId);
    const [errors, setErrors] = useState<FieldErrors>({});

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, customerForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        createCustomer.mutate(parsed.data, {
            onSuccess: () => {
                toast.success("Customer added");
                onClose();
            },
            onError: (err) => toast.error(err.message),
        });
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New customer</DialogTitle>
                    <DialogDescription>
                        You can also create customers from your app with the SDK.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                    <Field id="customer-email" label="Email" error={errors.email}>
                        <Input
                            id="customer-email"
                            name="email"
                            type="email"
                            autoComplete="off"
                            placeholder="ada@example.com"
                            aria-invalid={!!errors.email}
                            autoFocus
                        />
                    </Field>
                    <Field id="customer-name" label="Name" optional>
                        <Input id="customer-name" name="name" placeholder="Ada Lovelace" />
                    </Field>
                    <Button type="submit" className="mt-2" disabled={createCustomer.isPending}>
                        {createCustomer.isPending ? "Adding customer…" : "Add customer"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
