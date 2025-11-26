import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import ProductsPage from "./components/pages/ProductsPage";
import ServicesPage from "./components/pages/ServicesPage";
import ProductDetailPage from "./components/pages/ProductDetailPage";
import CheckoutPage from "./components/pages/CheckoutPage";
import DashboardPage from "./components/pages/DashboardPage";
import FAQPage from "./components/pages/FAQPage";
import SearchPage from "./components/pages/SearchPage";
import ComparePage from "./components/pages/ComparePage";
import BlogPage from "./components/pages/BlogPage";
import BlogPostPage from "./components/pages/BlogPostPage";
import GamesPage from "./components/pages/GamesPage";
import PrivacyPolicyPage from "./components/pages/PrivacyPolicyPage";
import RefundPolicyPage from "./components/pages/RefundPolicyPage";
import { Toaster } from "./components/ui/toaster";
import LiveChatWidget from "./components/common/LiveChatWidget";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
        </Routes>
        <LiveChatWidget />
        <Toaster />
      </>
    </Suspense>
  );
}

export default App;
