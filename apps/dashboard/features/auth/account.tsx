"use client";

import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "./client";

/** Initials, never more than two letters: "Ada Lovelace" → "AL". */
function initials(name: string, email: string) {
    const words = (name || email)
        .trim()
        .split(/[\s@._-]+/)
        .filter(Boolean);
    return words
        .slice(0, 2)
        .map((w) => w[0]!.toUpperCase())
        .join("");
}

function Avatar({ name, email }: { name: string; email: string }) {
    return (
        <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-[13px] font-medium"
        >
            {initials(name, email)}
        </span>
    );
}

function useAccount() {
    const router = useRouter();
    const { data: session } = authClient.useSession();

    async function signOut() {
        await authClient.signOut();
        router.push("/sign-in");
    }

    return { user: session?.user, signOut };
}

/** Top bar: initials and a sign-out link, the full name on hover. */
export function AccountCompact() {
    const { user, signOut } = useAccount();
    if (!user) return <div className="size-8" />;

    return (
        <div className="flex items-center gap-1" title={user.name || user.email}>
            <button
                type="button"
                onClick={signOut}
                className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
                Sign out
            </button>
            <Avatar name={user.name} email={user.email} />
        </div>
    );
}

/** Menu sheet: the signed-in person, with sign out underneath. */
export function Account() {
    const { user, signOut } = useAccount();
    if (!user) return <div className="h-10" />;

    return (
        <div className="flex items-center gap-3">
            <Avatar name={user.name} email={user.email} />
            <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{user.name || user.email}</p>
                <button
                    type="button"
                    onClick={signOut}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                    Sign out
                </button>
            </div>
        </div>
    );
}
