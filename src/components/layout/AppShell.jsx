import { BookOpen, ChartNoAxesCombined, LayoutDashboard, Library, Mic, Waves } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/exercises', label: 'Exercise Library', icon: Library },
  { to: '/reading', label: 'Reading Practice', icon: BookOpen },
  { to: '/recordings', label: 'Recordings', icon: Mic },
  { to: '/progress', label: 'Progress', icon: ChartNoAxesCombined },
]

export function AppShell() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)

  useEffect(() => {
    mainRef.current?.focus()
    document.title = `${pathname.startsWith('/practice/') ? 'Guided Practice' : navigation.find((item) => item.to === pathname)?.label ?? 'Page not found'} | SpeakSteady`
  }, [pathname])

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-4" href="#main-content">Skip to content</a>
      <aside className="border-b border-line bg-surface p-6 lg:min-h-screen lg:border-r lg:border-b-0 lg:p-8">
        <NavLink to="/" className="flex items-center gap-3 text-xl font-semibold tracking-tight text-accent-strong" aria-label="SpeakSteady home">
          <span className="rounded-xl bg-teal-800 p-2 text-white"><Waves aria-hidden="true" size={24} /></span>
          SpeakSteady
        </NavLink>
        <p className="mt-3 text-sm text-muted">A little practice. Your own pace.</p>
        <nav aria-label="Main navigation" className="mt-8 flex flex-wrap gap-2 lg:flex-col">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-accent-soft text-accent-strong' : 'text-copy hover:bg-surface-hover hover:text-heading'}`}>
              <Icon size={19} aria-hidden="true" />{label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-10 hidden border-t border-line-soft pt-5 text-xs leading-5 text-muted lg:block">Your space to build confidence,<br />one session at a time.</p>
      </aside>
      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 lg:px-12">
          <span className="text-sm text-copy">Your speech practice companion</span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-accent-line bg-accent-soft px-3 py-1 text-xs font-medium text-accent-strong">Personal practice space</span>
            <ThemeToggle />
          </div>
        </header>
        <main id="main-content" ref={mainRef} tabIndex={-1} className="mx-auto max-w-6xl p-6 outline-none lg:p-12">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
