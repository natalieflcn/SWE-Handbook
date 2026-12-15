import type { ReactNode } from "react";

interface NoAttemptsProps {
  // What to do to get a track record, and what will show once there is one.
  action: string;
  result: string;
  // The panel's stats, filled with sample numbers.
  children: ReactNode;
}

// What a Track Record panel (a set's or a subject's) shows before the first
// test: sample stats, blurred and inert (screen readers skip them, nothing in
// them can be focused), under a dark fade with the message on top. The
// panel's heading stays outside, sharp.
function NoAttempts({ action, result, children }: NoAttemptsProps) {
  return (
    <div className="relative mt-1">
      <div inert className="blur-xs select-none">
        {children}
      </div>

      <div className="absolute inset-0 grid place-items-center rounded-xl bg-linear-to-b from-dark-200/40 to-dark-200/90 p-2">
        <div className="rounded-[20px] border border-green-edge bg-green-tint p-5 text-center shadow-2xl shadow-dark-200">
          <p className="font-display text-lg font-semibold text-light-0">
            No Attempts Yet
          </p>
          <p className="mt-2 text-[14px] px-1 text-light-200">{action}</p>
          <p className="mt-2 text-[14px] px-2 text-light-200">{result}</p>
        </div>
      </div>
    </div>
  );
}

export default NoAttempts;
