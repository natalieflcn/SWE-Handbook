# Set: JSX, Conditional Rendering and Lists
Description: What JSX is and compiles to, how it differs from HTML, conditional rendering, fragments, rendering lists and why keys matter.

Q: What is JSX?
A: JSX is a syntax extension for JavaScript that lets you write markup inside your components. It isn't HTML: each tag compiles to a function call that creates a React element. You can embed any JavaScript expression in curly braces.

Q: How does JSX end up running in the browser?
A: Browsers only understand JavaScript, so a compiler such as Babel, or esbuild or SWC in Vite, turns JSX into plain function calls at build time. Each tag becomes a call that returns a React element object, so <Button color="red" /> becomes a function call.

Q: Why does React put markup, logic and styling in the same component file?
A: Older practice split files by technology: HTML, CSS and JS. In UI apps the markup, its logic and its styles change together, so React groups them by component instead. Each component is a self-contained unit you can move or reuse.

Q: What are the main differences between JSX and HTML?
A: Attributes are camelCase and a few are renamed: className instead of class, htmlFor instead of for. Every tag must be closed, like <input />. The style attribute takes an object, not a string. A component must return a single parent, which can be a fragment.

Q: Why must React component names start with a capital letter?
A: JSX uses the case of the tag to decide what it is. A lowercase tag like <div> is a built-in HTML element. An uppercase tag like <Card /> refers to a component. If you name a component card, React treats it as an unknown HTML tag.

Q: What can you put inside curly braces in JSX, and why can't you use if statements?
A: Curly braces accept any JavaScript expression, meaning anything that produces a value: variables, function calls, ternaries, map. They don't accept statements like if or for, because JSX compiles to function arguments. Use a ternary or &&, or put the logic above the return.

Q: What are the ways to do conditional rendering in React?
A: Use && for something or nothing: {isOpen && <Menu />}. Use a ternary to pick between two things: {isLoading ? <Spinner /> : <List />}. Use an early return for a whole component: if (!user) return null. null, undefined and false render nothing.

Q: What's the gotcha with using && for conditional rendering?
A: If the left side is a number, && returns that number, and React renders 0. So {items.length && <List />} shows a stray 0 on an empty list. Make the condition a boolean instead: {items.length > 0 && <List />}.

Q: How do you conditionally set a class name or text in JSX?
A: Use an expression inside the braces. A ternary works for simple cases: className={isActive ? 'tab active' : 'tab'}. For several conditions, use a template literal or a helper like clsx. If the logic gets long, move it into a variable above the return.

Q: What are fragments and when do you use them?
A: A component returns a single value, so multiple siblings need one parent. A fragment groups them without adding an extra DOM node: <>...</>. That matters for valid HTML, like table rows, or flex layouts. Use <Fragment key={id}> when you need a key.

Q: How do you render a list in React, and why use map instead of forEach?
A: Call map on the array and return a JSX element for each item: {items.map(item => <Item key={item.id} item={item} />)}. map returns a new array of elements, which React can render. forEach returns undefined, so nothing would be rendered.

Q: Why does React need a key prop on list items?
A: A key tells React which item is which between renders. With stable keys, React can reorder, add or remove only the changed items and keep each item's state with the right item. Keys must be unique among siblings. Without keys React warns and matches by position, which can cause bugs.

Q: Why is using the array index as a key a problem?
A: The index identifies a position, not an item. If the list is reordered or filtered, indexes shift, so state or input values end up on the wrong row. An index is fine for a static list. Prefer a stable id from the data, never Math.random().

Q: Can a child component read the key it was given?
A: No. key isn't passed to the component as a prop, so props.key is undefined. React uses it only to identify the element. If the child needs the value, pass it again under another name: <Item key={item.id} id={item.id} />.

Q: How does React protect against XSS, and what is dangerouslySetInnerHTML?
A: React escapes any value in curly braces, so a string containing a script tag is shown as text and not executed. dangerouslySetInnerHTML sets raw HTML and bypasses that, so it's an XSS risk with user content. Only use it with trusted or sanitized HTML.

Q: What values render nothing in JSX, and how do you render nothing on purpose?
A: null, undefined, true and false render nothing, which is why conditional expressions work. Numbers do render, including 0, and plain objects throw an error. A component that returns null renders nothing but still runs, so its hooks still run.
