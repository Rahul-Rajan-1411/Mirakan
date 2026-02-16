import { Metadata } from "next";
import { Container } from "@/components/ui";
import { MeasurementInstructions, SizeChartTable, FindMySize } from "@/components/size-guide";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Find the perfect size for your child with our detailed measurement guide and size chart. Easy step-by-step instructions.",
};

export default function SizeGuidePage() {
  return (
    <div className="py-8 md:py-12">
      <Container>
        <div className="mb-10">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-text mb-2">
            Size Guide
          </h1>
          <p className="text-text-light text-lg">
            Get the perfect fit every time. Follow our measurement guide to find the right size for your child.
          </p>
        </div>

        <div className="space-y-12">
          <FindMySize />
          <SizeChartTable />
          <MeasurementInstructions />
        </div>
      </Container>
    </div>
  );
}
