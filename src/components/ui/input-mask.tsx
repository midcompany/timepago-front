import { cn } from "@/lib/utils";
import * as React from "react";

export interface InputMaskProps extends Omit<React.ComponentProps<"input">, 'onChange'> {
  mask: string;
  onChange?: (value: string) => void;
  maxLength?: number;
}

const InputMask = React.forwardRef<HTMLInputElement, InputMaskProps>(
  ({ className, type = "text", mask, onChange, value, maxLength = 255, ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState('');

    React.useEffect(() => {
      if (value) {
        setDisplayValue(applyMask(String(value), mask));
      }
    }, [value, mask]);

    const applyMask = (value: string, mask: string) => {
      const numbers = value.replace(/\D/g, '');
      let masked = '';
      let numberIndex = 0;

      for (let i = 0; i < mask.length && numberIndex < numbers.length; i++) {
        if (mask[i] === '9') {
          masked += numbers[numberIndex];
          numberIndex++; 
        } else {
          masked += mask[i];
        }
      }

      return masked;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      const numbers = inputValue.replace(/\D/g, '');
      const masked = applyMask(numbers, mask);
      
      setDisplayValue(masked);
      onChange?.(numbers);
    };

    return (
      <input
        {...props}
        ref={ref}
        type={type}
        value={displayValue}
        onChange={handleChange}
        maxLength={maxLength}
        data-slot="input"
        className={cn(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className
        )}
      />
    )
  }
)

InputMask.displayName = "InputMask"

export { InputMask };

