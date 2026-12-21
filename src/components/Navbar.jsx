import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../styles/navigation.css";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [location]);

  useEffect(() => {
    const header = headerRef.current;
    const update = () => document.documentElement.style.setProperty(
      "--hm-header-height", `${header.getBoundingClientRect().height}px`
    );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const sectionClass = (hash) => location.pathname === "/" && location.hash === hash ? " is-active" : "";
  // Home and the IT/HVAC pages have their own inquiry footer, and the
  // Industries and Solutions pages have a compact inquiry prompt, so
  // Inquiries scrolls there instead of leaving the page. Elsewhere it goes home.
  const hasFooter =
    location.pathname === "/" ||
    location.pathname.startsWith("/industries") ||
    location.pathname === "/solutions";
  const inquiriesTo = hasFooter ? `${location.pathname}#inquiries` : "/#inquiries";
  const inquiriesClass = hasFooter && location.hash === "#inquiries" ? " is-active" : "";
  const pageClass = ({ isActive }) => `header-link w-inline-block${isActive ? " is-active" : ""}`;
  return (
    <div ref={headerRef} className={`header hm-navigation${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-wrap">
        <div className="header-flex">
          <Link
            aria-current={location.pathname === "/" ? "page" : undefined}
            className="logo-link w-inline-block w--current"
            to="/"
          >
            <div className="logotype">
              <img alt="Highmark Government Services" src="/images/logo.png" width="365" height="37" />
            </div>
          </Link>
          <div className="rg-flex">
            <div
              className="main-menu"
              id="w-node-_2a1003ac-9a4f-96c0-4350-1888abc42c3c-abc42c36"
            >
              <Link className={`header-link ind-link w-inline-block${sectionClass("#capabilities")}`} to="/#capabilities">
                <div className="dropdown-menu ind">
                  <div>Capabilities</div>
                </div>
              </Link>
              <Link className={`header-link surf-link w-inline-block${location.pathname === "/solutions" ? " is-active" : ""}`} to="/solutions">
                <div className="dropdown-menu surf">
                  <div>Solutions</div>
                </div>
              </Link>
            </div>
            <div className="serv-tech">
              <NavLink className={pageClass} to="/industries" end>
                <div>Industries</div>
              </NavLink>
              <NavLink className={pageClass} to="/industries/it" end>
                <div>IT</div>
              </NavLink>
              <NavLink className={(state) => `${pageClass(state)} last`} to="/industries/hvac" end>
                <div>HVAC</div>
                <div className="lock_item">
                  <img alt="" src="/images/80a8b8d1c2bd.svg" />
                </div>
              </NavLink>
            </div>
            <div className="additional-menu">
              <Link className={`header-link w-inline-block${sectionClass("#team")}`} to="/#team">
                <div>About</div>
              </Link>
              <Link className={`header-link w-inline-block${inquiriesClass}`} to={inquiriesTo}>
                <div>Inquiries</div>
              </Link>
            </div>
          </div>
          <details ref={menuRef} className="static-menu">
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation">
              <Link to="/#capabilities">Capabilities</Link>
              <NavLink to="/solutions" end>Solutions</NavLink>
              <Link to="/#process">Benefits</Link>
              <NavLink to="/industries" end>Industries</NavLink>
              <NavLink to="/industries/it" end>IT</NavLink>
              <NavLink to="/industries/hvac" end>HVAC</NavLink>
              <Link to="/#team">About</Link>
              <Link to={inquiriesTo}>Inquiries</Link>
            </nav>
          </details>
        </div>
      </div>
    </div>
  );
}
