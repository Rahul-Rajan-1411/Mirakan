"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { DELIVERY_FEE, RETURN_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { contactSchema, deliverySchema, returnSchema, agreementSchema } from "@/lib/validators";
import { CheckoutStepper } from "./CheckoutStepper";
import { OrderSummary } from "./OrderSummary";
import { ContactStep } from "./steps/ContactStep";
import { DeliveryStep } from "./steps/DeliveryStep";
import { ReturnStep } from "./steps/ReturnStep";
import { AgreementStep } from "./steps/AgreementStep";
import { PaymentStep } from "./steps/PaymentStep";
import { Confirmation } from "./Confirmation";
import type { OrderFormData } from "@/types";

const initialFormData: OrderFormData = {
  fullName: "",
  email: "",
  phone: "",
  deliveryMethod: "home_delivery",
  address: "",
  city: "",
  pincode: "",
  returnMethod: "courier_return",
  agreedToTerms: false,
};

export function CheckoutFlow() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<OrderFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{ orderNumber: string; total: number } | null>(null);
  const { subtotal, depositTotal, clearCart } = useCart();
  const { toast } = useToast();

  const deliveryFee = formData.deliveryMethod === "home_delivery" && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  const returnFee = formData.returnMethod === "courier_return" ? RETURN_FEE : 0;
  const total = subtotal + depositTotal + deliveryFee + returnFee;

  const updateForm = (partial: Partial<OrderFormData>) => {
    setFormData((prev) => ({ ...prev, ...partial }));
    // Clear errors for changed fields
    const keys = Object.keys(partial);
    setErrors((prev) => {
      const next = { ...prev };
      keys.forEach((k) => delete next[k]);
      return next;
    });
  };

  const validateStep = (stepIndex: number): boolean => {
    let result;
    switch (stepIndex) {
      case 0:
        result = contactSchema.safeParse(formData);
        break;
      case 1:
        result = deliverySchema.safeParse(formData);
        break;
      case 2:
        result = returnSchema.safeParse(formData);
        break;
      case 3:
        result = agreementSchema.safeParse(formData);
        break;
      default:
        return true;
    }

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const field = err.path.join(".");
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => s + 1);
    }
  };

  const prevStep = () => setStep((s) => Math.max(0, s - 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Mock order submission - generate a random order number
      const orderNumber = `MK-${String(Math.floor(Math.random() * 1000000)).padStart(6, "0")}`;

      // In production, this would call a server action to insert into Supabase
      // await submitOrder(formData, state.items, { deliveryFee, returnFee, subtotal, depositTotal, total });

      setOrderResult({ orderNumber, total });
      clearCart();
      toast("Order placed successfully!", "success");
    } catch {
      toast("Something went wrong. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderResult) {
    return <Confirmation orderNumber={orderResult.orderNumber} total={orderResult.total} />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <CheckoutStepper currentStep={step} />

        {step === 0 && (
          <ContactStep data={formData} onChange={updateForm} onNext={nextStep} errors={errors} />
        )}
        {step === 1 && (
          <DeliveryStep data={formData} onChange={updateForm} onNext={nextStep} onBack={prevStep} errors={errors} />
        )}
        {step === 2 && (
          <ReturnStep data={formData} onChange={updateForm} onNext={nextStep} onBack={prevStep} />
        )}
        {step === 3 && (
          <AgreementStep data={formData} onChange={updateForm} onNext={nextStep} onBack={prevStep} errors={errors} />
        )}
        {step === 4 && (
          <PaymentStep total={total} onSubmit={handleSubmit} onBack={prevStep} isSubmitting={isSubmitting} />
        )}
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-20">
          <OrderSummary
            deliveryFee={deliveryFee}
            returnFee={returnFee}
            showCheckoutButton={false}
          />
        </div>
      </div>
    </div>
  );
}
