import { communicationActivities } from '../../data/communicationActivities'
import styles from './CommunicationActivityPicker.module.css'

export function CommunicationActivityPicker({ activity, disabled, onSelect }) {
  return (
    <div className={styles.picker}>
      <label htmlFor="communication-activity">Choose a communication activity</label>
      <select id="communication-activity" value={activity.id} disabled={disabled} onChange={event => onSelect(event.target.value)} aria-describedby="communication-help">
        {communicationActivities.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
      <p id="communication-help" className={styles.help}>{disabled ? 'Reset or choose Practice again to change activities.' : 'Choose any of the eight activities. You do not need to complete them in order.'}</p>
      <p className={styles.help}>Use speech, writing, pictures, or your usual communication aid. No eye contact, particular tone, or hiding of autistic traits is expected.</p>
      <section className={styles.activity} aria-labelledby="communication-title">
        <h2 id="communication-title">{activity.title}</h2>
        <p>{activity.description}</p>
        <h3>Ideas to try</h3>
        <ul>{activity.prompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ul>
        <h3>Example you can change</h3>
        <p className={styles.example}>{activity.example}</p>
        <p className={styles.help}>There is no right answer. Skip any prompt or stop whenever you want.</p>
      </section>
    </div>
  )
}
