"use client";

import * as React from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";

function Sheet(props: SheetPrimitive.Root.Props) {
    return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

/**
 * A panel that slides in from the left edge. It travels its full width so it
 * reads as coming from off-screen; the panel itself never fades.
 */
function SheetContent({ className, children, ...props }: SheetPrimitive.Popup.Props) {
    return (
        <SheetPrimitive.Portal>
            <SheetPrimitive.Backdrop className="fixed inset-0 z-50 bg-foreground/40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
            <SheetPrimitive.Popup
                data-slot="sheet-content"
                className={cn(
                    "fixed inset-y-0 left-0 z-50 flex w-[min(20rem,85vw)] flex-col bg-background outline-none transition-transform duration-300 ease-[var(--ease-out)] data-ending-style:-translate-x-full data-ending-style:duration-200 data-starting-style:-translate-x-full",
                    className,
                )}
                {...props}
            >
                {children}
            </SheetPrimitive.Popup>
        </SheetPrimitive.Portal>
    );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
    return <SheetPrimitive.Title data-slot="sheet-title" className={cn("sr-only", className)} {...props} />;
}

export { Sheet, SheetContent, SheetTitle };
