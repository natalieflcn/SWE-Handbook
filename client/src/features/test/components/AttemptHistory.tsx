import { useId, useRef, useState, type ReactNode } from "react";
import { FiArrowDown, FiArrowUp, FiClock } from "react-icons/fi";
import { buttonClass, smallButton } from "../../../components/ui/buttonStyles";
import Pagination from "../../../components/ui/Pagination";
import { scoreTone } from "../../../components/ui/scoreTone";
import { GRADE_OPTIONS } from "../../study/grades";
import { formatDuration } from "../../study/formatDuration";
import Spinner from "../../../components/ui/Spinner";
import type { AttemptPages } from "../hooks/useAttemptPages";
import type { Attempt, AttemptResponse } from "../types";
import ScoringInfo from "./ScoringInfo";
import {
  formatTakenDate,
  formatTakenTime,
  takenAtParts,
} from "../formatTakenAt";

const cell = "px-4 py-3";
const headCell = `${cell} text-left font-mono text-[12px] font-normal tracking-[0.08em] text-muted-200`;

interface AttemptHistoryProps<A extends Attempt> {
  // The heading, and its id for the section or dialog around this.
  title: string;
  titleId: string;
  // The page shown, and how to change it.
  pages: AttemptPages<A>;
  // Shown before the first attempt.
  emptyText: string;
  // Adds a first column with each attempt's set, for a list that covers
  // more than one.
  getSetName?: (attempt: A) => string;
  fetchResponses: (attempt: A) => Promise<AttemptResponse[]>;
}

