import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { Shirt } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="py-20">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sky-light mb-4">
            <Shirt className="h-8 w-8 text-sky-dark" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-text mb-3">Costume Not Found</h1>
          <p className="text-text-light mb-6">
            This costume doesn&apos;t exist or is no longer available.
          </p>
          <Link href="/browse">
            <Button variant="primary">Browse All Costumes</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
