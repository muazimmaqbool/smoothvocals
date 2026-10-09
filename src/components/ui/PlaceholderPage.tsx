import { Sprout } from 'lucide-react'
import type { ReactNode } from 'react'

interface PlaceholderPageProps {
  title: string
  description: string
  message: string
  children?: ReactNode
}

export function PlaceholderPage({ title, description, message, children }: PlaceholderPageProps) {
  return (
    <section>
      <p className="mb-3 text-xs font-semibold tracking-widest text-teal-800 uppercase">Your practice space</p>
      <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl leading-7 text-stone-600">{description}</p>
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-8 sm:p-10">
        <span className="inline-flex rounded-xl bg-teal-50 p-3 text-teal-800"><Sprout aria-hidden="true" size={26} /></span>
        <h2 className="mt-5 text-lg font-semibold text-stone-900">Room to grow</h2>
        <p className="mt-2 max-w-xl leading-7 text-stone-600">{message}</p>
        <p className="mt-5 text-sm text-stone-500">This is a placeholder. Practice tools are coming in a future update.</p>
        {children}
      </div>
    </section>
  )
}
