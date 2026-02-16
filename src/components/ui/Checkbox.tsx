import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => (
    <label htmlFor={id} className={cn("flex items-center gap-2 cursor-pointer", className)}>
      <input
        ref={ref}
        type="checkbox"
        id={id}
        className="h-4 w-4 rounded border-gray text-sky focus:ring-sky/30 cursor-pointer"
        {...props}
      />
      <span className="text-sm text-text">{label}</span>
    </label>
  )
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
export type { CheckboxProps };
