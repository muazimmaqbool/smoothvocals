import styles from './GuidedPracticePage.module.css'
import { useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function GuidedPracticePage() {
  const { exerciseId } = useParams()
  return (
    <PlaceholderPage title="Guided Practice" description="A dedicated space to work through an exercise at your own pace." message="Guidance, timing, and session reflections will be added in a future update.">
      <p className={styles.reference}>Exercise reference: {exerciseId}</p>
    </PlaceholderPage>
  )
}
