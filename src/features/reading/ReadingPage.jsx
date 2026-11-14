import { useUnsavedChanges } from "../../hooks/useUnsavedChanges";
import { createId } from "../../lib/id";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { PracticePurpose } from "../../components/ui/PracticePurpose/PracticePurpose";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { Button } from "../../components/ui/Button/Button";
import { ButtonLink } from "../../components/ui/ButtonLink/ButtonLink";
import { SessionReflectionForm } from "../../components/ui/SessionReflectionForm/SessionReflectionForm";
import { passages } from "../../data/passages";
import { useStopwatch } from "../../hooks/useStopwatch";
import { formatElapsed } from "../../lib/stopwatch";
import styles from "./ReadingPage.module.css";

// Keep custom text between visits, using the original key to preserve existing drafts.
const DRAFT_KEY = "speaksteady-reading-draft";
function loadDraft() {
  try {
    return localStorage.getItem(DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}

export function ReadingPage() {
  const [customText, setCustomText] = useState(loadDraft);
  // console.log("customText", customText);
  const [selection, setSelection] = useState(passages[0].id);
  const [fontSize, setFontSize] = useState(22);
  const [lineSpacing, setLineSpacing] = useState("1.8");
  const [focused, setFocused] = useState(false);
  const [draftError, setDraftError] = useState("");
  const [session, setSession] = useState(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const pageRef = useRef(null);
  const timerRef = useRef(null);
  const readingRef = useRef(null);
  const reflectionRef = useRef(null);
  const clock = useStopwatch();
  const { pause } = clock;
  const passage = passages.find((item) => item.id === selection);
  const text = selection === "custom" ? customText : passage.text;
  const title = selection === "custom" ? "Your own text" : passage.title;
  const locked = clock.status !== "idle" && !saved;
  useUnsavedChanges({
    when: locked,
    onLeave: pause,
    saving,
    message:
      "Leave this unsaved session? Unsaved time and reflection will be discarded.",
  });

  const handleScroll = () => {
    readingRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const timer = timerRef.current;
    const page = pageRef.current;
    // Leave room below the passage for the timer dock, including when its height changes.
    function reserveTimerSpace() {
      page.style.setProperty(
        "--reading-timer-height",
        timer.getBoundingClientRect().height + "px",
      );
    }
    reserveTimerSpace();
    const observer =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(reserveTimerSpace)
        : null;
    observer?.observe(timer);
    window.addEventListener("resize", reserveTimerSpace);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", reserveTimerSpace);
    };
  }, []);

  function updateDraft(value) {
    setCustomText(value);
    try {
      localStorage.setItem(DRAFT_KEY, value);
      setDraftError("");
    } catch {
      setDraftError(
        "Your draft could not be saved in this browser. Keep a copy before leaving this page.",
      );
    }
    if (saved) reset();
  }

  useEffect(() => {
    // The shared layout CSS hides navigation in focus view; restore it when leaving.
    if (focused) document.documentElement.dataset.readingFocus = "true";
    else delete document.documentElement.dataset.readingFocus;
    return () => {
      delete document.documentElement.dataset.readingFocus;
    };
  }, [focused]);

  useEffect(() => {
    if (focused) readingRef.current?.focus();
    function handleKey(event) {
      if (event.key === "Escape") setFocused(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [focused]);

  useEffect(() => {
    if (!locked) return;
    function warn(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [locked]);

  function reset() {
    if (saving) return;
    if (
      locked &&
      !window.confirm(
        "Reset this reading session? Unsaved time and reflections will be discarded. Your custom text draft will stay.",
      )
    )
      return;
    clock.reset();
    setSession(null);
    setSaved(false);
  }

  function finish() {
    // Take the final stopwatch value, including only time spent actively reading.
    const result = clock.finish();
    setSession({
      id: createId(),
      kind: "reading",
      startedAt: result.startedAt,
      completedAt: new Date().toISOString(),
      durationSeconds: result.elapsedMs / 1000,
      passageId: selection === "custom" ? undefined : selection,
      passageTitle: title,
      textSource: selection === "custom" ? "custom" : "built-in",
    });
    setFocused(false);
    // Wait for React to show the reflection form before moving keyboard focus to it.
    window.setTimeout(() => reflectionRef.current?.focus(), 0);
  }

  return (
    <div ref={pageRef} className={styles.page}>
      {!focused && (
        <PageHeading
          title="Reading Practice"
          description="Choose a passage or bring your own words. Read at your own pace, and pause whenever you need to."
        />
      )}
      {!focused && (
        <section className={styles.setup} aria-labelledby="passage-heading">
          <h2 id="passage-heading">Choose your text</h2>
          <div className={styles.passageSelect}>
            <label htmlFor="passage-select">Select a passage</label>

            <select
              id="passage-select"
              value={selection}
              onChange={(event) => {
                setSelection(event.target.value);
                if (saved) reset();
              }}
              disabled={locked}
            >
              <optgroup label="Reading passages:">
                {passages.map((item) => (
                  <option className={styles.passageOptionText} key={item.id} value={item.id}>
                    {item.title} ({item.text.split(/\s+/).length} words)
                  </option>
                ))}
              </optgroup>
              <option className={styles.passageOptionText} value="custom">
                Your own text
              </option>
            </select>
          </div>

          
          {/* <div className={styles.passageOptions}>
            {passages.map((item) => (
              <button
                key={item.id}
                type="button"
                className={[
                  styles.passageOption,
                  selection === item.id && styles.selected,
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-pressed={selection === item.id}
                disabled={locked}
                onClick={() => {
                  setSelection(item.id);
                  if (saved) reset();
                }}
              >
                <span>{item.length}</span>
                <strong>{item.title}</strong>
                <small>{item.text.split(/\s+/).length} words</small>
              </button>
            ))}
            <button
              type="button"
              className={[
                styles.passageOption,
                selection === "custom" && styles.selected,
              ]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={selection === "custom"}
              disabled={locked}
              onClick={() => {
                setSelection("custom");
                if (saved) reset();
              }}
            >
              <span>Custom</span>
              <strong>Your own text</strong>
              <small>Paste or type a draft</small>
            </button>
          </div> */}
          {selection === "custom" && (
            <div className={styles.custom}>
              <label htmlFor="custom-text">
                Your text : {customText.trim().split(/\s+/).length>0 && customText ? customText.trim().split(/\s+/).length : 0} words
              </label>
              <textarea
                id="custom-text"
                value={customText}
                onChange={(event) => {
                  updateDraft(event.target.value);
                }}
                disabled={locked}
                rows={7}
                placeholder="Paste or type anything you would like to read aloud..."
              />
              <p className={styles.help}>
                Your draft stays in this browser, even if you choose a built-in
                passage.
              </p>
            </div>
          )}
          {locked && (
            <p className={styles.help}>
              Passage selection is locked. Finish and save, or reset this
              session to change it.
            </p>
          )}
          {draftError && <p role="alert">{draftError}</p>}
        </section>
      )}

      <section className={styles.reader} aria-label="Reading view">
        <div className={styles.readerHeader}>
          <h2>{title}</h2>
          <Button variant="secondary" onClick={() => setFocused(!focused)}>
            {focused ? (
              <Minimize2 size={17} aria-hidden="true" />
            ) : (
              <Maximize2 size={17} aria-hidden="true" />
            )}
            {focused ? "Exit focus view" : "Focus view"}
          </Button>
        </div>
        <div className={styles.settings}>
          <div>
            <label htmlFor="font-size">Font size: {fontSize}px</label>
            <input
              id="font-size"
              type="range"
              min="16"
              max="36"
              value={fontSize}
              onChange={(event) => setFontSize(Number(event.target.value))}
            />
          </div>
          <div>
            <label htmlFor="line-spacing">Line spacing</label>
            <select
              id="line-spacing"
              value={lineSpacing}
              onChange={(event) => setLineSpacing(event.target.value)}
            >
              <option value="1.5">Comfortable</option>
              <option value="1.8">Relaxed</option>
              <option value="2.2">Extra spacious</option>
            </select>
          </div>
        </div>
        <div
          ref={readingRef}
          tabIndex={-1}
          className={styles.passage}
          style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing }}
        >
          {text.trim()
            ? text
            : "Add some text above to begin your reading practice."}
        </div>
      </section>

      {/* timer section */}
      <section
        ref={timerRef}
        className={styles.timerDock}
        aria-label="Reading timer and controls"
      >
        <div className={styles.stopwatch}>
          <div>
            <span className={styles.timeLabel}>Active reading time</span>
            <span
              className={styles.time}
              role="timer"
              aria-label={`Active reading time ${formatElapsed(clock.elapsedMs)}`}
            >
              {formatElapsed(clock.elapsedMs)}
            </span>
          </div>
          <div className={styles.controls}>
            {clock.status === "idle" && (
              <Button
                disabled={!text.trim()}
                onClick={() => {
                  clock.start();
                  handleScroll();
                }}
              >
                <Play size={17} aria-hidden="true" />
                Start reading
              </Button>
            )}
            {clock.status === "running" && (
              <Button onClick={clock.pause}>
                <Pause size={15} aria-hidden="true" />
                Pause
              </Button>
            )}
            {clock.status === "paused" && (
              <Button onClick={clock.resume}>
                <Play size={15} aria-hidden="true" />
                Resume
              </Button>
            )}
            {(clock.status === "running" || clock.status === "paused") && (
              <Button
                variant="secondary"
                disabled={clock.elapsedMs <= 0}
                onClick={finish}
              >
                Finish reading
              </Button>
            )}
            {clock.status !== "idle" && (
              <Button variant="secondary" disabled={saving} onClick={reset}>
                <RotateCcw size={17} aria-hidden="true" />
                {saved ? "Read again" : "Reset"}
              </Button>
            )}
          </div>
        </div>
        <p className={styles.help} role="status">
          {saved
            ? "Session saved in this browser."
            : clock.status === "running"
              ? "Reading in progress. Pause to take a break; paused time will not count."
              : clock.status === "paused"
                ? "Paused. Take your time; the stopwatch is stopped."
                : clock.status === "finished"
                  ? "Reading finished. Save your session below."
                  : "Ready when you are. Only active reading time counts."}
        </p>
      </section>

      {session && !saved && (
        <section
          ref={reflectionRef}
          tabIndex={-1}
          className={styles.reflection}
        >
          <SessionReflectionForm
            key={session.id}
            session={session}
            onSaved={() => setSaved(true)}
            onSavingChange={setSaving}
            submitLabel="Save reading session"
          />
        </section>
      )}
      {saved && (
        <section className={styles.success} role="status">
          <Check size={24} aria-hidden="true" />
          <div>
            <h2>Reading session saved</h2>
            <p className={styles.successDescription}>
              Your active reading time and reflection are included in today's
              dashboard totals.
            </p>
            <ButtonLink to="/dashboard">View dashboard</ButtonLink>
          </div>
        </section>
      )}
      {!focused && (
        <PracticePurpose>
          Practice reading words and sentences aloud with comfortable pauses.
          Use your own text or a passage to explore a reading rhythm that feels
          natural to you.
        </PracticePurpose>
      )}
    </div>
  );
}
