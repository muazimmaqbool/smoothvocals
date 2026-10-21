import {
  BookOpen,
  ChartNoAxesCombined,
  House,
  LayoutDashboard,
  Library,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { applyPageSeo } from "../../lib/seo";
import { AppFooter } from "./AppFooter";
import { Logo } from "../ui/Logo/Logo";
import { ThemeToggle } from "../ui/ThemeToggle/ThemeToggle";
import styles from "./AppShell.module.css";

const navigation = [
  { to: "/", label: "Home", shortLabel: "Home", icon: House },
  {
    to: "/dashboard",
    label: "Dashboard",
    shortLabel: "Today",
    icon: LayoutDashboard,
  },
  {
    to: "/exercises",
    label: "Exercise Library",
    shortLabel: "Exercises",
    icon: Library,
  },
  {
    to: "/reading",
    label: "Reading Practice",
    shortLabel: "Reading",
    icon: BookOpen,
  },
  {
    to: "/recordings",
    label: "Recordings",
    shortLabel: "Recordings",
    icon: Mic,
  },
  {
    to: "/progress",
    label: "Progress",
    shortLabel: "Progress",
    icon: ChartNoAxesCombined,
  },
];

function SidebarLink({
  item: { to, label, shortLabel, icon: Icon },
  mobile,
  collapsed,
}) {
  const [position, setPosition] = useState(null);
  const tooltipId = useId();
  const timeoutRef = useRef(null);
  const clearTimeoutRef = () => window.clearTimeout(timeoutRef.current);
  const hide = () => {
    clearTimeoutRef();
    setPosition(null);
  };
  function show(event) {
    if (!collapsed) return;
    clearTimeoutRef();
    // Place the collapsed-sidebar label beside its icon, keeping it inside the window.
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      left: rect.right + 20,
      top: Math.max(8, Math.min(rect.top + 5, window.innerHeight - 48)),
    });
  }
  function hideSoon() {
    clearTimeoutRef();
    timeoutRef.current = window.setTimeout(() => setPosition(null), 150);
  }
  useEffect(() => {
    if (!position) return;
    const dismiss = (event) => {
      if (event.type !== "keydown" || event.key === "Escape") setPosition(null);
    };
    window.addEventListener("keydown", dismiss);
    window.addEventListener("resize", dismiss);
    window.addEventListener("scroll", dismiss, true);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("scroll", dismiss, true);
    };
  }, [position]);
  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);
  return (
    <>
      <NavLink
        to={to}
        end={to === "/"}
        aria-label={label}
        aria-describedby={collapsed && position ? tooltipId : undefined}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        onFocus={show}
        onBlur={hide}
        onClick={hide}
        className={({ isActive }) =>
          [
            styles.navLink,
            mobile && styles.mobileLink,
            isActive && styles.active,
          ]
            .filter(Boolean)
            .join(" ")
        }
      >
        <Icon size={20} aria-hidden="true" />
        <span className={styles.navLabel}>{mobile ? shortLabel : label}</span>
      </NavLink>
      {/* Render outside the sidebar so its scrolling area cannot clip the tooltip. */}
      {collapsed &&
        position &&
        createPortal(
          <span
            id={tooltipId}
            role="tooltip"
            className={styles.navTooltip}
            style={position}
            onMouseEnter={clearTimeoutRef}
            onMouseLeave={hideSoon}
          >
            {label}
          </span>,
          document.body,
        )}
    </>
  );
}

function NavigationLinks({ mobile = false, collapsed = false }) {
  return navigation.map((item) => (
    <SidebarLink
      key={item.to}
      item={item}
      mobile={mobile}
      collapsed={collapsed}
    />
  ));
}

function Brand() {
  return (
    <NavLink to="/" className={styles.brand} aria-label="SmoothVocals home">
      <span className={styles.brandIcon}>
        <Logo size={36} />
      </span>
      <span className={styles.brandText}>
        SmoothVocals
        <span className={styles.brandSubtitle}>Calm and confident speech.</span>
      </span>
    </NavLink>
  );
}

//called from App.jsx
export function AppShell() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try {
      return localStorage.getItem("smoothvocals-sidebar-open") !== "false";
    } catch {
      return true;
    }
  });

  function toggleSidebar() {
    const next = !sidebarOpen;
    setSidebarOpen(next);
    try {
      localStorage.setItem("smoothvocals-sidebar-open", String(next));
    } catch {
      /* The toggle works even if preferences cannot be saved. */
    }
  }
  const pageTitle = pathname.startsWith("/practice/")
    ? "Guided Practice"
    : (navigation.find((item) => item.to === pathname)?.label ??
      "Page not found");

  useEffect(() => {
    // Move keyboard focus to the new page and update its browser title and sharing tags.
    mainRef.current?.focus();
    window.scrollTo(0, 0);
    applyPageSeo(pathname);
  }, [pathname, pageTitle]);

  return (
    <>
      <div
        className={`${styles.shell} ${sidebarOpen ? "" : styles.sidebarClosed}`}
      >
        <a className={styles.skipLink} href="#main-content">
          Skip to content
        </a>
        <aside id="app-sidebar" aria-label="Sidebar" className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <Brand />
            <button
              type="button"
              className={styles.sidebarToggle}
              onClick={toggleSidebar}
              aria-controls="sidebar-navigation"
              aria-expanded={sidebarOpen}
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              {sidebarOpen ? (
                <PanelLeftClose size={18} aria-hidden="true" />
              ) : (
                <PanelLeftOpen size={18} aria-hidden="true" />
              )}
            </button>
          </div>
          <p className={styles.navCaption}>YOUR SPACE</p>
          <nav
            id="sidebar-navigation"
            aria-label="Main navigation"
            className={styles.navigation}
          >
            <NavigationLinks collapsed={!sidebarOpen} />
          </nav>
          <div className={styles.sidebarNote}>
            <ShieldCheck size={20} aria-hidden="true" />
            <h2>A space that's yours</h2>
            <p>
              Small steps. No pressure.
              <br />
              Practice at your own pace.
            </p>
          </div>
          <p className={styles.sidebarFooter}>A little practice, every day.</p>
        </aside>
        <div className={styles.content}>
          <header className={styles.header}>
            <div className={styles.mobileBrand}>
              <Brand />
            </div>
            <div className={styles.headerLeft}>
              <span className={styles.headerCaption}>
                Your space <span aria-hidden="true">/</span>{" "}
                <strong>{pageTitle}</strong>
              </span>
            </div>
            <div className={styles.headerActions}>
              <span className={styles.localBadge}>
                <ShieldCheck size={15} aria-hidden="true" /> Stored on this
                browser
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
          <AppFooter className={styles.footer} />
        </div>
        <nav aria-label="Mobile navigation" className={styles.bottomNavigation}>
          <NavigationLinks mobile />
        </nav>
      </div>
    </>
  );
}
