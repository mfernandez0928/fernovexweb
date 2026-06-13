import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ApexKaratPage from "./pages/ApexKaratPage";
import ApexScalperPage from "./pages/ApexScalperPage";
import BuyApexKaratPage from "./pages/BuyApexKaratPage";
import AdminPage from "./pages/AdminPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isProductPage =
    pathname.startsWith("/products/") || pathname.startsWith("/buy/");

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/apex-karat" element={<ApexKaratPage />} />
        <Route path="/products/apex-scalper" element={<ApexScalperPage />} />
        <Route path="/buy/apex-karat" element={<BuyApexKaratPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      <Footer />
      {!isProductPage && (
        <div className="fixed bottom-6 right-6 z-40">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse glow-accent" />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}
