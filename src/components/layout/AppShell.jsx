import styles from './AppShell.module.css'
import {
  BookOpen,
  ChartNoAxesCombined,
  LayoutDashboard,
  Library,
  Mic,
  Waves,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { ThemeToggle } from "../ui/ThemeToggle";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/exercises", label: "Exercise Library", icon: Library },
  { to: "/reading", label: "Reading Practice", icon: BookOpen },
  { to: "/recordings", label: "Recordings", icon: Mic },
  { to: "/progress", label: "Progress", icon: ChartNoAxesCombined },
];

export function AppShell() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    mainRef.current?.focus();
    document.title = `${pathname.startsWith("/practice/") ? "Guided Practice" : (navigation.find((item) => item.to === pathname)?.label ?? "Page not found")} | SpeakSteady`;
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a
        className={styles.skipLink}
        href="#main-content"
      >
        Skip to content
      </a>
      <aside className={styles.sidebar}>
        <NavLink
          to="/"
          className={styles.brand}
          aria-label="SpeakSteady home"
        >
          <span className={styles.brandIcon}>
            <Waves aria-hidden="true" size={24} />
          </span>
          SpeakSteady
        </NavLink>
        <p className={styles.tagline}>
          A little practice. Your own pace.
        </p>
        <nav
          aria-label="Main navigation"
          className={styles.navigation}
        >
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => [styles.navLink, isActive && styles.active].filter(Boolean).join(" ")}
            >
              <Icon size={19} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <p className={styles.sidebarNote}>
          Your space to build confidence,
          <br />
          one session at a time.
        </p>
      </aside>
      <div className={styles.content}>
        <header className={styles.header}>
          <span className={styles.headerCaption}>
            Your speech practice companion
          </span>
          <div className={styles.headerActions}>
            <span className={styles.badge}>
              Personal practice space
            </span>
            <ThemeToggle />
          </div>
        </header>
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className={styles.main}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
