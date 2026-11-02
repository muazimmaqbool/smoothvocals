import { ExternalLink, Mail, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "../ui/Logo/Logo";
import styles from "./AppFooter.module.css";

const copyrightYear = new Date().getFullYear();

export function AppFooter({ className = "" }) {
  return (
    <footer className={[styles.footer, className].join(" ")}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <Link to="/" className={styles.brand} aria-label="SmoothVocals home">
            <Logo size={28} />
            SmoothVocals
          </Link>
          <p className={styles.tagline}>
            Your voice. Your pace. Your progress.
          </p>
          <p>
            &copy; {copyrightYear} SmoothVocals &middot; Built by Muazim Maqbool
          </p>
          <p className={styles.privacy}>
            <ShieldCheck size={15} aria-hidden="true" />
            Your practice data stays in this browser.
          </p>
        </div>
        <div className={styles.details}>
          <p className={styles.development}>
            <strong>SmoothVocals is still under development.</strong> Feel free
            to share your feedback and suggestions.
          </p>
          <nav className={styles.links} aria-label="Developer contact">
            <a
              className={styles.contact}
              href="https://www.linkedin.com/in/muazim-maqbool"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact developer on LinkedIn (opens in a new tab)"
            >
              Contact developer
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              className={styles.contact}
              href="mailto:muazimmaqbool7@gmail.com?subject=SmoothVocals%20feedback"
            >
              <Mail size={15} aria-hidden="true" />
              Email feedback
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
