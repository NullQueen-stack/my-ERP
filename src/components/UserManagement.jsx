import { motion } from "framer-motion";
import { HiCheck, HiOutlineShieldCheck } from "react-icons/hi2";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import { roles } from "../data/mockData";

const coreModules = ["Products", "Purchases", "Sales", "Stock", "Customers", "Suppliers", "Invoices", "Reports", "Users"];

export default function UserManagement() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Users & permissions"
          title="The Right Access for the Right People"
          description="Assign role-based permissions so administrators, managers and staff each see exactly what their job requires."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-line-200 bg-white shadow-[var(--shadow-panel)]">
          <div className="flex items-center gap-2.5 border-b border-line-200 bg-line-100/50 px-6 py-4">
            <HiOutlineShieldCheck className="h-5 w-5 text-brand-600" />
            <p className="text-sm font-semibold text-navy-900">Permissions Matrix</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line-200 text-[11px] uppercase tracking-wide text-ink-300">
                  <th className="px-6 py-3 font-medium">Role</th>
                  {coreModules.map((m) => (
                    <th key={m} className="px-2 py-3 text-center font-medium">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {roles.map((r, i) => (
                  <motion.tr
                    key={r.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="border-b border-line-100 last:border-0 hover:bg-brand-50/40"
                  >
                    <td className="px-6 py-3.5 font-medium text-navy-800">{r.name}</td>
                    {coreModules.map((m) => (
                      <td key={m} className="px-2 py-3.5 text-center">
                        {r.permissions.includes(m) ? (
                          <span className="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-mint-500/10 text-mint-500">
                            <HiCheck className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          <span className="mx-auto block h-1 w-1 rounded-full bg-line-200" />
                        )}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
