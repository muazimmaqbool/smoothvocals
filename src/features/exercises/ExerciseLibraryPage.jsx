import { ActivityList } from '../../components/ui/ActivityList'
import { PageHeading } from '../../components/ui/PageHeading'
import styles from './ExerciseLibraryPage.module.css'

export function ExerciseLibraryPage() {
  return (
    <section>
      <PageHeading title="Exercise Library" description="A gentle starting point for your daily practice. Explore these suggestions and choose what feels right today." />
      <div className={styles.panel}>
        <h2 className={styles.title}>Four ways to make space for your voice</h2>
        <p className={styles.note}>Suggested activities only. Guided tools and session tracking are coming later.</p>
        <ActivityList />
      </div>
    </section>
  )
}
