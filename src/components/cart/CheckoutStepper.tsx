import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Contact", "Delivery", "Return", "Terms", "Payment"];

interface CheckoutStepperProps {
  currentStep: number;
}

export function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors",
                i < currentStep
                  ? "bg-mint text-white"
                  : i === currentStep
                  ? "bg-sky text-white"
                  : "bg-gray text-text-muted"
              )}
            >
              {i < currentStep ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={cn(
                "mt-1 text-[10px] sm:text-xs font-medium",
                i <= currentStep ? "text-text" : "text-text-muted"
              )}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={cn(
                "mx-1 sm:mx-2 h-0.5 w-6 sm:w-10",
                i < currentStep ? "bg-mint" : "bg-gray"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
