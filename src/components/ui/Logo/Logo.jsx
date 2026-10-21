import styles from './Logo.module.css'

// Reuse one SVG everywhere. Nearby brand text names it, so screen readers can skip the drawing.
export function Logo({ size = 40 }) {
  return (
    <svg className={styles.logo} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect className={styles.background} width="64" height="64" rx="18" />
      <g className={styles.mark} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M47 20a20 20 0 1 0 1 24" />
        <path d="M18 33c5-9 10 9 15 0s10-6 14 0" />
      </g>
    </svg>
  )
}
