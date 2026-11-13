import { ArrowUpRight, BookOpen, MessageCircle, ScanFace, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import { suggestedRoutine } from '../../../data/routine'
import styles from './ActivityList.module.css'

const icons = { breathing: Wind, 'mirror-speaking': ScanFace, 'reading-aloud': BookOpen, 'tongue-twisters': MessageCircle }

export function ActivityList() {
  return (
    <ol className={styles.list} aria-label="Suggested practice activities">
      {suggestedRoutine.map(({ id, title, description, shortDescription, to }, index) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <Link to={to} className={styles.activity}>
              <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
              <div className={styles.details}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <p className={styles.shortDescription}>{shortDescription}</p>
              </div>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <ArrowUpRight className={styles.arrow} size={18} aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
