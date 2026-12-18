import { cn } from "@/lib/utils";
import { describeStatus, type BillingStatus } from "./status";

const DOT = {
    good: "bg-sky",
    trial: "bg-purple",
    attention: "bg-danger",
    finished: "bg-muted-foreground",
} as const;

/** A status as a small dot and plain words — no capsule, no tag. */
export function StatusText({
    status,
    size = "sm",
    className,
}: {
    status: BillingStatus;
    size?: "sm" | "lg";
    className?: string;
}) {
    const { label, tone } = describeStatus(status);
    return (
        <span
            className={cn(
                "inline-flex items-center whitespace-nowrap",
                size === "sm" ? "gap-1.5 text-[13px]" : "gap-2.5 font-serif text-[22px]",
                className,
            )}
        >
            <span
                className={cn(
                    "shrink-0 rounded-full",
                    size === "sm" ? "size-1.5" : "size-2.5",
                    DOT[tone],
                )}
                aria-hidden
            />
            {label}
        </span>
    );
}
