import { useUnsavedChanges } from "../../hooks/useUnsavedChanges";
import { useEffect, useRef, useState } from "react";
import { Mic, ShieldCheck, Square } from "lucide-react";
import { PracticePurpose } from "../../components/ui/PracticePurpose/PracticePurpose";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { Button } from "../../components/ui/Button/Button";
import { AudioPlayer } from "../../components/ui/AudioPlayer/AudioPlayer";
import { useAudioRecorder } from "../../hooks/useAudioRecorder";
import { useRecordings } from "../../hooks/useRecordings";
import { recordingSupportMessage } from "../../lib/audioRecorder";
import { saveRecording } from "../../lib/recordings";
import { formatElapsed } from "../../lib/stopwatch";
import { RecordingCard } from "./RecordingCard";
import styles from "./RecordingsPage.module.css";

export function RecordingsPage() {
  const capture = useAudioRecorder();
  const { stop, cancelRequest } = capture;
  const library = useRecordings();
  const [name, setName] = useState("My recording");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [notice, setNotice] = useState("");
  const inFlight = useRef(false);
  const supportError = recordingSupportMessage();
  // Protect both an active microphone request and an unsaved preview from accidental navigation.
  const unsaved = capture.status !== "idle";
  useUnsavedChanges({
    when: unsaved,
    onLeave: () => {
      stop();
      cancelRequest();
    },
    saving,
    message: "Leave without saving? Any unsaved recording will be discarded.",
  });
  const validName = name.trim().length > 0 && name.trim().length <= 120;

  useEffect(() => {
    if (!unsaved) return;
    function warn(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);
  async function save(event) {
    event.preventDefault();
    // Block duplicate saves and keep the preview until storage confirms the save.
    if (inFlight.current || !capture.preview || !validName) return;
    inFlight.current = true;
    setSaving(true);
    setSaveError("");
    try {
      await saveRecording(capture.preview, name);
      capture.discard();
      setNotice(
        "Recording saved in this browser. It does not count as a practice session.",
      );
      await library.refresh();
    } catch {
      setSaveError(
        "Your recording could not be saved. The preview is still here. Browser storage may be full or unavailable; try again before leaving.",
      );
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }
  function discard() {
    if (
      saving ||
      !window.confirm("Discard this unsaved recording? Its audio will be lost.")
    )
      return;
    capture.discard();
    setSaveError("");
    setNotice("");
  }

  return (
    <div className={styles.page}>
      <PageHeading
        title="Recordings"
        description="Make a little space for your voice. Record, listen back, and keep the moments you want to remember."
      />

      <section className={styles.capture} aria-labelledby="record-title">
        <div className={styles.captureHeading}>
          <span className={styles.icon}>
            <Mic size={24} aria-hidden="true" />
          </span>
          <div>
            <h2 id="record-title">Record your voice</h2>
            <p className={styles.help}>
              Microphone recording requires localhost or HTTPS. Access is
              requested only when you choose Record.
            </p>
          </div>
        </div>
        {supportError && (
          <p role="alert" className={styles.message}>
            {supportError}
          </p>
        )}
        <div className={styles.recordingStatus}>
          <span role="status">
            {capture.status === "requesting"
              ? "Waiting for microphone permission..."
              : capture.status === "recording"
                ? "Recording - microphone is on"
                : capture.status === "stopping"
                  ? "Finishing your recording..."
                  : capture.status === "preview"
                    ? "Ready to preview - microphone is off"
                    : "Ready when you are - microphone is off"}
          </span>
          <span
            className={styles.time}
            role="timer"
            aria-label={`Recording time ${formatElapsed(capture.elapsedMs)}`}
          >
            {formatElapsed(capture.elapsedMs)}
          </span>
        </div>
        <div className={styles.actions}>
          {capture.status === "idle" && (
            <Button
              disabled={Boolean(supportError)}
              onClick={() => {
                setNotice("");
                setSaveError("");
                setName("My recording");
                capture.record();
              }}
            >
              <Mic size={18} aria-hidden="true" />
              Record
            </Button>
          )}
          {capture.status === "requesting" && (
            <Button variant="secondary" onClick={capture.cancelRequest}>
              Cancel request
            </Button>
          )}
          {capture.status === "recording" && (
            <Button onClick={capture.stop}>
              <Square size={17} aria-hidden="true" />
              Stop recording
            </Button>
          )}
        </div>
        {capture.error && (
          <p role="alert" className={styles.message}>
            {capture.error}
          </p>
        )}
        {capture.preview && (
          <form className={styles.preview} onSubmit={save}>
            <h3>Preview your recording</h3>
            <p className={styles.help}>
              Created{" "}
              <time dateTime={capture.preview.createdAt}>
                {new Date(capture.preview.createdAt).toLocaleString()}
              </time>{" "}
              · Duration:{" "}
              {formatElapsed(capture.preview.durationSeconds * 1000)}
            </p>
            <AudioPlayer
              key={capture.preview.id}
              blob={capture.preview.blob}
              label="Play unsaved recording"
            />
            <label htmlFor="recording-name">Recording name</label>
            <input
              id="recording-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={120}
              required
              disabled={saving}
            />
            <div className={styles.actions}>
              <Button
                type="submit"
                disabled={
                  saving || !validName || capture.preview.blob.size === 0
                }
              >
                {saving ? "Saving recording..." : "Save recording"}
              </Button>
              <Button variant="secondary" disabled={saving} onClick={discard}>
                Discard recording
              </Button>
            </div>
            {saveError && (
              <p role="alert" className={styles.message}>
                {saveError}
              </p>
            )}
          </form>
        )}
      </section>
      {notice && (
        <p role="status" className={styles.notice}>
          {notice}
        </p>
      )}
      <section className={styles.library} aria-labelledby="saved-recordings">
        <h2 id="saved-recordings">Saved recordings</h2>
        {library.loading && <p role="status">Loading recordings...</p>}
        {library.error && (
          <div role="alert">
            <p>{library.error}</p>
            <Button variant="secondary" onClick={library.refresh}>
              Try loading again
            </Button>
          </div>
        )}
        {!library.loading &&
          !library.error &&
          library.recordings.length === 0 && (
            <div className={styles.empty}>
              <Mic size={30} aria-hidden="true" />
              <h3>No recordings yet</h3>
              <p>
                Your saved recordings will appear here. Start with a few words,
                or take your time.
              </p>
            </div>
          )}
        <div className={styles.list}>
          {library.recordings.map((recording) => (
            <RecordingCard
              key={recording.id}
              recording={recording}
              onChanged={library.refresh}
            />
          ))}
        </div>
      </section>
      <aside className={styles.privacy}>
        <ShieldCheck size={22} aria-hidden="true" />
        <div>
          <h2>Your voice stays here</h2>
          <p>
            Recordings stay in this browser on this device. They are never
            uploaded, transcribed, or analyzed. Clearing browser storage may
            permanently remove them. Standalone recordings do not count toward
            practice totals.
          </p>
        </div>
      </aside>
      <PracticePurpose>
        Listen back to your voice in your own time. Notice what you hear and
        choose something you would like to practice next, without judging or
        scoring yourself.
      </PracticePurpose>
    </div>
  );
}
