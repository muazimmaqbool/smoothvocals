import { useEffect } from "react";
import { applyPageSeo } from "../../../lib/seo";
import { TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button";
import { PageHeading } from "../PageHeading/PageHeading";
import styles from "./RouteErrorPage.module.css";

export function RouteErrorPage() {
  useEffect(() => {
    applyPageSeo("/__error__");
  }, []);
  return (
    <main className={styles.page}>
      <section className={styles.card} role="alert">
        <TriangleAlert className={styles.icon} size={32} aria-hidden="true" />
        <PageHeading
          eyebrow="Let's try again"
          title="This page could not be opened"
          description="Something unexpected happened. Reload this page or return to the dashboard. Unsaved practice may need to be restarted."
        />
        <div className={styles.actions}>
          <Button onClick={() => window.location.reload()}>Reload page</Button>
          <a className={styles.link} href="/">
            Return to dashboard
          </a>
        </div>
      </section>
    </main>
  );
}
