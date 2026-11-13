import styles from "./PageHeading.module.css";

export function PageHeading({
  eyebrow = "Your practice space",
  title,
  description,
  children,
}) {
  return (
    <div className={styles.heading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.title}>{title}</h1>
      {/* description is hidding for small screens */}
      <p className={styles.description}>{description}</p>
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
