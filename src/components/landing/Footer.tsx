import Link from "next/link";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "FAQ", href: "#faq" },
];

const followLinks = [
  { label: "LinkedIn", href: "#footer" },
  { label: "Instagram", href: "#footer" },
  { label: "WhatsApp", href: "#footer" },
];

export function Footer() {
  return (
    <footer id="footer" className="w-full bg-white pt-10 md:pt-14 pb-8 px-5 md:px-[40px] min-[1200px]:px-[80px]">
      <div className="max-w-[1352px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12 pb-10 md:pb-12">
          {/* Left Brand Block */}
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <img src="/assets/logo.png" alt="Tresra Logo" />
            </a>
            <p className="footer-tagline">
              One platform to manage your bookings, team, and everyday operations.
            </p>
          </div>

          {/* Right Link Columns */}
          <div className="footer-links-group">
            <div className="shrink-0">
              <h3 className="footer-heading mb-4">Product</h3>
              <ul className="space-y-3">
                {productLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="footer-link whitespace-nowrap">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <h3 className="footer-heading mb-4">Follow</h3>
              <ul className="space-y-3">
                {followLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="footer-link whitespace-nowrap">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <h3 className="footer-heading mb-4">Contact</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact-us" className="footer-link whitespace-nowrap">
                    WhatsApp
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-[#ebebeb] pt-6 text-center">
          <p className="footer-copyright">
            © 2026 Tresra, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
