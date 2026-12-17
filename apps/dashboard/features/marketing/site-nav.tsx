"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

export const SECTIONS = [
    { id: "revenue", label: "Revenue" },
    { id: "renewals", label: "Renewals" },
    { id: "access", label: "Access checks" },
    { id: "webhooks", label: "Webhooks" },
    { id: "providers", label: "Providers" },
] as const;

function Links({ onNavigate }: { onNavigate?: () => void }) {
    return (
        <div className="flex flex-1 flex-col">
            <nav className="flex flex-col">
                {SECTIONS.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        onClick={onNavigate}
                        className="py-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    >
                        {section.label}
                    </a>
                ))}
            </nav>
            <div className="mt-8 flex flex-col">
                <Link
                    href="/sign-in"
                    className="py-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground"
                >
                    Sign in
                </Link>
                <Link
                    href="/sign-up"
                    className="py-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground"
                >
                    Create an account
                </Link>
            </div>
            <p className="mt-auto flex items-center gap-2 text-[13px] text-muted-foreground">
                <span aria-hidden className="size-2 rounded-full bg-sky" />
                Stripe and Paystack
            </p>
        </div>
    );
}

/** Desktop: a quiet sticky sidebar. Mobile: a top bar whose menu opens a sheet. */
export function SiteNav() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <aside className="fixed inset-y-0 left-0 hidden w-56 flex-col px-8 py-7 lg:flex">
                <Logo />
                <div className="mt-12 flex flex-1 flex-col">
                    <Links />
                </div>
            </aside>

            <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-background px-5 lg:hidden">
                <Logo />
                <div className="flex items-center gap-1">
                    <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
                        Get started
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                        className="-mr-2 flex size-10 items-center justify-center rounded-md transition-[scale] active:scale-[0.94]"
                    >
                        <HugeiconsIcon icon={Menu01Icon} size={20} />
                    </button>
                </div>
            </header>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent className="px-6 py-6">
                    <SheetTitle>Menu</SheetTitle>
                    <Logo />
                    <div className="mt-10 flex flex-1 flex-col">
                        <Links onNavigate={() => setOpen(false)} />
                    </div>
                </SheetContent>
            </Sheet>
        </>
    );
}