// Finished tests, newest first, ten to a page: the contents of a set's Test
// History panel and of a subject's Test History dialog. Each row can open
// that attempt's grades. On phones the table scrolls sideways instead of
// squeezing its columns.
function AttemptHistory<A extends Attempt>({
  title,
  titleId,
  pages,
  emptyText,
  getSetName,
  fetchResponses,
}: AttemptHistoryProps<A>) {
  const { shown, loading, failed, goToPage, loadPage } = pages;
  const first = shown ? (shown.page - 1) * shown.pageSize + 1 : 0;

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        {/* The title with an ⓘ beside it, explaining the scores below. */}
        <div className="flex items-center gap-1">
          <h2
            id={titleId}
            className="font-display text-xl font-semibold text-light-0"
          >
            {title}
          </h2>
          <ScoringInfo />
        </div>
        {shown && shown.total > 0 && (
          <div className="text-right font-display text-[15px] text-muted-100">
            <p className="font-semibold">
              {shown.total} Total {shown.total === 1 ? "Attempt" : "Attempts"}
            </p>
            {/* Announced when the page changes. */}
            <p aria-live="polite" className="text-[14px] text-muted-200">
              Showing {first} – {first + shown.attempts.length - 1}
            </p>
          </div>
        )}
      </div>

      {!shown ? (
        // The first page hasn't arrived.
        failed ? (
          <div className="flex flex-col items-start gap-3 py-6">
            <p role="alert" className="text-[15px] text-red-0">
              Couldn&apos;t load your test history.
            </p>
            <button
              type="button"
              onClick={() => void loadPage(1)}
              className={smallButton}
            >
              Try again
            </button>
          </div>
        ) : (
          <Spinner className="py-10" />
        )
      ) : shown.total === 0 ? (
        <p className="mt-2 text-[15px] text-muted-100">{emptyText}</p>
      ) : (
        <>
          <div
            aria-busy={loading}
            className={`mt-4 overflow-x-auto scrollbar-subtle motion-safe:transition-opacity ${loading ? "opacity-60" : ""}`}
          >
            <table
              className={`w-full text-[14px] ${getSetName ? "min-w-[720px]" : "min-w-[560px]"}`}
            >
              <thead className="border-b border-line-200">
                <tr>
                  {getSetName && (
                    <th scope="col" className={headCell}>
                      SET
                    </th>
                  )}
                  <th scope="col" className={headCell}>
                    DATE
                  </th>
                  <th scope="col" className={headCell}>
                    SCORE
                  </th>
                  <th scope="col" className={headCell}>
                    CHANGE
                  </th>
                  <th scope="col" className={headCell}>
                    CARDS MASTERED
                  </th>
                  <th scope="col" className={headCell}>
                    TIME
                  </th>
                  <th scope="col" className={headCell}>
                    <span className="sr-only">Results</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.attempts.map((a) => (
                  <AttemptRow
                    key={a.id}
                    attempt={a}
                    setName={getSetName?.(a)}
                    fetchResponses={() => fetchResponses(a)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {failed && (
            <p role="alert" className="mt-4 text-right text-[14px] text-red-0">
              Couldn&apos;t load that page. Please try again.
            </p>
          )}

          {shown.pageCount > 1 && (
            <Pagination
              page={shown.page}
              pageCount={shown.pageCount}
              onPage={goToPage}
              label="Test history pages"
            />
          )}
        </>
      )}
    </>
  );
}

function AttemptRow({
  attempt: a,
  setName,
  fetchResponses,
}: {
  attempt: Attempt;
  setName?: string;
  fetchResponses: () => Promise<AttemptResponse[]>;
}) {
  const date = formatTakenDate(a.endedAt);
  const time = formatTakenTime(a.endedAt);

  return (
    <tr className="border-b border-line-200 last:border-b-0">
      {setName !== undefined && (
        <td
          className={`${cell} text-[15px] font-semibold wrap-anywhere text-light-0`}
        >
          {setName}
        </td>
      )}
      {/* The date is the row's header, so a screen reader moving down a
          column hears which attempt each value belongs to. */}
      <th scope="row" className={`${cell} text-left font-normal`}>
        <time dateTime={new Date(a.endedAt).toISOString()}>
          <span className="block text-[15px] text-light-0">{date}</span>
          <span className="block text-[12px] text-muted-200">{time}</span>
        </time>
      </th>
      {/* In its score band's color, like the donuts. 19px bold counts as
          large text, so even the darkest red is readable (see scoreTone). */}
      <td
        className={`${cell} font-display text-[19px] font-bold ${scoreTone(a.score).text}`}
      >
        {a.score}%
      </td>
      <td className={cell}>
        <Change change={a.change} />
      </td>
      {/* Questions graded 4, out of all of them. */}
      <td
        className={`${cell} ${a.masteredCount > 0 ? "text-green-0" : "text-muted-200"}`}
      >
        {a.masteredCount} of {a.questionCount}
      </td>
      <td className={`${cell} font-mono text-light-200`}>
        {formatDuration(a.durationMs)}
      </td>
      <td className={`${cell} text-right`}>
        <AttemptResults
          attempt={a}
          fetchResponses={fetchResponses}
          label={`${setName ? `${setName}, ` : ""}${date}, ${time}`}
        />
      </td>
    </tr>
  );
}

// "+20" in green or "−8" in red, with an arrow so the direction isn't color
// alone; screen readers hear "up 20 points". A set's first attempt has
// nothing to compare with, so it gets a dash.
function Change({ change }: { change: number | null }) {
  if (change === null) return <span className="text-muted-200">—</span>;
  if (change === 0) return <span className="text-muted-200">Same</span>;

  const up = change > 0;
  const Arrow = up ? FiArrowUp : FiArrowDown;
  const n = Math.abs(change);
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold ${up ? "text-green-0" : "text-red-0"}`}
    >
      <Arrow aria-hidden="true" />
      <span aria-hidden="true">
        {up ? "+" : "−"}
        {n}
      </span>
      <span className="sr-only">
        {up ? "up" : "down"} {n} {n === 1 ? "point" : "points"}
      </span>
    </span>
  );
}

// A group in the dialog: its keyword, what it means, the badge each of its
// questions wears, and the questions.
interface Group {
  key: string;
  title: string;
  description: string;
  // Text color for the keyword.
  textClass: string;
  // Border, tint and text color, for the badges.
  chipClass: string;
  badge: ReactNode;
  // Read before the keyword, e.g. "Grade 1".
  srPrefix?: string;
  questions: AttemptResponse[];
}

const EXPIRED_CHIP = "border-red-edge bg-red-tint text-red-0";

// Worst first: expired, then grades 1 to 4. An expired question is stored
// as a 1, so grade 1 only holds the ones actually answered. Empty groups
// are left out.
function groupResponses(responses: readonly AttemptResponse[]): Group[] {
  const expired: Group = {
    key: "expired",
    title: "Expired",
    description: "Time ran out before the answer was revealed",
    textClass: "text-red-0",
    chipClass: EXPIRED_CHIP,
    badge: <FiClock className="size-3.5" />,
    questions: responses.filter((r) => r.expired),
  };
  const graded = GRADE_OPTIONS.map((g): Group => ({
    key: String(g.value),
    title: g.label,
    description: g.description,
    textClass: g.numberClass,
    chipClass: g.chipClass,
    badge: g.value,
    srPrefix: `Grade ${g.value}`,
    questions: responses.filter((r) => !r.expired && r.grade === g.value),
  }));
  return [expired, ...graded].filter((g) => g.questions.length > 0);
}

const questions = (n: number) => `${n} ${n === 1 ? "question" : "questions"}`;

// The View Results button and its dialog: the attempt's questions, grouped
// by how they went, without answers (this is an overview of what to work
// on, not a review). A native <dialog>, like ScoringInfo: showModal() traps
// focus, Esc closes it, focus returns to the button, and a backdrop click
// closes it. `label` names the attempt for screen readers.
//
// A closed dialog is empty: its contents render only while it's open, so
// ten rows don't keep ten question lists in the page. The questions are
// fetched the first time it opens (a spinner shows while they load) and
// kept, so opening it again is instant. If that fails, the dialog offers
// to try again.
function AttemptResults({
  attempt: a,
  fetchResponses,
  label,
}: {
  attempt: Attempt;
  fetchResponses: () => Promise<AttemptResponse[]>;
  label: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [responses, setResponses] = useState<AttemptResponse[] | null>(null);
  const [failed, setFailed] = useState(false);
  // Set while loading and once loaded, so opening it again doesn't fetch
  // again.
  const requested = useRef(false);

  async function loadResponses() {
    if (requested.current) return;
    requested.current = true;
    setFailed(false);
    try {
      setResponses(await fetchResponses());
    } catch {
      requested.current = false;
      setFailed(true);
    }
  }

  function openResults() {
    dialogRef.current?.showModal();
    setOpen(true);
    void loadResponses();
  }

  return (
    <>
      <button type="button" onClick={openResults} className={smallButton}>
        Results <span className="sr-only">from {label}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-[20px] border border-line-200 bg-surface-100 text-left text-light-200 backdrop:bg-dark-200/75"
      >
        {open && (
          <ResultsContent
            attempt={a}
            responses={responses}
            failed={failed}
            onRetry={loadResponses}
            titleId={titleId}
            onClose={() => dialogRef.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}

// Inside an open results dialog. The title and summary come from the row,
// so they show at once; the groups wait for `responses` (null while
// loading).
function ResultsContent({
  attempt: a,
  responses,
  failed,
  onRetry,
  titleId,
  onClose,
}: {
  attempt: Attempt;
  responses: readonly AttemptResponse[] | null;
  failed: boolean;
  onRetry: () => void;
  titleId: string;
  onClose: () => void;
}) {
  const when = takenAtParts(a.endedAt);

  return (
    <div className="p-6 sm:p-7">
      <h2
        id={titleId}
        className="font-display text-xl font-semibold text-light-0"
      >
        Results from {when.month} {when.day}
        <sup>{when.suffix}</sup>, {when.year} at {when.time}
      </h2>
      <p className="mt-1 text-[14px] text-muted-100">
        {a.score}% · {questions(a.questionCount)} ·{" "}
        {formatDuration(a.durationMs)}
      </p>

      {/* A thin line between groups (divide-y), none above the first or
              below the last. */}
      {failed ? (
        <div className="flex flex-col items-start gap-3 py-6">
          <p role="alert" className="text-[15px] text-red-0">
            Couldn&apos;t load these results.
          </p>
          <button type="button" onClick={onRetry} className={smallButton}>
            Try again
          </button>
        </div>
      ) : responses === null ? (
        <Spinner className="py-10" />
      ) : (
        <div className="mt-6 flex flex-col divide-y divide-line-200">
          {groupResponses(responses).map((g) => (
            <section
              key={g.key}
              aria-labelledby={`${titleId}-${g.key}`}
              className="py-5 first:pt-0 last:pb-0"
            >
              {/* Keyword and meaning on the left, count on the right. */}
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 id={`${titleId}-${g.key}`}>
                    {g.srPrefix && (
                      <span className="sr-only">{g.srPrefix}, </span>
                    )}
                    <span className={`text-[15px] font-bold ${g.textClass}`}>
                      {g.title}
                    </span>
                  </h3>
                  <p className="text-[13px] text-light-200">{g.description}</p>
                </div>
                <p className="flex-none text-[13px] text-muted-100">
                  {questions(g.questions.length)}
                </p>
              </div>

              <ul className="mt-2.5 flex flex-col gap-2">
                {g.questions.map((r, i) => (
                  <li
                    // Not cardId, which is null for every deleted card.
                    key={i}
                    className="flex items-center gap-3 rounded-xl bg-surface-200 px-3 py-2.5 text-[15px] wrap-anywhere text-light-0"
                  >
                    {/* The group's heading already says the grade. */}
                    <span
                      aria-hidden="true"
                      className={`grid size-7 flex-none place-items-center rounded-md border text-[13px] font-bold ${g.chipClass}`}
                    >
                      {g.badge}
                    </span>
                    {r.question}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className={buttonClass("secondary")}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default AttemptHistory;
