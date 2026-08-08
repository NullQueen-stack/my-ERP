import { motion } from "framer-motion";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { ProgressBar } from "./ui/Primitives";
import { warehouses } from "../data/mockData";

export default function WarehouseManagement() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Warehouse module"
          title="Manage Inventory Across Every Location"
          description="Track capacity and stock across every warehouse and branch, and move inventory between locations with a full audit trail."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex flex-col items-center gap-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 rounded-xl border border-navy-700 bg-navy-900 px-5 py-3.5 text-white shadow-[var(--shadow-panel)]"
              >
                <HiOutlineBuildingOffice2 className="h-5 w-5" />
                <span className="text-sm font-semibold">Main Warehouse</span>
              </motion.div>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="w-px bg-line-200"
              />
              <span className="text-[11px] font-medium uppercase tracking-wide text-ink-300">Stock Available</span>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="w-px bg-line-200"
              />
              <div className="grid w-full grid-cols-3 gap-3">
                {["Branch A", "Branch B", "Branch C"].map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="rounded-lg border border-line-200 bg-white px-2 py-3 text-center shadow-[var(--shadow-card)]"
                  >
                    <p className="text-xs font-semibold text-navy-900">{b}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {warehouses.map((w, i) => {
              const utilization = Math.round((w.stock / w.capacity) * 100);
              return (
                <motion.div
                  key={w.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-line-200 bg-white p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-sm font-semibold text-navy-900">{w.name}</p>
                      <p className="text-xs text-ink-500">{w.type} location</p>
                    </div>
                    <span className="font-num text-xs font-semibold text-brand-700">{utilization}%</span>
                  </div>
                  <div className="mt-4">
                    <ProgressBar value={utilization} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-ink-500">
                    <span className="font-num">{w.stock.toLocaleString()} in stock</span>
                    <span className="font-num">{w.capacity.toLocaleString()} capacity</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
