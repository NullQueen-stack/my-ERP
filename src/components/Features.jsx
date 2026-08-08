import { HiOutlineEye, HiOutlineBuildingStorefront, HiOutlineShoppingCart, HiOutlineBellAlert, HiOutlineChartBar, HiOutlineShieldCheck } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { Card } from "./ui/Primitives";

const features = [
  { icon: HiOutlineEye, title: "Real-Time Inventory Visibility", desc: "See stock levels update instantly across every product, category and location — no delays, no guesswork." },
  { icon: HiOutlineBuildingStorefront, title: "Multi-Location Management", desc: "Run one warehouse or fifty branches from a single dashboard, with clear stock-by-location breakdowns." },
  { icon: HiOutlineShoppingCart, title: "Purchase & Sales Control", desc: "Manage the full order lifecycle — from purchase orders and goods received to invoices and returns." },
  { icon: HiOutlineBellAlert, title: "Automated Stock Alerts", desc: "Get notified the moment items hit low stock, reorder level, or approach expiry — before it becomes a problem." },
  { icon: HiOutlineChartBar, title: "Powerful Reporting", desc: "Turn raw transactions into stock, sales, purchase and profit reports your team can act on immediately." },
  { icon: HiOutlineShieldCheck, title: "Role-Based Access", desc: "Give every teammate exactly the permissions their role needs — nothing more, nothing less." },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Why teams choose SAAG"
          title="Everything You Need to Manage Inventory With Confidence"
          description="SAAG brings every moving part of your inventory operation — products, stock, purchases, sales and reporting — into one dependable system."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card key={f.title} delay={i * 0.06} className="group">
              <div className="gradient-orange-brand mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[length:200%_auto] bg-left text-white opacity-90 shadow-sm transition-all duration-500 group-hover:bg-right group-hover:opacity-100 group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-navy-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
