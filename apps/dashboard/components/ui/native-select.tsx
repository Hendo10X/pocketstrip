import * as React from "react";
import { cn } from "@/lib/utils";

// A native <select> that matches Input: filled, borderless, orange focus ring.
function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
    return (
        <select
            data-slot="native-select"
            className={cn(
                "h-10 w-full min-w-0 rounded-md bg-surface px-3 text-base outline-none transition-[box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 sm:h-9 sm:text-sm",
                className,
            )}
            {...props}
        >
            {children}
        </select>
    );
}

export { NativeSelect };
