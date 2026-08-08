import { HiOutlineUserCircle, HiOutlineClipboardDocumentCheck, HiOutlineDocumentText, HiOutlineArrowTrendingDown } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { FlowStep } from "./ui/Primitives";
import { LineChart } from "./ui/Charts";
import AnimatedCounter from "./ui/AnimatedCounter";
import { salesTrend } from "../data/mockData";

const steps = [
  { icon: HiOutlineUserCircle, label: "Customer", sub: "Select account" },
  { icon: HiOutlineClipboardDocumentCheck, label: "Sales Order", sub: "Confirm order" },
  { icon: HiOutlineDocumentText, label: "Invoice", sub: "Generate invoice" },
  { icon: HiOutlineArrowTrendingDown, label: "Stock Reduced", sub: "Auto-updated" },
];

const summary = [
  { label: "Sales This Month", value: 128460, prefix: "KD " },
  { label: "Orders Fulfilled", value: 342 },
  { label: "Avg. Order Value", value: 375, prefix: "KD " },
];

export default function SalesManagement() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Sales module"
          title="Manage Sales From Order to Delivery"
          description="Move confidently from customer order to invoice, with stock automatically adjusted the moment a sale is confirmed."
        />

        <div className="mt-14 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          {steps.map((s, i) => (
            <FlowStep key={s.label} icon={s.icon} label={s.label} sub={s.sub} index={i} total={steps.length} />
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="border-b border-line-200 p-6 lg:col-span-1 lg:border-b-0 lg:border-r">
              <p className="mb-5 text-sm font-semibold text-navy-900">Sales Summary</p>
              <div className="flex flex-col gap-5">
                {summary.map((s) => (
                  <div key={s.label}>
                    <p className="font-num text-2xl font-semibold text-navy-900">
                      <AnimatedCounter value={s.value} prefix={s.prefix} />
                    </p>
                    <p className="text-xs text-ink-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 lg:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-navy-900">Sales Trend</p>
                <span className="font-num text-xs text-mint-500">+21.3% growth</span>
              </div>
              <LineChart data={salesTrend} height={170} color="var(--color-mint-500)" fillId="salesMgmtFill" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
