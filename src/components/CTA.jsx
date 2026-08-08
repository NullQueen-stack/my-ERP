import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import Container from "./ui/Container";

export default function CTA() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-navy-800 bg-navy-900 px-6 py-16 text-center sm:px-16"
        >
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
          <motion.div
            animate={{ opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-16 right-0 h-56 w-56 rounded-full bg-orange-500/30 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Take Control of Your Inventory With SAAG
            </h2>
            <p className="text-balance mt-4 text-base leading-relaxed text-white/70">
              Bring products, purchases, sales, warehouses, customers, suppliers and reports together in one
              powerful inventory management platform.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="focus-ring group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-md transition-all hover:shadow-lg active:scale-[0.98]"
              >
                Request a Demo
                <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="mailto:hello@nahdatgroup.com"
                className="focus-ring inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                Contact Nahdat Group
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
