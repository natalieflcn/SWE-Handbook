# Set: React Scenarios: State, Events and Forms
Description: Interview scenarios on derived state, lifting state, event bubbling, form handling, validation, duplicate submits, file inputs, input bugs and dark mode, each with a diagnosis and a fix.

Q: A form stores firstName, lastName and fullName in state. How would you simplify it?
A: fullName is derived state, so it shouldn't be state at all. Storing it means keeping three values in sync, which causes bugs. Keep only firstName and lastName and calculate it during render: const fullName = `${firstName} ${lastName}`;

Q: A text input won't accept typing after you add value={name}. Why, and how do you fix it?
A: The input is now controlled: React forces it to show value, and without an onChange that updates state, typing seems ignored. Add the handler: <input value={name} onChange={e => setName(e.target.value)} />. Or use defaultValue if you don't need React to own the value.

Q: How would you handle several text fields without writing a separate change handler for each one?
A: Give each input a name matching its key in a state object, and use one handler with a computed key: function handleChange(e) { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); }. Each input is then <input name="email" value={form.email} onChange={handleChange} />.

Q: A checkbox always saves the string "on" instead of true or false. What should change?
A: A checkbox uses the checked property, not value, which defaults to the string "on". Bind checked={form.agree} and read e.target.checked in the handler.

Q: Clicking a delete button inside a clickable card also opens the card. How would you fix it?
A: The click event bubbles from the button up to the card's onClick, so both run. Stop it in the button's handler: <button onClick={e => { e.stopPropagation(); onDelete(id); }}>Delete</button>.

Q: A search input and a filtered list are sibling components. Where should the query state live?
A: In their closest common parent, because siblings can't share state directly. This is lifting state up. The parent holds the query, passes it and an onChange handler to the input, and computes the filtered list during render for the list component.

Q: An input loses focus after every keystroke. What are the likely causes?
A: Something makes React treat the input as a new element each render, so it unmounts and recreates it. The usual causes are a component defined inside another component, and a key that changes every render, like Math.random(). Move the component to the top level and use a stable key.

Q: How would you add client-side validation to a registration form without showing errors too early?
A: Show a field's error only after the user has finished with it: on blur, or after the first submit attempt. Track that with a touched object, and show the error only if touched.email && errors.email. Compute errors from the current values during render, and always validate again on the server.

Q: How would you prevent duplicate submissions while an async form request is running?
A: Track a submitting state. In the submit handler, return early if it's true, set it to true before the request, and back to false in a finally block. Disable the button too: <button disabled={submitting}>.

Q: When should a form be reset after submission, and how would you implement it?
A: Reset only after a successful submission. On failure, keep the input so users don't lose what they typed. For a controlled form, set the state back to its initial values: setForm(initialValues). For an uncontrolled form, call e.target.reset().

Q: How would you build a file input that shows the selected file name and enforces a size limit?
A: File inputs are uncontrolled, so read the file from the change event: const f = e.target.files[0]; if (f.size > 5 * 1024 * 1024) { setError('Max 5MB'); return; } setFile(f). Then show {file && <p>{file.name}</p>}. Enforce the limit on the server too.

Q: How would you implement dark mode in a React application?
A: Define the colors as CSS variables for each theme and switch themes with a data-theme attribute on the html element. Keep the choice in state, save it to localStorage, and default to the user's prefers-color-scheme. Share the toggle through Context if many components need it.
