"use client";

import { Button, RadioGroup } from "@/components/ui";
import { RETURN_OPTIONS } from "@/lib/constants";
import type { OrderFormData } from "@/types";

interface ReturnStepProps {
  data: OrderFormData;
  onChange: (data: Partial<OrderFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ReturnStep({ data, onChange, onNext, onBack }: ReturnStepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">Return Method</h2>
      <p className="text-sm text-text-light">Choose how you&apos;ll return the items after the rental period.</p>

      <RadioGroup
        name="return"
        options={RETURN_OPTIONS.map((o) => ({ value: o.value, label: o.label, description: o.description }))}
        value={data.returnMethod}
        onChange={(v) => onChange({ returnMethod: v as OrderFormData["returnMethod"] })}
      />

      <div className="rounded-xl bg-yellow-light/50 p-4">
        <h4 className="text-sm font-semibold text-text mb-1">Late Return Policy</h4>
        <p className="text-xs text-text-light">
          Items must be returned by the end of the rental period. Late returns are charged at 50% of the daily rental rate for each additional day. Items not returned within 7 days of the due date may result in deposit forfeiture.
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" size="lg" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" size="lg" className="flex-1" onClick={onNext}>
          Continue to Terms
        </Button>
      </div>
    </div>
  );
}
