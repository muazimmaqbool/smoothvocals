import { useState } from "react";
import { communicationActivities } from "../../data/communicationActivities";
import { CommunicationActivityPicker } from "./CommunicationActivityPicker";
import {
  ExerciseGuide,
  InlineExerciseGuide,
} from "../../components/ui/ExerciseGuide/ExerciseGuide";
import { PageHeading } from "../../components/ui/PageHeading/PageHeading";
import { ButtonLink } from "../../components/ui/ButtonLink/ButtonLink";
import { PracticePurpose } from "../../components/ui/PracticePurpose/PracticePurpose";
import styles from "./CommunicationPractice.module.css";

export function CommunicationPractice({ exercise }) {
  // Keep one selected ID so the prompts, guides, and purpose always show the same activity.
  const [activityId, setActivityId] = useState(communicationActivities[0].id);
  const activity = communicationActivities.find(
    (item) => item.id === activityId,
  );

  // This page is untimed: switching activities never starts or saves a timed session.
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="Communication"
        title={exercise.title}
        description={exercise.description}
      />
      <div className={styles.actions}>
        <ButtonLink to="/exercises" variant="secondary">
          Back to exercise library
        </ButtonLink>
        <ExerciseGuide exercise={activity} />
      </div>
      <p className={styles.note}>
        Untimed practice. Explore for as long as you like and switch activities
        whenever you want. This activity does not track time or add to practice
        totals.
      </p>
      <section
        className={styles.card}
        aria-label="Communication activity and instructions"
      >
        <CommunicationActivityPicker
          activity={activity}
          onSelect={setActivityId}
        />
        <InlineExerciseGuide exercise={activity} />
      </section>
      <PracticePurpose>{activity.purpose}</PracticePurpose>
    </div>
  );
}
