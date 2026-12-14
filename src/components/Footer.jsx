import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import Sculpture from "./Sculpture.jsx";
import "../styles/footer-inquiry.css";

const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const dialogRef = useRef(null);
  const startRef = useRef(null);

  function openInquiry(event) {
    event.preventDefault();
    setStatus("");
    dialogRef.current.showModal();
  }

  async function submitInquiry(event) {
    event.preventDefault();
    if (!endpoint) {
      setStatus("The inquiry service is not connected yet. Your information has not been sent.");
      return;
    }
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("Your inquiry was submitted. Thank you for contacting Highmark.");
      form.reset();
      setEmail("");
    } catch {
      setStatus("We couldn't confirm your submission. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="footer" id="inquiries">
      <div className="footer-wrapper">
        <div className="splitter footer"></div>
        <div className="footer-line">
          <a className="top-link w-inline-block" href="#" id="to-top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>
            <div className="social-link to-top">
              <div className="social-icon"><img alt="" src="/images/b4ed68376d6c.svg" /></div>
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
                  <Link className="footer-link" to="/#about">About</Link>
                  <Link className="footer-link" to="/#inquiries">Inquiries</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="last-line">
          <div className="footer-line last-line">
            <div className="animation-box">
              <div className="embed-footer w-embed footer-sculpture-stage" aria-hidden="true">
                <Sculpture />
              </div>
            </div>
            <div className="right-side-footer cta-box-footer">
              <div className="lets-work">
                <div className="subscription-text footer-inquiry-label">Business inquiries</div>
                <div className="contact-footer">Your first or next federal opportunity. Let's find it.</div>
                <div className="footer-supporting-text">Tell us about your business and where you'd like to take it.</div>
                <form className="footer-email-form" onSubmit={openInquiry}>
                  <label className="inquiry-sr-only" htmlFor="footer-business-email">Your business email</label>
                  <input id="footer-business-email" type="email" autoComplete="email" placeholder="Your business email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  <button ref={startRef} type="submit" className="button-cta filled_button footer-cta" aria-haspopup="dialog">
                    <span className="txt-box red"><span className="text-block-5">Start a conversation</span></span>
                    <span className="arrow-box red"><img alt="" src="/images/b773f4789d1d.svg" /></span>
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="footer-line last-captions">
            <div className="desktop-last-line">
              <div className="footer-link">© {new Date().getFullYear()} Highmark Government Services</div>
              <div className="right-side-footer"><div className="flex-right-footer"><div className="website-by"><div className="footer-link">All Rights Reserved.</div></div></div></div>
            </div>
            <div className="last-mobile-links">
              <div className="flex-last-mobile"></div>
              <div className="flex-last-mobile"><span className="footer-link">© {new Date().getFullYear()} Highmark Government Services</span><span className="footer-link right-mobile">All Rights Reserved.</span></div>
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialogRef} className="hm-inquiry-dialog" aria-labelledby="inquiry-title" onClose={() => startRef.current?.focus()} onClick={(e) => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); } }}>
        <button className="inquiry-close" type="button" aria-label="Close inquiry" onClick={() => dialogRef.current.close()}>×</button>
        <div className="inquiry-eyebrow">HIGHMARK / BUSINESS INQUIRIES</div>
        <h2 id="inquiry-title">Let's talk about your business.</h2>
        <p className="inquiry-intro">A few details will help us understand where to begin.</p>
        <form className="inquiry-details" onSubmit={submitInquiry}>
          <div className="inquiry-fields">
            <label>Your name<input name="name" autoComplete="name" required autoFocus /></label>
            <label>Company<input name="company" autoComplete="organization" required /></label>
            <label>Business email<input name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label>Industry<input name="industry" required /></label>
          </div>
          <label>Federal contracting experience<select name="experience" required defaultValue=""><option value="" disabled>Select your experience</option><option>Exploring federal contracting</option><option>Registered or bidding, but underperforming</option><option>Established contractor seeking growth</option></select></label>
          <label>What would you like to achieve? (Optional)<textarea name="objectives" rows={3} /></label>
          <button className="inquiry-submit" type="submit" disabled={sending}>{sending ? "Submitting…" : "Send inquiry"}<span aria-hidden="true">↗</span></button>
          {status && <p className="inquiry-status" role="status">{status}</p>}
        </form>
      </dialog>
    </section>
  );
}
