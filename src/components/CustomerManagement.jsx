import { motion } from "framer-motion";
import { HiOutlineUserGroup } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { customers } from "../data/mockData";
import { StatusBadge } from "./ui/Primitives";

export default function CustomerManagement() {
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Customer module"
          title="Everything You Need to Know About Your Customers"
          description="Track customer details, purchase history, outstanding balances and returns without switching between spreadsheets."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]"
        >
          <div className="flex items-center gap-2.5 border-b border-line-200 bg-white px-6 py-4">
            <HiOutlineUserGroup className="h-5 w-5 text-brand-600" />
            <p className="text-sm font-semibold text-navy-900">Customer Directory</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-line-200 text-[11px] uppercase tracking-wide text-ink-300">
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="py-3 font-medium text-right">Orders</th>
                  <th className="py-3 font-medium text-right">Outstanding</th>
                  <th className="py-3 font-medium">Last Order</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.name} className="border-b border-line-100 last:border-0 hover:bg-brand-50/40">
                    <td className="px-6 py-3.5 font-medium text-navy-800">{c.name}</td>
                    <td className="font-num py-3.5 text-right text-navy-800">{c.orders}</td>
                    <td className="font-num py-3.5 text-right text-navy-800">KD {c.outstanding.toFixed(2)}</td>
                    <td className="py-3.5 text-ink-500">{c.lastOrder}</td>
                    <td className="px-6 py-3.5">
                      <StatusBadge status={c.outstanding > 0 ? "Pending" : "Paid"} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
