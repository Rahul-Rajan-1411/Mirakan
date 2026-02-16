export interface SizeChart {
  id: string;
  size_label: string;
  age_range: string;
  height_cm: string;
  chest_cm: string;
  waist_cm: string;
  hip_cm: string;
  shoulder_cm: string;
  arm_length_cm: string;
  leg_length_cm: string;
}

export interface MeasurementGuide {
  bodyPart: string;
  instruction: string;
  tip: string;
  icon: string;
}
