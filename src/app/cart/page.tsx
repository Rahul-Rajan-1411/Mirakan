"use client";

import { useState } from "react";
import { Container } from "@/components/ui";
import { CartItemList, OrderSummary, CheckoutFlow } from "@/components/cart";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const [isCheckout, setIsCheckout] = useState(false);
  const { itemCount } = useCart();

  return (
    <div className="py-8 md:py-12">
      <Container>
        {!isCheckout ? (
          <>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-text mb-8">
              Shopping Cart
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <CartItemList />
              </div>
              {itemCount > 0 && (
                <div className="lg:col-span-1">
                  <div className="sticky top-20">
                    <OrderSummary onCheckout={() => setIsCheckout(true)} />
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-text mb-8">
              Checkout
            </h1>
            <CheckoutFlow />
          </>
        )}
      </Container>
    </div>
  );
}
