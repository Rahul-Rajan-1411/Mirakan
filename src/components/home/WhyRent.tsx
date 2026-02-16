import { Wallet, Recycle, Sparkles, Truck } from "lucide-react";
import { Container } from "@/components/ui";

const benefits = [
  {
    icon: <Wallet className="h-7 w-7" />,
    title: "Save Money",
    description: "Why buy expensive outfits your child will outgrow? Rent premium costumes at a fraction of the cost.",
    color: "bg-yellow-light text-yellow-dark",
  },
  {
    icon: <Sparkles className="h-7 w-7" />,
    title: "Always Fresh Styles",
    description: "Access the latest designs and trending costumes without cluttering your wardrobe.",
    color: "bg-sky-light text-sky-dark",
  },
  {
    icon: <Recycle className="h-7 w-7" />,
    title: "Eco-Friendly",
    description: "Reduce textile waste by sharing. One costume, many happy kids — better for the planet!",
    color: "bg-mint-light text-mint-dark",
  },
  {
    icon: <Truck className="h-7 w-7" />,
    title: "Doorstep Delivery",
    description: "Get costumes delivered to your home and return hassle-free. No store visits needed!",
    color: "bg-coral/20 text-coral-dark",
  },
];

export function WhyRent() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-3">
            Why Rent with Mirakan?
          </h2>
          <p className="text-text-light text-lg max-w-xl mx-auto">
            Smart parents rent. Here&apos;s why thousands trust us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 rounded-2xl border border-gray hover:shadow-sm transition-shadow"
            >
              <div className={`shrink-0 flex items-center justify-center w-14 h-14 rounded-xl ${benefit.color}`}>
                {benefit.icon}
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-text mb-1">
                  {benefit.title}
                </h3>
                <p className="text-sm text-text-light leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
