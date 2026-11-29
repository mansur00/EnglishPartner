import * as React from "react"
import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm";
  variant?: "default" | "warm" | "muted" | "bordered" | "action" | "selected" | "locked" | "completed" | "current";
}) {
  const variantStyles = {
    default: "bg-card border border-border text-card-foreground shadow-card",
    warm: "bg-card border border-border text-card-foreground shadow-card",
    muted: "bg-muted/70 text-card-foreground",
    bordered: "bg-transparent border border-border text-card-foreground shadow-none",
    action: "bg-brand-50 dark:bg-card border border-primary/20 border-l-4 border-l-primary text-card-foreground shadow-card",
    selected: "bg-brand-50 dark:bg-card border-2 border-primary text-card-foreground shadow-card",
    locked: "bg-muted border border-dashed border-border text-muted-foreground shadow-none",
    completed: "bg-card border border-border border-l-4 border-l-status-success text-card-foreground shadow-card",
    current: "bg-card border border-border border-l-4 border-l-sun-500 text-card-foreground shadow-card",
  };

  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col rounded-card p-5 md:p-6 transition-all duration-base text-body",
        "data-[size=sm]:p-4",
        "has-data-[slot=card-header]:p-0 has-data-[slot=card-content]:p-0",
        variantStyles[variant] || variantStyles.default,
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
