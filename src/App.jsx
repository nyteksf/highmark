import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Industries from "./pages/Industries.jsx";
import IndustryDetail from "./pages/IndustryDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import Solutions from "./pages/Solutions.jsx";
import Privacy from "./pages/Privacy.jsx";
import { Analytics } from "@vercel/analytics/react";

import "./styles/highmark.css";
import "./styles/responsive.css"; // keep last: tablet and phone layout fixes

function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target)
        target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  useLayoutEffect(() => {
    if (pathname === "/") document.title = "Highmark Government Services";
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteScroll />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/industries" element={<Industries />} />

        <Route path="/industries/:industry" element={<IndustryDetail />} />

        <Route path="/solutions" element={<Solutions />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
