"use client";

import { useState } from "react";
import { ShoppingBag, Ruler } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { SizeSelector } from "./SizeSelector";
import { RentalPeriodSelector } from "./RentalPeriodSelector";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  productSlug: string;
  productImage: string;
  sizes: string[];
  prices: { days3: number; days7: number; days14: number };
  deposit: number;
}

export function AddToCartButton({
  productId,
  productName,
  productSlug,
  productImage,
  sizes,
  prices,
  deposit,
}: AddToCartButtonProps) {
  const [selectedSize, setSelectedSize] = useState(sizes[0] || "");
  const [rentalDays, setRentalDays] = useState<3 | 7 | 14>(3);
  const { addItem } = useCart();
  const { toast } = useToast();

  const priceOptions = [
    { days: 3 as const, price: prices.days3 },
    { days: 7 as const, price: prices.days7 },
    { days: 14 as const, price: prices.days14 },
  ];

  const currentPrice = priceOptions.find((p) => p.days === rentalDays)?.price || prices.days3;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast("Please select a size", "error");
      return;
    }
    addItem({
      productId,
      productName,
      productSlug,
      productImage,
      size: selectedSize,
      rentalDays,
      rentalPrice: currentPrice,
      deposit,
      quantity: 1,
    });
    toast(`${productName} added to cart!`, "success");
  };

  return (
    <div className="space-y-5">
      <SizeSelector sizes={sizes} selected={selectedSize} onSelect={setSelectedSize} />

      <Link
        href="/size-guide"
        className="inline-flex items-center gap-1.5 text-sm text-sky-dark hover:text-sky transition-colors"
      >
        <Ruler className="h-4 w-4" />
        Not sure about size? Check our Size Guide
      </Link>

      <RentalPeriodSelector
        prices={priceOptions}
        selected={rentalDays}
        onSelect={setRentalDays}
      />

      <div className="rounded-xl bg-yellow-light/50 p-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-text-light">Rental ({rentalDays} days)</span>
          <span className="font-semibold text-text">{formatPrice(currentPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-light">Refundable deposit</span>
          <span className="font-semibold text-text">{formatPrice(deposit)}</span>
        </div>
      </div>

      <Button
        size="lg"
        variant="primary"
        className="w-full"
        onClick={handleAddToCart}
      >
        <ShoppingBag className="h-5 w-5" />
        Add to Cart — {formatPrice(currentPrice)}
      </Button>
    </div>
  );
}
