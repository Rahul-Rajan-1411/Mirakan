import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(
          "w-full rounded-xl border border-gray bg-white px-4 py-2.5 text-text",
          "placeholder:text-text-muted",
          "focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30",
          "transition-colors duration-200",
          error && "border-coral focus:border-coral focus:ring-coral/30",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-coral-dark">{error}</p>}
    </div>
  )
);
Input.displayName = "Input";

export { Input };
export type { InputProps };
