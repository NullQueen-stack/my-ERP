import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";

const points = [
  "Centralized inventory across every product and location",
  "Real-time stock visibility for every team",
  "Reduced stock errors and discrepancies",
  "Faster, more accurate purchasing",
  "Better sales control from order to invoice",
  "Multi-location support built in from day one",
  "Automated alerts before stock runs out",
  "Actionable, exportable reports",
  "Secure, role-based user access",
];

export default function WhySaag() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy-900 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <Container className="relative">
        <SectionHeader
          eyebrow="Why SAAG"
          title="One Platform. Complete Inventory Visibility."
          description="SAAG replaces disconnected spreadsheets and manual processes with a single, reliable source of truth for your entire inventory operation."
          light
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
          {points.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <HiCheckCircle className="h-5 w-5 shrink-0 text-brand-400" />
              <span className="text-sm text-white/85">{p}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
