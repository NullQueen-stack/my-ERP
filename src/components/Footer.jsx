import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineGlobeAlt, HiOutlineMapPin } from "react-icons/hi2";
import { FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import Container from "./ui/Container";

const linkGroups = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "#home" },
      { label: "Features", href: "#features" },
      { label: "Modules", href: "#modules" },
      { label: "Reports", href: "#reports" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About SAAG", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Request Demo", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line-200 bg-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex h-10 w-fit items-center rounded-lg border border-dashed border-navy-300/50 px-3 text-[11px] font-semibold uppercase tracking-wide text-navy-500">
              [ NAHDAT GROUP LOGO ]
            </div>
            <p className="font-display mt-4 text-base font-bold text-navy-900">SAAG — Complete Inventory Management</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
              An enterprise-ready inventory platform by Nahdat Group, built to give businesses complete control over
              products, stock, purchases, sales and reporting.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[FaLinkedinIn, FaXTwitter, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media link"
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-line-200 text-ink-500 transition-colors hover:border-brand-300 hover:text-brand-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {linkGroups.map((g) => (
              <div key={g.title}>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">{g.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="focus-ring text-sm text-ink-500 transition-colors hover:text-brand-700">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">Get in Touch</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-500">
              <li className="flex items-center gap-2.5"><HiOutlinePhone className="h-4 w-4 text-brand-500" /> +965 XXXX XXXX</li>
              <li className="flex items-center gap-2.5"><HiOutlineEnvelope className="h-4 w-4 text-brand-500" /> hello@nahdatgroup.com</li>
              <li className="flex items-center gap-2.5"><HiOutlineGlobeAlt className="h-4 w-4 text-brand-500" /> www.nahdatgroup.com</li>
              <li className="flex items-start gap-2.5"><HiOutlineMapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> Kuwait City, Kuwait</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line-200 pt-8 sm:flex-row">
          <p className="text-xs text-ink-300">© 2026 Nahdat Group. All Rights Reserved.</p>
          <p className="text-xs text-ink-300">SAAG is a product of Nahdat Group.</p>
        </div>
      </Container>
    </footer>
  );
}
