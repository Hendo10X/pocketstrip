import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 font-medium">
            <span aria-hidden className="size-4 rounded-[5px] bg-brand" />
            PocketStrip
        </Link>
    );
}
