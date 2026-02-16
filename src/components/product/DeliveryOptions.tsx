import { Truck, Store } from "lucide-react";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, RETURN_FEE } from "@/lib/constants";

export function DeliveryOptions() {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-text">Delivery & Returns</h3>
      <div className="space-y-2">
        <div className="flex items-start gap-3 text-sm">
          <Truck className="h-4 w-4 text-sky-dark mt-0.5 shrink-0" />
          <div>
            <span className="font-medium text-text">Home Delivery</span>
            <span className="text-text-light"> — ₹{DELIVERY_FEE} (Free above ₹{FREE_DELIVERY_THRESHOLD})</span>
          </div>
        </div>
        <div className="flex items-start gap-3 text-sm">
          <Store className="h-4 w-4 text-mint-dark mt-0.5 shrink-0" />
          <div>
            <span className="font-medium text-text">Store Pickup</span>
            <span className="text-text-light"> — Free (Coimbatore)</span>
          </div>
        </div>
        <div className="flex items-start gap-3 text-sm">
          <Truck className="h-4 w-4 text-sky-dark mt-0.5 shrink-0" />
          <div>
            <span className="font-medium text-text">Courier Return</span>
            <span className="text-text-light"> — ₹{RETURN_FEE}</span>
          </div>
        </div>
        <div className="flex items-start gap-3 text-sm">
          <Store className="h-4 w-4 text-mint-dark mt-0.5 shrink-0" />
          <div>
            <span className="font-medium text-text">Store Drop-off</span>
            <span className="text-text-light"> — Free</span>
          </div>
        </div>
      </div>
    </div>
  );
}
