// Highmark's two-stroke mark, traced from the navbar logo (/images/logo.png)
// as a vector so it stays sharp at any size. Inline, so it shows instantly.
export default function LogoMark({ className = "", title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 38 26"
      fill="#d4372b"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
    >
      <path d="M0 26h5.4l12.6-15h-5.4z" />
      <path d="M10.6 26H16L37.8 0h-5.4z" />
    </svg>
  );
}
