import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  Library,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { faqs } from "../../data/faqs";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { ButtonLink } from "../../components/ui/ButtonLink/ButtonLink";
import { Logo } from "../../components/ui/Logo/Logo";
import styles from "./HomePage.module.css";

const features = [
  {
    to: "/exercises",
    icon: Library,
    title: "Find your practice",
    description:
      "Explore breathing, mirror speaking, tongue twisters, and scrolling reading with adjustable timers.",
  },
  {
    to: "/reading",
    icon: BookOpen,
    title: "Make room for reading",
    description:
      "Choose a passage or bring your own words. Adjust the text and pause whenever you need to.",
  },
  {
    to: "/recordings",
    icon: Mic,
    title: "Listen to your voice",
    description:
      "Record a few words and listen back when you choose. Microphone access is always optional.",
  },
  {
    to: "/progress",
    icon: ChartNoAxesCombined,
    title: "Reflect on your practice",
    description:
      "See your saved practice time and personal reflections. Confidence and comfort ratings are self-reported.",
  },
];

export function HomePage() {
  return (
    <div className={styles.page}>
      {/* top section */}
      <section className={styles.hero}>
        <PageHeading
          eyebrow="Welcome to SmoothVocals"
          title="Practice speaking, at your own pace."
          description="A calm space to explore your voice, read aloud, and build a practice routine that fits your day."
        >
          <ButtonLink to="/dashboard">
            Go to dashboard
            <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink to="/exercises" variant="secondary">
            Explore exercises
          </ButtonLink>
        </PageHeading>
        <div className={styles.art} aria-hidden="true">
          <Logo size={80} />
          <span>Small steps. Room to pause.</span>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-title">
        <p className={styles.eyebrow}>About SmoothVocals</p>
        <h2 id="about-title">A little space for your voice</h2>
        <p>
          SmoothVocals is a simple speech practice companion. It brings gentle
          activities, reading tools, voice recordings, and a practice journal
          together in one place. Start with an activity you feel comfortable
          trying, take breaks, and save a reflection if you wish.
        </p>
        <p>
          There are no scores to chase or required pace. These activities are
          for personal practice, without promises about fluency or treatment.
        </p>
      </section>
      <section aria-labelledby="features-title">
        <h2 id="features-title" className={styles.sectionTitle}>
          Make it your own
        </h2>
        <div className={styles.features}>
          {features.map(({ to, icon: Icon, title, description }) => (
            <Link key={to} to={to} className={styles.feature}>
              <span className={styles.icon}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p className={styles.description}>{description}</p>
              <span className={styles.explore}>
                Explore
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <aside className={styles.privacy}>
        <ShieldCheck size={24} aria-hidden="true" />
        <div>
          <h2>Your practice stays with you</h2>
          <p className={styles.privacyDescription}>
            No account is needed. Sessions and recordings stay in this browser
            on this device, with no uploads or cloud sync. Clearing browser
            storage can remove them. The optional camera mirror is a live
            preview only.
          </p>
        </div>
      </aside>
      <section aria-labelledby="faq-title">
        <p className={styles.eyebrow}>A few helpful answers</p>
        <h2 id="faq-title" className={styles.sectionTitle}>
          Frequently asked questions
        </h2>
        <div className={styles.faqList}>
          {faqs.map(({ question, answer }) => (
            <details key={question} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>
                <span>{question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p className={styles.faqAnswer}>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
