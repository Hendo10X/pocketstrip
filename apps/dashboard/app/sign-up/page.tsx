import type { Metadata } from "next";
import Link from "next/link";
import { AuthLayout } from "@/features/auth/auth-layout";
import { SignUpForm } from "@/features/auth/sign-up-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
    return (
        <AuthLayout
            title="Start charging for your software"
            subtitle="Create an account, connect Stripe in test mode, and run a checkout in minutes."
            footer={
                <>
                    Already have an account?{" "}
                    <Link href="/sign-in" className="text-foreground underline underline-offset-4">
                        Sign in
                    </Link>
                </>
            }
        >
            <SignUpForm />
        </AuthLayout>
    );
}
