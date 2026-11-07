import { tongueTwisters } from "../../data/tongueTwisters";
import styles from "./TongueTwisterPicker.module.css";

export function TongueTwisterPicker({
  selection,
  customText,
  text,
  disabled,
  error,
  onSelect,
  onCustomText,
}) {
  return (
    <div className={styles.picker}>
      <label htmlFor="tongue-twister-choice">Choose a tongue twister</label>
      <select
        id="tongue-twister-choice"
        value={selection}
        disabled={disabled}
        onChange={(event) => onSelect(event.target.value)}
        aria-describedby="twister-help"
      >
        {tongueTwisters.map((item) => (
          <option key={item.id} value={item.id}>
            {item.title}
          </option>
        ))}
        <option value="custom">Your own tongue twister</option>
      </select>
      {selection === "custom" && (
        <div className={styles.custom}>
          <label htmlFor="custom-twister">Your tongue twister</label>
          <textarea
            id="custom-twister"
            rows={4}
            value={customText}
            disabled={disabled}
            onChange={(event) => onCustomText(event.target.value)}
            placeholder="Type or paste a phrase you would like to practice..."
            aria-describedby="twister-draft-help"
          />
          <p id="twister-draft-help" className={styles.help}>
            Your text draft stays in this browser.
          </p>
        </div>
      )}
      <p id="twister-help" className={styles.help}>
        {disabled
          ? "Reset or start a new practice session to change the phrase."
          : "Choose your words before starting. Empty text cannot be practiced."}
      </p>
      {error && (
        <p role="alert" className={styles.help}>
          {error}
        </p>
      )}
      <div className={styles.preview} aria-label="Phrase to practice">
        {text.trim() ? text : "Add your tongue twister above to begin."}
      </div>
    </div>
  );
}
