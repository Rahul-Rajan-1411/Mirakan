"use client";

import { Input, Button } from "@/components/ui";
import type { OrderFormData } from "@/types";

interface ContactStepProps {
  data: OrderFormData;
  onChange: (data: Partial<OrderFormData>) => void;
  onNext: () => void;
  errors: Record<string, string>;
}

export function ContactStep({ data, onChange, onNext, errors }: ContactStepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">Contact Information</h2>
      <p className="text-sm text-text-light">We&apos;ll use this to send you order updates.</p>

      <Input
        label="Full Name"
        id="fullName"
        placeholder="Enter your full name"
        value={data.fullName}
        onChange={(e) => onChange({ fullName: e.target.value })}
        error={errors.fullName}
      />
      <Input
        label="Email Address"
        id="email"
        type="email"
        placeholder="you@example.com"
        value={data.email}
        onChange={(e) => onChange({ email: e.target.value })}
        error={errors.email}
      />
      <Input
        label="Phone Number"
        id="phone"
        type="tel"
        placeholder="+91 98765 43210"
        value={data.phone}
        onChange={(e) => onChange({ phone: e.target.value })}
        error={errors.phone}
      />

      <div className="pt-2">
        <Button variant="primary" size="lg" className="w-full" onClick={onNext}>
          Continue to Delivery
        </Button>
      </div>
    </div>
  );
}
