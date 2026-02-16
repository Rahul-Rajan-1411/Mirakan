"use client";

import { CreditCard, Shield } from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

interface PaymentStepProps {
  total: number;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export function PaymentStep({ total, onSubmit, onBack, isSubmitting }: PaymentStepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">Payment</h2>
      <p className="text-sm text-text-light">Complete your rental order.</p>

      <Card className="border-2 border-sky-light">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-light text-sky-dark">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-text">Demo Payment</h3>
              <p className="text-xs text-text-light">This is a mock payment for demonstration</p>
            </div>
          </div>

          <div className="rounded-xl bg-yellow-light/50 p-4 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-text">Amount to pay</span>
              <span className="font-heading text-2xl font-extrabold text-sky-dark">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
            <Shield className="h-4 w-4 text-mint-dark" />
            <span>Your payment details are secure and encrypted</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" size="lg" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          className="flex-1"
          onClick={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Processing..." : `Pay ${formatPrice(total)}`}
        </Button>
      </div>
    </div>
  );
}
