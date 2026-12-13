import { useState } from "react";
import FormField, { type FormFieldProps } from "./FormField";

type PasswordFieldProps = Omit<FormFieldProps, "type" | "trailing"> & {
  // "current-password" for one the user has, "new-password" for one being
  // chosen (so password managers offer to generate and save it).
  autoComplete: "current-password" | "new-password";
};

// A password input with a Show/Hide button, so people can check what they
// typed. The button's accessible name includes the field's label ("Show
// confirm password"), since a form can have several of these.
//
// tabIndex -1 keeps the button out of the Tab order, so Tab moves from one
// input to the next (user, 2026-12-12). It still works by click or tap, and
// screen readers can still reach it in their browse mode.
function PasswordField(props: PasswordFieldProps) {
  const [shown, setShown] = useState(false);

  return (
    <FormField
      {...props}
      type={shown ? "text" : "password"}
      trailing={
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShown((s) => !s)}
          aria-label={`${shown ? "Hide" : "Show"} ${props.label.toLowerCase()}`}
          className="cursor-pointer rounded-md px-2.5 py-1.5 text-[13px] font-medium text-muted-100 hover:bg-surface-300 hover:text-light-0 focus-visible:outline-2 focus-visible:outline-green-0"
        >
          {shown ? "Hide" : "Show"}
        </button>
      }
    />
  );
}

export default PasswordField;
