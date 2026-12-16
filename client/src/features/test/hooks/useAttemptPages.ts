import { useRef, useState, type MouseEvent } from "react";
import type { Attempt, AttemptPage } from "../types";

export interface AttemptPages<A extends Attempt> {
  // The page on screen. Null until the first one arrives.
  shown: AttemptPage<A> | null;
  loading: boolean;
  // True if the last page asked for couldn't be fetched.
  failed: boolean;
  loadPage: (page: number) => Promise<void>;
  // For Pagination's buttons, which carry their page number in data-page.
  goToPage: (e: MouseEvent<HTMLButtonElement>) => void;
}

// Pages through a test history. `initial` is the first page if the route's
// loader already fetched it, or null to fetch it with loadPage(1). The page
// isn't in the URL.
export function useAttemptPages<A extends Attempt>(
  initial: AttemptPage<A> | null,
  fetchPage: (page: number) => Promise<AttemptPage<A>>,
): AttemptPages<A> {
  const [shown, setShown] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  // Counts requests, so a slow answer to an earlier click can't replace
  // the page from a later one.
  const latestRequest = useRef(0);

  async function loadPage(page: number) {
    const request = ++latestRequest.current;
    setLoading(true);
    setFailed(false);
    try {
      const next = await fetchPage(page);
      if (request !== latestRequest.current) return;
      setShown(next);
    } catch {
      if (request !== latestRequest.current) return;
      setFailed(true);
    }
    setLoading(false);
  }

  function goToPage(e: MouseEvent<HTMLButtonElement>) {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") return;
    void loadPage(Number(e.currentTarget.dataset.page));
  }

  return { shown, loading, failed, loadPage, goToPage };
}
