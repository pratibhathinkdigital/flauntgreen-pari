"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { getSizeGuide } from "@/data/sizeGuide";

export default function SizeGuideModal({
  open,
  onClose,
  breadcrumbPath = "",
  productSlug = "",
  collectionName = "",
  collectionSlug = "",
  categoryName = "",
  categorySlug = "",
  categorySection = "",
  isDogProduct = false,
}) {
  const { title, image, pdf, width, height } = getSizeGuide({
    breadcrumbPath,
    productSlug,
    collectionName,
    collectionSlug,
    categoryName,
    categorySlug,
    categorySection,
    isDogProduct,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Size Guide"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div
        className="relative w-full max-w-5xl bg-white shadow-2xl rounded-xl p-6 md:p-8"
        style={{ maxHeight: "90vh", overflowY: "auto" }}
      >
        <button
          onClick={onClose}
          aria-label="Close size guide"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mt-4">
          <h3
            className="font-heading mb-4 pr-10"
            style={{
              fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
              fontSize: "26px",
              color: "#1a1a1a",
            }}
          >
            {title}
          </h3>

          {image ? (
            <>
              <div className="w-full overflow-hidden rounded-lg bg-[#F7F7F5]">
                <Image
                  src={encodeURI(image)}
                  alt={title}
                  width={width}
                  height={height}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
              {pdf ? (
                <a
                  href={encodeURI(pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm uppercase tracking-[2px] text-[#8C7A4E] underline"
                >
                  Open size chart in a new tab
                </a>
              ) : null}
            </>
          ) : pdf ? (
            <>
              <div className="w-full overflow-hidden rounded-lg bg-[#F7F7F5]">
                <iframe
                  src={encodeURI(pdf)}
                  title={title}
                  className="h-[65vh] w-full border-0"
                />
              </div>
              <a
                href={encodeURI(pdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm uppercase tracking-[2px] text-[#8C7A4E] underline"
              >
                Open size chart in a new tab
              </a>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
