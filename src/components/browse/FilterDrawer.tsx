"use client";

import { X, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { FilterSidebar } from "./FilterSidebar";

export function FilterDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="lg:hidden"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>

      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] overflow-y-auto",
          "rounded-t-2xl bg-white p-6 shadow-xl lg:hidden",
          "transition-transform duration-300",
          open ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-bold text-text">Filters</h2>
          <button
            onClick={() => setOpen(false)}
            className="p-2 text-text-light hover:text-text rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <FilterSidebar />
        <div className="mt-6">
          <Button variant="primary" className="w-full" onClick={() => setOpen(false)}>
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
}
