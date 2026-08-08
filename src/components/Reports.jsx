import { motion } from "framer-motion";
import { HiOutlineDocumentChartBar } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { BarChart, LineChart, DonutChart } from "./ui/Charts";
import AnimatedCounter from "./ui/AnimatedCounter";
import { reportsList, purchaseTrend, salesTrend, inventoryDistribution } from "../data/mockData";

const kpiStrip = [
  { label: "Gross Revenue (YTD)", value: 842600, prefix: "KD " },
  { label: "Gross Profit Margin", value: 34, suffix: "%" },
  { label: "Stock Turnover Rate", value: 6, suffix: "x" },
];

export default function Reports() {
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Reports & insights"
          title="Turn Inventory Data Into Business Insights"
          description="Twelve built-in reports cover every angle of your operation — stock, purchases, sales, profit and returns — ready to export whenever you need them."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {kpiStrip.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-2xl border border-line-200 bg-white p-6"
            >
              <p className="font-num text-2xl font-semibold text-navy-900">
                <AnimatedCounter value={k.value} prefix={k.prefix} suffix={k.suffix} />
              </p>
              <p className="mt-1 text-xs text-ink-500">{k.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-line-200 bg-white p-6 lg:col-span-2"
          >
            <p className="mb-4 text-sm font-semibold text-navy-900">Purchases vs Sales</p>
            <LineChart data={salesTrend} height={150} color="var(--color-brand-500)" fillId="reportSalesFill" />
            <div className="mt-1">
              <BarChart data={purchaseTrend} height={80} color="var(--color-line-200)" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-line-200 bg-white p-6"
          >
            <p className="mb-4 text-sm font-semibold text-navy-900">Inventory Distribution</p>
            <div className="flex flex-col items-center gap-4">
              <DonutChart segments={inventoryDistribution} />
              <div className="flex w-full flex-col gap-2">
                {inventoryDistribution.map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-ink-500">{s.label}</span>
                    <span className="font-num ml-auto font-medium text-navy-900">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-6 rounded-2xl border border-line-200 bg-white p-6"
        >
          <p className="mb-4 text-sm font-semibold text-navy-900">Available Reports</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {reportsList.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03, duration: 0.35 }}
                whileHover={{ x: 2 }}
                className="flex items-center gap-2 rounded-lg border border-line-200 px-3 py-2.5 text-xs font-medium text-ink-700 hover:border-brand-300 hover:text-brand-700"
              >
                <HiOutlineDocumentChartBar className="h-4 w-4 shrink-0 text-brand-500" />
                {r}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
