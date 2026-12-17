"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/field";
import { parseForm, type FieldErrors } from "@/lib/forms";
import { authClient } from "./client";
import { PasswordField } from "./password-field";

const signUpForm = z.object({
    name: z.string().trim().min(1, "Tell us what to call you"),
    email: z.string().trim().email("Enter a valid email address"),
    password: z.string().min(8, "Use at least 8 characters"),
});

export function SignUpForm() {
    const router = useRouter();
    const [errors, setErrors] = useState<FieldErrors>({});
    const [pending, setPending] = useState(false);

    async function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, signUpForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        setPending(true);
        const { error } = await authClient.signUp.email(parsed.data);
        setPending(false);

        if (error) {
            toast.error(error.message ?? "We couldn't create that account");
            return;
        }
        toast.success("Account created. Sign in to continue.");
        router.push("/sign-in");
    }

    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field id="name" label="Name" error={errors.name}>
                <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    autoFocus
                />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                />
            </Field>
            <Field
                id="password"
                label="Password"
                error={errors.password}
                hint="At least 8 characters."
            >
                <PasswordField id="password" autoComplete="new-password" invalid={!!errors.password} />
            </Field>
            <Button type="submit" size="lg" className="mt-2" disabled={pending}>
                {pending ? "Creating account…" : "Create account"}
            </Button>
        </form>
    );
}
