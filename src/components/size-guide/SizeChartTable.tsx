import { Card } from "@/components/ui";

const sizeData = [
  { label: "XS", age: "1-2 years", height: "80-90", chest: "48-50", waist: "46-48", hip: "50-52", shoulder: "20-22", arm: "25-28", leg: "30-34" },
  { label: "S", age: "3-4 years", height: "90-105", chest: "52-54", waist: "50-52", hip: "54-56", shoulder: "23-25", arm: "30-34", leg: "38-42" },
  { label: "M", age: "5-6 years", height: "105-115", chest: "56-58", waist: "54-56", hip: "58-60", shoulder: "26-28", arm: "36-40", leg: "46-50" },
  { label: "L", age: "7-8 years", height: "115-130", chest: "60-64", waist: "58-60", hip: "62-66", shoulder: "29-31", arm: "42-46", leg: "54-58" },
  { label: "XL", age: "9-10 years", height: "130-140", chest: "66-70", waist: "62-64", hip: "68-72", shoulder: "32-34", arm: "48-52", leg: "62-66" },
  { label: "XXL", age: "11-12 years", height: "140-155", chest: "72-76", waist: "66-68", hip: "74-78", shoulder: "35-37", arm: "54-58", leg: "70-74" },
];

export function SizeChartTable() {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-text mb-2">Size Chart</h2>
      <p className="text-text-light mb-6">All measurements are in centimeters (cm). Choose the size that matches most of your child&apos;s measurements.</p>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-sky text-white">
                <th className="px-4 py-3 text-left font-semibold">Size</th>
                <th className="px-4 py-3 text-left font-semibold">Age</th>
                <th className="px-4 py-3 text-left font-semibold">Height</th>
                <th className="px-4 py-3 text-left font-semibold">Chest</th>
                <th className="px-4 py-3 text-left font-semibold">Waist</th>
                <th className="px-4 py-3 text-left font-semibold">Hip</th>
                <th className="px-4 py-3 text-left font-semibold">Shoulder</th>
                <th className="px-4 py-3 text-left font-semibold">Arm</th>
                <th className="px-4 py-3 text-left font-semibold">Leg</th>
              </tr>
            </thead>
            <tbody>
              {sizeData.map((row, i) => (
                <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-off-white"}>
                  <td className="px-4 py-3 font-bold text-sky-dark">{row.label}</td>
                  <td className="px-4 py-3 text-text-light">{row.age}</td>
                  <td className="px-4 py-3">{row.height}</td>
                  <td className="px-4 py-3">{row.chest}</td>
                  <td className="px-4 py-3">{row.waist}</td>
                  <td className="px-4 py-3">{row.hip}</td>
                  <td className="px-4 py-3">{row.shoulder}</td>
                  <td className="px-4 py-3">{row.arm}</td>
                  <td className="px-4 py-3">{row.leg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
