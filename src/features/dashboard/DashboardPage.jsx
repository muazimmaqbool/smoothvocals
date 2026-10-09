import { ArrowUpRight, BookOpen, Library } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function DashboardPage() {
  return (
    <>
      <PlaceholderPage title="Dashboard" description="Welcome to SpeakSteady. Build a practice routine that feels right for you." message="Your practice overview will live here. There are no sessions or progress stats to show yet." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          { to: '/exercises', title: 'Exercise Library', description: 'A home for guided speech exercises.', icon: Library },
          { to: '/reading', title: 'Reading Practice', description: 'A space to practice reading aloud.', icon: BookOpen },
        ].map(({ to, title, description, icon: Icon }) => (
          <Link key={to} to={to} className="group rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-teal-500">
            <div className="flex items-center justify-between text-teal-800"><Icon size={22} aria-hidden="true" /><ArrowUpRight size={20} aria-hidden="true" /></div>
            <h2 className="mt-5 font-semibold text-stone-900 group-hover:text-teal-800">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
