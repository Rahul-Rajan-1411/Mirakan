"use client";

import { Input, Button, RadioGroup } from "@/components/ui";
import { DELIVERY_OPTIONS } from "@/lib/constants";
import type { OrderFormData } from "@/types";

interface DeliveryStepProps {
  data: OrderFormData;
  onChange: (data: Partial<OrderFormData>) => void;
  onNext: () => void;
  onBack: () => void;
  errors: Record<string, string>;
}

export function DeliveryStep({ data, onChange, onNext, onBack, errors }: DeliveryStepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">Delivery Method</h2>
      <p className="text-sm text-text-light">Choose how you&apos;d like to receive your rental.</p>

      <RadioGroup
        name="delivery"
        options={DELIVERY_OPTIONS.map((o) => ({ value: o.value, label: o.label, description: o.description }))}
        value={data.deliveryMethod}
        onChange={(v) => onChange({ deliveryMethod: v as OrderFormData["deliveryMethod"] })}
      />

      {data.deliveryMethod === "home_delivery" && (
        <div className="space-y-3 rounded-xl border border-gray p-4">
          <Input
            label="Delivery Address"
            id="address"
            placeholder="Full street address"
            value={data.address || ""}
            onChange={(e) => onChange({ address: e.target.value })}
            error={errors.address}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="City"
              id="city"
              placeholder="City"
              value={data.city || ""}
              onChange={(e) => onChange({ city: e.target.value })}
              error={errors.city}
            />
            <Input
              label="PIN Code"
              id="pincode"
              placeholder="6-digit PIN"
              value={data.pincode || ""}
              onChange={(e) => onChange({ pincode: e.target.value })}
              error={errors.pincode}
            />
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" size="lg" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" size="lg" className="flex-1" onClick={onNext}>
          Continue to Return
        </Button>
      </div>
    </div>
  );
}
