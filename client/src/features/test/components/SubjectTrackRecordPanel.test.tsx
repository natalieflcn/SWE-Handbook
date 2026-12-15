import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { SubjectTrackRecord } from "../types";
import SubjectTrackRecordPanel from "./SubjectTrackRecordPanel";

const RECORD: SubjectTrackRecord = {
  average: 72,
  lastTakenAt: new Date(2026, 11, 5, 12).getTime(),
  testsTaken: 9,
  bestSet: "Closures",
  worstSet: "Promises",
  setsNotStarted: 4,
};

// The value beside a label.
const value = (label: string) =>
  screen.getByText(label, { selector: "dt" }).nextElementSibling;

describe("SubjectTrackRecordPanel", () => {
  it("shows every stat beside its label", () => {
    render(<SubjectTrackRecordPanel record={RECORD} />);
    expect(value("Average Score")).toHaveTextContent("72%");
    expect(value("Last Test")).toHaveTextContent("December 5, 2026");
    expect(value("Tests Taken")).toHaveTextContent("9");
    expect(value("Best Set")).toHaveTextContent("Closures");
    expect(value("Worst Set")).toHaveTextContent("Promises");
    expect(value("Sets Not Started")).toHaveTextContent("4");
    expect(screen.queryByText("No Attempts Yet")).not.toBeInTheDocument();
  });

  it("shows a dash without a worst set, and 0 when every set is started", () => {
    render(
      <SubjectTrackRecordPanel
        record={{ ...RECORD, worstSet: null, setsNotStarted: 0 }}
      />,
    );
    expect(value("Worst Set")).toHaveTextContent("—");
    expect(value("Sets Not Started")).toHaveTextContent("0");
  });

  it("explains the average score in a tooltip", () => {
    render(<SubjectTrackRecordPanel record={RECORD} />);
    const button = screen.getByRole("button", { name: "About Average Score" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.focus(button);
    expect(screen.getByRole("tooltip")).toHaveTextContent(
      /average of your latest score on each set/,
    );
  });

  it("covers sample stats with a message before the first test", () => {
    render(<SubjectTrackRecordPanel record={null} />);
    const message = screen.getByText("No Attempts Yet");
    expect(
      screen.getByText(
        "Take a test in this subject to begin tracking your progress.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Your scores will appear here."),
    ).toBeInTheDocument();
    // The made-up numbers are inert, so nobody can focus or hear them; the
    // message isn't.
    expect(screen.getByText("Best Set").closest("[inert]")).not.toBeNull();
    expect(message.closest("[inert]")).toBeNull();
  });
});
