"use client";

import Link from "next/link";
import { Shirt, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

export function CartItemList() {
  const { state, removeItem, updateQuantity } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="h-16 w-16 text-text-muted mx-auto mb-4" />
        <h2 className="font-heading text-2xl font-bold text-text mb-2">Your cart is empty</h2>
        <p className="text-text-light mb-6">Looks like you haven&apos;t added any costumes yet.</p>
        <Link href="/browse">
          <Button variant="primary" size="lg">Browse Costumes</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-bold text-text">
        Your Cart ({state.items.length} item{state.items.length !== 1 ? "s" : ""})
      </h2>

      {state.items.map((item) => (
        <div
          key={`${item.productId}-${item.size}`}
          className="flex gap-4 rounded-xl border border-gray bg-white p-4"
        >
          {/* Image placeholder */}
          <div className="shrink-0 w-20 h-20 rounded-lg bg-sky-light flex items-center justify-center">
            <Shirt className="h-8 w-8 text-text-muted/40" />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link
                  href={`/product/${item.productSlug}`}
                  className="font-heading text-base font-bold text-text hover:text-sky-dark transition-colors line-clamp-1"
                >
                  {item.productName}
                </Link>
                <p className="text-sm text-text-light mt-0.5">
                  Size: {item.size} &middot; {item.rentalDays} days rental
                </p>
              </div>
              <button
                onClick={() => removeItem(item.productId, item.size)}
                className="shrink-0 p-1.5 text-text-muted hover:text-coral-dark transition-colors rounded-lg hover:bg-coral/10"
                aria-label="Remove item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between mt-3">
              {/* Quantity */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="h-8 w-8 rounded-lg border border-gray flex items-center justify-center text-text-light hover:bg-gray disabled:opacity-40 transition-colors"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-text">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                  className="h-8 w-8 rounded-lg border border-gray flex items-center justify-center text-text-light hover:bg-gray transition-colors"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Price */}
              <div className="text-right">
                <p className="text-base font-bold text-text">{formatPrice(item.rentalPrice * item.quantity)}</p>
                <p className="text-xs text-text-muted">+ {formatPrice(item.deposit * item.quantity)} deposit</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
