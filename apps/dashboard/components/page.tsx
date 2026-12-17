import { cn } from "@/lib/utils";

/*
 * Page building blocks, matching the landing page: a centred serif title
 * with its lead and action beneath, then left-aligned content. Sizes: 36px
 * page titles, 22px section titles, 28px key numbers, 14px body, 13px detail. Hierarchy beyond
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
        <header className="mb-12 flex flex-col items-center text-center">
            <h1 className="max-w-full text-[30px] leading-[1.2] break-words sm:text-[36px]">
                {title}
            </h1>
            {description && (
                <p className="mt-3 max-w-[34rem] text-balance text-muted-foreground">
                    {description}
                </p>
            )}
            {action && <div className="mt-6">{action}</div>}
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
            <div className="mb-4 flex items-baseline justify-between gap-4">
                <h2 className="text-[22px] leading-[1.3]">{title}</h2>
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
