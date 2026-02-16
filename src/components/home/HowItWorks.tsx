import { Search, Ruler, PartyPopper, RotateCcw } from "lucide-react";
import { Container } from "@/components/ui";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Search: <Search className="h-8 w-8" />,
  Ruler: <Ruler className="h-8 w-8" />,
  PartyPopper: <PartyPopper className="h-8 w-8" />,
  RotateCcw: <RotateCcw className="h-8 w-8" />,
};

const colors = ["bg-sky-light text-sky-dark", "bg-yellow-light text-yellow-dark", "bg-mint-light text-mint-dark", "bg-coral/20 text-coral-dark"];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-3">
            How It Works
          </h2>
          <p className="text-text-light text-lg max-w-xl mx-auto">
            Renting kids costumes has never been easier. Four simple steps!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <div key={i} className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${colors[i]}`}>
                {iconMap[step.icon]}
              </div>
              <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky text-white text-xs font-bold mb-3">
                {i + 1}
              </div>
              <h3 className="font-heading text-lg font-bold text-text mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-text-light leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
