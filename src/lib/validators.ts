import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number").max(15),
});

export const deliverySchema = z.object({
  deliveryMethod: z.enum(["home_delivery", "store_pickup"]),
  address: z.string().optional(),
  city: z.string().optional(),
  pincode: z.string().optional(),
}).refine(
  (data) => {
    if (data.deliveryMethod === "home_delivery") {
      return data.address && data.address.length > 5 && data.city && data.pincode && data.pincode.length === 6;
    }
    return true;
  },
  { message: "Please fill in all delivery address fields", path: ["address"] }
);

export const returnSchema = z.object({
  returnMethod: z.enum(["courier_return", "store_dropoff"]),
});

export const agreementSchema = z.object({
  agreedToTerms: z.literal(true, "You must agree to the rental terms"),
});
