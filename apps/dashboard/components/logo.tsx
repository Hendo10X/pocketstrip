import Link from "next/link";

/** The mark is a pocket with one strip across it. */
export function Logo({ href = "/" }: { href?: string }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 font-medium">
            <span aria-hidden className="flex size-5 items-end rounded-[6px] bg-brand p-[5px]">
                <span className="h-[3px] w-full rounded-full bg-foreground" />
            </span>
            PocketStrip
        </Link>
    );
}
