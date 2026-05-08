import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import ProductDetail from "@/pages/ProductDetail";
import Dealers from "@/pages/Dealers";
import Service from "@/pages/Service";
import { Toaster } from "@/components/ui/sonner";
import ScrollToTop from "@/components/layout/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dealers" element={<Dealers />} />
        <Route path="/service" element={<Service />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
