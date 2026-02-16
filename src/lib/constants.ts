export const RENTAL_PERIODS = [
  { days: 3 as const, label: "3 Days" },
  { days: 7 as const, label: "7 Days" },
  { days: 14 as const, label: "14 Days" },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export const GENDERS = [
  { value: "boys", label: "Boys" },
  { value: "girls", label: "Girls" },
  { value: "unisex", label: "Unisex" },
] as const;

export const AGE_GROUPS = [
  { value: "toddler", label: "Toddler (1-3 yrs)" },
  { value: "kids", label: "Kids (4-8 yrs)" },
  { value: "pre_teen", label: "Pre-Teen (9-12 yrs)" },
] as const;

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
] as const;

export const DELIVERY_FEE = 150;
export const RETURN_FEE = 150;
export const FREE_DELIVERY_THRESHOLD = 2000;

export const DELIVERY_OPTIONS = [
  {
    value: "home_delivery" as const,
    label: "Home Delivery",
    description: `₹${DELIVERY_FEE} delivery fee (Free above ₹${FREE_DELIVERY_THRESHOLD})`,
  },
  {
    value: "store_pickup" as const,
    label: "Store Pickup",
    description: "Free — Pick up from our Coimbatore store",
  },
];

export const RETURN_OPTIONS = [
  {
    value: "courier_return" as const,
    label: "Courier Return",
    description: `₹${RETURN_FEE} return fee`,
  },
  {
    value: "store_dropoff" as const,
    label: "Store Drop-off",
    description: "Free — Drop off at our Coimbatore store",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: "Browse & Pick",
    description: "Explore our collection of adorable costumes and outfits for every occasion.",
    icon: "Search",
  },
  {
    title: "Measure & Size",
    description: "Use our easy measurement guide to find the perfect fit for your little one.",
    icon: "Ruler",
  },
  {
    title: "Rent & Enjoy",
    description: "Choose your rental period, and we'll deliver right to your doorstep.",
    icon: "PartyPopper",
  },
  {
    title: "Return Hassle-Free",
    description: "When done, just drop it off or schedule a pickup. It's that simple!",
    icon: "RotateCcw",
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Coimbatore",
    text: "My daughter looked like a princess in her Diwali outfit! The quality was amazing and the size guide was spot on.",
    rating: 5,
  },
  {
    name: "Anitha Rajan",
    location: "Chennai",
    text: "Why buy when you can rent? My son has worn 4 different costumes for school events this year. Mirakan is a lifesaver!",
    rating: 5,
  },
  {
    name: "Deepa Krishnan",
    location: "Coimbatore",
    text: "The measurement guide made it so easy. No more guessing sizes! Delivery was prompt and return was hassle-free.",
    rating: 5,
  },
];
