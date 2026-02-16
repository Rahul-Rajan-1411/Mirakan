"use client";

import { Container, Button } from "@/components/ui";
import { AlertTriangle } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-20">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coral/20 mb-4">
            <AlertTriangle className="h-8 w-8 text-coral-dark" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-text mb-3">Something went wrong</h1>
          <p className="text-text-light mb-6">
            We encountered an unexpected error. Please try again.
          </p>
          <Button variant="primary" onClick={reset}>
            Try Again
          </Button>
        </div>
      </Container>
    </div>
  );
}
