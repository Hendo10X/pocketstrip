"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/field";
import { parseForm, type FieldErrors } from "@/lib/forms";
import { CURRENCIES } from "./api";
import { planForm } from "./plan-form";
import { useCreatePlan } from "./queries";

export function CreatePlanDialog({
    projectId,
    open,
    onOpenChange,
}: {
    projectId: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const createPlan = useCreatePlan(projectId);
    const [errors, setErrors] = useState<FieldErrors>({});

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, planForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        createPlan.mutate(parsed.data, {
            onSuccess: () => {
                toast.success(`${parsed.data.name} created`);
                onOpenChange(false);
            },
            onError: (err) => toast.error(err.message),
        });
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(next) => {
                setErrors({});
                onOpenChange(next);
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New plan</DialogTitle>
                    <DialogDescription>
                        A price, how often it bills, and what it unlocks.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                    <Field id="plan-name" label="Name" error={errors.name}>
                        <Input
                            id="plan-name"
                            name="name"
                            placeholder="Pro"
                            aria-invalid={!!errors.name}
                            autoFocus
                        />
                    </Field>

                    <div className="grid grid-cols-[1fr_7rem] gap-3">
                        <Field id="plan-price" label="Price" error={errors.price}>
                            <Input
                                id="plan-price"
                                name="price"
                                inputMode="decimal"
                                placeholder="29.00"
                                className="tabular-nums"
                                aria-invalid={!!errors.price}
                            />
                        </Field>
                        <Field id="plan-currency" label="Currency">
                            <NativeSelect id="plan-currency" name="currency" defaultValue="usd">
                                {CURRENCIES.map((c) => (
                                    <option key={c} value={c}>
                                        {c.toUpperCase()}
                                    </option>
                                ))}
                            </NativeSelect>
                        </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Field id="plan-interval" label="Bills every">
                            <NativeSelect
                                id="plan-interval"
                                name="billingInterval"
                                defaultValue="month"
                            >
                                <option value="month">Month</option>
                                <option value="year">Year</option>
                            </NativeSelect>
                        </Field>
                        <Field id="plan-trial" label="Trial days" error={errors.trialDays}>
                            <Input
                                id="plan-trial"
                                name="trialDays"
                                inputMode="numeric"
                                placeholder="0"
                                className="tabular-nums"
                                aria-invalid={!!errors.trialDays}
                            />
                        </Field>
                    </div>

                    <Field
                        id="plan-features"
                        label="Features"
                        optional
                        hint="Separate with commas. Add a colon and a number for a limit."
                    >
                        <Input
                            id="plan-features"
                            name="features"
                            placeholder="reports, seats:5"
                            className="font-mono"
                        />
                    </Field>

                    <Button type="submit" className="mt-2" disabled={createPlan.isPending}>
                        {createPlan.isPending ? "Creating plan…" : "Create plan"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
