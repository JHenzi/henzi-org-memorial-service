import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost" | "destructive";
};

export function Button({ asChild, className, variant = "primary", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandGreen/25 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" &&
          "border-brandBlue bg-brandBlue text-white shadow-[0_12px_30px_rgba(30,58,95,0.18)] hover:border-brandGreen hover:bg-brandGreen",
        variant === "secondary" &&
          "border-brandBlue/15 bg-white text-brandBlue hover:border-brandBlue/30 hover:bg-surface-soft",
        variant === "ghost" && "border-transparent text-brandBlue hover:bg-brandBlue/5",
        variant === "destructive" && "bg-rose-700 text-white hover:bg-rose-600",
        className
      )}
      {...props}
    />
  );
}
