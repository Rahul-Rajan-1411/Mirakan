"use client";

import { cn } from "@/lib/utils";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

function RadioGroup({ name, options, value, onChange, className }: RadioGroupProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex items-start gap-3 rounded-xl border-2 p-3 cursor-pointer transition-colors",
            value === option.value
              ? "border-sky bg-sky-light/30"
              : "border-gray hover:border-sky/50"
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            className="mt-0.5 h-4 w-4 border-gray text-sky focus:ring-sky/30"
          />
          <div>
            <span className="text-sm font-medium text-text">{option.label}</span>
            {option.description && (
              <p className="text-xs text-text-light mt-0.5">{option.description}</p>
            )}
          </div>
        </label>
      ))}
    </div>
  );
}

export { RadioGroup };
export type { RadioGroupProps, RadioOption };
