import { useId } from "react";
import { useAttemptPages } from "../hooks/useAttemptPages";
import * as testService from "../services/testService";
import type { AttemptPage } from "../types";
import AttemptHistory from "./AttemptHistory";

// /test/:subjectSlug/:setSlug — every attempt at this set, below the form and
// the track record.
//
// The loader supplies page 1. Coming back from a test remounts this (a new
// URL), so it starts again from the loader's page 1, which holds the new
// attempt.
function TestHistory({
  subjectSlug,
  setSlug,
  history,
  className = "",
}: {
  subjectSlug: string;
  setSlug: string;
  history: AttemptPage;
  className?: string;
}) {
  const titleId = useId();
  const pages = useAttemptPages(history, (page) =>
    testService.getAttempts(subjectSlug, setSlug, page),
  );

  return (
    <section
      aria-labelledby={titleId}
      className={`rounded-[20px] border border-line-200 bg-surface-100 p-5 sm:p-6 ${className}`}
    >
      <AttemptHistory
        title="Test History"
        titleId={titleId}
        pages={pages}
        emptyText="Every attempt at this set will be listed here, newest first."
        fetchResponses={(a) =>
          testService.getAttemptResponses(subjectSlug, setSlug, a.id)
        }
      />
    </section>
  );
}

export default TestHistory;
