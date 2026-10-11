import { ExternalLink, Mail, MessageCircle } from 'lucide-react'
import styles from './DevelopmentNotice.module.css'

export function DevelopmentNotice() {
  return (
    <aside className={styles.notice} aria-label="Development notice">
      <div className={styles.message}>
        <MessageCircle size={19} aria-hidden="true" />
        <p><strong>SmoothVocals is still under development.</strong> Your advice and feedback are welcome!</p>
      </div>
      <div className={styles.actions}>
        <a className={styles.contact} href="https://www.linkedin.com/in/muazim-maqbool" target="_blank" rel="noopener noreferrer" aria-label="Contact developer on LinkedIn (opens in a new tab)">Contact developer <ExternalLink size={15} aria-hidden="true" /></a>
        <a className={styles.contact} href="mailto:muazimmaqbool7@gmail.com?subject=SmoothVocals%20feedback"><Mail size={16} aria-hidden="true" />Email me</a>
      </div>
    </aside>
  )
}
