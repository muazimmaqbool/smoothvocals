import { ChartNoAxesCombined } from 'lucide-react'
import { PlaceholderPage } from '../../components/ui/PlaceholderPage'

export function ProgressPage() {
  return <PlaceholderPage title="Progress" description="Every small step counts. This will be a place to see your practice over time." icon={ChartNoAxesCombined} emptyTitle="A fresh start, with room to grow" message="No sessions have been recorded yet. Session history and progress charts will appear in a future update. Until then, your practice totals stay at zero." />
}
