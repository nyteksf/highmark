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

    const stage = sequence.querySelector(".hero-sculpture-stage");
    const intro = sequence.querySelector(".highmark-intro");
    const introHeading = intro?.querySelector("h2");
    const smallScreen = window.matchMedia("(max-width: 991px)");

    function align() {
      const r = wordsBox();
      const s = sequence.getBoundingClientRect();
      const center = r.top - s.top + r.height / 2;
      sequence.style.setProperty("--sculpture-center", `${center}px`);

      // Tablets and phones: the gem follows the page down out of the hero, as
      // on desktop, and comes to rest centred in the open band above the
      // intro heading. The stage is sticky, and its bottom margin decides
      // where it stops (see responsive.css).
      let stop = 0;
      if (smallScreen.matches && stage && intro && introHeading) {
        const introTop = intro.getBoundingClientRect().top - s.top;
        const headingTop = introHeading.getBoundingClientRect().top - s.top;
        const rest = (introTop + headingTop) / 2;
        stop = Math.max(0, s.height - stage.offsetHeight - rest + center);
      }
      sequence.style.setProperty("--sculpture-stop", `${stop}px`);
    }

    align();
    document.fonts?.ready.then(align);
    const observer = new ResizeObserver(align);
    observer.observe(heading);
    observer.observe(hero);
    if (intro) observer.observe(intro);
    window.addEventListener("resize", align);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", align);
    };
  }, []);
  return (
    <>
      <LoadingScreen pageRef={homeRef} />
      <main id="home" ref={homeRef}>
        <Navbar />
        <div className="hero-scroll-sequence" ref={sequenceRef}>
          <div className="hero-sculpture-stage" aria-hidden="true">
            <img
              src="/images/checkmark-fallback.webp"
              srcSet="/images/checkmark-fallback-400.webp 400w, /images/checkmark-fallback.webp 765w"
              sizes="(max-width: 991px) 36vw, min(44.5vw, 70vh)"
              alt=""
              className="sculpture"
            />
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
      </main>
    </>
  );
}
