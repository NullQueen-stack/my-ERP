import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineSquares2X2, HiOutlineCube, HiOutlineShoppingCart, HiOutlineBanknotes,
  HiOutlineArchiveBox, HiOutlineChartBar,
} from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import AnimatedCounter from "./ui/AnimatedCounter";
import { LineChart, BarChart, DonutChart } from "./ui/Charts";
import { StatusBadge } from "./ui/Primitives";
import {
  kpis, transactions, products, stockMovement, purchaseTrend, salesTrend,
  inventoryDistribution, purchaseOrder, salesInvoice,
} from "../data/mockData";

const TABS = [
  { id: "overview", label: "Overview", icon: HiOutlineSquares2X2 },
  { id: "products", label: "Products", icon: HiOutlineCube },
  { id: "purchases", label: "Purchases", icon: HiOutlineShoppingCart },
  { id: "sales", label: "Sales", icon: HiOutlineBanknotes },
  { id: "stock", label: "Stock", icon: HiOutlineArchiveBox },
  { id: "reports", label: "Reports", icon: HiOutlineChartBar },
];

function KpiRow() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {kpis.map((k) => (
        <div key={k.label} className="rounded-xl border border-line-200 bg-white p-4">
          <p className="font-num text-lg font-semibold text-navy-900 sm:text-xl">
            <AnimatedCounter value={k.value} prefix={k.prefix} suffix={k.suffix?.includes("units") ? "" : ""} />
            {k.suffix?.includes("units") && <span className="ml-1 text-xs font-normal text-ink-300">units</span>}
          </p>
          <p className="mt-1 text-[11px] text-ink-500">{k.label}</p>
          <p className={`mt-1 font-num text-[11px] font-medium ${k.up ? "text-mint-500" : "text-rose-500"}`}>{k.trend}</p>
        </div>
      ))}
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="flex flex-col gap-5">
      <KpiRow />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-navy-900">Stock Movement</p>
            <span className="font-num text-xs text-mint-500">+18.4% vs last period</span>
          </div>
          <LineChart data={stockMovement} height={160} />
        </div>
        <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-2">
          <p className="mb-4 text-sm font-semibold text-navy-900">Inventory Distribution</p>
          <div className="flex items-center gap-5">
            <DonutChart segments={inventoryDistribution} size={128} thickness={18} />
            <div className="flex flex-col gap-2.5">
              {inventoryDistribution.map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-ink-500">{s.label}</span>
                  <span className="font-num ml-auto font-medium text-navy-900">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-line-200 bg-white p-5">
        <p className="mb-4 text-sm font-semibold text-navy-900">Recent Transactions</p>
        <TransactionsTable />
      </div>
    </div>
  );
}

function TransactionsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-line-200 text-[11px] uppercase tracking-wide text-ink-300">
            <th className="pb-2.5 font-medium">Product</th>
            <th className="pb-2.5 font-medium">Transaction</th>
            <th className="pb-2.5 font-medium text-right">Quantity</th>
            <th className="pb-2.5 font-medium">Location</th>
            <th className="pb-2.5 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.product + t.type} className="border-b border-line-100 last:border-0 hover:bg-brand-50/40">
              <td className="py-3 font-medium text-navy-800">{t.product}</td>
              <td className="py-3 text-ink-500">{t.type}</td>
              <td className={`py-3 text-right font-num font-medium ${t.qty.startsWith("-") ? "text-rose-500" : "text-mint-500"}`}>
                {t.qty}
              </td>
              <td className="py-3 text-ink-500">{t.location}</td>
              <td className="py-3">
                <StatusBadge status={t.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductsTab() {
  return (
    <div className="rounded-xl border border-line-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-navy-900">Product Catalog</p>
        <span className="font-num text-xs text-ink-300">1,284 products</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line-200 text-[11px] uppercase tracking-wide text-ink-300">
              <th className="pb-2.5 font-medium">Product</th>
              <th className="pb-2.5 font-medium">SKU</th>
              <th className="pb-2.5 font-medium">Category</th>
              <th className="pb-2.5 font-medium text-right">Stock</th>
              <th className="pb-2.5 font-medium text-right">Price</th>
              <th className="pb-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.sku} className="border-b border-line-100 last:border-0 hover:bg-brand-50/40">
                <td className="flex items-center gap-3 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-[10px] font-semibold text-brand-600">
                    {p.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="font-medium text-navy-800">{p.name}</span>
                </td>
                <td className="font-num py-3 text-ink-500">{p.sku}</td>
                <td className="py-3 text-ink-500">{p.category}</td>
                <td className="font-num py-3 text-right text-navy-800">{p.stock}</td>
                <td className="font-num py-3 text-right text-navy-800">KD {p.price.toFixed(2)}</td>
                <td className="py-3">
                  <StatusBadge status={p.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PurchasesTab() {
  const total = purchaseOrder.items.reduce((s, i) => s + i.qty * i.unitCost, 0);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-3">
        <p className="mb-3 text-sm font-semibold text-navy-900">Purchase Trend</p>
        <BarChart data={purchaseTrend.slice(-8)} labels={["J", "F", "M", "A", "M", "J", "J", "A"]} height={150} color="var(--color-navy-700)" />
      </div>
      <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-navy-900">{purchaseOrder.poNumber}</p>
          <StatusBadge status={purchaseOrder.status} />
        </div>
        <p className="text-xs text-ink-500">{purchaseOrder.supplier}</p>
        <div className="mt-4 flex flex-col gap-2">
          {purchaseOrder.items.map((i) => (
            <div key={i.product} className="flex items-center justify-between text-xs">
              <span className="text-ink-700">{i.product}</span>
              <span className="font-num text-ink-500">
                {i.qty} &times; KD {i.unitCost.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line-100 pt-3">
          <span className="text-xs font-semibold text-navy-900">Total</span>
          <span className="font-num text-sm font-semibold text-navy-900">KD {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function SalesTab() {
  const subtotal = salesInvoice.items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const tax = subtotal * salesInvoice.taxRate;
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-3">
        <p className="mb-3 text-sm font-semibold text-navy-900">Sales Trend</p>
        <LineChart data={salesTrend} height={150} color="var(--color-mint-500)" fillId="salesFill" />
      </div>
      <div className="rounded-xl border border-line-200 bg-white p-5 lg:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-navy-900">{salesInvoice.invoiceNumber}</p>
          <StatusBadge status={salesInvoice.status} />
        </div>
        <p className="text-xs text-ink-500">{salesInvoice.customer}</p>
        <div className="mt-4 flex flex-col gap-2">
          {salesInvoice.items.map((i) => (
            <div key={i.product} className="flex items-center justify-between text-xs">
              <span className="text-ink-700">{i.product}</span>
              <span className="font-num text-ink-500">
                {i.qty} &times; KD {i.unitPrice.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-1.5 border-t border-line-100 pt-3 text-xs">
          <div className="flex justify-between text-ink-500">
            <span>Subtotal</span>
            <span className="font-num">KD {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-ink-500">
            <span>Tax (5%)</span>
            <span className="font-num">KD {tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-navy-900">
            <span>Total</span>
            <span className="font-num">KD {(subtotal + tax).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StockTab() {
  const stages = [
    { label: "Opening Stock", value: 42500 },
    { label: "Stock In", value: 8200 },
    { label: "Available", value: 48260 },
    { label: "Reserved", value: 3120 },
    { label: "Stock Out", value: 6440 },
  ];
  return (
    <div className="rounded-xl border border-line-200 bg-white p-5">
      <p className="mb-6 text-sm font-semibold text-navy-900">Stock Movement Timeline</p>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        {stages.map((s, i) => (
          <div key={s.label} className="flex flex-1 items-center gap-3 sm:flex-col sm:text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-brand-200 bg-brand-50 sm:mx-auto"
            >
              <span className="font-num text-xs font-bold text-brand-700">
                <AnimatedCounter value={s.value} />
              </span>
            </motion.div>
            <div>
              <p className="text-xs font-medium text-navy-800">{s.label}</p>
            </div>
            {i < stages.length - 1 && (
              <div className="hidden h-px flex-1 bg-gradient-to-r from-brand-200 to-line-200 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsTab() {
  const reportCards = [
    { label: "Stock Valuation", value: "KD 386,420", color: "text-navy-900" },
    { label: "Gross Profit (MTD)", value: "KD 41,280", color: "text-mint-500" },
    { label: "Purchase Returns", value: "KD 1,860", color: "text-rose-500" },
    { label: "Sales Returns", value: "KD 940", color: "text-rose-500" },
  ];
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {reportCards.map((r) => (
          <div key={r.label} className="rounded-xl border border-line-200 bg-white p-4">
            <p className={`font-num text-base font-semibold ${r.color}`}>{r.value}</p>
            <p className="mt-1 text-[11px] text-ink-500">{r.label}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-line-200 bg-white p-5">
        <p className="mb-3 text-sm font-semibold text-navy-900">Sales vs Purchases</p>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="mb-2 text-xs text-ink-500">Purchases</p>
            <BarChart data={purchaseTrend.slice(-6)} height={110} color="var(--color-navy-700)" />
          </div>
          <div>
            <p className="mb-2 text-xs text-ink-500">Sales</p>
            <BarChart data={salesTrend.slice(-6)} height={110} color="var(--color-brand-500)" />
          </div>
        </div>
      </div>
    </div>
  );
}

const TAB_CONTENT = {
  overview: OverviewTab,
  products: ProductsTab,
  purchases: PurchasesTab,
  sales: SalesTab,
  stock: StockTab,
  reports: ReportsTab,
};

export default function DashboardPreview() {
  const [active, setActive] = useState("overview");
  const ActiveComponent = TAB_CONTENT[active];

  return (
    <section id="dashboard" className="bg-gradient-to-b from-white to-brand-50/30 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Live product walkthrough"
          title="Your Entire Inventory at a Glance"
          description="Explore SAAG the way your team would — switch between modules to see how products, purchases, sales, stock and reports work together."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]"
        >
          <div className="flex flex-wrap gap-1 border-b border-line-200 bg-line-100/50 p-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`focus-ring relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  active === tab.id ? "text-navy-900" : "text-ink-500 hover:text-navy-800"
                }`}
              >
                {active === tab.id && (
                  <motion.span
                    layoutId="dashboard-tab"
                    className="absolute inset-0 rounded-lg bg-white shadow-[var(--shadow-card)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <tab.icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
