import { useParams } from 'react-router-dom'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'
import { suggestedRoutine } from '../../data/routine'

export function GuidedPracticePage() {
  const { exerciseId } = useParams()
  const activity = suggestedRoutine.find((item) => item.id === exerciseId)
  return (
    <PlaceholderPage title="Guided Practice" description={activity ? activity.description : 'Find an activity in the exercise library to explore a suggested practice.'} emptyTitle={activity ? `${activity.title}, at your own pace` : 'Exercise not found'} message={activity ? 'This suggested activity is ready to explore, but guided practice tools are still being built. No session has started and no practice time has been recorded.' : 'This exercise is not in the suggested routine. Head to the library to choose an available activity.'} actionLabel="Back to exercise library" />
  )
}
