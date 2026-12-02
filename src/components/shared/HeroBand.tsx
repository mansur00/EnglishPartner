import * as React from "react";
import { cn } from "@/lib/utils";

export type HeroBandProps = React.HTMLAttributes<HTMLDivElement>;

export function HeroBand({ className, children, ...props }: HeroBandProps) {
  return (
    <div
      className={cn(
        "w-full bg-primary text-primary-foreground rounded-band pt-8 pb-12 md:pt-10 md:pb-14 shadow-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
