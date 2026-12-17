"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { LayoutGroup, motion, MotionConfig } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Account } from "@/features/auth/account";
import { useProjectBySlug } from "@/features/projects/queries";

const PROJECT_PAGES = [
    { label: "Overview", path: "" },
    { label: "Plans", path: "/plans" },
    { label: "Customers", path: "/customers" },
    { label: "Payments", path: "/payments" },
    { label: "Developers", path: "/developers" },
    { label: "Settings", path: "/settings" },
] as const;

function NavLink({
    href,
    active,
    children,
    onNavigate,
}: {
    href: string;
    active: boolean;
    children: React.ReactNode;
    onNavigate?: () => void;
}) {
    return (
        <Link
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
                "relative flex h-9 items-center rounded-md px-3 transition-colors duration-150 md:h-8",
                active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
        >
            {active && (
                <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-md bg-surface"
                    transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
            )}
            <span className="relative">{children}</span>
        </Link>
    );
}

function Nav({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const { slug } = useParams<{ slug?: string }>();
    const project = useProjectBySlug(slug);
    const base = `/dashboard/${slug}`;

    return (
        <nav className="flex flex-col gap-0.5">
            {slug && (
                <>
                    <p className="mb-2 truncate px-3 text-[13px] text-muted-foreground">
                        {project.data?.project.name ?? " "}
                    </p>
                    {PROJECT_PAGES.map((page) => {
                        const href = base + page.path;
                        const active = page.path
                            ? pathname.startsWith(href)
                            : pathname === href;
                        return (
                            <NavLink key={page.label} href={href} active={active} onNavigate={onNavigate}>
                                {page.label}
                            </NavLink>
                        );
                    })}
                    <div className="h-6" />
                </>
            )}
            <NavLink href="/dashboard" active={pathname === "/dashboard"} onNavigate={onNavigate}>
                All projects
            </NavLink>
        </nav>
    );
}

/**
 * Desktop: a quiet text sidebar and one content column. Mobile: a top bar
 * whose menu opens the same navigation in a sheet.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <MotionConfig reducedMotion="user">
            <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col px-5 py-6 md:flex">
                <div className="px-3">
                    <Logo href="/dashboard" />
                </div>
                <div className="mt-10 flex-1 overflow-y-auto">
                    <LayoutGroup id="sidebar">
                        <Nav />
                    </LayoutGroup>
                </div>
                <div className="px-3">
                    <Account />
                </div>
            </aside>

            <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-background px-4 md:hidden">
                <Logo href="/dashboard" />
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                    className="-mr-2 flex size-10 items-center justify-center rounded-md transition-[scale] active:scale-[0.94]"
                >
                    <HugeiconsIcon icon={Menu01Icon} size={20} />
                </button>
            </header>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetContent className="px-3 py-5">
                    <SheetTitle>Menu</SheetTitle>
                    <div className="px-3">
                        <Logo href="/dashboard" />
                    </div>
                    <div className="mt-8 flex-1 overflow-y-auto">
                        <LayoutGroup id="sheet">
                            <Nav onNavigate={() => setMenuOpen(false)} />
                        </LayoutGroup>
                    </div>
                    <div className="px-3">
                        <Account />
                    </div>
                </SheetContent>
            </Sheet>

            <main className="px-4 pt-6 pb-16 md:pt-14 md:pr-10 md:pl-[calc(15rem+2rem)]">
                <div className="mx-auto w-full max-w-3xl md:mx-0">{children}</div>
            </main>
        </MotionConfig>
    );
}
