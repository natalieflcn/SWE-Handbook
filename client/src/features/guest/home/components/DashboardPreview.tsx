import ScoreDonut from "../../../../components/ui/ScoreDonut";
import { scoreTone } from "../../../../components/ui/scoreTone";

// A sample report card for the Dashboard section of the landing page: the
// summary, the Test Streak calendar and the sets that need review, laid
// out like the real /dashboard. The numbers are made up for display.

const OVERALL_AVERAGE = 72;
// Each label is two words on two lines, so all three line up.
const STATS = [
  { first: "Tests", second: "Taken", value: 18 },
  { first: "Questions", second: "Answered", value: 412 },
  { first: "Questions", second: "Mastered", value: 236 },
];
const NEEDS_REVIEW = [
  { subject: "React", name: "Effects and Data Fetching", score: 58 },
  { subject: "React", name: "Advanced React Patterns", score: 46 },
];

// The calendar's cell colors, from no tests to the most, as in
// ActivityCalendar. Written out in full so Tailwind can find them.
const LEVELS = [
  "bg-line-200",
  "bg-green-200",
  "bg-green-100/70",
  "bg-green-100",
  "bg-green-0",
];

// 26 weeks, like the real calendar: a column per week, Sunday at the top.
// A fixed made-up pattern, busier in recent weeks, ending in a 4-day run.
const WEEKS = 26;
const DAYS = Array.from({ length: WEEKS * 7 }, (_, i) => {
  const week = Math.floor(i / 7);
  const r = (i * 37 + week * 11) % 13;
  if (i >= WEEKS * 7 - 4) return 1 + (i % 3);
  if (i === WEEKS * 7 - 5) return 0;
  return r < week / 4 ? 1 + (r % 4) : 0;
});

// The streaks are counted from the pattern, so they always match it.
function streaks(days: number[]) {
  let longest = 0;
  let run = 0;
  for (const level of days) {
    run = level > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return { current: run, longest };
}
const STREAKS = streaks(DAYS);
const ACTIVE_DAYS = DAYS.filter((level) => level > 0).length;

interface DashboardPreviewProps {
  className?: string;
}

// The front of the landing page's flip card (DashboardFlipCard). Shown as
// one described image: it's a picture of the dashboard, so its parts
// (including the "Study" labels) aren't separately interactive.
function DashboardPreview({ className = "" }: DashboardPreviewProps) {
  const label =
    `Sample dashboard. Overall average ${OVERALL_AVERAGE}%. ` +
    STATS.map((s) => `${s.first} ${s.second.toLowerCase()}: ${s.value}`).join(
      ", ",
    ) +
    `. Test streak: tested on ${ACTIVE_DAYS} days in the last ${WEEKS} weeks, ` +
    `current streak ${STREAKS.current} days, longest ${STREAKS.longest} days. ` +
    `Needs review: ${NEEDS_REVIEW.map((s) => `${s.name}, ${s.score}%`).join("; ")}.`;

  return (
    <div
      role="img"
      aria-label={label}
      className={`min-w-0 rounded-[20px] border border-line-200 bg-surface-100 p-6 sm:p-7 ${className}`}
    >
      <p className="text-[14px] text-muted-200">Dashboard</p>
      <p className="font-display text-[28px] leading-tight font-bold text-light-0">
        Your Report Card
      </p>

      <div className="mt-5 flex items-center gap-5 rounded-xl bg-surface-200 p-4">
        <div className="flex flex-col items-center gap-1.5">
          <ScoreDonut score={OVERALL_AVERAGE} />
          <span className="text-[12px] text-muted-200">Overall Average</span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2 text-center">
          {STATS.map((s) => (
            <div key={s.second}>
              <span className="block font-mono text-[22px] text-light-0">
                {s.value}
              </span>
              <span className="mt-1 block text-[12px] leading-snug text-muted-200">
                {s.first}
                <br />
                {s.second}
              </span>
            </div>
          ))}
        </div>
      </div>


      <div className="mt-3 rounded-xl bg-surface-200 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-[15px] font-semibold text-light-0">
            Test Streak
          </span>
          <span className="text-[13px] text-muted-100">
            Current Streak{" "}
            <span className="font-semibold text-light-0">
              {STREAKS.current} days
            </span>
          </span>
        </div>
        <div className="mt-3 grid grid-flow-col grid-rows-7 gap-[3px]">
          {DAYS.map((level, i) => (
            <span
              key={i}
              className={`aspect-square rounded-[3px] ${LEVELS[level]}`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-[12px] text-muted-200">
          <span>
            Longest Streak{" "}
            <span className="font-semibold text-light-0">
              {STREAKS.longest} days
            </span>
          </span>
          <span className="flex items-center gap-1">
            <span className="mr-1">Less</span>
            {LEVELS.map((cell) => (
              <span key={cell} className={`size-2.5 rounded-[2px] ${cell}`} />
            ))}
            <span className="ml-1">More</span>
          </span>
        </div>
      </div>

      <p className="mt-5 mb-2.5 text-[13px] text-muted-200">Needs Review</p>
      <div className="flex flex-col gap-2">
        {NEEDS_REVIEW.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-4 rounded-xl bg-surface-200 px-4 py-3"
          >
            <div className="min-w-0 flex-1">
              <span className="block text-[12px] text-muted-200">
                {s.subject}
              </span>
              <span className="block text-[15px] font-medium text-light-0">
                {s.name}
              </span>
            </div>
            <span
              className={`font-display text-[19px] font-bold tabular-nums ${scoreTone(s.score).text}`}
            >
              {s.score}%
            </span>
            <span className="rounded-lg border border-light-200 px-3 py-1 text-[13px] font-semibold text-light-0">
              Study
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPreview;
