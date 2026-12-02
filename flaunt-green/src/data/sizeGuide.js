// Actual measurement charts shown in the PDP "Size Guide" modal.
// Measurements are in inches unless noted otherwise.

export const WOMEN_SIZE_CHART = [
  { size: "XS", bust: "33–34", waist: "25–26", hips: "35–36" },
  { size: "S",  bust: "35–36", waist: "27–28", hips: "37–38" },
  { size: "M",  bust: "37–38", waist: "29–30", hips: "39–40" },
  { size: "L",  bust: "39–40", waist: "31–32", hips: "41–42" },
  { size: "XL", bust: "41–42", waist: "33–34", hips: "43–44" },
  { size: "XXL", bust: "43–44", waist: "35–36", hips: "45–46" },
];

export const MEN_SIZE_CHART = [
  { size: "S",  chest: "36–38", waist: "30–32", length: "27–28" },
  { size: "M",  chest: "38–40", waist: "32–34", length: "28–29" },
  { size: "L",  chest: "40–42", waist: "34–36", length: "29–30" },
  { size: "XL", chest: "42–44", waist: "36–38", length: "30–31" },
  { size: "XXL", chest: "44–46", waist: "38–40", length: "31–32" },
];

export const PET_SIZE_CHART = [
  { size: "XS",  neck: "8-12",  girth: "15-17", length: "8-10" },
  { size: "S",   neck: "12-16", girth: "19-21", length: "11-13" },
  { size: "M",   neck: "16-18", girth: "23-25", length: "16-18" },
  { size: "L",   neck: "18-20", girth: "27-29", length: "18-20" },
  { size: "XL",  neck: "20-22", girth: "30-34", length: "20-24" },
  { size: "XXL", neck: "22-24", girth: "36-40", length: "26-30" },
];

const DOG_TOGS_SLUGS = [
  "skippers-shirt",
  "hatch-coat",
  "sailors-shirt",
  "high-tide-coat",
  "reversible-lehenga-dress",
  "reversible-bandhgala",
];

/**
 * Resolve which chart to show on the PDP based on the customer's
 * navigation path gender segment ("her", "him", "dog-togs", "dog_togs")
 * or product slug/collection fallback.
 */
export function getSizeGuide(breadcrumbPath = "", productSlug = "", collectionName = "") {
  const p = (breadcrumbPath || "").toLowerCase();
  const cleanSlug = (productSlug || "").trim().toLowerCase();
  const collection = (collectionName || "").toLowerCase();
  const isDogProduct =
    /dog/.test(p) ||
    /dog/.test(collection) ||
    DOG_TOGS_SLUGS.some((s) => cleanSlug === s || cleanSlug.startsWith(`${s}-`));

  if (isDogProduct) {
    return {
      // title: "Dog Togs Size Guide",
      chart: PET_SIZE_CHART,
      image: "/assets/dogtogs/dog-size-guide.jpg",
      // note: "Measure around the neck, chest girth, and back length. If between sizes, size up for comfort.",
    };
  }
  if (/him/.test(p)) return { title: "Men's Size Guide", chart: MEN_SIZE_CHART, note: "Measurements in inches. If between sizes, we recommend sizing up for a relaxed fit." };
  return { title: "Women's Size Guide", chart: WOMEN_SIZE_CHART, note: "Measurements in inches. If between sizes, we recommend sizing up for a relaxed fit." };
}