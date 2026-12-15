import { Link, useLoaderData } from "react-router";
import ButtonLink from "../../../components/ui/ButtonLink";
import { useListQuery } from "../../../hooks/useListQuery";
import { SET_LIST_SORTS, searchSets } from "../../study/listQuery";
import ListSection from "../../study/components/ListSection";
import SubjectHeader from "../../study/components/SubjectHeader";
import SubjectTrackRecordPanel from "../components/SubjectTrackRecordPanel";
import type { TestPickerData } from "../loaders";

// /test/:subjectSlug — one subject's sets, to pick one to test yourself on,
// with the student's track record across them beside the subject's name
// (below it on narrower screens).
// The sidebar (SubjectLayout) highlights this subject. The loader has
// already checked the subject exists. The sets can be searched and sorted
// like Study's (A–Z to start), kept in the URL.
function TestPicker() {
  const { subject, trackRecord } = useLoaderData<TestPickerData>();
  const [list, update] = useListQuery(SET_LIST_SORTS);
  const sets = searchSets(subject.sets, list);

  return (
    <>
      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-6">
        <SubjectHeader basePath="/test" subject={subject} />
        <SubjectTrackRecordPanel record={trackRecord} />
      </div>

      <ListSection
        title="Sets"
        showCount={false}
        noun="set"
        searchLabel="Search sets"
        sortOptions={SET_LIST_SORTS}
        list={list}
        onChange={update}
        count={sets.length}
      >
        <ul className="mt-6 flex flex-col gap-4">
          {sets.map((set) => {
            const setup = `/test/${subject.slug}/${set.slug}`;
            const count = set.cardCount;
            return (
              <li
                key={set.id}
                className="flex flex-col gap-5 rounded-2xl border border-line-200 bg-surface-100 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-light-0">
                    <Link
                      to={setup}
                      className="rounded hover:text-green-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-0 motion-safe:transition-colors"
                    >
                      {set.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[15px] text-muted-100">
                    {set.description}
                  </p>
                  <p className="mt-2 font-mono text-[13px] text-muted-200">
                    {count} {count === 1 ? "question" : "questions"}
                  </p>
                </div>
                <ButtonLink
                  to={setup}
                  aria-label={`Test ${set.name}`}
                  className="flex-none"
                >
                  Test
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </ListSection>
    </>
  );
}

export default TestPicker;
