import { describe, expect, it, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import { STUDENT, renderRoutes } from "../../../test/renderWithProviders";
import { testRoute } from "../testRoute";

// /test/:subjectSlug through its real route, loader and services; only fetch
// is faked, with JSON in the API's shape (server/test/subjectTrackRecord.test.ts
// checks the server sends exactly these fields).

const SUBJECT = {
  id: "1",
  slug: "javascript",
  name: "JavaScript",
  description: "About it.",
  sets: [
    {
      id: "1",
      slug: "closures",
      name: "Closures",
      description: "About closures.",
      cardCount: 5,
    },
  ],
};

const RECORD = {
  average: 80,
  lastTakenAt: "2026-12-05T12:00:00.000Z",
  testsTaken: 3,
  bestSet: "Basics",
  worstSet: null,
  setsNotStarted: 1,
};

// Answers these paths, and any other with a 404.
function fakeApi(replies: Record<string, unknown>) {
  vi.stubGlobal("fetch", async (url: string) => {
    const path = url.slice(url.indexOf("/subjects"));
    return path in replies
      ? Response.json({ status: "success", data: { data: replies[path] } })
      : Response.json({ status: "fail", message: "No." }, { status: 404 });
  });
}

const open = (route: string) =>
  renderRoutes([testRoute], { user: STUDENT, route });

describe("the Test subject page", () => {
  it("loads the subject's record and shows it above its sets", async () => {
    fakeApi({
      "/subjects": [SUBJECT],
      "/subjects/javascript": SUBJECT,
      "/subjects/javascript/track-record": RECORD,
    });
    await open("/test/javascript");

    const panel = await screen.findByRole("region", { name: "Track Record" });
    expect(within(panel).getByText("80%")).toBeInTheDocument();
    expect(within(panel).getByText("December 5, 2026")).toBeInTheDocument();
    expect(within(panel).getByText("Basics")).toBeInTheDocument();

    const sets = screen.getByRole("region", { name: "Sets" });
    expect(
      within(sets).getByRole("link", { name: "Test Closures" }),
    ).toHaveAttribute("href", "/test/javascript/closures");
  });

  it("shows No Attempts Yet when the API sends null", async () => {
    fakeApi({
      "/subjects": [SUBJECT],
      "/subjects/javascript": SUBJECT,
      "/subjects/javascript/track-record": null,
    });
    await open("/test/javascript");
    expect(await screen.findByText("No Attempts Yet")).toBeInTheDocument();
  });

  it("shows Not Found for a subject that doesn't exist", async () => {
    fakeApi({ "/subjects": [SUBJECT] });
    await open("/test/nope");
    expect(
      await screen.findByText("This subject doesn't exist."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Back to all subjects/ }),
    ).toHaveAttribute("href", "/test");
  });
});
