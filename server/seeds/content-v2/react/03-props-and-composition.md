# Set: Props, Composition and Component Design
Description: Passing data with props, one-way data flow, children and composition, avoiding prop drilling, and how to split a UI into components.

Q: What are props, and how do you pass them?
A: Props are the inputs to a component, passed as attributes in JSX and received as one object: <Card title="Hi" count={3} />. Strings go in quotes, anything else in curly braces. Most people destructure them: function Card({ title, count }).

Q: Why are props read-only?
A: A component must never change its own props, because they belong to the parent. Mutating them changes data the parent also uses, without React knowing. If a child needs a change, it calls a callback from the parent, or copies the value into its own state.

Q: What's the difference between props and state?
A: Props are passed in from the parent and are read-only. State is data a component owns and changes with its setter, which triggers a re-render. Props configure a component, while state lets it remember things. A parent's state is often passed to a child as props.

Q: How does data flow in React, and how does a child talk back to its parent?
A: Data flows one way, down the tree, from parent to child through props. A child can't change the parent's state directly, so the parent passes a function as a prop, such as onAdd, and the child calls it. The parent then updates its state and re-renders.

Q: What is the children prop?
A: children is a special prop that holds whatever JSX you put between a component's tags: <Card><p>Hi</p></Card>. The component renders it with {children}. It lets you build generic wrappers like cards, modals and layouts that don't need to know their content.

Q: What is component composition?
A: Composition means building complex UI by combining smaller components, often by passing JSX in as children instead of hard-coding what's inside. A Layout that takes children is an example. React favors composition over inheritance: you reuse UI by combining components.

Q: What is prop drilling, and how do you avoid it?
A: Prop drilling is passing a prop through layers of components that don't use it, just so a nested one can receive it. To avoid it, try composition by passing the element down as children, or move state closer. For widely shared values, use Context.

Q: When would you pass elements as props instead of using children?
A: When a component has more than one slot to fill, children only covers one. A layout might take header, sidebar and footer props that each receive JSX: <Layout header={<Nav />} sidebar={<Menu />}>. You then render them where you want. Use children for the main content and named props for the extra slots.

Q: How do you set default values for props?
A: Use default parameter values when destructuring: function Button({ size = 'md', disabled = false }). The default applies when the prop is undefined, not when it's null. defaultProps is removed for function components in React 19.

Q: What are PropTypes, and what do you use instead today?
A: PropTypes checked prop types at runtime and logged a console warning in development when they were wrong. React 19 no longer checks them on function components. Today the standard way is TypeScript, which catches mistakes in the editor and at build time and documents the component's API.

Q: When should you split a component into smaller ones?
A: Split when a component does too many things, gets hard to read, or needs a long list of props. Common reasons are a separate section like a nav bar, something you'll reuse, or a piece with its own state or logic. Don't split too early: extract when there's a real reason, not just to make files small.

Q: What kinds of components do you usually end up with?
A: Informally, three kinds. Presentational components just receive props and render UI. Stateful components hold state and logic and pass it down. Structural components handle layout, like a page or sidebar. These aren't React terms, just a useful way to think: keep state in a few parents and make most components presentational.

Q: Is it wrong to nest components in React?
A: Using a component inside another component's JSX is totally normal. What's wrong is defining a component function inside another component. The inner function is a new component on every render, so React unmounts and remounts it each time, losing its state. Declare components at the top level of the module.

Q: Where should constants, objects and style objects be defined?
A: If a value doesn't depend on props or state, define it outside the component. Code inside the component runs on every render, so an object defined there is recreated each time with a new reference. Defining option lists, style objects and config outside avoids needless work and keeps references stable.

Q: How would you approach building a new feature or app in React?
A: Start from the UI: break it into a component tree. Build a static version first, with props only. Then decide what needs to be state and which component should own it, lifting state up when siblings share it. Add effects and data fetching last.
