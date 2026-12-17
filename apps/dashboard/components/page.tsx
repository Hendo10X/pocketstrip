import { cn } from "@/lib/utils";

/*
 * Page building blocks. The type scale has three sizes: 28px serif titles
 * (and key numbers), 14px body, 13px for supporting detail. Hierarchy beyond
 * that comes from weight, colour and space — never from borders or dividers.
 */

export function PageHeader({
    title,
    description,
    action,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
}) {
    return (
        <header className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div className="min-w-0 max-w-[56ch]">
                <h1 className="text-[28px] leading-[1.2] break-words">{title}</h1>
                {description && (
                    <p className="mt-2 text-muted-foreground">{description}</p>
                )}
            </div>
            {action}
        </header>
    );
}

export function Section({
    title,
    aside,
    children,
    className,
}: {
    title: string;
    aside?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section className={cn("mt-12 first:mt-0", className)}>
            <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 className="font-sans font-medium">{title}</h2>
                {aside}
            </div>
            {children}
        </section>
    );
}

/** Empty, error and not-found states: a quiet block on the surface tone. */
export function Notice({
    title,
    body,
    action,
}: {
    title: string;
    body: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="rounded-xl bg-surface px-6 py-10 text-center sm:px-10">
            <p className="font-medium">{title}</p>
            <p className="mx-auto mt-1 max-w-[44ch] text-muted-foreground">{body}</p>
            {action && <div className="mt-5 flex justify-center">{action}</div>}
        </div>
    );
}

/** Rows separated by space; the hover surface shows where one row ends. */
export function List({ children }: { children: React.ReactNode }) {
    return <ul className="-mx-3 flex flex-col">{children}</ul>;
}

export function ListRow({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <li
            className={cn(
                "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 rounded-lg px-3 py-3 transition-colors duration-150 hover:bg-surface",
                className,
            )}
        >
            {children}
        </li>
    );
}

/** Primary and secondary text for the left side of a row. */
export function RowTitle({ title, detail }: { title: string; detail?: string }) {
    return (
        <div className="min-w-0 flex-1">
            <p className="font-medium [overflow-wrap:anywhere] sm:truncate">{title}</p>
            {detail && (
                <p className="text-[13px] text-muted-foreground [overflow-wrap:anywhere] sm:truncate">
                    {detail}
                </p>
            )}
        </div>
    );
}
