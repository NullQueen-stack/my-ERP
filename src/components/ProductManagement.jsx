import { motion } from "framer-motion";
import { HiOutlineTag, HiOutlineQrCode, HiOutlinePhoto, HiOutlineCalculator, HiOutlineScale, HiOutlineArchiveBoxArrowDown } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { StatusBadge } from "./ui/Primitives";
import { products } from "../data/mockData";

const attributes = [
  { icon: HiOutlineTag, label: "Name & SKU" },
  { icon: HiOutlineQrCode, label: "Barcode" },
  { icon: HiOutlineScale, label: "Unit of Measurement" },
  { icon: HiOutlineCalculator, label: "Purchase & Selling Price" },
  { icon: HiOutlinePhoto, label: "Product Images" },
  { icon: HiOutlineArchiveBoxArrowDown, label: "Minimum Stock Level" },
];

export default function ProductManagement() {
  return (
    <section id="modules" className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Product module"
              title="Complete Product Management"
              description="Manage the full product lifecycle — from creation to retirement — with rich attributes, pricing and stock rules attached to every SKU."
            />
            <div className="mt-8 grid grid-cols-2 gap-3">
              {attributes.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex items-center gap-2.5 rounded-xl border border-line-200 bg-white p-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <a.icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-navy-800">{a.label}</span>
                </motion.div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-500">
              Add, edit or retire products in seconds — with category, brand, tax rules and status kept consistent
              across every warehouse and branch.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]">
              <div className="flex items-center justify-between border-b border-line-200 bg-line-100/50 px-5 py-3.5">
                <p className="text-sm font-semibold text-navy-900">Products</p>
                <span className="rounded-lg bg-navy-900 px-3 py-1.5 text-[11px] font-semibold text-white">+ Add Product</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line-200 text-[11px] uppercase tracking-wide text-ink-300">
                      <th className="px-5 py-3 font-medium">Product</th>
                      <th className="py-3 font-medium">Category</th>
                      <th className="py-3 font-medium text-right">Stock</th>
                      <th className="py-3 font-medium text-right">Price</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <motion.tr
                        key={p.sku}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-line-100 last:border-0 hover:bg-brand-50/40"
                      >
                        <td className="flex items-center gap-3 px-5 py-3.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-50 text-[10px] font-bold text-brand-700">
                            {p.name.slice(0, 2).toUpperCase()}
                          </span>
                          <div>
                            <p className="font-medium text-navy-800">{p.name}</p>
                            <p className="font-num text-[11px] text-ink-300">{p.sku}</p>
                          </div>
                        </td>
                        <td className="py-3.5 text-ink-500">{p.category}</td>
                        <td className="font-num py-3.5 text-right text-navy-800">{p.stock}</td>
                        <td className="font-num py-3.5 text-right text-navy-800">KD {p.price.toFixed(2)}</td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={p.status} />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
