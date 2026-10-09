import styles from './DashboardPage.module.css'
import { ArrowUpRight, BookOpen, Library } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function DashboardPage() {
  return (
    <>
      <PlaceholderPage title="Dashboard" description="Welcome to SpeakSteady. Build a practice routine that feels right for you." message="Your practice overview will live here. There are no sessions or progress stats to show yet." />
      <div className={styles.cards}>
        {[
          { to: '/exercises', title: 'Exercise Library', description: 'A home for guided speech exercises.', icon: Library },
          { to: '/reading', title: 'Reading Practice', description: 'A space to practice reading aloud.', icon: BookOpen },
        ].map(({ to, title, description, icon: Icon }) => (
          <Link key={to} to={to} className={styles.card}>
            <div className={styles.icons}><Icon size={22} aria-hidden="true" /><ArrowUpRight size={20} aria-hidden="true" /></div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.description}>{description}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
