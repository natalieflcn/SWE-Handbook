import type { SetScore, TestTotals } from "../models/dashboardModel.ts";

// Works out a student's Dashboard from their score on each set. These are
// the rules from the frontend's scores.ts.

const NEEDS_REVIEW_BELOW = 60;

// A set that has been tested, so its score, time and date aren't null.
type TestedSet = SetScore & {
  score: number;
  durationMs: number;
  lastTestedAt: Date;
};

interface SubjectScore {
  subjectId: string;
  subjectSlug: string;
  name: string;
  // The average of its tested sets.
  score: number;
  sets: SetScore[];
  best: TestedSet;
  // Null if only one set has been tested, since it would repeat `best`.
  weakest: TestedSet | null;
  lastTestedAt: Date;
  lastStudiedAt: Date | null;
}

export function buildDashboard(sets: SetScore[], totals: TestTotals) {
  const subjects = getSubjectScores(sets);
  const testedSets = sets
    .filter(isTested)
    .sort((a, b) => b.lastTestedAt.getTime() - a.lastTestedAt.getTime());

  return {
    overview: {
      ...totals,
      average: average(testedSets.map((set) => set.score)),
      questionsMastered: testedSets.reduce((sum, set) => sum + set.mastered, 0),
      strongest: getBest(subjects),
      weakest: getWeakest(subjects),
    },
    subjects,
    // Most recently tested first.
    testedSets,
    // Lowest score first.
    needsReview: testedSets
      .filter((set) => set.score < NEEDS_REVIEW_BELOW)
      .sort((a, b) => a.score - b.score),
    masteredSets: testedSets.filter((set) => set.score === 100),
  };
}

// The Track Record on a subject's Test page, from the student's score on each
// of its sets. Null before their first test in it.
export function buildSubjectTrackRecord(sets: SetScore[]) {
  const [subject] = getSubjectScores(sets);
  if (!subject) return null;

  return {
    average: subject.score,
    lastTakenAt: subject.lastTestedAt,
    testsTaken: sets.reduce((sum, set) => sum + set.attempts, 0),
    bestSet: subject.best.name,
    worstSet: subject.weakest?.name ?? null,
    setsNotStarted: sets.filter((set) => !isTested(set)).length,
  };
}

// Subjects with at least one tested set.
function getSubjectScores(sets: SetScore[]): SubjectScore[] {
  // Group the sets by subject.
  const bySubject = new Map<string, SetScore[]>();
  for (const set of sets) {
    const group = bySubject.get(set.subjectId) ?? [];
    bySubject.set(set.subjectId, [...group, set]);
  }

  return [...bySubject.values()].flatMap((subjectSets) => {
    const tested = subjectSets.filter(isTested);
    const best = getBest(tested);
    const lastTestedAt = latest(tested.map((set) => set.lastTestedAt));
    if (!best || !lastTestedAt) return []; // none tested

    return [
      {
        subjectId: best.subjectId,
        subjectSlug: best.subjectSlug,
        name: best.subjectName,
        score: average(tested.map((set) => set.score)) ?? 0,
        sets: subjectSets,
        best,
        weakest: getWeakest(tested),
        lastTestedAt,
        lastStudiedAt: latest(subjectSets.map((set) => set.lastStudiedAt)),
      },
    ];
  });
}

// ---- Helpers ----------------------------------------------------------

function isTested(set: SetScore): set is TestedSet {
  return set.score !== null;
}

function average(scores: number[]): number | null {
  if (scores.length === 0) return null;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

function latest(dates: (Date | null)[]): Date | null {
  return dates.reduce(
    (newest, date) => (date && (!newest || date > newest) ? date : newest),
    null,
  );
}

interface Scored {
  score: number;
  // Subjects don't have one, so subjects with equal scores stay tied.
  durationMs?: number;
}

// Below 0 if `a` did better than `b`: a higher score, or the same score in
// less time. 0 is a tie.
function compare(a: Scored, b: Scored): number {
  return b.score - a.score || (a.durationMs ?? 0) - (b.durationMs ?? 0);
}

// The highest score; of equal scores, the fastest; if still tied, the first.
function getBest<T extends Scored>(items: T[]): T | null {
  if (items.length === 0) return null;
  return items.reduce((best, item) => (compare(item, best) < 0 ? item : best));
}

// The lowest score; of equal scores, the slowest; if still tied, the first.
// The best one is left out, so it's never both. Null if there's no other.
function getWeakest<T extends Scored>(items: T[]): T | null {
  const best = getBest(items);
  const others = items.filter((item) => item !== best);
  if (others.length === 0) return null;
  return others.reduce((worst, item) =>
    compare(item, worst) > 0 ? item : worst,
  );
}
