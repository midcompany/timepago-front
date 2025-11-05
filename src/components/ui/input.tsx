import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  maxLength?: number;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, maxLength = 255, ...props }, ref) => {
    return (
      <input
        type={type}
        maxLength={maxLength}
        ref={ref}
        data-slot="input"
        className={cn(
          "flex w-full rounded-md border-0 bg-[#f4f4f4] px-4 h-12 text-sm text-foreground placeholder:text-[#a8a8a8] transition-colors outline-none",
          "focus:ring-2 focus:ring-primary/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:ring-2 aria-invalid:ring-destructive/20",
          className
        )}
        style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', letterSpacing: '0.16px' }}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"

export { Input };

