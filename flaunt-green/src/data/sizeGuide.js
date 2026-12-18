const DOG_TOGS_SLUGS = [
  "skippers-shirt",
  "hatch-coat",
  "sailors-shirt",
  "high-tide-coat",
  "reversible-lehenga-dress",
  "reversible-bandhgala",
];

const EKAM_SLUGS = [
  "empathy-tee",
  "empathy-t-shirt",
  "karma-tee",
  "karma-t-shirt",
  "ahimsa-tee",
  "ahimsa-t-shirt",
  "moksha-tee",
  "moksha-t-shirt",
];

const SIZE_GUIDES = {
  dog: {
    title: "Dog Togs Size Guide",
    image: "/assets/dogtogs/dog-size-guide.jpg",
    width: 1024,
    height: 857,
  },
  women: {
    title: "Women's Size Guide",
    image: "/assets/collections/Women's Size Chart.jpg",
    width: 1367,
    height: 503,
    pdf: "/assets/collections/Women's Size Chart.pdf",
  },
  men: {
    title: "Men's Size Guide",
    image: "/assets/collections/Men's Size Chart.jpg",
    width: 2733,
    height: 1006,
  },
  unisex: {
    title: "Unisex Size Guide",
    image: "/assets/collections/Unisex Size Chart.jpg",
    width: 1367,
    height: 503,
    pdf: "/assets/collections/Unisex Size Chart .pdf",
  },
};

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

export function getSizeGuide(context = {}) {
  const {
    breadcrumbPath = "",
    productSlug = "",
    collectionName = "",
    collectionSlug = "",
    categoryName = "",
    categorySlug = "",
    categorySection = "",
    isDogProduct = false,
  } = context;

  const rawPath = String(breadcrumbPath || "").toLowerCase();
  const path = normalize(rawPath);
  const slug = normalize(productSlug);
  const collection = normalize(`${collectionName} ${collectionSlug}`);
  const category = normalize(`${categoryName} ${categorySlug}`);
  const section = normalize(categorySection);
  const isHim = section === "him" || /\b(him|men)\b/.test(rawPath);
  const isUnisex = section === "unisex" || category.includes("unisex") || /\bunisex\b/.test(rawPath);

  if (
    isDogProduct ||
    path.includes("dog") ||
    collection.includes("dog") ||
    DOG_TOGS_SLUGS.some((dogSlug) => slug.startsWith(normalize(dogSlug)))
  ) {
    return SIZE_GUIDES.dog;
  }

  if (
    collection.includes("ekam") ||
    path.includes("ekam") ||
    EKAM_SLUGS.some((ekamSlug) => slug.startsWith(normalize(ekamSlug)))
  ) {
    return SIZE_GUIDES.unisex;
  }

  if (collection.includes("pristine") || path.includes("pristine")) {
    return isHim ? SIZE_GUIDES.men : SIZE_GUIDES.women;
  }

  if (isHim) return SIZE_GUIDES.men;
  if (isUnisex) return SIZE_GUIDES.unisex;
  return SIZE_GUIDES.women;
}
