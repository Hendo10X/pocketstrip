import { Logo } from "@/components/logo";

/** One calm column: the brand, a title, the form, and the way out. */
export function AuthLayout({
    title,
    subtitle,
    children,
    footer,
}: {
    title: string;
    subtitle: string;
    children: React.ReactNode;
    footer: React.ReactNode;
}) {
    return (
        <div className="flex min-h-dvh flex-col px-5 py-6 sm:px-8">
            <Logo />
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
                <h1 className="text-[28px] leading-[1.2]">{title}</h1>
                <p className="mt-2 text-muted-foreground">{subtitle}</p>
                <div className="mt-8">{children}</div>
                <p className="mt-6 text-[13px] text-muted-foreground">{footer}</p>
            </main>
        </div>
    );
}
