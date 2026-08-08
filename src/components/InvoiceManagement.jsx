import { motion } from "framer-motion";
import { HiOutlineDocumentCheck } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { StatusBadge } from "./ui/Primitives";
import { salesInvoice } from "../data/mockData";

export default function InvoiceManagement() {
  const subtotal = salesInvoice.items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const tax = subtotal * salesInvoice.taxRate;
  const total = subtotal + tax;
  const paid = 300;

  return (
    <section id="reports" className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Invoicing module"
              title="Simple, Accurate Invoice & Payment Management"
              description="Generate purchase and sales invoices automatically, track paid, unpaid and partial payments, and export clean, tax-ready PDFs."
            />
            <ul className="mt-8 flex flex-col gap-3">
              {["Purchase & sales invoices", "Paid / unpaid / partial tracking", "Automatic tax calculation", "Print-ready PDF invoices"].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-ink-700">
                  <HiOutlineDocumentCheck className="h-[18px] w-[18px] text-brand-600" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]">
              <div className="flex items-start justify-between border-b border-dashed border-line-200 p-6">
                <div className="flex h-9 items-center rounded-lg border border-dashed border-navy-300/50 px-2.5 text-[9px] font-semibold uppercase tracking-wide text-navy-500">
                  [ SAAG LOGO ]
                </div>
                <div className="text-right">
                  <p className="font-display text-sm font-bold text-navy-900">Invoice</p>
                  <p className="font-num text-xs text-ink-500">{salesInvoice.invoiceNumber}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-6 pt-5 text-xs">
                <div>
                  <p className="text-ink-300">Billed to</p>
                  <p className="font-medium text-navy-800">{salesInvoice.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-ink-300">Date</p>
                  <p className="font-medium text-navy-800">{salesInvoice.date}</p>
                </div>
              </div>
              <div className="px-6 py-5">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-line-200 text-[10px] uppercase tracking-wide text-ink-300">
                      <th className="pb-2 font-medium">Item</th>
                      <th className="pb-2 font-medium text-right">Qty</th>
                      <th className="pb-2 font-medium text-right">Price</th>
                      <th className="pb-2 font-medium text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesInvoice.items.map((i) => (
                      <tr key={i.product} className="border-b border-line-100">
                        <td className="py-2.5 text-ink-700">{i.product}</td>
                        <td className="font-num py-2.5 text-right text-ink-500">{i.qty}</td>
                        <td className="font-num py-2.5 text-right text-ink-500">{i.unitPrice.toFixed(2)}</td>
                        <td className="font-num py-2.5 text-right font-medium text-navy-800">
                          {(i.qty * i.unitPrice).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-ink-500">
                    <span>Subtotal</span>
                    <span className="font-num">KD {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-ink-500">
                    <span>Tax (5%)</span>
                    <span className="font-num">KD {tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-navy-900">
                    <span>Total Due</span>
                    <span className="font-num">KD {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between bg-line-100/60 px-6 py-4">
                <span className="text-xs text-ink-500">Paid KD {paid.toFixed(2)} of KD {total.toFixed(2)}</span>
                <StatusBadge status={salesInvoice.status} />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
