import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Highlights from "./Highlights/Highlights";
import FAQ from "./FAQ/FAQ";
import Amenities from "./Aminities/Aminities";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";
import FloatingSocials from "./components/FloatingSocials";
import BlockDetail from "./BlockDetail/BlockDetail";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// ScrollToTop + Per-Page SEO Meta component
const PAGE_META = {
  "/": {
    title: "Central Avenue — Premium Commercial Destination | Kamal Vihar, Raipur",
    description:
      "Central Avenue is Kamal Vihar's most vibrant commercial destination — featuring Cafés & Restaurants, retail shops, offices, salons, gyms and ample parking. Possession ready. Enquire now.",
  },
  "/about": {
    title: "About Central Avenue — RERA Approved Commercial Project | Kamal Vihar, Raipur",
    description:
      "Learn about Central Avenue in Kamal Vihar, Raipur. Possession-ready commercial spaces across Blocks A, B, C & D with ample parking and main-road visibility.",
  },
  "/amenities": {
    title: "Amenities & Facilities — Central Avenue | Kamal Vihar, Raipur",
    description:
      "Explore Central Avenue's commercial amenities — sprawling 4W & 2W parking, 24×7 CCTV security, power backup, wide corridors, dining zones, and modern infrastructure.",
  },
  "/contact": {
    title: "Contact & Enquire — Central Avenue | Kamal Vihar, Raipur",
    description:
      "Book a site visit or request unit pricing at Central Avenue, Kamal Vihar, Sector 7B, CBD Chowk, Raipur. Call, WhatsApp, or submit an enquiry form.",
  },
};

function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname];
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", meta.description);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute("href", `https://centralavenueraipur.in${pathname === "/" ? "/" : pathname}`);
    }
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <FAQ />
    </main >
  );
}

function App() {
  return (
    <BrowserRouter>
      <PageMeta />
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/block/:id" element={<BlockDetail />} />
      </Routes>
      <Footer />
      <FloatingSocials />
    </BrowserRouter>
  );
}

export default App;
