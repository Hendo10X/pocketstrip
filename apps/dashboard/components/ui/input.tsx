import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

// Filled, borderless field. 16px text below `sm` stops iOS zooming on focus.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <InputPrimitive
            type={type}
            data-slot="input"
            className={cn(
                "h-10 w-full min-w-0 rounded-md bg-surface px-3 text-base outline-none transition-[box-shadow] duration-150 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-danger sm:h-9 sm:text-sm",
                className,
            )}
            {...props}
        />
    );
}

export { Input };
