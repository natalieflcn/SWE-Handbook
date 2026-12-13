import { useState, type PointerEvent } from "react";
import DashboardPreview from "./DashboardPreview";
import TrackRecordPreview from "./TrackRecordPreview";

interface DashboardFlipCardProps {
  className?: string;
}

// The Dashboard section's picture: a sample dashboard that flips over to
// a sample Track Record. A mouse flips it by hovering and flips it back on
// leaving. Touch and keyboard use the button laid over the card, which
// toggles it (hover is tracked only for a mouse, so a tap isn't read as
// both a hover and a click).
//
// Both faces share one grid cell, so the card is as tall as the taller
// face and doesn't jump when it turns. With reduced motion it swaps
// faces without turning.
function DashboardFlipCard({ className = "" }: DashboardFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  function hover(event: PointerEvent, over: boolean) {
    if (event.pointerType === "mouse") setFlipped(over);
  }

  return (
    <div
      className={`min-w-0 ${className}`}
      onPointerEnter={(e) => hover(e, true)}
      onPointerLeave={(e) => hover(e, false)}
    >
      <div className="relative perspective-[1600px]">
        <div
          className={`grid transform-3d transition-transform duration-700 ease-[cubic-bezier(0.45,0.05,0.2,1)] motion-reduce:transition-none ${flipped ? "rotate-y-180" : ""}`}
        >
          <div
            aria-hidden={flipped}
            className="[grid-area:1/1] backface-hidden"
          >
            <DashboardPreview className="h-full" />
          </div>
          <div
            aria-hidden={!flipped}
            className="[grid-area:1/1] rotate-y-180 backface-hidden"
          >
            <TrackRecordPreview className="h-full" />
          </div>
        </div>

        <button
          type="button"
          aria-label="Show a sample track record"
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
          className="absolute inset-0 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-0"
        />
      </div>

      <p
        aria-hidden="true"
        className="mt-3 text-center text-[13px] text-muted-200"
      >
        {flipped
          ? "Showing one set's track record"
          : "Hover or tap to see a set's track record"}
      </p>
    </div>
  );
}

export default DashboardFlipCard;
