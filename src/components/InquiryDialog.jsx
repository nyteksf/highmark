import { useEffect, useImperativeHandle, useRef, useState } from "react";
import LogoMark from "./LogoMark.jsx";
import "../styles/footer-inquiry.css";

// The inquiry form dialog, shared by the footer and the Industries page.
// Its styles are scoped to #inquiries, so render it inside an element with
// that id.
//
// Open it through the ref: ref.current.open(). To open it with an experience
// option already chosen, pass it: ref.current.open({ experience: "..." }). Pass `email` and
// `onEmailChange` to share an email field that sits outside the dialog (the
// footer's email-first box); leave them out and the dialog keeps its own.
// `returnFocusRef` is the button focus goes back to when the dialog closes.
//
// Inquiries are sent through Web3Forms, which emails each one to the address
// the access key is registered to. The key is public by design.
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "53a0cbd0-92ca-4a60-a769-fd429531099a";

export default function InquiryDialog({ ref, email, onEmailChange, returnFocusRef }) {
  const [ownEmail, setOwnEmail] = useState("");
  const emailValue = email ?? ownEmail;
  const setEmailValue = onEmailChange ?? setOwnEmail;

  const [status, setStatus] = useState("");
  const [experience, setExperience] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef(null);

  // Phones get a dropdown for Industry (quicker to tap than typing);
  // larger screens keep the free-text box. Both send the field as "industry".
  const [smallScreen, setSmallScreen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setSmallScreen(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useImperativeHandle(ref, () => ({
    open({ experience: preset = "" } = {}) {
      setStatus("");
      setFailed(false);
      setSent(false);
      setExperience(preset);
      dialogRef.current.showModal();
    },
  }));

  async function submitInquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    // Trim everything, and stop if a required field is only spaces.
    for (const key of Object.keys(fields)) fields[key] = String(fields[key]).trim();
    if (!fields.name || !fields.company || !fields.email || !fields.industry) {
      setStatus("Please fill in every required field.");
      return;
    }
    // Spam trap: real visitors never see or tick this box.
    if (fields.botcheck) return;
    delete fields.botcheck;

    setSending(true);
    setStatus("");
    setFailed(false);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New Highmark inquiry: ${fields.company}`,
          from_name: "Highmark website",
          replyto: fields.email,
          ...fields,
          page: window.location.href,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || "Submission failed");
      form.reset();
      setEmailValue("");
      setExperience("");
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  const close = () => dialogRef.current.close();

  return (
    <dialog ref={dialogRef} className="hm-inquiry-dialog" aria-labelledby="inquiry-title" onClose={() => returnFocusRef?.current?.focus()} onClick={(e) => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); } }}>
      <button className="inquiry-close" type="button" aria-label="Close inquiry" onClick={close}>×</button>
      <div className="inquiry-eyebrow"><LogoMark className="inquiry-logo" />HIGHMARK / BUSINESS INQUIRIES</div>
      {sent ? (
        <div className="inquiry-success" role="status">
          <h2 id="inquiry-title">Thank you. Your inquiry is in.</h2>
          <p className="inquiry-intro">We'll review your details and acknowledge your inquiry within one business day.</p>
          <button className="inquiry-submit" type="button" autoFocus onClick={close}>Close<span aria-hidden="true">×</span></button>
        </div>
      ) : (
      <>
      <h2 id="inquiry-title">Let's talk about your business.</h2>
      <p className="inquiry-intro">A few details will help us prepare your free market snapshot.</p>
      <form className="inquiry-details" onSubmit={submitInquiry}>
        <input className="inquiry-trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="inquiry-fields">
          <label>Your name<input name="name" autoComplete="name" required autoFocus /></label>
          <label>Company<input name="company" autoComplete="organization" required /></label>
          <label>Business email<input name="email" type="email" autoComplete="email" required value={emailValue} onChange={(e) => setEmailValue(e.target.value)} /></label>
          <label>Industry{smallScreen ? (
            <select name="industry" required defaultValue="">
              <option value="" disabled>Select your industry</option>
              <option>Information Technology</option>
              <option>HVAC &amp; Mechanical</option>
              <option>Other</option>
            </select>
          ) : (
            <input name="industry" required />
          )}</label>
        </div>
        <label>Federal contracting experience<select name="experience" required value={experience} onChange={(e) => setExperience(e.target.value)}><option value="" disabled>Select your experience</option><option>Exploring federal contracting</option><option>Registered or bidding, but underperforming</option><option>Established contractor seeking growth</option></select></label>
        <label>What would you like to achieve? (Optional)<textarea name="objectives" rows={3} aria-describedby="inquiry-note" /></label>
        <p className="inquiry-note" id="inquiry-note">We use your details only to respond to your inquiry. Please don't include confidential or procurement-sensitive information.</p>
        <button className="inquiry-submit" type="submit" disabled={sending}>{sending ? "Submitting…" : "Send inquiry"}<span aria-hidden="true">↗</span></button>
        {status && <p className="inquiry-status" role="alert">{status}</p>}
        {failed && (
          <p className="inquiry-status" role="alert">
            We couldn't send your inquiry just now. Please try again, or email
            us at <a href="mailto:joe@highmarkservice.com">joe@highmarkservice.com</a>.
          </p>
        )}
      </form>
      </>
      )}
    </dialog>
  );
}
