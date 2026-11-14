import { Lightbulb } from "lucide-react";
import styles from "./PracticePurpose.module.css";

export function PracticePurpose({ children }) {
  return (
    <section className={styles.note} aria-label="Purpose of this practice">
      <Lightbulb size={22} className={styles.icon} aria-hidden="true" />
      <div>
        <h2 className={styles.title}>Purpose of this practice</h2>
        <p className={styles.description}>{children}</p>
      </div>
    </section>
  );
}
