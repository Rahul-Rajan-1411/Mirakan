"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button, Input, Card, CardContent } from "@/components/ui";

const sizeRanges = [
  { label: "XS", heightMin: 80, heightMax: 90, chestMin: 48, chestMax: 50, waistMin: 46, waistMax: 48 },
  { label: "S", heightMin: 90, heightMax: 105, chestMin: 52, chestMax: 54, waistMin: 50, waistMax: 52 },
  { label: "M", heightMin: 105, heightMax: 115, chestMin: 56, chestMax: 58, waistMin: 54, waistMax: 56 },
  { label: "L", heightMin: 115, heightMax: 130, chestMin: 60, chestMax: 64, waistMin: 58, waistMax: 60 },
  { label: "XL", heightMin: 130, heightMax: 140, chestMin: 66, chestMax: 70, waistMin: 62, waistMax: 64 },
  { label: "XXL", heightMin: 140, heightMax: 155, chestMin: 72, chestMax: 76, waistMin: 66, waistMax: 68 },
];

function findSize(height: number, chest: number, waist: number): { size: string; confidence: string } | null {
  let bestMatch = "";
  let bestScore = -1;

  for (const range of sizeRanges) {
    let score = 0;
    // Height scoring
    if (height >= range.heightMin && height <= range.heightMax) score += 3;
    else if (height >= range.heightMin - 5 && height <= range.heightMax + 5) score += 1;

    // Chest scoring
    if (chest >= range.chestMin && chest <= range.chestMax) score += 2;
    else if (chest >= range.chestMin - 3 && chest <= range.chestMax + 3) score += 1;

    // Waist scoring
    if (waist >= range.waistMin && waist <= range.waistMax) score += 2;
    else if (waist >= range.waistMin - 3 && waist <= range.waistMax + 3) score += 1;

    if (score > bestScore) {
      bestScore = score;
      bestMatch = range.label;
    }
  }

  if (!bestMatch) return null;

  const confidence = bestScore >= 6 ? "Excellent match" : bestScore >= 4 ? "Good match" : "Approximate match — try checking in-store";

  return { size: bestMatch, confidence };
}

export function FindMySize() {
  const [height, setHeight] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [result, setResult] = useState<{ size: string; confidence: string } | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    setResult(null);
    const h = parseFloat(height);
    const c = parseFloat(chest);
    const w = parseFloat(waist);

    if (!h || !c || !w || h < 60 || h > 180 || c < 40 || c > 90 || w < 40 || w > 80) {
      setError("Please enter valid measurements in cm (height: 60-180, chest: 40-90, waist: 40-80)");
      return;
    }

    const match = findSize(h, c, w);
    setResult(match);
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-text mb-2">Find My Size</h2>
      <p className="text-text-light mb-6">Enter your child&apos;s measurements and we&apos;ll recommend the best size.</p>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <Input
              label="Height (cm)"
              type="number"
              placeholder="e.g. 110"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <Input
              label="Chest (cm)"
              type="number"
              placeholder="e.g. 58"
              value={chest}
              onChange={(e) => setChest(e.target.value)}
            />
            <Input
              label="Waist (cm)"
              type="number"
              placeholder="e.g. 54"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
            />
          </div>

          {error && <p className="text-sm text-coral-dark mb-4">{error}</p>}

          <Button variant="primary" onClick={handleSubmit}>
            <Sparkles className="h-4 w-4" />
            Find My Size
          </Button>

          {result && (
            <div className="mt-6 rounded-xl bg-mint-light/40 border border-mint p-4 text-center">
              <p className="text-sm text-text-light mb-1">Recommended Size</p>
              <p className="font-heading text-4xl font-extrabold text-sky-dark mb-2">{result.size}</p>
              <p className="text-sm text-mint-dark font-medium">{result.confidence}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
