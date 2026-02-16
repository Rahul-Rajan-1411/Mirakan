import { ArrowUpDown, Circle, MoveHorizontal, Ruler } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

const measurements = [
  {
    bodyPart: "Height",
    instruction: "Stand your child against a wall without shoes. Place a flat object on top of their head touching the wall. Mark the spot and measure from the floor to the mark.",
    tip: "Measure in the morning for the most accurate reading.",
    icon: <ArrowUpDown className="h-6 w-6" />,
    color: "bg-sky-light text-sky-dark",
  },
  {
    bodyPart: "Chest",
    instruction: "Wrap the measuring tape around the fullest part of the chest, just under the armpits. Keep the tape level and snug but not tight.",
    tip: "Let your child breathe normally while measuring.",
    icon: <MoveHorizontal className="h-6 w-6" />,
    color: "bg-yellow-light text-yellow-dark",
  },
  {
    bodyPart: "Waist",
    instruction: "Measure around the natural waistline — the narrowest part of the torso, usually just above the belly button.",
    tip: "Don't pull the tape too tight. You should be able to fit one finger between the tape and the body.",
    icon: <Circle className="h-6 w-6" />,
    color: "bg-mint-light text-mint-dark",
  },
  {
    bodyPart: "Hip",
    instruction: "Measure around the fullest part of the hips/bottom area while standing straight.",
    tip: "Make sure the tape is parallel to the floor all the way around.",
    icon: <MoveHorizontal className="h-6 w-6" />,
    color: "bg-coral/20 text-coral-dark",
  },
  {
    bodyPart: "Shoulder",
    instruction: "Measure from the edge of one shoulder to the other, across the back. Find the bony point at the top of each shoulder.",
    tip: "This measurement is crucial for structured costumes like sherwanis.",
    icon: <Ruler className="h-6 w-6" />,
    color: "bg-sky-light text-sky-dark",
  },
  {
    bodyPart: "Arm Length",
    instruction: "With arm slightly bent, measure from the shoulder point down to the wrist bone.",
    tip: "Bend the elbow slightly for a natural measurement.",
    icon: <Ruler className="h-6 w-6" />,
    color: "bg-yellow-light text-yellow-dark",
  },
  {
    bodyPart: "Leg Length",
    instruction: "Measure from the crotch seam (inseam) straight down to the ankle bone while standing.",
    tip: "For lehenga/ghagra, measure from waist to desired hem length instead.",
    icon: <Ruler className="h-6 w-6" />,
    color: "bg-mint-light text-mint-dark",
  },
];

export function MeasurementInstructions() {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-text mb-2">How to Measure</h2>
      <p className="text-text-light mb-6">Use a soft measuring tape for the best results. All measurements are in centimeters (cm).</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {measurements.map((m) => (
          <Card key={m.bodyPart}>
            <CardContent className="pt-5">
              <div className="flex gap-4">
                <div className={`shrink-0 flex items-center justify-center w-12 h-12 rounded-xl ${m.color}`}>
                  {m.icon}
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-text mb-1">{m.bodyPart}</h3>
                  <p className="text-sm text-text-light leading-relaxed mb-2">{m.instruction}</p>
                  <p className="text-xs text-sky-dark font-medium">Tip: {m.tip}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
