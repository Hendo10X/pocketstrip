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
import { connectForm, PROVIDERS, STRIPE_EVENTS, type ProviderName } from "./api";
import { useConnectProvider } from "./queries";

export function ConnectDialog({
    projectId,
    provider,
    webhookUrl,
    offerDefault,
    onClose,
}: {
    projectId: string;
    provider: ProviderName;
    webhookUrl: string;
    /** Whether "use as default" applies — not for the only or current default. */
    offerDefault: boolean;
    onClose: () => void;
}) {
    const connect = useConnectProvider(projectId);
    const [errors, setErrors] = useState<FieldErrors>({});
    const { name } = PROVIDERS[provider];

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, connectForm(provider));
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        connect.mutate(
            { provider, ...parsed.data },
            {
                onSuccess: () => {
                    toast.success(`${name} connected`);
                    onClose();
                },
                onError: (err) => toast.error(err.message),
            },
        );
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Connect {name}</DialogTitle>
                    <DialogDescription>
                        We check the keys with {name}, then encrypt them before storing.
                        Use test keys while you try things out.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                    <Field id="secret-key" label="Secret key" error={errors.secretKey}>
                        <Input
                            id="secret-key"
                            name="secretKey"
                            type="password"
                            autoComplete="off"
                            placeholder="sk_test_…"
                            className="font-mono"
                            aria-invalid={!!errors.secretKey}
                            autoFocus
                        />
                    </Field>

                    {provider === "stripe" && (
                        <Field
                            id="webhook-secret"
                            label="Webhook signing secret"
                            error={errors.webhookSecret}
                            hint="Testing locally? Run stripe listen --forward-to localhost:4000/webhooks/stripe and paste the secret it prints."
                        >
                            <Input
                                id="webhook-secret"
                                name="webhookSecret"
                                type="password"
                                autoComplete="off"
                                placeholder="whsec_…"
                                className="font-mono"
                                aria-invalid={!!errors.webhookSecret}
                            />
                        </Field>
                    )}

                    <div className="flex flex-col gap-2">
                        <p className="text-[13px] font-medium">Webhook endpoint</p>
                        <CopyField value={webhookUrl} label="Webhook URL" />
                        {provider === "stripe" && (
                            <p className="text-[13px] text-muted-foreground">
                                In production, add it in Stripe under Developers, Webhooks,
                                and send {STRIPE_EVENTS.join(", ")}.
                            </p>
                        )}
                    </div>

                    {offerDefault && (
                        <label className="flex items-center gap-2.5">
                            <input
                                type="checkbox"
                                name="isDefault"
                                className="size-4 accent-[var(--foreground)]"
                            />
                            Use {name} for new checkouts
                        </label>
                    )}

                    <Button type="submit" className="mt-2" disabled={connect.isPending}>
                        {connect.isPending ? `Checking with ${name}…` : "Check and connect"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
