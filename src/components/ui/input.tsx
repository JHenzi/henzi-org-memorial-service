import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-stone-800 outline-none ring-0 transition placeholder:text-stone-400 focus:border-stone-400",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
