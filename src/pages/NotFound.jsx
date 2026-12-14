import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import "../styles/not-found.css";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Highmark Government Services";
  }, []);

  return (
    <main className="not-found">
      <Navbar />

      <section className="not-found-content">
        <span className="not-found-label">ERROR / PAGE NOT FOUND</span>

        <div className="not-found-code">404.</div>

        <h1>Direction matters.</h1>

        <p>
          Please check the address and try again, or return to our homepage.
        </p>

        <Link to="/" className="not-found-button">
          <span>Return to homepage</span>
          <span className="not-found-arrow">↗</span>
        </Link>
      </section>

      <div className="not-found-copyright">
        © {new Date().getFullYear()} Highmark Government Services
      </div>
    </main>
  );
}
