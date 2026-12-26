import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "text-md focus-visible:ring-ring inline-flex cursor-pointer items-center justify-center font-medium font-semibold whitespace-nowrap transition-all duration-500 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 md:hover:bg-red-400 md:dark:hover:bg-red-950",
  {
    variants: {
      variant: {
        default: `border border-2 border-neutral-300 border-transparent bg-neutral-100 text-neutral-700 capitalize shadow-xs transition-all duration-500 ease-in-out md:hover:border-red-500 md:hover:bg-neutral-100 md:hover:text-neutral-700 md:hover:shadow-md dark:border-neutral-700 dark:border-transparent dark:bg-neutral-800 dark:text-neutral-200 dark:md:hover:border-red-800 dark:md:hover:bg-neutral-800 dark:md:hover:text-neutral-200`,
        filled: `bg-red-500 text-neutral-100 shadow-sm md:hover:shadow-md dark:bg-red-800`,
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: `border-2 border-red-500 bg-transparent text-red-500 md:hover:bg-red-400 md:hover:text-neutral-100 dark:border-red-900 dark:text-red-500 dark:md:hover:bg-red-900 dark:md:hover:text-neutral-100`,
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: `border-0 bg-transparent text-red-500 md:hover:text-neutral-100`,
        link: "text-primary underline-offset-4 hover:underline",
        gradient: `transform bg-linear-to-r from-red-600 to-amber-500 text-neutral-100 shadow-sm md:hover:scale-105 md:hover:shadow-xl dark:from-red-800 dark:to-amber-700`,
        icon: `rounded-full border-2 border-neutral-200 bg-transparent text-neutral-800 md:hover:bg-neutral-200 dark:border-neutral-800 dark:text-neutral-100 dark:md:hover:bg-neutral-800`,
      },
      size: {
        default: "h-12 rounded-xl px-6 py-3",
        sm: "h-10 rounded-xl px-3 py-2",
        lg: "h-14 rounded-xl px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  render?: React.ReactElement<any>;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, render, ...props }, ref) => {
    return useRender({
      defaultTagName: "button",
      render,
      props: {
        ref,
        "data-slot": "button",
        className: cn(buttonVariants({ variant, size, className })),
        ...props,
      },
    });
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
