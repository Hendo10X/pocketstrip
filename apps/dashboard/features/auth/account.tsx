"use client";

import { useRouter } from "next/navigation";
import { authClient } from "./client";

/** Initials, never more than two letters: "Ada Lovelace" → "AL". */
function initials(name: string, email: string) {
    const words = (name || email).trim().split(/[\s@._-]+/).filter(Boolean);
    return words
        .slice(0, 2)
        .map((w) => w[0]!.toUpperCase())
        .join("");
}

/** The signed-in person, with sign out. Lives at the bottom of the nav. */
export function Account() {
    const router = useRouter();
    const { data: session } = authClient.useSession();
    if (!session) return <div className="h-10" />;

    const { name, email } = session.user;

    async function signOut() {
        await authClient.signOut();
        router.push("/sign-in");
    }

    return (
        <div className="flex items-center gap-3">
            <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-[13px] font-medium"
            >
                {initials(name, email)}
            </span>
            <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{name || email}</p>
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
