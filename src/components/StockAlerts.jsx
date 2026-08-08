import { motion } from "framer-motion";
import { HiOutlineExclamationTriangle, HiOutlineXCircle, HiOutlineClock, HiOutlineArrowPath } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { stockAlerts } from "../data/mockData";

const iconMap = {
  "Low Stock": HiOutlineExclamationTriangle,
  "Out of Stock": HiOutlineXCircle,
  "Expiring Soon": HiOutlineClock,
  "Reorder Level": HiOutlineArrowPath,
};

const levelStyles = {
  critical: "border-rose-500/20 bg-rose-500/5 text-rose-500",
  warning: "border-amber-500/20 bg-amber-500/5 text-amber-500",
  info: "border-brand-200 bg-brand-50 text-brand-700",
};

export default function StockAlerts() {
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Stay ahead of stockouts"
          title="Never Miss a Stock Alert"
          description="SAAG automatically monitors low stock, out-of-stock, overstock, expiring items and reorder thresholds — so your team can act before it's a problem."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stockAlerts.map((a, i) => {
            const Icon = iconMap[a.type];
            return (
              <motion.div
                key={a.product}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className={`rounded-2xl border p-5 shadow-[var(--shadow-card)] ${levelStyles[a.level]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/70">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-current"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide">{a.type}</p>
                <p className="mt-1 font-display text-sm font-semibold text-navy-900">{a.product}</p>
                <p className="mt-1 text-xs text-ink-500">{a.detail}</p>
                <button className="focus-ring mt-4 inline-flex items-center rounded-lg bg-navy-900 px-3.5 py-2 text-[11px] font-semibold text-white transition-transform hover:scale-[1.03]">
                  Reorder
                </button>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
