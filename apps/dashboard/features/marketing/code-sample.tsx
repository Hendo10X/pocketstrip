"use client";

import Link from "next/link";
import { toast } from "sonner";
import { buttonVariants } from "@/components/ui/button";

type Token = [kind: "plain" | "comment" | "string" | "keyword", text: string];

/** One line per array; strings in purple, comments recede. */
const LINES: Token[][] = [
    [["keyword", "import"], ["plain", " { Pocket } "], ["keyword", "from"], ["string", ' "@pocketstrip/sdk"'], ["plain", ";"]],
    [],
    [["keyword", "const"], ["plain", " pocket = "], ["keyword", "new"], ["plain", " Pocket({ apiKey: process.env.POCKETSTRIP_KEY });"]],
    [],
    [["comment", "// Send a customer to your provider's checkout"]],
    [["keyword", "const"], ["plain", " { checkoutUrl } = "], ["keyword", "await"], ["plain", " pocket.checkout({ customerId, planId });"]],
    [],
    [["comment", "// Anywhere in your app: may they use this?"]],
    [["keyword", "const"], ["plain", " { hasAccess, limit } = "], ["keyword", "await"], ["plain", " pocket.access(customerId, "], ["string", '"seats"'], ["plain", ");"]],
];

const TONE = {
    plain: "",
    keyword: "text-muted-foreground",
    comment: "text-muted-foreground",
    string: "text-purple",
} as const;

const SOURCE = LINES.map((line) => line.map(([, text]) => text).join("")).join("\n");

export function CodeSample() {
    async function copy() {
        await navigator.clipboard.writeText(SOURCE);
        toast.success("Example copied");
    }

    return (
        <div className="min-w-0">
            <div className="overflow-hidden rounded-xl bg-surface">
                <div className="flex h-10 items-center gap-1.5 px-4">
                    {[0, 1, 2].map((i) => (
                        <span key={i} aria-hidden className="size-2.5 rounded-full bg-background" />
                    ))}
                    <span className="ml-auto text-[13px] text-muted-foreground">billing.ts</span>
                </div>
                <pre className="overflow-x-auto px-5 pb-5 font-mono text-[13px] leading-6">
                    <code>
                        {LINES.map((line, i) => (
                            <span key={i} className="block min-h-6">
                                {line.map(([kind, text], j) => (
                                    <span key={j} className={TONE[kind]}>
                                        {text}
                                    </span>
                                ))}
                            </span>
                        ))}
                    </code>
                </pre>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
                <button type="button" onClick={copy} className={buttonVariants({ variant: "secondary" })}>
                    Copy example
                </button>
                <Link href="/sign-up" className={buttonVariants({ variant: "secondary" })}>
                    Get an API key
                </Link>
            </div>
        </div>
    );
}
