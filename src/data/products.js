export const ROASTS = ["All", "Light", "Medium", "Dark"];

export const ESTATES = [
  { name: "Chikmagalur", altitude: "1,100 m", note: "approx." },
  { name: "Coorg", altitude: "1,000 m", note: "approx." },
  { name: "Araku Valley", altitude: "900 m", note: "approx." },
];

export const PROCESS_STEPS = [
  {
    step: "STEP 01",
    title: "Sourced",
    description:
      "Green beans arrive from partner estates in jute bags after drying on raised beds. We cup every lot before buying.",
  },
  {
    step: "STEP 02",
    title: "Roasted",
    description:
      "Roasted in 5 kg batches on a drum roaster. We log time and temperature for each batch so it can be repeated.",
  },
  {
    step: "STEP 03",
    title: "Rested & shipped",
    description:
      "Beans rest for 5–7 days so the gas settles, then are packed in resealable bags and shipped across India.",
  },
];

export const products = [
  {
    id: "kelagur-light",
    name: "Kelagur Estate",
    estate: "Chikmagalur",
    roast: "Light",
    weight: "250g",
    price: 540,
    notes: ["Orange blossom", "Green tea", "Brown sugar"],
    blurb:
      "Bright and tea-like. Best as a pour-over with water just off the boil.",
    bag: "sage",
  },
  {
    id: "araku-microlot-light",
    name: "Araku Valley Micro-lot",
    estate: "Araku",
    roast: "Light",
    weight: "250g",
    price: 620,
    notes: ["Red apple", "Cocoa nib", "Caramel"],
    blurb:
      "Grown by a single farming collective. Sweet, clean, a little fruity.",
    bag: "sage",
  },
  {
    id: "thogarihunkal-medium",
    name: "Thogarihunkal Estate",
    estate: "Chikmagalur",
    roast: "Medium",
    weight: "250g",
    price: 480,
    notes: ["Hazelnut", "Milk chocolate", "Orange peel"],
    blurb:
      "Our everyday bag. Balanced enough for AeroPress, filter or French press.",
    bag: "terracotta",
  },
  {
    id: "siddapur-medium",
    name: "Siddapur Estate",
    estate: "Coorg",
    roast: "Medium",
    weight: "250g",
    price: 510,
    notes: ["Toasted almond", "Jaggery", "Plum"],
    blurb:
      "Round body with a gentle sweetness. Works well with a splash of milk.",
    bag: "terracotta",
  },
  {
    id: "madikeri-dark",
    name: "Madikeri Ridge",
    estate: "Coorg",
    roast: "Dark",
    weight: "250g",
    price: 490,
    notes: ["Dark chocolate", "Roasted walnut", "Black pepper"],
    blurb:
      "Heavy and smoky-sweet. Made for moka pot and south-Indian style decoction.",
    bag: "ink",
  },
  {
    id: "paderu-reserve-dark",
    name: "Paderu Hills Reserve",
    estate: "Araku",
    roast: "Dark",
    weight: "250g",
    price: 650,
    notes: ["Bitter cocoa", "Clove", "Burnt sugar"],
    blurb:
      "Our deepest roast, still sweet at the finish. Good for espresso.",
    bag: "ink",
  },
];
