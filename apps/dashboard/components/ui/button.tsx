import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Lemon is reserved for the next step (variant "default"). Everything else
// steps down in emphasis: secondary on the surface tone, ghost on nothing.
// "inverse" is for actions that sit on a lemon surface.
const buttonVariants = cva(
    "group/button inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap outline-none select-none transition-[background-color,color,filter,scale] duration-150 ease-[var(--ease-out)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:not-disabled:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: "bg-brand text-brand-foreground hover:brightness-95",
                inverse: "bg-foreground text-background hover:brightness-125",
                secondary: "bg-surface text-foreground hover:brightness-[0.97]",
                ghost: "text-foreground hover:bg-surface",
                destructive: "bg-danger text-white hover:brightness-95",
                link: "h-auto px-0 text-foreground underline underline-offset-4 hover:text-muted-foreground",
            },
            size: {
                default: "h-9 px-4 text-sm",
                sm: "h-8 px-3 text-[13px]",
                lg: "h-10 px-5 text-sm",
                icon: "size-9",
                "icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-3.5",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
    return (
        <ButtonPrimitive
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
