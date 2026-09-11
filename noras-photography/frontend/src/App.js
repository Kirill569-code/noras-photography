import { useEffect, useState } from "react";
import "./App.css";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { LanguageProvider } from "./i18n";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import Gallery from "./components/Gallery";
import Services from "./components/Services";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="App bg-[#0a0a0a] text-neutral-50 min-h-screen antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Manifesto />
          <Gallery />
          <Services onSelect={setSelectedService} />
          <Booking selectedService={selectedService} />
        </main>
        <Footer />
        <Toaster theme="dark" position="bottom-right" />
      </div>
    </LanguageProvider>
  );
}
