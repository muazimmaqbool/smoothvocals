import styles from './ExerciseVisuals.module.css'

export function ExerciseVisuals({ visuals }) {
  return (
    <section className={styles.guide} aria-labelledby="movement-guide-title">
      <h3 id="movement-guide-title">Movement guide</h3>
      <p className={styles.help}>Illustrations are examples, not targets. Use only a small, comfortable range that feels natural to you.</p>
      <div className={styles.figures}>{visuals.map((visual, index) => <figure className={styles.figure} key={`${visual.src}-${index}`}><img src={visual.src} alt={visual.alt} width="240" height="200" /><figcaption><strong>{visual.label}</strong><span>{visual.description}</span></figcaption></figure>)}</div>
    </section>
  )
}
