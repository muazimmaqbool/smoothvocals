import { Link } from "react-router-dom";
import styles from "./ButtonLink.module.css";

export function ButtonLink({ to, children, variant = "primary" }) {
  return (
    <Link
      to={to}
      className={`${styles.button} ${variant === "secondary" ? styles.secondary : styles.primary}`}
    >
      {children}
    </Link>
  );
}
