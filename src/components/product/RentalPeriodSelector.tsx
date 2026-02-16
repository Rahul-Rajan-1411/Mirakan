"use client";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";

interface RentalPeriodSelectorProps {
  prices: { days: 3 | 7 | 14; price: number }[];
  selected: 3 | 7 | 14;
  onSelect: (days: 3 | 7 | 14) => void;
}

export function RentalPeriodSelector({ prices, selected, onSelect }: RentalPeriodSelectorProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-text mb-2">Rental Period</h3>
      <div className="grid grid-cols-3 gap-2">
        {prices.map(({ days, price }) => (
          <button
            key={days}
            onClick={() => onSelect(days)}
            className={cn(
              "rounded-xl border-2 p-3 text-center transition-all",
              selected === days
                ? "border-sky bg-sky-light/30"
                : "border-gray hover:border-sky/50"
            )}
          >
            <span className="block text-sm font-bold text-text">{days} Days</span>
            <span className="block text-sm font-semibold text-sky-dark mt-1">
              {formatPrice(price)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
