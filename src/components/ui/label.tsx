import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={["mb-2 block text-sm font-semibold text-stone-700", className].filter(Boolean).join(" ")}
    {...props}
  />
));

Label.displayName = "Label";
