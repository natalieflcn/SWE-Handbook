import { useId, type ReactNode } from "react";
import InfoTooltip from "../../../components/ui/InfoTooltip";
import ScoreDonut from "../../../components/ui/ScoreDonut";
import type { SubjectTrackRecord } from "../types";
import NoAttempts from "./NoAttempts";

// Made-up numbers drawn blurred behind the "No attempts yet" message.
const SAMPLE: SubjectTrackRecord = {
  average: 67,
  lastTakenAt: Date.UTC(2026, 0, 12, 12),
  testsTaken: 3,
  bestSet: "Fundamentals",
  worstSet: "Strings",
  setsNotStarted: 3,
};

// The student's history across a subject's sets, beside the subject's name
// on its Test page. `record` is null if they've never taken a test in it.
function SubjectTrackRecordPanel({
  record,
}: {
  record: SubjectTrackRecord | null;
}) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-[20px] border border-line-200 bg-surface-100 p-5 sm:p-6"
    >
      <h2
        id={headingId}
        className="font-display text-xl font-semibold text-light-0"
      >
        Track Record
      </h2>

      {record ? (
        <Stats record={record} />
      ) : (
        <NoAttempts
          action="Take a test in this subject to begin tracking your progress."
          result="Your scores will appear here."
        >
          <Stats record={SAMPLE} />
        </NoAttempts>
      )}
    </section>
  );
}

function Stats({ record }: { record: SubjectTrackRecord }) {
  const lastTaken = new Date(record.lastTakenAt);

  return (
    <>
      <div className="mt-3 flex items-center gap-3">
        {/* flex-row-reverse: the donut shows first, but the label still
            comes before its value in the reading order. */}
        <dl className="flex flex-row-reverse items-center gap-4">
          <dt className="font-display text-[15px] font-semibold text-light-0">
            Average Score
          </dt>
          <dd>
            <ScoreDonut score={record.average} size="sm" />
          </dd>
        </dl>
        <InfoTooltip
          label="About Average Score"
          text="The average of your latest score on each set you've tested in this subject. Retaking a set replaces its score. Sets you haven't tested don't count."
          align="end"
        />
      </div>

      <dl className="mt-4 flex flex-col gap-3 text-[14px]">
        <Row label="Last Test">
          <time dateTime={lastTaken.toISOString()}>
            {lastTaken.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </Row>
        <Row label="Tests Taken">{record.testsTaken}</Row>
      </dl>

      <hr className="my-4 border-line-200" />

      <dl className="flex flex-col gap-3 text-[14px]">
        <Row label="Best Set">{record.bestSet}</Row>
        <Row label="Worst Set">
          {record.worstSet ?? <span className="text-muted-200">—</span>}
        </Row>
        <Row label="Sets Not Started">{record.setsNotStarted}</Row>
      </dl>
    </>
  );
}

// The fixed label width lines the values up. Long set names wrap.
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="w-28 flex-none font-semibold text-light-0">{label}</dt>
      <dd className="min-w-0 flex-1 wrap-anywhere text-light-200">
        {children}
      </dd>
    </div>
  );
}

export default SubjectTrackRecordPanel;
