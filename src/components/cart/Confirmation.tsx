"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

interface ConfirmationProps {
  orderNumber: string;
  total: number;
}

export function Confirmation({ orderNumber, total }: ConfirmationProps) {
  return (
    <div className="text-center py-8">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mint-light mb-4">
        <CheckCircle className="h-8 w-8 text-mint-dark" />
      </div>

      <h1 className="font-heading text-3xl font-extrabold text-text mb-2">
        Order Confirmed!
      </h1>
      <p className="text-text-light mb-6 max-w-md mx-auto">
        Thank you for choosing Mirakan. Your little one is going to look amazing!
      </p>

      <Card className="max-w-md mx-auto mb-8">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-text-light">Order Number</span>
              <span className="font-bold text-text">{orderNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-light">Total Paid</span>
              <span className="font-bold text-sky-dark">{formatPrice(total)}</span>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4">
            We&apos;ll send order updates to your email. You can also check your order status anytime.
          </p>
        </CardContent>
      </Card>

      <Link href="/browse">
        <Button variant="primary" size="lg">
          Continue Shopping
          <ArrowRight className="h-5 w-5" />
        </Button>
      </Link>
    </div>
  );
}
