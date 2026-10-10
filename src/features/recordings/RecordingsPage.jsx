import { Mic } from 'lucide-react'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function RecordingsPage() {
  return <PlaceholderPage title="Recordings" description="A personal space to listen back, reflect, and appreciate the small steps." icon={Mic} emptyTitle="No recordings yet" message="Recording and playback tools will arrive in a future update. Future recordings will stay in this browser on this device. Clearing browser data can remove them." actionTo="/reading" actionLabel="Explore reading practice" />
}
