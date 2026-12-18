import { cn } from "@/lib/utils";

// A static placeholder in the surface tone — no pulsing.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="skeleton"
            className={cn("rounded-xl bg-surface", className)}
            {...props}
        />
    );
}

export { Skeleton };
