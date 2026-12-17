"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons";
import { Input } from "@/components/ui/input";

export function PasswordField({
    id,
    autoComplete,
    invalid,
}: {
    id: string;
    autoComplete: "current-password" | "new-password";
    invalid?: boolean;
}) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="relative">
            <Input
                id={id}
                name="password"
                type={visible ? "text" : "password"}
                autoComplete={autoComplete}
                className="pr-11"
                aria-invalid={invalid}
            />
            <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-1 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-[color,scale] duration-150 hover:text-foreground active:scale-[0.94]"
            >
                <HugeiconsIcon icon={visible ? ViewOffSlashIcon : ViewIcon} size={16} />
            </button>
        </div>
    );
}
