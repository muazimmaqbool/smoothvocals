import { BookOpen, ChartNoAxesCombined, House, LayoutDashboard, Library, Mic, PanelLeftClose, PanelLeftOpen, ShieldCheck, Waves } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { applyPageSeo } from '../../lib/seo'
import { AppFooter } from './AppFooter'
import { DevelopmentNotice } from './DevelopmentNotice'
import { ThemeToggle } from '../ui/ThemeToggle'
import styles from './AppShell.module.css'

const navigation = [
  { to: '/', label: 'Home', shortLabel: 'Home', icon: House },
  { to: '/dashboard', label: 'Dashboard', shortLabel: 'Today', icon: LayoutDashboard },
  { to: '/exercises', label: 'Exercise Library', shortLabel: 'Exercises', icon: Library },
  { to: '/reading', label: 'Reading Practice', shortLabel: 'Reading', icon: BookOpen },
  { to: '/recordings', label: 'Recordings', shortLabel: 'Recordings', icon: Mic },
  { to: '/progress', label: 'Progress', shortLabel: 'Progress', icon: ChartNoAxesCombined },
]

function NavigationLinks({ mobile = false }) {
  return navigation.map(({ to, label, shortLabel, icon: Icon }) => (
    <NavLink key={to} to={to} end={to === '/'} aria-label={label} className={({ isActive }) => [styles.navLink, mobile && styles.mobileLink, isActive && styles.active].filter(Boolean).join(' ')}>
      <Icon size={20} aria-hidden="true" />
      <span>{mobile ? shortLabel : label}</span>
    </NavLink>
  ))
}

function Brand() {
  return (
    <NavLink to="/" className={styles.brand} aria-label="SmoothVocals home">
      <span className={styles.brandIcon}><Waves size={23} aria-hidden="true" /></span>
      <span>SmoothVocals<span className={styles.brandSubtitle}>Calm and confident speech.</span></span>
    </NavLink>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try { return localStorage.getItem('smoothvocals-sidebar-open') !== 'false' } catch { return true }
  })

  function toggleSidebar() {
    const next = !sidebarOpen
    setSidebarOpen(next)
    try { localStorage.setItem('smoothvocals-sidebar-open', String(next)) } catch { /* The toggle works even if preferences cannot be saved. */ }
  }
  const pageTitle = pathname.startsWith('/practice/') ? 'Guided Practice' : navigation.find((item) => item.to === pathname)?.label ?? 'Page not found'

  useEffect(() => {
    mainRef.current?.focus()
    window.scrollTo(0, 0)
    applyPageSeo(pathname)
  }, [pathname, pageTitle])

  return (
    <>
    <div className={`${styles.shell} ${sidebarOpen ? '' : styles.sidebarClosed}`}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <aside id="app-sidebar" aria-label="Sidebar" className={styles.sidebar}>
        <Brand />
        <p className={styles.navCaption}>YOUR SPACE</p>
        <nav aria-label="Main navigation" className={styles.navigation}><NavigationLinks /></nav>
        <div className={styles.sidebarNote}>
          <ShieldCheck size={20} aria-hidden="true" />
          <h2>A space that's yours</h2>
          <p>Small steps. No pressure.<br />Practice at your own pace.</p>
        </div>
        <p className={styles.sidebarFooter}>A little practice, every day.</p>
      </aside>
      <div className={styles.content}>
        <header className={styles.header}>
          <div className={styles.mobileBrand}><Brand /></div>
          <div className={styles.headerLeft}>
            <button type="button" className={styles.sidebarToggle} onClick={toggleSidebar} aria-controls="app-sidebar" aria-expanded={sidebarOpen} aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'} title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}>
              {sidebarOpen ? <PanelLeftClose size={20} aria-hidden="true" /> : <PanelLeftOpen size={20} aria-hidden="true" />}
            </button>
            <span className={styles.headerCaption}>Your space <span aria-hidden="true">/</span> <strong>{pageTitle}</strong></span>
          </div>
          <div className={styles.headerActions}>
            <span className={styles.localBadge}><ShieldCheck size={15} aria-hidden="true" /> Stored on this browser</span>
            <ThemeToggle />
            <DevelopmentNotice />
          </div>
        </header>
        <main id="main-content" ref={mainRef} tabIndex={-1} className={styles.main}><Outlet /></main>
        <AppFooter className={styles.footer} />
      </div>
      <nav aria-label="Mobile navigation" className={styles.bottomNavigation}><NavigationLinks mobile /></nav>
    </div>
    </>
  )
}
