import { useLayoutEffect, useRef } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Sculpture from "../components/Sculpture.jsx";
import SubHero from "../components/SubHero.jsx";
import Capabilities from "../components/Capabilities.jsx";
import About from "../components/About.jsx";
import Facilities from "../components/Facilities.jsx";
import Process from "../components/Process.jsx";
import Services from "../components/Services.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/hero-sequence.css";

export default function Home() {
  const sequenceRef = useRef(null);
  useLayoutEffect(() => {
    const sequence = sequenceRef.current;
    const heading = sequence.querySelector(".headings-middle");
    const hero = sequence.querySelector(".home-hero");
    function align() {
      const r = heading.getBoundingClientRect();
      const s = sequence.getBoundingClientRect();
      sequence.style.setProperty("--sculpture-center", `${r.top - s.top + r.height / 2}px`);
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(heading);
    observer.observe(hero);
    window.addEventListener("resize", align);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", align);
    };
  }, []);
  return (
    <div id="home">
      <Navbar />
      <div className="hero-scroll-sequence" ref={sequenceRef}>
        <div className="hero-sculpture-stage" aria-hidden="true">
          <img src="/images/checkmark-fallback.png" alt="" className="sculpture" />
          <Sculpture />
        </div>
        <Hero />
        <SubHero />
      </div>
      <Capabilities />
      <About />
      <Facilities />
      <Process />
      <Services />
      <Footer />
    </div>
  );
}
