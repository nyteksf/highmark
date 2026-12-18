import Capabilities from "../components/Capabilities.jsx";
import Facilities from "../components/Facilities.jsx";
import Sculpture from "../components/Sculpture.jsx";
import Services from "../components/Services.jsx";
import { useLayoutEffect, useRef } from "react";
import SubHero from "../components/SubHero.jsx";
import Process from "../components/Process.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import About from "../components/About.jsx";
import Team from "../components/Team.jsx";
import Hero from "../components/Hero.jsx";
import LoadingScreen from "../components/LoadingScreen.jsx";
import "../styles/hero-sequence.css";
import "../styles/page-rhythm.css"; // keep last: settles spacing across the page

export default function Home() {
  const sequenceRef = useRef(null);
  const homeRef = useRef(null);
  useLayoutEffect(() => {
    const sequence = sequenceRef.current;
    const heading = sequence.querySelector(".headings-middle");
    const hero = sequence.querySelector(".home-hero");

    // Measure the actual words ("Gov't." / "Services"), not the frame around them.
    function wordsBox() {
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let top = Infinity;
      let bottom = -Infinity;
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim()) continue;
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (!rect.height) continue;
          top = Math.min(top, rect.top);
          bottom = Math.max(bottom, rect.bottom);
        }
      }
      if (top === Infinity) return heading.getBoundingClientRect();
      return { top, height: bottom - top };
    }

    function align() {
      const r = wordsBox();
      const s = sequence.getBoundingClientRect();
      sequence.style.setProperty("--sculpture-center", `${r.top - s.top + r.height / 2}px`);
    }

    align();
    document.fonts?.ready.then(align);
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
    <>
      <LoadingScreen pageRef={homeRef} />
      <div id="home" ref={homeRef}>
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
        <Team />
        <Facilities />
        <Process />
        <Services />
        <Footer />
      </div>
    </>
  );
}
