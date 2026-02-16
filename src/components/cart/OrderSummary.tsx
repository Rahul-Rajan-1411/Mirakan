"use client";

import { useCart } from "@/context/CartContext";
import { Card, CardContent, Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

interface OrderSummaryProps {
  deliveryFee?: number;
  returnFee?: number;
  onCheckout?: () => void;
  showCheckoutButton?: boolean;
}

export function OrderSummary({
  deliveryFee = 0,
  returnFee = 0,
  onCheckout,
  showCheckoutButton = true,
}: OrderSummaryProps) {
  const { subtotal, depositTotal, itemCount } = useCart();
  const total = subtotal + depositTotal + deliveryFee + returnFee;

  if (itemCount === 0) return null;

  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="font-heading text-lg font-bold text-text mb-4">Order Summary</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-light">Rental subtotal</span>
            <span className="font-medium text-text">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-light">Refundable deposit</span>
            <span className="font-medium text-text">{formatPrice(depositTotal)}</span>
          </div>
          {deliveryFee > 0 && (
            <div className="flex justify-between">
              <span className="text-text-light">Delivery fee</span>
              <span className="font-medium text-text">{formatPrice(deliveryFee)}</span>
            </div>
          )}
          {returnFee > 0 && (
            <div className="flex justify-between">
              <span className="text-text-light">Return fee</span>
              <span className="font-medium text-text">{formatPrice(returnFee)}</span>
            </div>
          )}
        </div>

        <div className="border-t border-gray mt-4 pt-4">
          <div className="flex justify-between">
            <span className="font-heading font-bold text-text">Total</span>
            <span className="font-heading text-xl font-extrabold text-sky-dark">{formatPrice(total)}</span>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Deposit is fully refundable upon return
          </p>
        </div>

        {showCheckoutButton && onCheckout && (
          <Button
            variant="primary"
            size="lg"
            className="w-full mt-4"
            onClick={onCheckout}
          >
            Proceed to Checkout
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
