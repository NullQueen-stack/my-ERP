import { HiOutlineTruck, HiOutlineClipboardDocumentList, HiOutlineArchiveBoxArrowDown, HiOutlineCube, HiOutlineDocumentText } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { FlowStep, StatusBadge } from "./ui/Primitives";
import { purchaseOrder } from "../data/mockData";

const steps = [
  { icon: HiOutlineTruck, label: "Supplier", sub: "Choose vendor" },
  { icon: HiOutlineClipboardDocumentList, label: "Purchase Order", sub: "Raise PO" },
  { icon: HiOutlineArchiveBoxArrowDown, label: "Goods Received", sub: "Verify delivery" },
  { icon: HiOutlineCube, label: "Stock Updated", sub: "Auto-reconciled" },
  { icon: HiOutlineDocumentText, label: "Invoice", sub: "Record payment" },
];

export default function PurchaseManagement() {
  const total = purchaseOrder.items.reduce((s, i) => s + i.qty * i.unitCost, 0);
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Purchase module"
          title="Simplify Your Entire Purchase Process"
          description="From supplier selection to invoice, every purchase step updates your stock automatically — with full visibility into payment status and history."
        />

        <div className="mt-14 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          {steps.map((s, i) => (
            <FlowStep key={s.label} icon={s.icon} label={s.label} sub={s.sub} index={i} total={steps.length} />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-2xl overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]">
          <div className="flex items-center justify-between border-b border-line-200 bg-navy-900 px-6 py-4 text-white">
            <div>
              <p className="font-display text-sm font-semibold">{purchaseOrder.poNumber}</p>
              <p className="text-xs text-white/60">{purchaseOrder.date}</p>
            </div>
            <StatusBadge status={purchaseOrder.status} />
          </div>
          <div className="px-6 py-5">
            <p className="text-xs uppercase tracking-wide text-ink-300">Supplier</p>
            <p className="mb-4 text-sm font-medium text-navy-800">{purchaseOrder.supplier}</p>
            <div className="flex flex-col divide-y divide-line-100">
              {purchaseOrder.items.map((i) => (
                <div key={i.product} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-ink-700">{i.product}</span>
                  <span className="font-num text-ink-500">
                    {i.qty} &times; KD {i.unitCost.toFixed(2)} = KD {(i.qty * i.unitCost).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line-200 pt-4">
              <span className="text-sm font-semibold text-navy-900">Purchase Total</span>
              <span className="font-num text-lg font-semibold text-navy-900">KD {total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
