import { useEffect, useId, useState } from "react";
import { FiInfo } from "react-icons/fi";

// An ⓘ button with a short explanation that appears on hover and on
// keyboard focus, and hides again on Esc. For a sentence or two that
// defines something on the page; longer explanations belong in a dialog
// (see ScoringInfo).
//
// The text is always in the DOM, linked to the button by aria-describedby,
// so a screen reader reads it with the button whether or not it's showing.
// `label` names the button ("About Needs Review").
// `align` is where the text sits under the button: centered, or with their
// right edges level ("end"), for a button near the right edge of a narrow
// panel, where centered text would be cut off.
function InfoTooltip({
  label,
  text,
  align = "center",
}: {
  label: string;
  text: string;
  align?: "center" | "end";
}) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);

  // Esc hides it wherever focus is, as long as it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={tooltipId}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="grid size-8 flex-none place-items-center rounded-full text-muted-200 hover:bg-surface-200 hover:text-green-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-0"
      >
        <FiInfo aria-hidden="true" className="size-[18px]" />
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        hidden={!open}
        className={`absolute top-full z-10 mt-1 ${align === "end" ? "right-0 w-56" : "left-1/2 w-64 -translate-x-1/2"} rounded-lg border border-line-300 bg-surface-300 px-3 py-2 text-[13px] leading-snug font-normal text-light-200 shadow-lg`}
      >
        {text}
      </span>
    </span>
  );
}

export default InfoTooltip;
