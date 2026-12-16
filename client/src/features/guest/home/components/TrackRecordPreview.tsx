import ScoreBar from "../../../../components/ui/ScoreBar";
import ScoreDonut from "../../../../components/ui/ScoreDonut";
import { scoreTone } from "../../../../components/ui/scoreTone";
import { formatDuration } from "../../../study/formatDuration";

// A sample Track Record for the Dashboard section of the landing page, laid
// out like the real panel beside the test setup form (TrackRecordPanel).
// The numbers are made up for display.

const SUBJECT = "React";
const SET = "Effects and Data Fetching";

// Newest first, like the real test history. `ms` is how long the test took.
const ATTEMPTS = [
  { date: "Dec 9, 2026", score: 76, ms: 52_000 },
  { date: "Dec 5, 2026", score: 68, ms: 70_000 },
  { date: "Dec 1, 2026", score: 48, ms: 98_000 },
];

const scores = ATTEMPTS.map((a) => a.score);
const LATEST = ATTEMPTS[0];
// The mean of the attempts, rounded to a whole percent.
const AVERAGE = Math.round(
  scores.reduce((sum, score) => sum + score, 0) / scores.length,
);
const BEST = Math.max(...scores);
const LOWEST = Math.min(...scores);

// Each attempt's change from the one before it ("—" for the first). Only
// the latest two are shown, to keep the card short.
const history = ATTEMPTS.map((a, i) => {
  const previous = ATTEMPTS[i + 1];
  const change = previous ? a.score - previous.score : null;
  return {
    ...a,
    change: change === null ? "—" : `${change > 0 ? "+" : ""}${change}`,
  };
});

function ScoreRow({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <span className="text-[14px] text-light-200">{label}</span>
      <div className="mt-1.5 flex items-center gap-3">
        <span className="flex-1">
          <ScoreBar score={score} />
        </span>
        <span className="w-11 text-right font-mono text-[14px] text-light-0">
          {score}%
        </span>
      </div>
    </div>
  );
}

interface TrackRecordPreviewProps {
  className?: string;
}

// The back of the landing page's flip card (DashboardFlipCard). Shown as
// one described image: it's a picture of the panel, so its parts aren't
// separately interactive.
function TrackRecordPreview({ className = "" }: TrackRecordPreviewProps) {
  const label =
    `Sample track record for the ${SUBJECT} set ${SET}. ` +
    `${ATTEMPTS.length} attempts, last taken ${LATEST.date}. ` +
    `Latest score ${LATEST.score}%, average ${AVERAGE}%, best ${BEST}%, ` +
    `lowest ${LOWEST}%.`;

  return (
    <div
      role="img"
      aria-label={label}
      className={`min-w-0 rounded-[20px] border border-line-200 bg-surface-100 p-6 sm:p-7 ${className}`}
    >
      {/* The set this record is for, divided from the panel below it. */}
      <p className="text-[14px] text-muted-200">
        {SUBJECT} · <span className="font-medium text-light-0">{SET}</span>
      </p>
      <hr className="my-4 border-line-200" />

      <p className="font-display text-[28px] leading-tight font-bold text-light-0">
        Track Record
      </p>
      <p className="mt-1 text-[14px] text-muted-200">
        {ATTEMPTS.length} attempts · Last taken {LATEST.date}
      </p>

      <div className="mt-5 flex items-center gap-4 rounded-xl bg-surface-200 p-4">
        <ScoreDonut score={LATEST.score} />
        <div>
          <p className="font-display text-lg font-semibold text-light-0">
            Latest Score
          </p>
          <p className="mt-1 text-[14px] text-muted-100">
            {history[0].change} since your last attempt
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <ScoreRow label="Average Score" score={AVERAGE} />
        <ScoreRow label="Best Score" score={BEST} />
        <ScoreRow label="Lowest Score" score={LOWEST} />
      </div>

      <p className="mt-6 text-[13px] text-muted-200">Test History</p>
      <div className="mt-2 flex flex-col gap-1.5">
        {history.slice(0, 2).map((a) => (
          <div
            key={a.date}
            className="flex items-center justify-between gap-3 rounded-[10px] bg-surface-200 px-3.5 py-2 text-[14px]"
          >
            <span className="text-light-200">{a.date}</span>
            <span className="flex items-center gap-5">
              <span className="w-14 text-muted-200">
                {formatDuration(a.ms)}
              </span>
              <span className="w-8 text-muted-200">{a.change}</span>
              <span
                className={`w-12 text-right font-display text-[19px] font-bold tabular-nums ${scoreTone(a.score).text}`}
              >
                {a.score}%
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrackRecordPreview;
