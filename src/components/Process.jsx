import { useLayoutEffect, useRef } from "react";

const benefits = [
  {
    title: "Your team stays on the work",
    description:
      "Develop a federal sales channel while keeping your own team focused on existing customers, service delivery and day-to-day operations.",
  },
  {
    title: "A credible federal presence",
    description:
      "Registration is only the beginning. Being registered is not the same as being discoverable, and being discoverable is not the same as being competitive. We help establish a credible federal presence through accurate SAM.gov registrations, strategic industry classifications, professional capability statements and a considered presence across relevant procurement platforms.",
  },
  {
    title: "Greater market visibility",
    description:
      "Know which agencies buy what you sell, how they procure it and which contracts are approaching recompete, often months before a solicitation is published.",
  },
  {
    title: "Early competitive positioning",
    description:
      "Identify relevant government decision-makers and engage through appropriate procurement channels, Sources Sought notices and industry events. Those responses feed the market research a contracting officer relies on. If it shows a reasonable expectation of competitive offers from at least two qualified small businesses at fair market prices, the contract is generally set aside for small businesses. If it doesn't, you may find yourself bidding against firms many times your size.",
  },
  {
    title: "Intelligent pricing and pursuit",
    description:
      "Know what to pursue, what to decline and how to price competitively. Make decisions informed by historical awards, incumbent analysis, competitive conditions and your own operating costs.",
  },
  {
    title: "Cumulative competitive advantage",
    description:
      "Every contract you perform adds to the past performance record evaluators weigh on the next award. Build that record deliberately, and each award becomes the qualification for a larger, more complex one.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const whiteBox = section.querySelector(".white-box");
    const leftTitle = section.querySelector(".left-txt");
    const rightTitle = section.querySelector(".right-txt");

    const cards = Array.from(section.querySelectorAll(".benefits-card"));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const CONFIG = {
      titleTravel: 30,
      titleInset: 30.5,
      entranceDuration: 1.0,
      minimumScale: 0.75,
      maximumScale: 1,
      focusRange: 0.5,
    };

    let frameId = null;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const easeOut = (value) => 1 - Math.pow(1 - value, 3);

    function updateAnimation() {
      frameId = null;

      if (reducedMotion.matches || window.innerWidth < 992) {
        leftTitle.style.removeProperty("--title-offset");
        rightTitle.style.removeProperty("--title-offset");

        cards.forEach((card) => {
          card.style.removeProperty("--card-scale");
        });

        return;
      }

      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight / 2;

      const panelRect = whiteBox.getBoundingClientRect();

      /*
       * SPLIT HEADLINE
       * Starts when the white panel enters the viewport.
       */

      const entranceProgress = clamp(
        (viewportHeight - panelRect.top) /
          (viewportHeight * CONFIG.entranceDuration),
        0,
        1,
      );

      const easedEntrance = entranceProgress;

      const titleOffset =
        (1 - easedEntrance) * CONFIG.titleTravel -
        easedEntrance * CONFIG.titleInset;

      leftTitle.style.setProperty("--title-offset", `${-titleOffset}vw`);

      rightTitle.style.setProperty("--title-offset", `${titleOffset}vw`);

      /*
       * BENEFIT CARDS
       * Enlarge toward the viewport center,
       * then gradually recede.
       */

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();

        const cardCenter = rect.top + rect.height / 2;

        const distance = Math.abs(cardCenter - viewportCenter);

        const focusRange = viewportHeight * CONFIG.focusRange;

        const focus = clamp(1 - distance / focusRange, 0, 1);

        const easedFocus = easeOut(focus);

        const scale =
          CONFIG.minimumScale +
          easedFocus * (CONFIG.maximumScale - CONFIG.minimumScale);

        card.style.setProperty("--card-scale", scale.toFixed(4));
      });
    }

    function requestUpdate() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateAnimation);
    }

    updateAnimation();

    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

    window.addEventListener("resize", requestUpdate);

    reducedMotion.addEventListener("change", requestUpdate);

    const observer = new ResizeObserver(requestUpdate);
    observer.observe(section);
    observer.observe(whiteBox);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      reducedMotion.removeEventListener("change", requestUpdate);

      observer.disconnect();

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section className="benefits" id="process" ref={sectionRef}>
      <div
        className="scroll-track"
        style={{ "--benefit-count": benefits.length }}
      >
        <div className="white-box">
          <div className="left-txt">
            <h2 className="h2 black">Benefits</h2>
          </div>

          <div className="right-txt">
            <h2 className="h2 black">of Highmark</h2>
          </div>

          <div className="middle-list desktop">
            <div className="w-dyn-list">
              <div className="w-dyn-items" role="list">
                {benefits.map((benefit, index) => (
                  <div
                    className="benefits-card w-dyn-item"
                    role="listitem"
                    key={benefit.title}
                  >
                    <div className="grid-points">
                      <div className="icon-benefits">
                        <div className="icon-inside">
                          <div className="title-black">{index + 1}</div>
                        </div>
                      </div>

                      <div className="content-box">
                        <div className="title-black">{benefit.title}</div>

                        <div className="description-small">
                          {benefit.description}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
