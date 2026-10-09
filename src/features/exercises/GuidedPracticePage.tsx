import { useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function GuidedPracticePage() {
  const { exerciseId } = useParams<{ exerciseId: string }>()
  return (
    <PlaceholderPage title="Guided Practice" description="A dedicated space to work through an exercise at your own pace." message="Guidance, timing, and session reflections will be added in a future update.">
      <p className="mt-4 break-all text-sm text-stone-500">Exercise reference: {exerciseId}</p>
    </PlaceholderPage>
  )
}
