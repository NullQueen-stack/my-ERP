import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import Container from "./ui/Container";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Modules", href: "#modules" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Reports", href: "#reports" },
  { label: "About SAAG", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line-200 bg-white/90 shadow-[0_1px_0_rgba(16,21,31,0.04)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 items-center rounded-lg border border-dashed border-navy-300/40 bg-navy-900/[0.03] px-3 text-[11px] font-semibold uppercase tracking-wide text-navy-700">
            [ NAHDAT GROUP LOGO ]
          </div>
          <div className="hidden h-6 w-px bg-line-200 sm:block" />
          <div className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-bold leading-none text-navy-900">SAAG</span>
            <span className="text-[10px] leading-none text-ink-500">Inventory Management</span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`focus-ring relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                active === link.href ? "text-brand-700" : "text-ink-500 hover:text-navy-900"
              }`}
            >
              {link.label}
              {active === link.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-brand-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="focus-ring gradient-orange-brand hidden rounded-lg bg-[length:200%_auto] bg-left px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-500 hover:bg-right hover:shadow-md active:scale-[0.98] sm:inline-flex"
          >
            Request a Demo
          </a>
          <button
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((o) => !o)}
            className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-line-200 text-navy-900 lg:hidden"
          >
            {open ? <HiOutlineX className="h-5 w-5" /> : <HiOutlineMenu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line-200 bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-lg px-3 py-3 text-sm font-medium text-ink-700 hover:bg-brand-50 hover:text-brand-700"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="focus-ring mt-2 rounded-lg bg-navy-900 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Request a Demo
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
