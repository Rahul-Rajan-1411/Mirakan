import { Shirt } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  productName: string;
  gender: string;
}

export function ImageGallery({ productName, gender }: ImageGalleryProps) {
  const bgColor = gender === "girls" ? "bg-coral/10" : gender === "boys" ? "bg-sky-light" : "bg-mint-light";

  return (
    <div className={cn("rounded-2xl overflow-hidden", bgColor)}>
      <div className="aspect-[4/5] flex flex-col items-center justify-center p-8">
        <Shirt className="h-24 w-24 text-text-muted/30 mb-4" />
        <p className="text-sm text-text-muted text-center">{productName}</p>
        <p className="text-xs text-text-muted/60 mt-1">Product image placeholder</p>
      </div>
    </div>
  );
}
