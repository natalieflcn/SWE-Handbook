import CheckList from "./CheckList";
import FeatureIntro from "./FeatureIntro";
import DashboardFlipCard from "./DashboardFlipCard";

function HomePageDashboard() {
  return (
    <section aria-labelledby="dashboard-heading">
      <div className="page-container flex flex-wrap items-center gap-16 py-28">
        <div className="min-w-0 flex-[1_1_400px]">
          <FeatureIntro
            eyebrow="03 · Dashboard"
            title="Your report card, always up to date."
            headingId="dashboard-heading"
          >
            <p className="mt-4 text-muted-100">
              Your dashboard turns test results into a clear picture. Every set
              also keeps its own track record of your scores, times and past
              attempts.
            </p>
            <CheckList
              items={[
                "View your average scores per subject",
                "Analyze your strengths and weaknesses",
                "Discover the sets worth reviewing next",
                "Follow each set's track record, attempt by attempt",
              ]}
            />

            <p className="mt-7 text-muted-100">Stop guessing what to study.</p>
          </FeatureIntro>
        </div>
        {/* 445px is about 80% of the width it would grow to beside the
            text on a wide screen. */}
        <DashboardFlipCard className="mx-auto max-w-[445px] flex-[1_1_400px]" />
      </div>
    </section>
  );
}

export default HomePageDashboard;
