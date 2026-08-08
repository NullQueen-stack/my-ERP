import { motion } from "framer-motion";

export function Eyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-line-200 bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
      {children}
    </div>
  );
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        className={`font-display text-balance text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-balance text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-ink-500"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
