import { Sprout } from "lucide-react";
import { PageHeading } from "../PageHeading/PageHeading";
import { ButtonLink } from "../ButtonLink/ButtonLink";
import styles from "./PlaceholderPage.module.css";

export function PlaceholderPage({
  title,
  description,
  message,
  emptyTitle = "A fresh space to begin",
  icon: Icon = Sprout,
  actionTo = "/exercises",
  actionLabel = "Explore suggested exercises",
  children,
}) {
  return (
    <section>
      <PageHeading title={title} description={description} />
      <div className={styles.panel}>
        <span className={styles.icon}>
          <Icon aria-hidden="true" size={30} strokeWidth={1.5} />
        </span>
        <h2 className={styles.subtitle}>{emptyTitle}</h2>
        <p className={styles.message}>{message}</p>
        {children}
        <div className={styles.action}>
          <ButtonLink to={actionTo} variant="secondary">
            {actionLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
