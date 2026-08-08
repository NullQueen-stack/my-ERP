// Realistic sample data used throughout the SAAG product site.
// Replace with live data / API responses in a real integration.

export const kpis = [
  { label: "Total Products", value: 1284, suffix: "", trend: "+4.2%", up: true },
  { label: "Total Stock", value: 48260, suffix: " units", trend: "+2.1%", up: true },
  { label: "Low Stock Items", value: 23, suffix: "", trend: "+6", up: false },
  { label: "Out of Stock", value: 7, suffix: "", trend: "-2", up: true },
  { label: "Stock Value", value: 386420, suffix: "", prefix: "KD ", trend: "+3.8%", up: true },
];

export const products = [
  { name: "Samsung Keyboard", sku: "SKB-1042", category: "Computer Accessories", stock: 5, price: 8.5, status: "Low Stock" },
  { name: "Dell Monitor 24\u2033", sku: "DMN-2210", category: "Electronics", stock: 64, price: 62.0, status: "In Stock" },
  { name: "HP Laptop 15\u2033", sku: "HPL-3387", category: "Electronics", stock: 20, price: 285.0, status: "In Stock" },
  { name: "Logitech Mouse", sku: "LGM-0931", category: "Computer Accessories", stock: 0, price: 6.25, status: "Out of Stock" },
  { name: "Canon Printer G2010", sku: "CPR-5521", category: "Office Equipment", stock: 12, price: 74.0, status: "In Stock" },
  { name: "USB-C Cable 2m", sku: "USC-1187", category: "Computer Accessories", stock: 210, price: 2.75, status: "In Stock" },
];

export const categories = [
  {
    name: "Electronics",
    subcategories: ["Laptops", "Monitors", "Storage"],
    brands: ["Dell", "HP", "Samsung"],
  },
  {
    name: "Computer Accessories",
    subcategories: ["Input Devices", "Cables", "Adapters"],
    brands: ["Logitech", "Samsung", "Anker"],
  },
  {
    name: "Office Equipment",
    subcategories: ["Printers", "Scanners", "Shredders"],
    brands: ["Canon", "HP", "Epson"],
  },
];

export const warehouses = [
  { name: "Main Warehouse", capacity: 20000, stock: 15600, type: "Central" },
  { name: "Branch A", capacity: 6000, stock: 4980, type: "Retail" },
  { name: "Branch B", capacity: 5000, stock: 2340, type: "Retail" },
  { name: "Branch C", capacity: 4000, stock: 3720, type: "Retail" },
];

export const purchaseOrder = {
  poNumber: "PO-2026-0148",
  supplier: "Al-Faisal Electronics Trading Co.",
  date: "04 Aug 2026",
  status: "Goods Received",
  items: [
    { product: "Dell Monitor 24\u2033", qty: 30, unitCost: 54.0 },
    { product: "HP Laptop 15\u2033", qty: 10, unitCost: 260.0 },
    { product: "USB-C Cable 2m", qty: 150, unitCost: 1.9 },
  ],
};

export const salesInvoice = {
  invoiceNumber: "INV-2026-3312",
  customer: "Bayan Trading Est.",
  date: "06 Aug 2026",
  status: "Partially Paid",
  items: [
    { product: "HP Laptop 15\u2033", qty: 3, unitPrice: 285.0 },
    { product: "Logitech Mouse", qty: 12, unitPrice: 6.25 },
  ],
  taxRate: 0.05,
};

export const suppliers = [
  { name: "Al-Faisal Electronics Trading Co.", products: 48, outstanding: 4250, lastOrder: "04 Aug 2026" },
  { name: "Gulf Office Supplies", products: 21, outstanding: 0, lastOrder: "22 Jul 2026" },
  { name: "Zain Technology Distributors", products: 36, outstanding: 1180, lastOrder: "30 Jul 2026" },
];

export const customers = [
  { name: "Bayan Trading Est.", orders: 58, outstanding: 612.5, lastOrder: "06 Aug 2026" },
  { name: "Al-Noor Retail Group", orders: 34, outstanding: 0, lastOrder: "01 Aug 2026" },
  { name: "Marina Business Center", orders: 19, outstanding: 145.0, lastOrder: "28 Jul 2026" },
];

export const transactions = [
  { product: "Samsung Keyboard", type: "Stock In", qty: "+50", location: "Main Warehouse", status: "Completed" },
  { product: "Dell Monitor 24\u2033", type: "Sale", qty: "-10", location: "Branch A", status: "Completed" },
  { product: "HP Laptop 15\u2033", type: "Transfer", qty: "20", location: "Main \u2192 Branch B", status: "Completed" },
  { product: "Canon Printer G2010", type: "Purchase Return", qty: "-4", location: "Main Warehouse", status: "Pending" },
  { product: "USB-C Cable 2m", type: "Stock In", qty: "+300", location: "Main Warehouse", status: "Completed" },
];

export const stockAlerts = [
  { type: "Low Stock", product: "Samsung Keyboard", detail: "5 units remaining", level: "warning" },
  { type: "Out of Stock", product: "Logitech Mouse", detail: "0 units available", level: "critical" },
  { type: "Expiring Soon", product: "Thermal Receipt Paper", detail: "Expires in 12 days", level: "warning" },
  { type: "Reorder Level", product: "Canon Printer G2010", detail: "At reorder threshold", level: "info" },
];

export const stockMovement = [12, 18, 14, 22, 19, 27, 24, 31, 28, 35, 33, 40];
export const purchaseTrend = [8, 10, 9, 13, 12, 15, 14, 17, 16, 19, 18, 21];
export const salesTrend = [14, 16, 15, 19, 21, 20, 25, 24, 28, 27, 31, 34];

export const inventoryDistribution = [
  { label: "Electronics", value: 46, color: "var(--color-brand-500)" },
  { label: "Computer Accessories", value: 32, color: "var(--color-brand-300)" },
  { label: "Office Equipment", value: 22, color: "var(--color-navy-700)" },
];

export const roles = [
  { name: "Administrator", permissions: ["Products", "Purchases", "Sales", "Warehouses", "Reports", "Users"] },
  { name: "Manager", permissions: ["Products", "Purchases", "Sales", "Reports"] },
  { name: "Inventory Staff", permissions: ["Products", "Stock", "Transfers"] },
  { name: "Sales Staff", permissions: ["Sales", "Customers", "Invoices"] },
  { name: "Purchase Staff", permissions: ["Purchases", "Suppliers", "Goods Received"] },
  { name: "Accountant", permissions: ["Invoices", "Payments", "Reports"] },
];

export const allModules = ["Products", "Purchases", "Sales", "Warehouses", "Stock", "Transfers", "Customers", "Suppliers", "Invoices", "Payments", "Reports", "Users", "Goods Received"];

export const reportsList = [
  "Stock Report", "Stock Valuation", "Purchase Report", "Sales Report", "Profit Report",
  "Low-Stock Report", "Expiry Report", "Supplier Report", "Customer Report",
  "Stock Movement Report", "Purchase Return Report", "Sales Return Report",
];
