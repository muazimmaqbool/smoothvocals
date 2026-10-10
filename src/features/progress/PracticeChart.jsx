import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export default function PracticeChart({ days }) {
  return (
    <ResponsiveContainer width="100%" height={260} minWidth={0}>
      <BarChart data={days} accessibilityLayer margin={{ top: 16, right: 12, bottom: 8, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--theme-line)" />
        <XAxis dataKey="label" tick={{ fill: 'var(--theme-copy)', fontSize: 12 }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={12} />
        <YAxis width={40} tick={{ fill: 'var(--theme-copy)', fontSize: 12 }} tickLine={false} axisLine={false} />
        <Tooltip cursor={{ fill: 'var(--theme-accent-soft)' }} contentStyle={{ background: 'var(--theme-surface)', borderColor: 'var(--theme-line)', color: 'var(--theme-heading)', borderRadius: 8 }} formatter={value => [Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 }), 'Practice minutes']} />
        <Bar dataKey="minutes" name="Practice minutes" fill="var(--theme-accent)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  )
}
