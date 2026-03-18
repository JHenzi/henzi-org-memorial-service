import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-2xl border border-brandBlue/20 bg-white px-4 py-3 text-base text-foreground outline-none ring-0 transition placeholder:text-warmGray/70 focus:border-brandBlue focus:ring-4 focus:ring-brandBlue/10",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
