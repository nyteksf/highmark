import { Link, useLocation } from "react-router-dom";
import { useRef, useState } from "react";
import Sculpture from "./Sculpture.jsx";
import InquiryDialog from "./InquiryDialog.jsx";

export default function Footer() {
  // The email typed in the footer box carries into the dialog's email field.
  const [email, setEmail] = useState("");
  const { pathname } = useLocation();
  // Pages with this footer (home and the IT/HVAC pages) keep visitors on the
  // page they're reading; anywhere else falls back to the homepage's footer.
  const inquiriesTo =
    pathname === "/" || pathname.startsWith("/industries/")
      ? `${pathname}#inquiries`
      : "/#inquiries";
  const inquiryRef = useRef(null);
  const startRef = useRef(null);

  function openInquiry(event) {
    event.preventDefault();
    inquiryRef.current.open();
  }

  return (
    <section className="footer" id="inquiries">
      <div className="footer-wrapper">
        <div className="splitter footer"></div>
        <div className="footer-line">
          <a className="top-link w-inline-block" href="#" id="to-top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>
            <div className="social-link to-top">
              <div className="social-icon"><img alt="" src="/images/b4ed68376d6c.svg" width="25" height="25" /></div>
            </div>
            <div className="text-block-6">Back to top</div>
          </a>
          <div className="right-side-footer">
            <div className="flex-right-footer">
              <div className="menu-footer">
                <div className="main-menu-footer">
                  <Link className="footer-link desktop" to="/#capabilities">Capabilities</Link>
                  <Link className="footer-link" to="/industries">Industries</Link>
                  <Link className="footer-link" to="/industries/it">IT</Link>
                  <Link className="footer-link" to="/industries/hvac">HVAC</Link>
                </div>
                <div className="second-menu-footer">
                  <Link className="footer-link" to="/solutions">Solutions</Link>
                  <Link className="footer-link" to="/#process">Benefits</Link>
                  <Link className="footer-link" to="/#team">About</Link>
                  <Link className="footer-link" to={inquiriesTo}>Inquiries</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="last-line">
          <div className="footer-line last-line">
            <div className="animation-box">
              <div className="embed-footer w-embed footer-sculpture-stage" aria-hidden="true">
                <Sculpture background />
              </div>
            </div>
            <div className="right-side-footer cta-box-footer">
              <div className="lets-work">
                <div className="subscription-text footer-inquiry-label">Business inquiries</div>
                <div className="contact-footer">Your first or next federal opportunity. Let's find it.</div>
                <div className="footer-supporting-text">Tell us about your business, and we'll start with a free snapshot of your federal market.</div>
                <form className="footer-email-form" onSubmit={openInquiry}>
                  <label className="inquiry-sr-only" htmlFor="footer-business-email">Your business email</label>
                  <input id="footer-business-email" type="email" autoComplete="email" placeholder="Your business email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <button ref={startRef} type="submit" className="button-cta filled_button footer-cta" aria-haspopup="dialog">
                    <span className="txt-box red"><span className="text-block-5">Start a conversation</span></span>
                    <span className="arrow-box red"><img alt="" src="/images/b773f4789d1d.svg" width="25" height="25" /></span>
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="footer-line last-captions">
            <div className="desktop-last-line">
              <div className="footer-link">© {new Date().getFullYear()} Highmark Government Services</div>
              <div className="right-side-footer"><div className="flex-right-footer"><div className="website-by"><Link className="footer-link privacy" to="/privacy">Privacy</Link><div className="footer-link">All Rights Reserved.</div></div></div></div>
            </div>
            <div className="last-mobile-links">
              <div className="flex-last-mobile"><Link className="footer-link" to="/privacy">Privacy</Link></div>
              <div className="flex-last-mobile"><span className="footer-link">© {new Date().getFullYear()} Highmark Government Services</span><span className="footer-link right-mobile">All Rights Reserved.</span></div>
            </div>
          </div>
        </div>
      </div>
      <InquiryDialog
        ref={inquiryRef}
        email={email}
        onEmailChange={setEmail}
        returnFocusRef={startRef}
      />
    </section>
  );
}
