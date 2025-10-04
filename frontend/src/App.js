import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PackageCards from "./components/PackageCards";
import Features from "./components/Features";
import ProductShowcase from "./components/ProductShowcase";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import PaymentSuccess from "./pages/PaymentSuccess";
import Packages from "./pages/Packages";
import Products from "./pages/Products";
import Channels from "./pages/Channels";
import Contact from "./pages/Contact";
import Support from "./pages/Support";
import SimpleStream from "./pages/SimpleStream";
import { Toaster } from "./components/ui/toaster";
import { AuthProvider } from "./contexts/AuthContext";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <PackageCards />
      <Features />
      <ProductShowcase />
      <Testimonials />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/channels" element={<Channels />} />
            <Route path="/products" element={<Products />} />
            <Route path="/support" element={<Support />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-canceled" element={<Home />} />
            <Route path="/test-stream" element={<SimpleStream />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </AuthProvider>
  );
}

export default App;