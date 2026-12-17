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
    className,
}: {
    status: BillingStatus;
    className?: string;
}) {
    const { label, tone } = describeStatus(status);
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap",
                className,
            )}
        >
            <span className={cn("size-1.5 shrink-0 rounded-full", DOT[tone])} aria-hidden />
            {label}
        </span>
    );
}
