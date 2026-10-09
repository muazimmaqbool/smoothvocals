import { Sprout } from 'lucide-react'


export function PlaceholderPage({ title, description, message, children }) {
  return (
    <section>
      <p className="mb-3 text-xs font-semibold tracking-widest text-accent uppercase">Your practice space</p>
      <h1 className="text-3xl font-semibold tracking-tight text-heading sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl leading-7 text-copy">{description}</p>
      <div className="mt-8 rounded-2xl border border-line bg-surface p-8 sm:p-10">
        <span className="inline-flex rounded-xl bg-accent-soft p-3 text-accent"><Sprout aria-hidden="true" size={26} /></span>
        <h2 className="mt-5 text-lg font-semibold text-heading">Room to grow</h2>
        <p className="mt-2 max-w-xl leading-7 text-copy">{message}</p>
        <p className="mt-5 text-sm text-muted">This is a placeholder. Practice tools are coming in a future update.</p>
        {children}
      </div>
    </section>
  )
}
