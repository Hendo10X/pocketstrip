import type { Metadata } from "next";
import Link from "next/link";
import { AuthLayout } from "@/features/auth/auth-layout";
import { SignInForm } from "@/features/auth/sign-in-form";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to manage your plans, customers and payments."
            footer={
                <>
                    New to PocketStrip?{" "}
                    <Link href="/sign-up" className="text-foreground underline underline-offset-4">
                        Create an account
                    </Link>
                </>
            }
        >
            <SignInForm />
        </AuthLayout>
    );
}
