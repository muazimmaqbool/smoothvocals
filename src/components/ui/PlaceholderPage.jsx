import styles from './PlaceholderPage.module.css'
import { Sprout } from 'lucide-react'


export function PlaceholderPage({ title, description, message, children }) {
  return (
    <section>
      <p className={styles.eyebrow}>Your practice space</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.panel}>
        <span className={styles.icon}><Sprout aria-hidden="true" size={26} /></span>
        <h2 className={styles.subtitle}>Room to grow</h2>
        <p className={styles.message}>{message}</p>
        <p className={styles.note}>This is a placeholder. Practice tools are coming in a future update.</p>
        {children}
      </div>
    </section>
  )
}
