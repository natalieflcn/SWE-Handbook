# Set: Advanced React Patterns
Description: Reusable component design: render props, higher-order components, compound components, portals, cloneElement, outside clicks, plus error boundaries and code splitting.

Q: What is the render props pattern, and when would you use it?
A: A component receives a function as a prop and calls it to decide what to render, passing its own data to it: <DataList items={items} render={item => <Row item={item} />} />. The component handles the logic and the caller decides how things look. Use it when plain children aren't enough.

Q: Why are render props less common today?
A: Hooks solved the main problem render props were used for, sharing stateful logic. A custom hook is simpler, with no nesting. Render props are still used when the caller needs control over how each item renders, as in lists and tables.

Q: What is a higher-order component?
A: A higher-order component, or HOC, is a function that takes a component and returns a new one with extra behavior: const EnhancedList = withLoading(List). It was the main way to reuse logic with class components. Hooks replaced most uses, but you still see HOCs in older code.

Q: What is the compound component pattern?
A: Compound components are a set of components that work together and share state, like HTML's select and option. A parent such as Menu owns the state and shares it through Context, and children like Menu.Item read it. The user composes them in JSX, which avoids a component with dozens of props.

Q: How do you implement a compound component?
A: Create a context, make the parent hold the state and wrap its children in the provider, and write each child to read the context with useContext. Attach the children to the parent, Menu.Toggle = Toggle, so users write <Menu><Menu.Toggle /></Menu>.

Q: What is a React Portal, and when do you use one?
A: A portal renders a component's output into a different DOM node, using createPortal(children, domNode). It still behaves as part of the React tree, so context and events work as usual. Use it for modals and tooltips that must escape a parent's overflow: hidden or z-index, typically rendering into document.body.

Q: How would you build a reusable modal?
A: Use the compound pattern: a Modal parent keeps the open state and shares it through context, with Modal.Open to open it and Modal.Window to render the content through a portal. Close it with a close button, the Escape key and clicks outside.

Q: How do you detect a click outside a component?
A: Attach a click listener to the document in an effect, and check whether the click was inside the element: if (ref.current && !ref.current.contains(e.target)) close(). Remove the listener in the cleanup. Package it as a custom hook, useOutsideClick.

Q: What does cloneElement do, and why is it discouraged?
A: cloneElement(element, props) copies a React element with extra or overridden props. It's discouraged because it's fragile, breaking if the child is wrapped, and it hides where props come from. Prefer render props, context or compound components.

Q: How do you position a dropdown or context menu next to a button?
A: On click, call getBoundingClientRect() on the clicked element to get its position, store the coordinates in state, and render the menu with position: fixed using them, usually through a portal. Close it on outside click. Libraries like Floating UI handle edge cases for you.

Q: What is an error boundary?
A: An error boundary is a component that catches errors thrown while rendering its children and shows a fallback UI instead of crashing the whole app. It must still be a class component, so most people use the react-error-boundary package. It doesn't catch errors in event handlers or async code.

Q: What is code splitting, and how do React.lazy and Suspense do it?
A: Code splitting breaks the bundle into chunks that load on demand, so the first page downloads less JavaScript. const Settings = lazy(() => import('./Settings')) loads a component's code when first rendered, and <Suspense fallback={<Spinner />}> shows a fallback meanwhile. It's commonly done per route.

Q: How do you share non-stateful logic between components?
A: Use normal JavaScript functions: put the logic in a utility module and import it, for things like formatting or validation. It only needs to be a hook if it uses state or other hooks. Use a function for plain logic, a hook for stateful logic, and a component for shared UI.
