import { motion } from "framer-motion";
import { HiChevronRight } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { categories } from "../data/mockData";

const levels = ["Category", "Subcategory", "Brand", "Product", "Variant"];

export default function CatalogHierarchy() {
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Catalog structure"
          title="Organize Your Product Catalog"
          description="Structure categories, subcategories, brands, units, attributes and variants so every product stays easy to find and report on."
        />

        <div className="mt-10 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-500">
          {levels.map((l, i) => (
            <div key={l} className="flex items-center gap-2">
              <span className="rounded-full border border-line-200 bg-white px-3 py-1.5 text-navy-800">{l}</span>
              {i < levels.length - 1 && <HiChevronRight className="h-3.5 w-3.5 text-brand-400" />}
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-line-200 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <p className="font-display text-base font-semibold text-navy-900">{cat.name}</p>
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-300">Subcategories</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.subcategories.map((s) => (
                    <span key={s} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-300">Brands</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.brands.map((b) => (
                    <span key={b} className="rounded-full border border-line-200 px-2.5 py-1 text-[11px] font-medium text-ink-700">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
