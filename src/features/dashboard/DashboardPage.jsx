import { useTodaySummary } from "../../hooks/useTodaySummary";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCheck,
  Clock3,
  Leaf,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { ButtonLink } from "../../components/ui/ButtonLink/ButtonLink";
import { ActivityList } from "../../components/ui/ActivityList/ActivityList";
import { Logo } from "../../components/ui/Logo/Logo";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { durationSeconds, completedActivities, loading, error } =
    useTodaySummary();
  const practiceMinutes = (durationSeconds / 60).toLocaleString(undefined, {
    maximumFractionDigits: 1,
  });

  return (
    <div className={styles.dashboard}>
      <section className={styles.welcome}>
        <PageHeading
          // eyebrow="A fresh start, at your own pace"
          // title="Hello, let's find your rhythm."
          //description="A few quiet moments for your voice. Today's suggested practice brings together gentle breathing, speaking, and reading aloud."
          eyebrow="Your voice, your journey"
          title="Let's make time for your voice."
          description="Take a few moments for yourself. Follow a gentle practice routine with breathing, speaking, and reading exercises to build confidence and feel more comfortable expressing yourself."
        >
          <ButtonLink to="/exercises">
            Explore exercises <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink to="/reading" variant="secondary">
            Try reading aloud
          </ButtonLink>
        </PageHeading>
      </section>

      {error && <p role="alert">{error}</p>}
      
      <section className={styles.stats} aria-label="Today's practice summary">
        <article className={styles.stat}>
          <span className={styles.statIcon}>
            <Clock3 size={20} aria-hidden="true" />
          </span>
          <div>
            <h2 className={styles.statLabel}>Today's practice</h2>
            <p className={styles.statValue}>
              <span>{loading ? "..." : error ? "—" : practiceMinutes}</span>{" "}
              <span className={styles.statUnit}>minutes</span>
            </p>
            <p className={styles.statNote}>
              A little time for yourself goes a long way.
            </p>
          </div>
        </article>
        <article className={styles.stat}>
          <span className={styles.statIcon}>
            <CheckCheck size={20} aria-hidden="true" />
          </span>
          <div>
            <h2 className={styles.statLabel}>Completed activities</h2>
            <p className={styles.statValue}>
              <span>{loading ? "..." : error ? "—" : completedActivities}</span>{" "}
              <span className={styles.statUnit}>today</span>
            </p>
            <p className={styles.statNote}>
              {completedActivities
                ? "Saved practice sessions, including reading."
                : "No completed sessions yet. Start where you are."}
            </p>
          </div>
        </article>
      </section>

      <div className={styles.columns}>
        <section className={styles.routine} aria-labelledby="routine-title">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>A gentle place to begin</p>
              <h2 id="routine-title" className={styles.sectionTitle}>
                Your daily routine
              </h2>
            </div>
            <span className={styles.tag}>Suggested</span>
          </div>
          <p className={styles.routineDescription}>
            Four small activities. About 11 minutes, with room to pause.
          </p>
          <ActivityList />
          <p className={styles.routineNote}>
            Suggested times are a guide, not a goal. Suggestions do not count
            toward your saved practice totals.
          </p>
        </section>
        <div className={styles.sideColumn}>
          <section aria-labelledby="quick-links-title">
            <h2 id="quick-links-title" className={styles.quickHeading}>
              Make it your own
            </h2>
            <div className={styles.quickLinks}>
              {[
                {
                  to: "/reading",
                  title: "Reading practice",
                  description:
                    "Find a comfortable rhythm, one passage at a time.",
                  icon: BookOpen,
                },
                {
                  to: "/recordings",
                  title: "Your recordings",
                  description:
                    "A place to listen back and notice the small steps.",
                  icon: Mic,
                },
              ].map(({ to, title, description, icon: Icon }) => (
                <Link to={to} key={to} className={styles.quickLink}>
                  <div className={styles.quickIcons}>
                    <Icon size={22} aria-hidden="true" />
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </div>
                  <h3 className={styles.quickTitle}>{title}</h3>
                  <p className={styles.quickDescription}>{description}</p>
                </Link>
              ))}
            </div>
          </section>
          <aside className={styles.encouragement}>
            <Leaf size={21} aria-hidden="true" />
            <p>
              You don't have to be perfect.
              <br />
              Just give your voice a little space.
            </p>
          </aside>
        </div>
      </div>

      <aside className={styles.storageNote}>
        <ShieldCheck size={22} aria-hidden="true" />
        <div>
          <h2>Your practice stays with you</h2>
          <p>
            Practice data is stored in this browser on this device, with no
            account or cloud sync. Clearing browser data can remove it. Only
            saved sessions contribute to your totals.
          </p>
        </div>
      </aside>
    </div>
  );
}
