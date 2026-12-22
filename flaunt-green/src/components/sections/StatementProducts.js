import Image from "next/image";
import Link from "next/link";
import { statementPieces } from "@/lib/content";

const products = [
  {
    id: 1,
    name: "ASYMMETRIC PINTUCKS SHIRT",
    desc: "Women's EcoVero Cowl Neck Top Elevate your wardrobe with this classic cowl top, available in a range of colors to suit your personal style. Crafted from skin-friendly EcoVero fabric, it offers a luxuriously smooth and drapey texture, ensuring comfort and a flattering fit. Its design strikes the perfect balance between modesty and chic sophistication, making it an ideal staple for any wardrobe. The elegant cowl neckline adds a touch of refinement, while the eco-conscious fabric underscores a commitment to sustainability. Versatile and timeless, this top is a must-have for effortless, stylish dressing that aligns with modern, eco-friendly values.",
    price: 2726,
    image: "/assets/SP1.jpeg",
    href: "/products/womens-ecovero-cowl-neck-top-6b0d565148c17/?path=her/topwear",
  },
  {
    id: 2,
    name: "KHADI BLAZER",
    desc: "Women's Khadi Cream Regular Fit Blazer This blazer is a sophisticated piece featuring a deep neckline that adds a modern edge to its classic design. The triangle flaps provide a distinctive, stylish detail, while the welt pockets offer both functionality and a polished look. Functional cuff plackets and a front button reflect traditional tailoring values. The combination of these elements creates a refined yet contemporary silhouette, perfect for both professional and elegant casual wear. This blazer effortlessly merges tailoring with innovative details, making it a versatile addition to any wardrobe.",
    price: 8491,
    image: "/assets/sp2.png",
    href: "/products/womens-khadi-cream-regular-fit-blazer-6b0e530ab7140/?path=her/outerwear",
  },
  {
    id: 3,
    name: "KHADI BIKER JACKET",
    desc: "Men's Khadi Boxy Fit Suit Jacket This boxy suit jacket is crafted from hand-woven stiff khadi fabric, offering a structured and fresh silhouette. The jacket features curved pocket flaps, adding a distinctive design element that enhances its modern appeal. A chest welt pocket provides a classic touch, adding a sleek and functional detail. The use of stiff Khadi fabric ensures the jacket maintains its shape while offering a professional look. This blend of traditional craftsmanship with contemporary design makes the jacket an ideal choice for a standout, refined appearance in both formal and semi-formal settings.",
    price: 8661,
    image: "/assets/SP3.jpeg",
    href: "/products/mens-khadi-boxy-fit-suit-jacket-6b0d2c134e687/?path=him/outerwear",
  },
];

export default function StatementProducts() {
  return (
    <section className="py-[80px] bg-white">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-[40px] px-2 sm:px-4">
          <h2
            className="text-center font-sans font-bold leading-tight mb-3"
            style={{
              fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 3.5vw, 48px)",
              color: "#1C2A3A",
            }}
          >
            {statementPieces.heading}
          </h2>
          <p
            className="text-center mx-auto mb-14"
            style={{
              fontSize: "19px",
              color: "var(--gold)",
            }}
          >
            {statementPieces.subheading}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[44px]">
            {products.map((product) => (
              <Link key={product.id} href={product.href} className="flex flex-col">
                <div className="relative w-full" style={{ aspectRatio: "3 / 4" }}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
                <p
                  className="mt-[18px] font-medium tracking-[0.5px]"
                  style={{
                    color: "var(--gold)",
                    fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
                    fontSize: "22px",
                  }}
                >
                  {product.name}
                </p>
                <p
                  className="mt-2 leading-relaxed line-clamp-2"
                  style={{
                    color: "#3A3A3A",
                    fontSize: "15px",
                  }}
                >
                  {product.desc}
                </p>
                <p
                  className="mt-[10px] font-bold"
                  style={{
                    color: "#1C2A3A",
                    fontSize: "19px",
                  }}
                >
                  ₹{product.price.toLocaleString("en-IN")}.00
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="btn inline-block text-xs uppercase tracking-[1.5px] font-medium px-6 py-[14px] border border-[var(--gold)] bg-transparent text-[#1C2A3A] transition-all duration-[250ms] hover:bg-[var(--gold)] hover:text-[#F5F1E8] rounded-none"
            >
              {statementPieces.buttonText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
