import { Label } from "@/components/ui/label";

/** A labelled form control with an optional hint and its validation message. */
export function Field({
    id,
    label,
    optional,
    hint,
    error,
    children,
}: {
    id: string;
    label: string;
    optional?: boolean;
    hint?: React.ReactNode;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor={id}>
                {label}
                {optional && (
                    <span className="font-normal text-muted-foreground">Optional</span>
                )}
            </Label>
            {children}
            {error ? (
                <p id={`${id}-error`} role="alert" className="text-[13px] text-danger">
                    {error}
                </p>
            ) : (
                hint && <p className="text-[13px] text-muted-foreground">{hint}</p>
            )}
        </div>
    );
}
