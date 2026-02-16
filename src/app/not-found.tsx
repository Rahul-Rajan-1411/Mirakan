import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-20">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sky-light mb-4">
            <SearchX className="h-8 w-8 text-sky-dark" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-text mb-3">Page Not Found</h1>
          <p className="text-text-light mb-6">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/">
              <Button variant="primary">Go Home</Button>
            </Link>
            <Link href="/browse">
              <Button variant="outline">Browse Costumes</Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
