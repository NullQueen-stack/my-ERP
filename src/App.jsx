import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InAction from "./components/InAction";
import Features from "./components/Features";
import DashboardPreview from "./components/DashboardPreview";
import ProductManagement from "./components/ProductManagement";
import CatalogHierarchy from "./components/CatalogHierarchy";
import WarehouseManagement from "./components/WarehouseManagement";
import PurchaseManagement from "./components/PurchaseManagement";
import SalesManagement from "./components/SalesManagement";
import StockManagement from "./components/StockManagement";
import StockAlerts from "./components/StockAlerts";
import SupplierManagement from "./components/SupplierManagement";
import CustomerManagement from "./components/CustomerManagement";
import InvoiceManagement from "./components/InvoiceManagement";
import Reports from "./components/Reports";
import UserManagement from "./components/UserManagement";
import FeatureSummary from "./components/FeatureSummary";
import WhySaag from "./components/WhySaag";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <InAction />
        <Features />
        <DashboardPreview />
        <ProductManagement />
        <CatalogHierarchy />
        <WarehouseManagement />
        <PurchaseManagement />
        <SalesManagement />
        <StockManagement />
        <StockAlerts />
        <SupplierManagement />
        <CustomerManagement />
        <InvoiceManagement />
        <Reports />
        <UserManagement />
        <FeatureSummary />
        <WhySaag />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
