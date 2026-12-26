"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

const tabsListVariants = cva("inline-flex items-center justify-center", {
  variants: {
    variant: {
      pill: "bg-muted text-muted-foreground h-auto rounded-xl p-1.5",
      heading:
        "mb-2 w-full flex-col gap-4 bg-transparent md:w-auto md:flex-row md:gap-6",
    },
  },
  defaultVariants: {
    variant: "pill",
  },
});

const tabsTriggerVariants = cva(
  "ring-offset-background focus-visible:ring-ring inline-flex items-center justify-center whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        pill: `data-[active]:text-foreground rounded-lg px-3 py-1.5 text-sm font-medium data-[active]:bg-white data-[active]:shadow-xs dark:data-[active]:bg-black`,
        heading: `text-2xl font-bold transition-all duration-500 data-[active]:bg-transparent data-[active]:shadow-none md:text-2xl dark:data-[active]:bg-transparent [&:not([data-active])]:text-neutral-400 dark:[&:not([data-active])]:text-neutral-600`,
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  },
);

export interface TabsListProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>,
    VariantProps<typeof tabsListVariants> {}

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Tab>,
    VariantProps<typeof tabsTriggerVariants> {}

const TabsList = ({ className, variant, ...props }: TabsListProps) => (
  <TabsPrimitive.List
    className={cn(tabsListVariants({ variant }), className)}
    {...props}
  />
);

const TabsTrigger = ({ className, variant, ...props }: TabsTriggerProps) => (
  <TabsPrimitive.Tab
    className={cn(tabsTriggerVariants({ variant }), className)}
    {...props}
  />
);

const TabsContent = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Panel>) => (
  <TabsPrimitive.Panel
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
);

export { Tabs, TabsContent, TabsList, TabsTrigger };
