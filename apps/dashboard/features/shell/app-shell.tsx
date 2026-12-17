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
import { Account, AccountCompact } from "@/features/auth/account";
import { useProjectBySlug } from "@/features/projects/queries";

const PROJECT_PAGES = [
    { label: "Overview", path: "" },
    { label: "Plans", path: "/plans" },
    { label: "Customers", path: "/customers" },
    { label: "Payments", path: "/payments" },
    { label: "Developers", path: "/developers" },
    { label: "Settings", path: "/settings" },
] as const;

/** The project's pages, with whether each is the one being viewed. */
function useProjectPages() {
    const pathname = usePathname();
    const { slug } = useParams<{ slug?: string }>();
    if (!slug) return [];
    const base = `/dashboard/${slug}`;
    return PROJECT_PAGES.map((page) => {
        const href = base + page.path;
        return {
            label: page.label,
            href,
            active: page.path ? pathname.startsWith(href) : pathname === href,
        };
    });
}

function Tab({
    href,
    active,
    children,
    onNavigate,
    className,
}: {
    href: string;
    active: boolean;
    children: React.ReactNode;
    onNavigate?: () => void;
    className?: string;
}) {
    return (
        <Link
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
                "relative flex h-8 items-center rounded-md px-3 transition-colors duration-150",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                className,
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

/** "PocketStrip / Project name": the second part returns to the project list. */
function ProjectTitle() {
    const { slug } = useParams<{ slug?: string }>();
    const project = useProjectBySlug(slug);

    return (
        <div className="flex min-w-0 items-center gap-2">
            <Logo href="/dashboard" />
            {slug && (
                <>
                    <span aria-hidden className="text-muted-foreground">
                        /
                    </span>
                    <Link
                        href="/dashboard"
                        title="All projects"
                        className="truncate text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {project.data?.project.name ?? ""}
                    </Link>
                </>
            )}
        </div>
    );
}

/**
 * The same frame as the landing page: a sticky top bar with the project's
 * pages in the middle, and one centred column of content beneath it.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const pages = useProjectPages();

    return (
        <MotionConfig reducedMotion="user">
            <header className="sticky top-0 z-40 bg-background">
                <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
                    <ProjectTitle />

                    <nav className="hidden lg:block">
                        <LayoutGroup id="topbar">
                            <ul className="flex items-center gap-0.5">
                                {pages.map((page) => (
                                    <li key={page.label}>
                                        <Tab href={page.href} active={page.active}>
                                            {page.label}
                                        </Tab>
                                    </li>
                                ))}
                            </ul>
                        </LayoutGroup>
                    </nav>

                    <div className="flex items-center justify-end">
                        <div className="hidden lg:block">
                            <AccountCompact />
                        </div>
                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open menu"
                            className="-mr-2 flex size-10 items-center justify-center rounded-md transition-[scale] active:scale-[0.94] lg:hidden"
                        >
                            <HugeiconsIcon icon={Menu01Icon} size={20} />
                        </button>
                    </div>
                </div>
            </header>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetContent className="px-3 py-5">
                    <SheetTitle>Menu</SheetTitle>
                    <div className="px-3">
                        <Logo href="/dashboard" />
                    </div>
                    <nav className="mt-8 flex-1 overflow-y-auto">
                        <LayoutGroup id="sheet">
                            <ul className="flex flex-col gap-0.5">
                                {pages.map((page) => (
                                    <li key={page.label}>
                                        <Tab
                                            href={page.href}
                                            active={page.active}
                                            onNavigate={() => setMenuOpen(false)}
                                            className="h-10"
                                        >
                                            {page.label}
                                        </Tab>
                                    </li>
                                ))}
                                <li className={pages.length ? "mt-6" : ""}>
                                    <Tab
                                        href="/dashboard"
                                        active={pages.length === 0}
                                        onNavigate={() => setMenuOpen(false)}
                                        className="h-10"
                                    >
                                        All projects
                                    </Tab>
                                </li>
                            </ul>
                        </LayoutGroup>
                    </nav>
                    <div className="px-3">
                        <Account />
                    </div>
                </SheetContent>
            </Sheet>

            <main className="px-5 pt-10 pb-20 sm:px-8 sm:pt-16">
                <div className="mx-auto w-full max-w-3xl">{children}</div>
            </main>
        </MotionConfig>
    );
}
