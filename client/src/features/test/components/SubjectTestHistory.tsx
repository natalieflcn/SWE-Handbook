import { useId, useRef, useState } from "react";
import { buttonClass } from "../../../components/ui/buttonStyles";
import { useAttemptPages } from "../hooks/useAttemptPages";
import * as testService from "../services/testService";
import AttemptHistory from "./AttemptHistory";

// The View Test History button on a subject's Test page, and its dialog:
// every attempt at any of the subject's sets. A native <dialog>, like
// ScoringInfo. Page 1 is fetched each time it opens, so the page itself
// doesn't wait for a history that may never be looked at.
function SubjectTestHistory({
  subjectSlug,
  className = "",
}: {
  subjectSlug: string;
  // Added to the button, for placing it.
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const pages = useAttemptPages(null, (page) =>
    testService.getSubjectAttempts(subjectSlug, page),
  );

  function openHistory() {
    dialogRef.current?.showModal();
    setOpen(true);
    void pages.loadPage(1);
  }

  return (
    <>
      <button
        type="button"
        onClick={openHistory}
        className={buttonClass("secondary", className)}
      >
        View Test History
      </button>

      {/* The scoring and results dialogs open inside this one. React passes
          their close events up to here, so onClose checks it was this
          dialog that closed. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto scrollbar-subtle w-[calc(100%-2rem)] max-w-4xl rounded-[20px] border border-line-200 bg-surface-100 text-left text-light-200 backdrop:bg-dark-200/75"
      >
        {open && (
          <div className="p-5 sm:p-7">
            <AttemptHistory
              title="Test History"
              titleId={titleId}
              pages={pages}
              emptyText="Every test you take in this subject will be listed here, newest first."
              getSetName={(a) => a.setName}
              fetchResponses={(a) =>
                testService.getAttemptResponses(subjectSlug, a.setSlug, a.id)
              }
            />
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={buttonClass("secondary")}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export default SubjectTestHistory;
