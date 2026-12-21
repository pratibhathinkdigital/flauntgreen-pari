import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const footerLinks = [
  {
    heading: "Shop",
    links: [
      { label: "New Arrivals", href: "/shop" },
      { label: "Collections", href: "/collections" },
      { label: "Dog Togs", href: "/dog_togs" },
      { label: "Shop All", href: "/shop" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Journal", href: "/journal" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Shipping Policy", href: "/shipping" },
      { label: "Returns and Exchanges Policy", href: "/returns" },
    ],
  },
];

const contactItems = [
  { icon: FaEnvelope, label: "support@flauntgreen.in", href: "mailto:support@flauntgreen.in" },
  { icon: FaPhone, label: "+91 7710030888", href: "tel:+917710030888" },
  { icon: FaMapMarkerAlt, label: "Mumbai, India" },
];

const socials = [
  { icon: MessageCircle, href: "https://wa.me/917710030888", label: "WhatsApp", target: "_blank", rel: "noopener noreferrer" },
  { icon: Facebook, href: "https://www.facebook.com/share/1Yu472FNV1/", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/flauntgreen/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/flauntgreen?igsh=NnRhcWdsNmlramFs&igsi=NnRhcWdsNmlramFs", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: "#03153D" }}>
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Image
          src="/assets/footer_image1.svg"
          alt=""
          fill
          className="object-cover object-bottom w-full h-full"
          priority
        />
      </div>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 pt-12 pb-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-10 xl:gap-x-14 items-start">
          {/* Logo Block — spans 2 columns on xl */}
          <div className="col-span-2 md:col-span-3 xl:col-span-2 flex flex-col items-start text-left">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/FGLOGONEW.png"
                alt="Flaunt Green"
                width={200}
                height={78}
                className="w-auto h-auto"
                style={{ maxWidth: "200px" }}
                priority
              />
            </Link>
            <p className="mt-[18px] text-sm leading-relaxed" style={{ color: "#D6D9E0" }}>
              Sustainably Crafted. Timeless Fashion.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ icon: Icon, href, label, target, rel }) => (
                <a
                  key={label}
                  href={href}
                  target={target}
                  rel={rel}
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[#9C8148] text-white transition-all duration-[250ms] hover:bg-[#8F7328] hover:scale-105"
                >
                  <Icon className="w-3.5 h-3.5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map(({ heading, links }) => (
            <div key={heading} className="col-span-1">
              <h3 className="text-base font-bold mb-[18px]" style={{ color: "#F5EFE4" }}>
                {heading}
              </h3>
              <ul className="flex flex-col gap-[16px]">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] font-[400] text-[#D6D9E0] transition-colors duration-[250ms] hover:text-[var(--gold)] focus-visible:text-[var(--gold)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="col-span-1 flex flex-col xl:items-end">
            <div className="w-fit text-left">
              <h3 className="text-base font-bold mb-[18px]" style={{ color: "#F5EFE4" }}>
                Contact
              </h3>
              <ul className="flex flex-col gap-[16px]">
                {contactItems.map(({ icon: Icon, label, href }) => {
                  const content = (
                    <>
                      <Icon
                        size={16}
                        className="shrink-0"
                        style={{ transform: "scaleX(-1)" }}
                      />
                      {label}
                    </>
                  );
                  const className = "inline-flex items-center gap-2 text-[14px] font-[400] text-[#D6D9E0]";

                  return (
                    <li key={label}>
                      {href ? (
                        <Link
                          href={href}
                          className={`${className} transition-colors duration-[250ms] hover:text-[var(--gold)] focus-visible:text-[var(--gold)]`}
                        >
                          {content}
                        </Link>
                      ) : (
                        <span className={className}>{content}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-4 xl:gap-x-14 border-t border-white/20 mt-10 pt-5 items-center">
          <p className="col-span-2 md:col-span-2 xl:col-span-2 text-xs" style={{ color: "#8C8C8C" }}>
            &copy; 2026 Flaunt Green. All rights reserved.
          </p>
          <div className="hidden xl:block xl:col-span-3" />
          <p className="col-span-2 md:col-span-1 xl:col-span-1 text-left xl:text-right text-xs whitespace-nowrap" style={{ color: "#8C8C8C" }}>
            Crafted with care by <a href="https://thinkdigitalindia.in/" target="_blank" rel="noopener noreferrer" className="text-[var(--gold)] hover:underline">Think Digital</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
