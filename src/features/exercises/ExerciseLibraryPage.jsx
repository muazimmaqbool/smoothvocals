import { useState } from 'react'
import { ArrowUpRight, BookOpen, Clock3, CaseSensitive, MessageCircle, ScanFace, Search, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeading } from '../../components/ui/PageHeading'
import { Button } from '../../components/ui/Button'
import { exerciseCategories, filterExercises } from '../../data/exercises'
import styles from './ExerciseLibraryPage.module.css'

const categoryIcons = { breathing: Wind, 'mirror-speaking': ScanFace, 'reading-aloud': BookOpen, 'tongue-twisters': MessageCircle, 'letter-practice': CaseSensitive, communication: MessageCircle }

export function ExerciseLibraryPage() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  // Apply the chosen category and title search together.
  const results = filterExercises(category, query)

  return (
    <section>
      <PageHeading title="Exercise Library" description="Small activities to explore at your own pace. Choose a comfortable starting point; suggested times are a guide, not a goal." />
      <div className={styles.filters}>
        <div><label htmlFor="exercise-search">Search by title</label><div className={styles.search}><Search size={18} aria-hidden="true" /><input id="exercise-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an exercise..." /></div></div>
        <div><label htmlFor="exercise-category">Category</label><select id="exercise-category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{exerciseCategories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div>
      </div>
      <p className={styles.resultCount} role="status">{results.length} {results.length === 1 ? 'exercise' : 'exercises'} to explore</p>
      {results.length ? <div className={styles.grid}>{results.map((exercise) => {
        const Icon = categoryIcons[exercise.category]
        return <Link key={exercise.id} to={`/practice/${exercise.id}`} className={styles.card}><div className={styles.cardTop}><span className={styles.icon}><Icon size={22} aria-hidden="true" /></span><ArrowUpRight size={19} aria-hidden="true" /></div><span className={styles.category}>{exerciseCategories.find((item) => item.id === exercise.category).label}</span><h2>{exercise.title}</h2><p className={styles.description}>{exercise.description}</p><span className={styles.duration}>{exercise.untimed ? <><MessageCircle size={15} aria-hidden="true" />Untimed ? 8 activities</> : <><Clock3 size={15} aria-hidden="true" />Suggested: {exercise.estimatedDurationSeconds / 60} min</>}</span></Link>
      })}</div> : <div className={styles.empty}><Search size={28} aria-hidden="true" /><h2>No matching exercises</h2><p>Try a different title or category. There is no need to find the perfect place to start.</p><Button variant="secondary" onClick={() => { setCategory('all'); setQuery('') }}>Clear filters</Button></div>}
      <p className={styles.note}>These are practice activities, with no scores or required pace. Pause or stop whenever you wish.</p>
    </section>
  )
}
