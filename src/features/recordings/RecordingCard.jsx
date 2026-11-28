import { useRef, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { AudioPlayer } from "../../components/ui/AudioPlayer/AudioPlayer";
import { Button } from "../../components/ui/Button/Button";
import { deleteRecording, renameRecording } from "../../lib/recordings";
import { formatElapsed } from "../../lib/stopwatch";
import styles from "./RecordingCard.module.css";

const formatDate = (date) => {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).replace(",", " at");
};


export function RecordingCard({ recording, onChanged }) {
// console.log("recording", recording);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(recording.title);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const validName = name.trim().length > 0 && name.trim().length <= 120;

  // Run rename or delete once, then reload the saved list only after it succeeds.
  async function mutate(action) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
      setEditing(false);
      await onChanged();
    } catch {
      setError(
        "This change could not be saved. Browser storage may be unavailable or full. Please try again.",
      );
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }
  function remove() {
    if (
      !window.confirm(
        `Delete "${recording.title}"? This removes its audio from this browser and cannot be undone.`,
      )
    )
      return;
    void mutate(() => deleteRecording(recording.id));
  }

  return (
    <article className={styles.card} aria-label={recording.title}>
      {editing ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (validName)
              void mutate(() => renameRecording(recording.id, name));
          }}
        >
          <label htmlFor={`name-${recording.id}`}>Recording name</label>
          <input
            id={`name-${recording.id}`}
            autoFocus
            maxLength={120}
            value={name}
            disabled={busy}
            onChange={(event) => setName(event.target.value)}
          />
          <div className={styles.actions}>
            <Button type="submit" disabled={busy || !validName}>
              Save name
            </Button>
            <Button
              disabled={busy}
              variant="secondary"
              onClick={() => {
                setEditing(false);
                setName(recording.title);
              }}
            >
              Cancel rename
            </Button>
          </div>
        </form>
      ) : (
        <div className={styles.heading}>
          <h3>{recording.title}</h3>
          <div className={styles.actions}>
            <Button
              disabled={busy}
              variant="secondary"
              onClick={() => {
                setName(recording.title);
                setEditing(true);
              }}
            >
              <Pencil size={16} aria-hidden="true" />
              Rename
            </Button>
            <Button disabled={busy} variant="secondary" onClick={remove}>
              <Trash2 size={16} aria-hidden="true" />
              Delete
            </Button>
          </div>
        </div>
      )}
      <p className={styles.metadata}>
        <time dateTime={recording.createdAt}>
          {formatDate(recording.createdAt)}
        </time>
        <span>Duration: {formatElapsed(recording.durationSeconds * 1000)}</span>
      </p>
      <AudioPlayer
        recordingId={recording.id}
        label={`Play ${recording.title}`}
      />
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </article>
  );
}
