import { motion } from "framer-motion";
import { HiArrowRight, HiOutlinePlay } from "react-icons/hi";
import { HiOutlineCube, HiOutlineExclamationTriangle, HiOutlineArchiveBox } from "react-icons/hi2";
import Container from "./ui/Container";
import AnimatedCounter from "./ui/AnimatedCounter";
import { LineChart } from "./ui/Charts";
import { kpis, transactions } from "../data/mockData";
import { StatusBadge } from "./ui/Primitives";

const heroKpis = [
  { icon: HiOutlineCube, label: "Total Products", value: 1284, tint: "text-brand-600 bg-brand-50" },
  { icon: HiOutlineArchiveBox, label: "Total Stock", value: 48260, tint: "text-mint-500 bg-mint-500/10" },
  { icon: HiOutlineExclamationTriangle, label: "Low Stock", value: 23, tint: "text-amber-500 bg-amber-500/10" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-[104px]">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] opacity-70" />
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-brand-100 blur-3xl opacity-60"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-6rem] top-64 h-72 w-72 rounded-full bg-navy-100 blur-3xl opacity-40"
          style={{ background: "radial-gradient(circle, rgba(15,34,71,0.10), transparent 70%)" }}
        />
        <motion.div
          animate={{ y: [0, -16, 0], x: [0, 12, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-10 top-6 h-52 w-52 rounded-full bg-orange-300 blur-3xl opacity-30"
        />
      </div>

      <Container className="relative flex flex-col items-center pb-8 pt-14 text-center lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 shadow-sm"
        >
          <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-orange-500" />
          Enterprise Inventory Platform by Nahdat Group
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl"
        >
          Complete Control.
          <br />
          <span className="gradient-text">Smarter Inventory.</span> Better Business.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-ink-500 sm:text-lg"
        >
          <span className="font-semibold text-navy-800">SAAG Complete Inventory Management</span> helps businesses
          manage products, stock, purchases, sales, warehouses, suppliers, customers, invoices and reports — from one
          powerful platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="focus-ring group gradient-orange-brand inline-flex items-center gap-2 rounded-lg bg-[length:200%_auto] bg-left px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-orange)] transition-all duration-500 hover:bg-right hover:shadow-lg active:scale-[0.98]"
          >
            Request a Demo
            <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#features"
            className="focus-ring group inline-flex items-center gap-2 rounded-lg border border-line-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-all hover:border-brand-300 hover:text-brand-700 active:scale-[0.98]"
          >
            <HiOutlinePlay className="h-4 w-4 text-brand-600" />
            Explore Features
          </a>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 w-full max-w-5xl"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-2xl border border-line-200 bg-white p-3 shadow-[var(--shadow-panel)] sm:p-4"
          >
            {/* window chrome */}
            <div className="mb-3 flex items-center gap-2 px-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint-500/60" />
              <span className="ml-3 font-num text-[11px] text-ink-300">app.saag.io/dashboard</span>
            </div>

            <div className="rounded-xl border border-line-100 bg-gradient-to-b from-line-100/60 to-white p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between text-left">
                <div>
                  <p className="font-display text-sm font-semibold text-navy-900">Inventory Overview</p>
                  <p className="text-xs text-ink-500">Main Warehouse &middot; Today, 08 Aug 2026</p>
                </div>
                <span className="hidden rounded-full border border-line-200 bg-white px-3 py-1 text-[11px] font-medium text-ink-500 sm:inline-block">
                  Live sync
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {heroKpis.map((k) => (
                  <div key={k.label} className="rounded-xl border border-line-200 bg-white p-3 text-left sm:p-4">
                    <div className={`mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg ${k.tint}`}>
                      <k.icon className="h-4 w-4" />
                    </div>
                    <p className="font-num text-lg font-semibold text-navy-900 sm:text-xl">
                      <AnimatedCounter value={k.value} />
                    </p>
                    <p className="text-[11px] text-ink-500">{k.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 text-left lg:grid-cols-5">
                <div className="rounded-xl border border-line-200 bg-white p-4 lg:col-span-3">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold text-navy-900">Stock Movement</p>
                    <span className="font-num text-[11px] text-mint-500">+18.4%</span>
                  </div>
                  <LineChart data={[12, 18, 14, 22, 19, 27, 24, 31]} width={420} height={110} />
                </div>
                <div className="rounded-xl border border-line-200 bg-white p-4 lg:col-span-2">
                  <p className="mb-3 text-xs font-semibold text-navy-900">Recent Transactions</p>
                  <div className="flex flex-col gap-2.5">
                    {transactions.slice(0, 3).map((t) => (
                      <div key={t.product} className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-navy-800">{t.product}</p>
                          <p className="text-[10px] text-ink-300">{t.type}</p>
                        </div>
                        <StatusBadge status={t.status} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute -left-6 top-10 hidden rounded-xl border border-line-200 bg-white px-4 py-3 shadow-[var(--shadow-panel)] md:block"
          >
            <p className="text-[10px] uppercase tracking-wide text-ink-300">Stock Value</p>
            <p className="font-num text-base font-semibold text-navy-900">
              <AnimatedCounter value={386420} prefix="KD " />
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="absolute -right-4 bottom-8 hidden rounded-xl border border-line-200 bg-white px-4 py-3 shadow-[var(--shadow-panel)] md:block"
          >
            <p className="text-[10px] uppercase tracking-wide text-ink-300">Sales This Month</p>
            <p className="font-num text-base font-semibold text-mint-500">+12.6%</p>
          </motion.div>

          {/* real photo chip — warehouse team on the ground */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="animate-float-slow absolute -bottom-10 left-6 hidden overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-panel)] md:block"
            style={{ width: 132, height: 96 }}
          >
            <img
              src="https://images.pexels.com/photos/4483941/pexels-photo-4483941.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Warehouse staff scanning inventory with a handheld scanner"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
            <span className="absolute bottom-1.5 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
              Live floor
            </span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
