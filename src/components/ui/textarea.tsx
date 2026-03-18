import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-32 w-full rounded-[24px] border border-brandBlue/20 bg-white px-4 py-3 text-base text-foreground outline-none transition placeholder:text-warmGray/70 focus:border-brandBlue focus:ring-4 focus:ring-brandBlue/10",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";
