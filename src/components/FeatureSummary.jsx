import {
  HiOutlineArchiveBox, HiOutlineCube, HiOutlineShoppingCart, HiOutlineBanknotes,
  HiOutlineBuildingOffice2, HiOutlineBellAlert, HiOutlineChartBar, HiOutlineUsers,
} from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { Card } from "./ui/Primitives";

const summary = [
  { icon: HiOutlineArchiveBox, title: "Inventory", desc: "Stock control, transfers, adjustments and movement tracking." },
  { icon: HiOutlineCube, title: "Products", desc: "Products, SKUs, barcodes, categories, brands and variants." },
  { icon: HiOutlineShoppingCart, title: "Purchases", desc: "Suppliers, purchase orders, invoices and goods received." },
  { icon: HiOutlineBanknotes, title: "Sales", desc: "Customers, sales orders, invoices and returns." },
  { icon: HiOutlineBuildingOffice2, title: "Warehouses", desc: "Multiple locations, branches and stock transfers." },
  { icon: HiOutlineBellAlert, title: "Alerts", desc: "Low stock, expiry, overstock and reorder alerts." },
  { icon: HiOutlineChartBar, title: "Reports", desc: "Stock, sales, purchase, profit and valuation reports." },
  { icon: HiOutlineUsers, title: "Users", desc: "Roles, permissions and access management." },
];

export default function FeatureSummary() {
  return (
    <section className="bg-line-100/40 py-24 sm:py-28">
      <Container>
        <SectionHeader eyebrow="Full capability map" title="Everything SAAG Covers" align="center" />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summary.map((s, i) => (
            <Card key={s.title} delay={i * 0.05} className="text-left">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-4 text-sm font-semibold text-navy-900">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{s.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
