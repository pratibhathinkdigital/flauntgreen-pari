export function isEkamProduct(product) {
  const raw = product?.raw || product;
  const name = String(raw?.collection?.name || "").toLowerCase();
  const slug = String(raw?.collection?.slug || "").toLowerCase();
  return name.includes("ekam") || slug.includes("ekam");
}

export function getProductHref(product, path) {
  const collectionHint = isEkamProduct(product) ? "&collection=ekam" : "";
  return `/products/${product.slug}?path=${path}${collectionHint}`;
}
