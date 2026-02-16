"use client";

import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: string[];
  selected: string;
  onSelect: (size: string) => void;
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-text mb-2">Select Size</h3>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={cn(
              "h-10 min-w-[3rem] px-3 rounded-xl border-2 text-sm font-semibold transition-all",
              selected === size
                ? "border-sky bg-sky text-white"
                : "border-gray text-text hover:border-sky-dark"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
