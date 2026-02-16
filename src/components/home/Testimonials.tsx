import { Star } from "lucide-react";
import { Container, Card, CardContent } from "@/components/ui";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-3">
            Happy Parents, Happy Kids
          </h2>
          <p className="text-text-light text-lg max-w-xl mx-auto">
            Don&apos;t just take our word for it
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {TESTIMONIALS.map((testimonial, i) => (
            <Card key={i} className="h-full">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow text-yellow" />
                  ))}
                </div>
                <p className="text-text-light text-sm leading-relaxed mb-4 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-heading font-bold text-text text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-text-muted">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
