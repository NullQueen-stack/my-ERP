import { motion } from "framer-motion";
import { HiOutlineBuildingStorefront, HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { suppliers } from "../data/mockData";

export default function SupplierManagement() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Supplier module"
          title="Build Better Supplier Relationships"
          description="Keep supplier details, products supplied, purchase history and outstanding payments organized in one place."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {suppliers.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-line-200 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <HiOutlineBuildingStorefront className="h-5 w-5" />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${s.outstanding > 0 ? "bg-amber-500/10 text-amber-500" : "bg-mint-500/10 text-mint-500"}`}>
                  {s.outstanding > 0 ? "Payment Due" : "Settled"}
                </span>
              </div>
              <p className="mt-4 font-display text-sm font-semibold text-navy-900">{s.name}</p>
              <div className="mt-2 flex items-center gap-3 text-[11px] text-ink-300">
                <span className="flex items-center gap-1"><HiOutlinePhone className="h-3.5 w-3.5" /> +965 2xxx xxxx</span>
                <span className="flex items-center gap-1"><HiOutlineEnvelope className="h-3.5 w-3.5" /> contact@supplier.com</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line-100 pt-4 text-center">
                <div>
                  <p className="font-num text-sm font-semibold text-navy-900">{s.products}</p>
                  <p className="text-[10px] text-ink-500">Products</p>
                </div>
                <div>
                  <p className="font-num text-sm font-semibold text-navy-900">KD {s.outstanding.toFixed(0)}</p>
                  <p className="text-[10px] text-ink-500">Outstanding</p>
                </div>
                <div>
                  <p className="font-num text-sm font-semibold text-navy-900">{s.lastOrder.split(" ")[0]}</p>
                  <p className="text-[10px] text-ink-500">Last Order</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
