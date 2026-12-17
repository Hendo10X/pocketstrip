"use client";

import { useState } from "react";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

/** A value the user needs to copy somewhere else, such as an ID or URL. */
export function CopyField({ value, label }: { value: string; label: string }) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success(`${label} copied`);
        setTimeout(() => setCopied(false), 1600);
    }

    return (
        <div className="flex min-w-0 items-center gap-2 rounded-md bg-surface py-1 pr-1 pl-3">
            <code className="min-w-0 flex-1 truncate font-mono text-[13px]">{value}</code>
            <button
                type="button"
                onClick={copy}
                aria-label={`Copy ${label}`}
                className="relative flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[color,scale] duration-150 hover:text-foreground active:scale-[0.94]"
            >
                <HugeiconsIcon
                    icon={Copy01Icon}
                    size={16}
                    className={`absolute transition-[scale,opacity] duration-200 ease-[var(--ease-out)] ${copied ? "scale-50 opacity-0" : "scale-100"}`}
                />
                <HugeiconsIcon
                    icon={Tick02Icon}
                    size={16}
                    className={`absolute text-foreground transition-[scale,opacity] duration-200 ease-[var(--ease-out)] ${copied ? "scale-100" : "scale-50 opacity-0"}`}
                />
            </button>
        </div>
    );
}
