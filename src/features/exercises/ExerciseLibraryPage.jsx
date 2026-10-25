import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  CaseSensitive,
  MessageCircle,
  ScanFace,
  Search,
  Star,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { Button } from "../../components/ui/Button/Button";
import { useFavoriteExercises } from "../../hooks/useFavoriteExercises";
import { exerciseCategories, filterExercises } from "../../data/exercises";
import styles from "./ExerciseLibraryPage.module.css";

const categoryIcons = {
  breathing: Wind,
  "mirror-speaking": ScanFace,
  "reading-aloud": BookOpen,
  "tongue-twisters": MessageCircle,
  "letter-practice": CaseSensitive,
  communication: MessageCircle,
};

export function ExerciseLibraryPage() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favoritesButtonRef = useRef(null);
  const { favoriteIds, error, toggleFavorite } = useFavoriteExercises();

  // Combine all filters, then place favorites first while keeping other cards in their usual order.
  const results = filterExercises(category, query)
    .filter((exercise) => !favoritesOnly || favoriteIds.includes(exercise.id))
    .sort(
      (a, b) =>
        Number(favoriteIds.includes(b.id)) - Number(favoriteIds.includes(a.id)),
    );
  const noFavorites = favoritesOnly && favoriteIds.length === 0;

  function clearFilters() {
    setCategory("all");
    setQuery("");
    setFavoritesOnly(false);
  }

  function toggle(id) {
    toggleFavorite(id);
    // Removing a card in Favorites view would otherwise remove the focused button too.
    if (favoritesOnly) favoritesButtonRef.current?.focus();
  }

  return (
    <section>
      <PageHeading
        title="Exercise Library"
        description="Small activities to explore at your own pace. Choose a comfortable starting point; suggested times are a guide, not a goal."
      />
      <div className={styles.filters}>
        <div>
          <label htmlFor="exercise-search">Search by title</label>
          <div className={styles.search}>
            <Search size={18} aria-hidden="true" />
            <input
              id="exercise-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find an exercise..."
            />
          </div>
        </div>
        <div>
          <label htmlFor="exercise-category">Category</label>
          <select
            id="exercise-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {exerciseCategories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className={styles.libraryToolbar}>
        <p className={styles.resultCount} role="status">
          {results.length} {favoritesOnly ? "favorite " : ""}
          {results.length === 1 ? "exercise" : "exercises"} to explore
        </p>
        <button
          ref={favoritesButtonRef}
          type="button"
          className={styles.favoritesFilter}
          aria-pressed={favoritesOnly}
          onClick={() => setFavoritesOnly((value) => !value)}
        >
          <Star size={17} aria-hidden="true" />
          Favorites only ({favoriteIds.length})
        </button>
      </div>
      <p className={styles.favoriteHelp}>
        Star exercises to keep them at the top. Favorites are saved in this
        browser.
      </p>
      {error && (
        <p role="alert" className={styles.note}>
          {error}
        </p>
      )}
      {results.length ? (
        <div className={styles.grid}>
          {results.map((exercise) => {
            const Icon = categoryIcons[exercise.category];
            const favorite = favoriteIds.includes(exercise.id);
            const favoriteLabel = favorite
              ? `Remove ${exercise.title} from favorites`
              : `Add ${exercise.title} to favorites`;
            return (
              <article key={exercise.id} className={styles.card}>
                {/* The favorite button is beside the link, never nested inside it. */}
                <Link
                  to={`/practice/${exercise.id}`}
                  className={styles.cardLink}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.icon}>
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </div>
                  <span className={styles.category}>
                    {
                      exerciseCategories.find(
                        (item) => item.id === exercise.category,
                      ).label
                    }
                  </span>
                  <h2>{exercise.title}</h2>
                  <p className={styles.description}>{exercise.description}</p>
                  <span className={styles.duration}>
                    {exercise.untimed ? (
                      <>
                        <MessageCircle size={15} aria-hidden="true" />
                        {exercise.suggestion || "Practice at your own pace"}
                      </>
                    ) : (
                      <>
                        <Clock3 size={15} aria-hidden="true" />
                        Suggested: {exercise.estimatedDurationSeconds / 60} min
                      </>
                    )}
                  </span>
                </Link>
                <button
                  type="button"
                  className={styles.favoriteButton}
                  aria-label={favoriteLabel}
                  title={favoriteLabel}
                  aria-pressed={favorite}
                  onClick={() => toggle(exercise.id)}
                >
                  <Star size={20} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.empty}>
          {favoritesOnly ? (
            <Star size={28} aria-hidden="true" />
          ) : (
            <Search size={28} aria-hidden="true" />
          )}
          <h2>
            {noFavorites
              ? "No favorites yet"
              : favoritesOnly
                ? "No matching favorites"
                : "No matching exercises"}
          </h2>
          <p>
            {noFavorites
              ? "Select the star on an exercise to keep it close for next time."
              : "Try a different title or category, or clear the filters to see every exercise."}
          </p>
          <Button variant="secondary" onClick={clearFilters}>
            {noFavorites ? "Show all exercises" : "Clear filters"}
          </Button>
        </div>
      )}
      <p className={styles.note}>
        These are practice activities, with no scores or required pace. Pause or
        stop whenever you wish.
      </p>
    </section>
  );
}
