import { useEffect, useRef } from "react";
// Scrolling uses longer passages; regular reading keeps its own short/medium/long collection.
import { scrollingPassages } from "../../data/scrollingPassages";
import { readingRows, readingScrollOffset } from "../../lib/readingScroll";
import styles from "./ScrollingReading.module.css";

export function ScrollingReading({
  selection,
  customText,
  text,
  onSelect,
  onCustomText,
  disabled,
  error,
  clock,
  speed,
}) {
  const viewportRef = useRef(null);
  const rows = readingRows(text);
  useEffect(() => {
    const viewport = viewportRef.current;
    // Remember when this update began so scrolling stays smooth between timer refreshes.
    const anchor = performance.now();
    let frame;
    function update() {
      // Add time between display updates only while practice is running.
      const elapsed =
        clock.elapsedMs +
        (clock.status === "running" ? performance.now() - anchor : 0);
      viewport.scrollTop = readingScrollOffset(
        Math.min(elapsed, clock.durationSeconds * 1000),
        speed,
        viewport.scrollHeight - viewport.clientHeight,
      );
      if (clock.status === "running") frame = requestAnimationFrame(update);
    }
    update();
    // Stop drawing frames when the text, timer state, or page changes.
    return () => cancelAnimationFrame(frame);
  }, [clock.elapsedMs, clock.status, clock.durationSeconds, speed, text]);

  return (
    <div
      className={`${styles.reader} ${clock.status === "running" || clock.status === "paused" ? styles.active : ""}`}
    >
      <label htmlFor="scrolling-passage">Select a paragraph</label>
      <select
        id="scrolling-passage"
        value={selection}
        disabled={disabled}
        onChange={(event) => onSelect(event.target.value)}
      >
        {scrollingPassages.map((item) => (
          <option key={item.id} value={item.id}>
            {item.title} ({item.wordCount} words)
          </option>
        ))}
        <option value="custom">Your own text</option>
      </select>
      {selection !== "custom" && (
        <p className={styles.help}>
          Each built-in passage has 300-800 words. How long it lasts depends on
          your scroll speed; choose your timer and speed before starting.
        </p>
      )}
      {selection === "custom" && (
        <div>
          <label htmlFor="scrolling-custom-text">Your text</label>
          <textarea
            id="scrolling-custom-text"
            rows={4}
            value={customText}
            disabled={disabled}
            onChange={(event) => onCustomText(event.target.value)}
            placeholder="Type or paste the text you want to practice..."
          />
          <p className={styles.help}>
            Your draft stays in this browser. Empty text cannot start a session.
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className={styles.help}>
          {error}
        </p>
      )}
      <p id="scrolling-help" className={styles.help}>
        {disabled
          ? "Text and speed are locked for this session. Reset to change them."
          : "Text starts at the bottom and moves upward only after you start."}
      </p>
      <div
        id="scrolling-reader"
        ref={viewportRef}
        tabIndex={0}
        className={styles.viewport}
        role="region"
        aria-label="Scrolling passage"
        aria-describedby="scrolling-help"
        // style={{
        //   overflowY:
        //     clock.status === "running" || clock.status === "paused"
        //       ? "hidden"
        //       : "auto",
        // }}
        style={{overflowY: "hidden"}}
      >
        <div className={styles.text}>
          {rows.length
            ? rows.map((row, index) => (
                <div key={index} className={styles.row}>
                  {row}
                </div>
              ))
            : "Add your text above to begin."}
        </div>
      </div>
    </div>
  );
}
