"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** A small radio group whose selection slides between options. */
export function Segmented<T extends string>({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: readonly { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
}) {
    const id = useId();
    return (
        <div
            role="radiogroup"
            aria-label={label}
            className="flex flex-wrap gap-0.5 rounded-lg bg-background p-0.5"
        >
            {options.map((option) => {
                const selected = option.value === value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(option.value)}
                        className={cn(
                            "relative h-8 rounded-md px-3 text-[13px] transition-colors duration-150",
                            selected
                                ? "text-background"
                                : "text-muted-foreground hover:text-foreground",
                        )}
                    >
                        {selected && (
                            <motion.span
                                layoutId={`segmented-${id}`}
                                className="absolute inset-0 rounded-md bg-foreground"
                                transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                            />
                        )}
                        <span className="relative">{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
