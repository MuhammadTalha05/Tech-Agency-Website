import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    className={cn(
      "flex h-12 w-full rounded-[8px] border border-sky/22 bg-navy/60 px-4 py-2 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-sky/70 focus:ring-2 focus:ring-sky/20",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
