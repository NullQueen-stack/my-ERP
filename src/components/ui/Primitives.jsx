import { motion } from "framer-motion";

export function StatusBadge({ status }) {
  const map = {
    "In Stock": "bg-mint-500/10 text-mint-500 border-mint-500/20",
    Completed: "bg-mint-500/10 text-mint-500 border-mint-500/20",
    Paid: "bg-mint-500/10 text-mint-500 border-mint-500/20",
    "Low Stock": "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    "Partially Paid": "bg-amber-500/10 text-amber-500 border-amber-500/20",
    "Out of Stock": "bg-rose-500/10 text-rose-500 border-rose-500/20",
    Unpaid: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    "Goods Received": "bg-brand-50 text-brand-700 border-brand-200",
  };
  const cls = map[status] || "bg-line-100 text-ink-500 border-line-200";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cls}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Card({ children, className = "", hover = true, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -4, boxShadow: "var(--shadow-panel)", borderColor: "var(--color-brand-200)" } : undefined}
      className={`rounded-2xl border border-line-200 bg-white p-6 shadow-[var(--shadow-card)] transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function FlowStep({ icon: Icon, label, sub, index, total, orientation = "horizontal" }) {
  return (
    <div className={`flex items-center ${orientation === "horizontal" ? "flex-1 flex-col" : "w-full gap-4"}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.12 }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-card)]">
          <Icon className="h-6 w-6 text-brand-600" />
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-navy-900">{label}</p>
          {sub && <p className="mt-0.5 text-xs text-ink-500">{sub}</p>}
        </div>
      </motion.div>
      {index < total - 1 && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.15 }}
          className={
            orientation === "horizontal"
              ? "mt-7 hidden h-px w-full max-w-[64px] origin-left bg-gradient-to-r from-brand-300 to-line-200 sm:block"
              : "hidden"
          }
        />
      )}
    </div>
  );
}

export function ProgressBar({ value, color = "var(--color-brand-500)" }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-line-100">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
