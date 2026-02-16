"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

import { X } from "lucide-react";
import { Button } from "@/components/ui";
import { GENDERS, AGE_GROUPS } from "@/lib/constants";

const CATEGORIES = [
  { value: "traditional-wear", label: "Traditional Wear" },
  { value: "fancy-dress", label: "Fancy Dress" },
  { value: "festive-wear", label: "Festive Wear" },
  { value: "theme-costumes", label: "Theme Costumes" },
  { value: "dance-costumes", label: "Dance Costumes" },
];

export function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategories = searchParams.get("category")?.split(",").filter(Boolean) || [];
  const activeGenders = searchParams.get("gender")?.split(",").filter(Boolean) || [];
  const activeAgeGroups = searchParams.get("age")?.split(",").filter(Boolean) || [];

  const updateFilters = (key: string, values: string[]) => {
    const params = new URLSearchParams(searchParams.toString());
    if (values.length > 0) {
      params.set(key, values.join(","));
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const toggleFilter = (key: string, value: string, current: string[]) => {
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilters(key, next);
  };

  const clearAll = () => {
    router.push(pathname, { scroll: false });
  };

  const hasFilters = activeCategories.length > 0 || activeGenders.length > 0 || activeAgeGroups.length > 0;

  return (
    <aside className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-bold text-text">Filters</h2>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-coral-dark hover:text-coral transition-colors"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeCategories.includes(cat.value)}
                onChange={() => toggleFilter("category", cat.value, activeCategories)}
                className="h-4 w-4 rounded border-gray text-sky focus:ring-sky/30"
              />
              <span className="text-sm text-text">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Gender</h3>
        <div className="space-y-2">
          {GENDERS.map((g) => (
            <label key={g.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeGenders.includes(g.value)}
                onChange={() => toggleFilter("gender", g.value, activeGenders)}
                className="h-4 w-4 rounded border-gray text-sky focus:ring-sky/30"
              />
              <span className="text-sm text-text">{g.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Age Group */}
      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Age Group</h3>
        <div className="space-y-2">
          {AGE_GROUPS.map((ag) => (
            <label key={ag.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeAgeGroups.includes(ag.value)}
                onChange={() => toggleFilter("age", ag.value, activeAgeGroups)}
                className="h-4 w-4 rounded border-gray text-sky focus:ring-sky/30"
              />
              <span className="text-sm text-text">{ag.label}</span>
            </label>
          ))}
        </div>
      </div>

      {hasFilters && (
        <Button variant="outline" size="sm" className="w-full" onClick={clearAll}>
          Clear All Filters
        </Button>
      )}
    </aside>
  );
}
