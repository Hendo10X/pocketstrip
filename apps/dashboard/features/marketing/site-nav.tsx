"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const SECTIONS = [
    { id: "revenue", label: "Revenue" },
    { id: "lifecycle", label: "Lifecycle" },
    { id: "access", label: "Access" },
    { id: "webhooks", label: "Webhooks" },
    { id: "faq", label: "Questions" },
] as const;

const linkClass = "text-muted-foreground transition-colors duration-150 hover:text-foreground";

/** A sticky top bar: logo, section links in the middle, account actions on the right. */
export function SiteNav() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 bg-background">
            <div className="mx-auto grid h-16 max-w-5xl grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
                <Logo />

                <nav className="hidden items-center gap-6 md:flex">
                    {SECTIONS.map((section) => (
                        <a key={section.id} href={`#${section.id}`} className={linkClass}>
                            {section.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center justify-end gap-1">
                    <Link
                        href="/sign-in"
                        className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            "hidden sm:inline-flex",
                        )}
                    >
                        Sign in
                    </Link>
                    <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
                        Get started
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                        className="-mr-2 flex size-10 items-center justify-center rounded-md transition-[scale] active:scale-[0.94] md:hidden"
                    >
                        <HugeiconsIcon icon={Menu01Icon} size={20} />
                    </button>
                </div>
            </div>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent className="px-6 py-6">
                    <SheetTitle>Menu</SheetTitle>
                    <Logo />
                    <nav className="mt-10 flex flex-col">
                        {SECTIONS.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                onClick={() => setOpen(false)}
                                className={`py-2 ${linkClass}`}
                            >
                                {section.label}
                            </a>
                        ))}
                        <Link href="/sign-in" className={`mt-6 py-2 ${linkClass}`}>
                            Sign in
                        </Link>
                    </nav>
                </SheetContent>
            </Sheet>
        </header>
    );
}
