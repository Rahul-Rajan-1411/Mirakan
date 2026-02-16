import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button, Container } from "@/components/ui";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky via-sky-dark to-sky min-h-[60vh] flex items-center">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-yellow/20 blur-xl" />
      <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-mint/20 blur-xl" />
      <div className="absolute top-1/3 right-10 w-16 h-16 rounded-full bg-coral/20 blur-xl" />

      <Container className="relative z-10 py-16 md:py-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-yellow" />
            <span className="text-sm font-semibold text-yellow uppercase tracking-wide">
              Kids Costume Rentals
            </span>
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Dress Up the Fun,{" "}
            <span className="text-yellow">Not the Price!</span>
          </h1>

          <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-8 max-w-xl">
            Premium kids costume &amp; clothing rentals for every occasion.
            Browse, pick a size, rent — it&apos;s that easy!
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/browse">
              <Button size="lg" variant="primary">
                Browse Costumes
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/size-guide">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
                Size Guide
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
