import { motion } from "framer-motion";
import {
  HiOutlineArrowDownTray, HiOutlineArrowUpTray, HiOutlineArrowsRightLeft, HiOutlineAdjustmentsHorizontal,
  HiOutlineExclamationTriangle, HiOutlineClock, HiOutlineLockClosed, HiOutlineCheckCircle,
} from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import AnimatedCounter from "./ui/AnimatedCounter";

const stockTypes = [
  { icon: HiOutlineArrowDownTray, label: "Stock In", value: 8200, tint: "bg-mint-500/10 text-mint-500" },
  { icon: HiOutlineArrowUpTray, label: "Stock Out", value: 6440, tint: "bg-rose-500/10 text-rose-500" },
  { icon: HiOutlineAdjustmentsHorizontal, label: "Stock Adjustment", value: 112, tint: "bg-amber-500/10 text-amber-500" },
  { icon: HiOutlineArrowsRightLeft, label: "Stock Transfer", value: 340, tint: "bg-brand-500/10 text-brand-600" },
  { icon: HiOutlineCheckCircle, label: "Opening Stock", value: 42500, tint: "bg-navy-700/10 text-navy-700" },
  { icon: HiOutlineExclamationTriangle, label: "Damaged Stock", value: 18, tint: "bg-rose-500/10 text-rose-500" },
  { icon: HiOutlineClock, label: "Expired Stock", value: 9, tint: "bg-amber-500/10 text-amber-500" },
  { icon: HiOutlineLockClosed, label: "Reserved Stock", value: 3120, tint: "bg-navy-700/10 text-navy-700" },
];

const timeline = ["Opening Stock", "Stock In", "Available Stock", "Reserved Stock", "Stock Out"];

export default function StockManagement() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06]" />
      <Container className="relative">
        <SectionHeader
          eyebrow="The core of SAAG"
          title="Complete Control Over Your Stock"
          description="Every stock movement — in, out, transferred, adjusted or reserved — is tracked in real time so your numbers are always accurate."
          light
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stockTypes.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.24)" }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${s.tint}`}>
                <s.icon className="h-[18px] w-[18px]" />
              </span>
              <p className="mt-4 font-num text-lg font-semibold text-white">
                <AnimatedCounter value={s.value} />
              </p>
              <p className="mt-0.5 text-xs text-white/50">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
            Stock Movement Timeline
          </p>
          <div className="flex flex-col items-center gap-0 sm:flex-row sm:justify-between">
            {timeline.map((t, i) => (
              <div key={t} className="flex flex-1 flex-col items-center gap-2 sm:flex-row">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.4 }}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-center"
                >
                  <span className="font-num text-[11px] font-semibold text-brand-300">0{i + 1}</span>
                  <span className="text-xs font-medium text-white">{t}</span>
                </motion.div>
                {i < timeline.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    whileInView={{ scaleY: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.15, duration: 0.4 }}
                    className="h-6 w-px bg-gradient-to-b from-brand-400/60 to-transparent sm:h-px sm:w-8 sm:flex-1 sm:bg-gradient-to-r"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
