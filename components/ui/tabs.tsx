"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils";

function Tabs(props: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

function TabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return <TabsPrimitive.List data-slot="tabs-list" className={cn("inline-flex items-stretch gap-1 rounded-lg bg-muted p-1 text-muted-foreground", className)} {...props} />;
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn("flex min-w-0 items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm font-medium motion-safe:transition-[color,background-color,box-shadow] hover:text-foreground focus-visible:outline-ring aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-sm", className)}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("min-w-0", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
