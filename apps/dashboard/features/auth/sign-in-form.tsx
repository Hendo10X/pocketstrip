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

const signInForm = z.object({
    email: z.string().trim().email("Enter the email you signed up with"),
    password: z.string().min(1, "Enter your password"),
});

export function SignInForm() {
    const router = useRouter();
    const [errors, setErrors] = useState<FieldErrors>({});
    const [pending, setPending] = useState(false);

    async function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const parsed = parseForm(e.currentTarget, signInForm);
        setErrors(parsed.ok ? {} : parsed.errors);
        if (!parsed.ok) return;

        setPending(true);
        const { error } = await authClient.signIn.email(parsed.data);
        setPending(false);

        if (error) {
            toast.error(error.message ?? "That email and password don't match");
            return;
        }
        router.push("/dashboard");
    }

    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field id="email" label="Email" error={errors.email}>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    autoFocus
                />
            </Field>
            <Field id="password" label="Password" error={errors.password}>
                <PasswordField
                    id="password"
                    autoComplete="current-password"
                    invalid={!!errors.password}
                />
            </Field>
            <Button type="submit" size="lg" className="mt-2" disabled={pending}>
                {pending ? "Signing in…" : "Sign in"}
            </Button>
        </form>
    );
}
