import { Logo } from "@/components/logo";

/** A single short message on its own page, such as after a checkout. */
export function MessagePage({
    title,
    body,
    children,
}: {
    title: string;
    body: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex min-h-dvh flex-col px-5 py-6 sm:px-8">
            <Logo />
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
                <h1 className="text-[28px] leading-[1.2]">{title}</h1>
                <p className="mt-2 text-muted-foreground">{body}</p>
                {children && <div className="mt-8">{children}</div>}
            </main>
        </div>
    );
}
