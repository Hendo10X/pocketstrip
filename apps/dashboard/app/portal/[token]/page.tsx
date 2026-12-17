import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { ApiError } from "@/lib/http";
import { portalApi } from "@/features/portal/api";
import { PortalView } from "@/features/portal/portal-view";

export const metadata: Metadata = { title: "Billing", robots: { index: false } };

export default async function PortalPage({ params }: PageProps<"/portal/[token]">) {
    const { token } = await params;
    const portal = await portalApi.get(token).catch((err: unknown) => {
        if (err instanceof ApiError) return err;
        throw err;
    });

    return (
        <div className="flex min-h-dvh flex-col px-5 py-6 sm:px-8">
            <Logo />
            <main className="mx-auto w-full max-w-md flex-1 py-16">
                {portal instanceof ApiError ? (
                    <>
                        <h1 className="text-[28px] leading-[1.2]">This link has expired</h1>
                        <p className="mt-2 text-muted-foreground">
                            Portal links work once and only for 15 minutes. Ask for a new
                            one from the app you subscribed in.
                        </p>
                    </>
                ) : (
                    <PortalView portal={portal} />
                )}
            </main>
        </div>
    );
}
