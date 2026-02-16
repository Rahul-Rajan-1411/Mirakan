"use client";

import { Button, Checkbox } from "@/components/ui";
import type { OrderFormData } from "@/types";

interface AgreementStepProps {
  data: OrderFormData;
  onChange: (data: Partial<OrderFormData>) => void;
  onNext: () => void;
  onBack: () => void;
  errors: Record<string, string>;
}

export function AgreementStep({ data, onChange, onNext, onBack, errors }: AgreementStepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">Rental Agreement</h2>
      <p className="text-sm text-text-light">Please review and accept our rental terms.</p>

      <div className="rounded-xl border border-gray p-4 space-y-3 text-sm text-text-light max-h-60 overflow-y-auto">
        <h4 className="font-semibold text-text">Terms & Conditions</h4>
        <ul className="list-disc pl-4 space-y-2">
          <li>Costumes must be returned in the same condition as received.</li>
          <li>Minor wear from normal use is expected and acceptable.</li>
          <li>Any damage beyond normal wear will be assessed, and repair/replacement costs may be deducted from the deposit.</li>
          <li>Items must be returned by the end of the rental period. Late fees apply as per our policy.</li>
          <li>Deposit is fully refundable upon return of items in acceptable condition.</li>
          <li>Cancellations made 48+ hours before delivery date receive a full refund. Cancellations within 48 hours are subject to a 20% fee.</li>
          <li>Costumes should not be washed or dry-cleaned by the renter. Return them as-is.</li>
        </ul>
      </div>

      <Checkbox
        id="agreedToTerms"
        label="I have read and agree to the rental terms and conditions"
        checked={data.agreedToTerms}
        onChange={(e) => onChange({ agreedToTerms: e.target.checked })}
      />
      {errors.agreedToTerms && (
        <p className="text-sm text-coral-dark">{errors.agreedToTerms}</p>
      )}

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" size="lg" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" size="lg" className="flex-1" onClick={onNext}>
          Continue to Payment
        </Button>
      </div>
    </div>
  );
}
