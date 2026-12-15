# react: before and after

193 answers changed, 11 left as they were (not listed).

## React Fundamentals (01-react-fundamentals.md)

**What is React, and is it a library or a framework?**

- Before: React is a JavaScript library for building user interfaces out of reusable components. It handles rendering and state, but it doesn't include routing, data fetching or a build setup, so real apps add other libraries or use a framework built on React such as Next.js or React Router's framework mode. That's why people call it a library, not a framework.
- After: React is a JavaScript library for building user interfaces out of reusable components. It handles rendering and state, but not routing or data fetching, so you add other libraries. That's why it's called a library, not a framework. Frameworks like Next.js are built on top of it.

**What problem does React solve compared with vanilla JavaScript?**

- Before: It keeps the UI in sync with your data. In vanilla JavaScript you find DOM nodes and update them by hand every time data changes, which gets error-prone as an app grows. In React you update state and React re-renders and updates the DOM for you. The UI becomes a function of state: the same state always produces the same UI.
- After: It keeps the UI in sync with your data. In vanilla JavaScript you find DOM nodes and update them by hand whenever data changes, which gets error-prone. In React you update state and React updates the DOM for you. The same state always produces the same UI.

**What does it mean that React is declarative?**

- Before: You describe what the UI should look like for the current state, not the steps to change the DOM. Imperative code says: find this node, set its text, add that class. React code says: render a list with these items, and React works out the DOM changes. You almost never touch the DOM yourself, which makes the code easier to read and reason about.
- After: You describe what the UI should look like for the current state, not the steps to change the DOM. Imperative code says: find this node, set its text. React code says: render a list with these items, and React works out the DOM changes. That makes code easier to read.

**What is a React component, and what can it return?**

- Before: A component is a reusable function that takes props and returns a description of a piece of UI, usually JSX. It can hold its own state through hooks, and it can render both browser elements and other components. It can return a single element, a fragment, an array, a string or number, or null to render nothing. The one-root rule only means siblings must be wrapped in a parent or a fragment. Names must start with a capital letter. Function components are the standard; class components are legacy.
- After: A component is a reusable function that takes props and returns a description of some UI, usually JSX. It can hold its own state with hooks. It can return an element, a string, an array or null to render nothing, and its name must start with a capital letter.

**What's the difference between a component, a component instance and a React element?**

- Before: A component is the function, the blueprint. An instance is one use of it in the tree, with its own state, props and lifecycle: two Button elements in the tree are two instances. A React element is a plain, immutable object (type, props, children) that describes what to render, such as the result of <Button />, and is created again on every render. The component is the recipe, and an element is one instruction produced from it.
- After: A component is the function, the blueprint. An instance is one use of it in the tree, with its own state: two Button elements are two instances. A React element is a plain object that describes what to render, such as the result of <Button />, and it is created again on every render.

**What's the difference between a single-page application and server-side rendering?**

- Before: With server-side rendering, the server builds the HTML for each page and the browser loads a new page on each navigation. With a single-page application, the server sends one HTML shell and a JavaScript bundle, and the client renders and swaps views without full reloads, so it feels like a desktop app. SPAs have a slower first paint and weaker default SEO. Frameworks like Next.js combine both by rendering on the server first.
- After: With server-side rendering, the server builds the HTML for each page and the browser loads a new page on each navigation. With a single-page app, the server sends one HTML shell and a JavaScript bundle, and the client swaps views without full reloads. SPAs have a slower first load and weaker SEO by default.

**How do you start a new React project today, and what happened to Create React App?**

- Before: Create React App is deprecated and no longer maintained. For a client-side app, use a build tool like Vite: run npm create vite@latest, pick the React template, and start it with npm run dev. For apps that need routing, server rendering and data loading, the React team recommends a framework such as Next.js or React Router's framework mode.
- After: Create React App is deprecated. For a client-side app, use a build tool like Vite: run npm create vite@latest and pick the React template. For apps that need routing and server rendering, the React team recommends a framework such as Next.js.

**What's different about a Vite React project compared with Create React App?**

- Before: Vite starts a dev server that serves source files as native ES modules, so startup and hot module replacement are fast, while CRA bundled everything with webpack first. The entry file is src/main.jsx instead of index.js, components use the .jsx extension, you start with npm run dev instead of npm start, and the index.html sits at the project root. Vite builds the production bundle with npm run build.
- After: Vite serves source files as native ES modules, so startup and hot reload are fast, while CRA bundled everything with webpack first. The entry file is src/main.jsx, components use .jsx, you start with npm run dev instead of npm start, and index.html sits at the project root.

**How does a React app start up in the browser?**

- Before: index.html has an empty root div and a script tag for the entry file. The entry file calls createRoot from react-dom/client with that div, then calls root.render with the App component, usually wrapped in StrictMode. React renders the whole component tree inside the root element. App is just the conventional name for the top component.
- After: index.html has an empty root div and a script tag for the entry file. The entry file calls createRoot with that div, then root.render with the App component, usually wrapped in StrictMode. React then renders the whole component tree inside the root.

**What does React.StrictMode do?**

- Before: It's a development-only tool that helps you find impure code. It renders components twice, runs effects an extra time with a mount, unmount, mount cycle, and warns about deprecated APIs. If your component or effect breaks under that, it probably has a side effect in render or a missing cleanup. It does nothing in production, and it doesn't render anything visible.
- After: It's a development-only tool that helps you find impure code. It renders components twice and runs effects an extra mount, unmount, mount cycle to expose bugs like side effects in render or missing cleanup. It does nothing in production and renders nothing visible.

**What's the difference between the react and react-dom packages?**

- Before: react contains the core: components, hooks, createElement and the element model. react-dom is the renderer that knows about the browser: it creates the root, applies changes to the DOM and attaches event handlers. Other renderers, like React Native, plug into the same core to target other platforms. That separation is why React isn't tied to the web.
- After: react contains the core: components, hooks and elements. react-dom is the renderer for the browser: it creates the root and applies changes to the DOM. Other renderers, like React Native, plug into the same core, so React isn't tied to the web.

**What is Next.js, and what does it add over plain React?**

- Before: Next.js is a React framework. It adds file-based routing, server-side rendering and static generation, server components, API routes, image optimization and built-in code splitting. It solves what a plain client-rendered React app leaves to you: SEO, first-load performance, routing and data loading. Use plain React with Vite for a client-only app such as a dashboard, and a framework when you need those features.
- After: Next.js is a React framework. It adds file-based routing, server-side rendering, server components and image optimization. That solves what plain client-rendered React leaves to you, like SEO and first-load speed. For a client-only app such as a dashboard, plain React with Vite is enough.

**Can you write React without JSX or a build step?**

- Before: Yes. JSX is syntax sugar, so you can call React.createElement(type, props, ...children) yourself, load React from script tags and render into a div with no tooling. Nobody does this in real projects, because without a build step you have no JSX, no modules, no bundling and no minification. It's still useful to know because it shows JSX is just function calls.
- After: Yes. JSX is just syntax sugar, so you can call React.createElement(type, props, ...children) yourself and load React from a script tag. Nobody does this in real projects, but it shows that JSX is only function calls.

**What does ESLint add to a React project, and how is it set up today?**

- Before: ESLint catches mistakes while you type. The most important React rules come from eslint-plugin-react-hooks: rules-of-hooks flags hooks called conditionally, and exhaustive-deps flags missing effect dependencies. Current ESLint uses a flat config file, eslint.config.js, and the Vite React template ships with one. The older .eslintrc.json setup with vite-plugin-eslint and eslint-config-react-app is outdated.
- After: ESLint catches mistakes while you type. The key React rules come from eslint-plugin-react-hooks: rules-of-hooks flags hooks called conditionally, and exhaustive-deps flags missing effect dependencies. The Vite React template ships with ESLint already configured.

## JSX, Conditional Rendering and Lists (02-jsx-and-conditional-rendering.md)

**What is JSX?**

- Before: JSX is a syntax extension for JavaScript that lets you write markup-like code inside your components. It isn't HTML and it isn't a string: each tag compiles to a function call that creates a React element. It's declarative, since you describe the UI you want, and it lets you embed any JavaScript expression in curly braces. You can use React without it, but it's far more readable.
- After: JSX is a syntax extension for JavaScript that lets you write markup inside your components. It isn't HTML: each tag compiles to a function call that creates a React element. You can embed any JavaScript expression in curly braces.

**How does JSX end up running in the browser?**

- Before: Browsers don't understand JSX, only JavaScript, so a compiler turns it into plain function calls at build time. Babel did this historically, and tools like Vite use esbuild or SWC. Each tag becomes a call to createElement, or in the modern transform a jsx function from react/jsx-runtime that React inserts for you. So <Button color="red" /> becomes a call that returns an element object.
- After: Browsers only understand JavaScript, so a compiler such as Babel, or esbuild or SWC in Vite, turns JSX into plain function calls at build time. Each tag becomes a call that returns a React element object, so <Button color="red" /> becomes a function call.

**Why does React put markup, logic and styling in the same component file?**

- Before: Older practice separated concerns by technology: one file each for HTML, CSS and JS. In UI apps the markup, the logic that drives it and its styles change together, so React separates by component instead: one component per file, with related things colocated. Colocation means keeping code that changes together close together. Each component is a self-contained unit you can move or reuse.
- After: Older practice split files by technology: HTML, CSS and JS. In UI apps the markup, its logic and its styles change together, so React groups them by component instead. Each component is a self-contained unit you can move or reuse.

**What are the main differences between JSX and HTML?**

- Before: Attributes are camelCase and a few are renamed: className instead of class, htmlFor instead of for, onClick instead of onclick. Every tag must be closed, so you write <input /> and <br />. The style attribute takes an object, not a string. You can embed JavaScript with curly braces, and a component must return a single parent, which can be a fragment.
- After: Attributes are camelCase and a few are renamed: className instead of class, htmlFor instead of for. Every tag must be closed, like <input />. The style attribute takes an object, not a string. A component must return a single parent, which can be a fragment.

**Why must React component names start with a capital letter?**

- Before: JSX uses the case of the tag to decide what it is. A lowercase tag like <div> is treated as a built-in HTML element and passed as a string. An uppercase tag like <Card /> is treated as a variable that refers to a component. If you name a component card, React looks for an HTML element called card and renders it as an unknown tag.
- After: JSX uses the case of the tag to decide what it is. A lowercase tag like <div> is a built-in HTML element. An uppercase tag like <Card /> refers to a component. If you name a component card, React treats it as an unknown HTML tag.

**What can you put inside curly braces in JSX, and why can't you use if statements?**

- Before: Curly braces accept any JavaScript expression, meaning anything that produces a value: variables, function calls, ternaries, template strings, map calls. They don't accept statements like if, for or switch, because JSX compiles to function arguments and statements don't produce values. Put the logic above the return and use the result in JSX, or use a ternary or &&.
- After: Curly braces accept any JavaScript expression, meaning anything that produces a value: variables, function calls, ternaries, map. They don't accept statements like if or for, because JSX compiles to function arguments. Use a ternary or &&, or put the logic above the return.

**What are the ways to do conditional rendering in React?**

- Before: Use && when you want something or nothing: {isOpen && <Menu />}. Use a ternary to pick between two things: {isLoading ? <Spinner /> : <List />}. Use an early return for whole-component cases: if (!user) return null. Or compute the JSX in a variable with if/else before the return when there are several branches. Values like null, undefined and false render nothing.
- After: Use && for something or nothing: {isOpen && <Menu />}. Use a ternary to pick between two things: {isLoading ? <Spinner /> : <List />}. Use an early return for a whole component: if (!user) return null. null, undefined and false render nothing.

**What's the gotcha with using && for conditional rendering?**

- Before: If the left side is a number, && returns that number, and React renders 0. So {items.length && <List />} shows a stray 0 on an empty list. Make the condition a boolean instead: {items.length > 0 && <List />} or {Boolean(items.length) && ...}. Strings are fine to short-circuit, but 0 and NaN are numbers that React displays.
- After: If the left side is a number, && returns that number, and React renders 0. So {items.length && <List />} shows a stray 0 on an empty list. Make the condition a boolean instead: {items.length > 0 && <List />}.

**How do you conditionally set a class name or text in JSX?**

- Before: Use an expression inside the braces. A ternary works for simple cases: className={isActive ? 'tab active' : 'tab'}. For several conditions, build the string with a template literal or a helper such as clsx. The same works for text: {count === 1 ? 'item' : 'items'}. Keep it short, and if the logic gets long move it into a variable above the return.
- After: Use an expression inside the braces. A ternary works for simple cases: className={isActive ? 'tab active' : 'tab'}. For several conditions, use a template literal or a helper like clsx. If the logic gets long, move it into a variable above the return.

**What are fragments and when do you use them?**

- Before: A component returns a single value, so multiple siblings need one parent. A fragment groups them without adding an extra DOM node: write <>...</> or <Fragment>...</Fragment>. That matters for valid HTML, such as table rows, and for flex or grid layouts that an extra wrapper div would break. Use the long form <Fragment key={id}> when you need a key in a list, because the short form can't take attributes.
- After: A component returns a single value, so multiple siblings need one parent. A fragment groups them without adding an extra DOM node: <>...</>. That matters for valid HTML, like table rows, or flex layouts. Use <Fragment key={id}> when you need a key.

**How do you render a list in React, and why use map instead of forEach?**

- Before: Call map on the array and return a JSX element for each item: {items.map(item => <Item key={item.id} item={item} />)}. map returns a new array of elements, which React can render. forEach returns undefined, so nothing would be rendered. The same applies to filter and sort first: they return arrays you can chain before the map.
- After: Call map on the array and return a JSX element for each item: {items.map(item => <Item key={item.id} item={item} />)}. map returns a new array of elements, which React can render. forEach returns undefined, so nothing would be rendered.

**Why does React need a key prop on list items?**

- Before: A key tells React which item is which between renders. With stable keys, React can match old and new items, so it can reorder, add or remove only the changed DOM nodes and keep each item's state with the right item. Keys need to be unique among siblings, not globally. Without keys React warns, and falls back to matching by position, which can cause bugs.
- After: A key tells React which item is which between renders. With stable keys, React can reorder, add or remove only the changed items and keep each item's state with the right item. Keys must be unique among siblings. Without keys React warns and matches by position, which can cause bugs.

**Why is using the array index as a key a problem?**

- Before: The index identifies a position, not an item. If the list is reordered, filtered or has items inserted at the start, an item's index changes, so React matches it to the wrong previous item. Local state or input values then end up attached to the wrong row. An index is acceptable only for a static list that never reorders. Prefer a stable id from the data, and never use Math.random(), which creates a new key every render.
- After: The index identifies a position, not an item. If the list is reordered or filtered, indexes shift, so state or input values end up on the wrong row. An index is fine for a static list. Prefer a stable id from the data, never Math.random().

**Can a child component read the key it was given?**

- Before: No. key, like ref in older React, isn't passed to the component as a prop, so props.key is undefined. React uses it only to identify the element. If the child needs the value, pass it again under another name, such as an id prop: <Item key={item.id} id={item.id} />.
- After: No. key isn't passed to the component as a prop, so props.key is undefined. React uses it only to identify the element. If the child needs the value, pass it again under another name: <Item key={item.id} id={item.id} />.

**How does React protect against XSS, and what is dangerouslySetInnerHTML?**

- Before: React escapes any value you put in curly braces before inserting it into the DOM, so a string containing a script tag is displayed as text and not executed. dangerouslySetInnerHTML={{ __html: html }} bypasses that and sets raw HTML, so it's an XSS risk if the HTML comes from users. Use it only with content you trust or sanitize first, for example with DOMPurify.
- After: React escapes any value in curly braces, so a string containing a script tag is shown as text and not executed. dangerouslySetInnerHTML sets raw HTML and bypasses that, so it's an XSS risk with user content. Only use it with trusted or sanitized HTML.

**What values render nothing in JSX, and how do you render nothing on purpose?**

- Before: null, undefined, true and false render nothing, which is why conditional expressions work. Empty strings render an empty text node. A component that returns null renders nothing but still runs, so its hooks still run. Plain objects can't be rendered and throw an error. Numbers do render, including 0.
- After: null, undefined, true and false render nothing, which is why conditional expressions work. Numbers do render, including 0, and plain objects throw an error. A component that returns null renders nothing but still runs, so its hooks still run.

## Props, Composition and Component Design (03-props-and-composition.md)

**What are props, and how do you pass them?**

- Before: Props are the inputs to a component, passed as attributes in JSX and received as one object: <Card title="Hi" count={3} />. Strings can go in quotes, but any other value, such as numbers, booleans, arrays, objects and functions, goes in curly braces. The order of attributes doesn't matter. Most people destructure them in the parameter list: function Card({ title, count }).
- After: Props are the inputs to a component, passed as attributes in JSX and received as one object: <Card title="Hi" count={3} />. Strings go in quotes, anything else in curly braces. Most people destructure them: function Card({ title, count }).

**Why are props read-only?**

- Before: A component must never change its own props, because they belong to the parent. Mutating them would change data the parent also uses, without React knowing, which causes side effects that are hard to trace, and React relies on components being pure functions of their props and state. If a child needs a change, it calls a callback the parent passed down. If it needs different data, it makes a new object or array, or copies the value into its own state.
- After: A component must never change its own props, because they belong to the parent. Mutating them changes data the parent also uses, without React knowing. If a child needs a change, it calls a callback from the parent, or copies the value into its own state.

**What's the difference between props and state?**

- Before: Props are passed in from the parent and are read-only for the receiver. State is data a component owns and can change with its setter, and changing it triggers a re-render. Props configure a component, while state is what makes it interactive and remember things. A parent's state is often passed to a child as props, so the same value is state in one place and props in another.
- After: Props are passed in from the parent and are read-only. State is data a component owns and changes with its setter, which triggers a re-render. Props configure a component, while state lets it remember things. A parent's state is often passed to a child as props.

**How does data flow in React, and how does a child talk back to its parent?**

- Before: Data flows one way, down the tree, from parent to child through props. That makes it easy to see where data comes from when debugging. A child can't change the parent's state directly, so the parent passes a function as a prop, such as onAdd, and the child calls it with the new data. The parent then updates its own state and re-renders.
- After: Data flows one way, down the tree, from parent to child through props. A child can't change the parent's state directly, so the parent passes a function as a prop, such as onAdd, and the child calls it. The parent then updates its state and re-renders.

**What is the children prop?**

- Before: children is a special prop that holds whatever JSX you put between a component's opening and closing tags: <Card><p>Hi</p></Card>. The component renders it with {children}. It lets you build generic wrappers like cards, modals, buttons and layouts that don't need to know their content, which makes components much more reusable than passing every piece as a separate prop.
- After: children is a special prop that holds whatever JSX you put between a component's tags: <Card><p>Hi</p></Card>. The component renders it with {children}. It lets you build generic wrappers like cards, modals and layouts that don't need to know their content.

**What is component composition?**

- Before: Composition means building complex UI by combining smaller components, often by passing components or JSX in as children or props, instead of hard-coding what's inside. A Layout component that takes children, or a Modal that renders whatever you give it, are examples. React favors composition over inheritance: to reuse behavior or UI, you compose components, you don't extend them.
- After: Composition means building complex UI by combining smaller components, often by passing JSX in as children instead of hard-coding what's inside. A Layout that takes children is an example. React favors composition over inheritance: you reuse UI by combining components.

**What is prop drilling, and how do you avoid it?**

- Before: Prop drilling is passing a prop through several layers of components that don't use it, just so a deeply nested component can receive it. It makes code noisy and hard to change. First try composition: build the nested element in the parent and pass it down as children, so the middle components never see the data. Also check whether the state can live closer to where it's used. If many distant components need the value, use Context or a state library.
- After: Prop drilling is passing a prop through layers of components that don't use it, just so a nested one can receive it. To avoid it, try composition by passing the element down as children, or move state closer. For widely shared values, use Context.

**How do you set default values for props?**

- Before: Use default parameter values when destructuring: function Button({ size = 'md', disabled = false }). The default applies when the prop is undefined, not when it's null. In React 19, defaultProps is removed for function components, so default parameters are the way, and the old defaultProps pattern only still works on class components.
- After: Use default parameter values when destructuring: function Button({ size = 'md', disabled = false }). The default applies when the prop is undefined, not when it's null. defaultProps is removed for function components in React 19.

**What are PropTypes, and what do you use instead today?**

- Before: PropTypes checked the types of props at runtime and logged a console warning in development when they were wrong. React 19 no longer checks them on function components, and the check was never a compile-time guarantee. Today the standard way to type props is TypeScript, which catches mistakes in the editor and at build time and also documents the component's API.
- After: PropTypes checked prop types at runtime and logged a console warning in development when they were wrong. React 19 no longer checks them on function components. Today the standard way is TypeScript, which catches mistakes in the editor and at build time and documents the component's API.

**When should you split a component into smaller ones?**

- Before: Split when a component does too many things, gets hard to read, or needs a long list of props, around 10 or more is a sign. Common reasons are a logically separate section such as a nav bar, something you'll reuse, a piece with its own state or logic, and complexity that makes the parent hard to follow. Don't split too early: extract when a real reason appears, not just to make files small.
- After: Split when a component does too many things, gets hard to read, or needs a long list of props. Common reasons are a separate section like a nav bar, something you'll reuse, or a piece with its own state or logic. Don't split too early: extract when there's a real reason, not just to make files small.

**What kinds of components do you usually end up with?**

- Before: Informally, three. Presentational components just receive props and render UI, with no state of their own. Stateful components hold state and logic, and often pass it down. Structural components define layout and arrangement, such as a page, layout or sidebar. These aren't React terms, only a useful way to see where state should live: keep it in a few stateful parents and make most components presentational.
- After: Informally, three kinds. Presentational components just receive props and render UI. Stateful components hold state and logic and pass it down. Structural components handle layout, like a page or sidebar. These aren't React terms, just a useful way to think: keep state in a few parents and make most components presentational.

**Is it wrong to nest components in React?**

- Before: Using a component inside another component's JSX is how React works and is totally normal. What's wrong is defining a component function inside another component. The inner function is a new component type on every render, so React unmounts and remounts it each time, losing its state and DOM, and it also hurts performance. Always declare components at the top level of the module.
- After: Using a component inside another component's JSX is totally normal. What's wrong is defining a component function inside another component. The inner function is a new component on every render, so React unmounts and remounts it each time, losing its state. Declare components at the top level of the module.

**Where should constants, objects and style objects be defined?**

- Before: If a value doesn't depend on props or state, define it outside the component, at module level. Code inside the component function runs on every render, so an object defined there is created each time, and it gets a new reference. For things like option lists, inline style objects and config, defining them outside avoids needless work and keeps references stable for memo and effect dependencies.
- After: If a value doesn't depend on props or state, define it outside the component. Code inside the component runs on every render, so an object defined there is recreated each time with a new reference. Defining option lists, style objects and config outside avoids needless work and keeps references stable.

**How would you approach building a new feature or app in React?**

- Before: Start from the UI: break it into a component tree and decide which pieces are reusable. Build a static version first, with props only and no state, so layout and structure are done. Then decide what data changes and needs to be state, which component should own each piece, and lift state up when siblings share it. Add effects and data fetching last.
- After: Start from the UI: break it into a component tree. Build a static version first, with props only. Then decide what needs to be state and which component should own it, lifting state up when siblings share it. Add effects and data fetching last.

## State, Events and Forms (04-state-and-events.md)

**What is state, and when should something be state?**

- Before: State is data a component remembers between renders that, when it changes, should update the screen. Use state only for values that change over time and affect what's rendered. If a value doesn't change, make it a constant. If it can be computed from other state or props, compute it. If it changes but doesn't affect the UI, such as a timer id, use a ref.
- After: State is data a component remembers between renders that should update the screen when it changes. If a value doesn't change, make it a constant. If it can be computed from other state or props, compute it. If it changes but doesn't affect the UI, like a timer id, use a ref.

**What does useState return and how do you use it?**

- Before: useState(initialValue) returns an array of two things: the current value and a setter function. You destructure it: const [count, setCount] = useState(0). The initial value is only used on the first render. Calling setCount(5) tells React to store the new value and re-render the component, which then receives the new value from useState.
- After: useState(initialValue) returns the current value and a setter: const [count, setCount] = useState(0). The initial value is only used on the first render. Calling setCount(5) stores the new value and re-renders the component.

**How does useState differ from an ordinary variable in a component?**

- Before: A regular variable is recreated on every render, so it resets to its initial value, and changing it doesn't tell React to render again. State is stored by React between renders, and the setter both saves the new value and schedules a re-render. Anything that should persist and affect what's on screen belongs in state. Something that must persist but not affect the screen, like a timer id, belongs in a ref.
- After: A regular variable is recreated on every render, so it resets, and changing it doesn't tell React to render again. State is stored by React between renders, and the setter both saves the new value and schedules a re-render. Something that must persist but not affect the screen, like a timer id, belongs in a ref.

**Why can't you change state directly?**

- Before: Reassigning or mutating state, like count = 5 or items.push(x), doesn't tell React anything changed, so it doesn't re-render. React also compares old and new values by reference, so mutating the same array or object in place looks like no change. Always call the setter with a new value, and treat state as read-only.
- After: Reassigning or mutating state, like count = 5 or items.push(x), doesn't tell React anything changed, so it doesn't re-render. React also compares old and new values by reference, so changing the same array in place looks like no change. Always call the setter with a new value.

**Does calling a setter update the state immediately?**

- Before: No. A setter queues the update and React re-renders later with the new value. Each render sees a fixed snapshot of state: within the current function the variable keeps the value from that render, so console.log(count) right after setCount(count + 1) prints the old value. Calling setCount(count + 1) three times in one handler only adds one, because each call sees the same count. To see the new value, read it on the next render or in an effect.
- After: No. A setter queues the update and React re-renders later with the new value. Each render sees a fixed snapshot of state, so console.log(count) right after setCount(count + 1) prints the old value. Calling setCount(count + 1) three times in one handler only adds one, because each call sees the same count.

**When should you use the functional form of a state setter?**

- Before: Use it whenever the new state depends on the previous state: setCount(c => c + 1). React passes the latest queued value, so several updates in one handler or in async code stack correctly, while setCount(count + 1) uses the possibly stale value captured by that render. It also avoids adding the state variable to an effect's dependencies.
- After: Use it whenever the new state depends on the previous state: setCount(c => c + 1). React passes in the latest value, so several updates in one handler stack correctly, while setCount(count + 1) uses the value captured by that render, which may be stale.

**How do you update objects and arrays in state?**

- Before: Create a new object or array and pass it to the setter. For objects, spread the old one and override: setUser({ ...user, name }). To add to an array, use [...items, item]. To remove, use filter: items.filter(i => i.id !== id). To change one, use map and return a changed copy for the matching item. Avoid push, splice and direct assignment, which mutate. Spread is shallow, so copy nested levels you change too.
- After: Create a new object or array and pass it to the setter. For objects, spread the old one and override: setUser({ ...user, name }). To add to an array use [...items, item], to remove use filter, and to change one item use map. Avoid push, splice and direct assignment, which mutate the existing value.

**Should related values go in one state object or in separate state variables?**

- Before: Group values that change together, such as the fields of a form or x and y coordinates, and keep unrelated values in separate state variables so each update stays simple. With one object you must copy the rest when updating one field: setForm({ ...form, name }). If values depend on each other or can get out of sync, such as status and error, consider useReducer.
- After: Group values that change together, such as the fields of a form, and keep unrelated values in separate state variables so each update stays simple. With one object you must copy the rest when updating one field: setForm({ ...form, name }). If values depend on each other, like status and error, consider useReducer.

**What happens to a component's state when it re-renders, and when is it reset?**

- Before: State is kept between re-renders: React stores it for each component instance and hands it back. It's reset when the component unmounts, for example when it stops being rendered, and when React treats it as a different instance, which happens if its type changes or its key changes at the same spot. Rendering a component in a different place in the tree also starts it fresh.
- After: State is kept between re-renders: React stores it for each component instance. It resets when the component unmounts, or when React treats it as a different instance, such as when its key changes or it appears in a different place in the tree.

**What is lazy initial state in useState?**

- Before: If the initial value is expensive to compute, pass a function: useState(() => readFromStorage()). React calls it only on the first render. If you write useState(readFromStorage()), the function runs on every render and the result is thrown away after the first. Pass the function itself, not its result.
- After: If the initial value is expensive to compute, pass a function: useState(() => readFromStorage()). React calls it only on the first render. With useState(readFromStorage()), the function runs on every render. Pass the function itself, not its result.

**What's the catch with initializing state from a prop?**

- Before: The initial value is read only on the first render, so later changes to the prop don't update the state. useState(props.value) copies the value once. If the state should follow the prop, don't copy it: use the prop directly or compute from it. If you want it to reset when something changes, give the component a key tied to that value.
- After: The initial value is read only on the first render, so later changes to the prop don't update the state. useState(props.value) copies the value once. If the state should follow the prop, use the prop directly. To reset the state when something changes, give the component a key tied to that value.

**How do you pass an event handler, and what's wrong with onClick={handle()}?**

- Before: Pass the function itself, not a call to it: onClick={handleClick}. With handle() in the braces, the function runs during render and its return value is passed as the handler. If the function sets state, that causes a render loop. To pass arguments, wrap it in an arrow function: onClick={() => handleDelete(id)}.
- After: Pass the function itself, not a call to it: onClick={handleClick}. With handle() in the braces, the function runs during render, which can cause a render loop. To pass arguments, wrap it in an arrow function: onClick={() => handleDelete(id)}.

**How does React handle events, and how do they differ from DOM events?**

- Before: React wraps the native event in a synthetic event object with the same interface across browsers and attaches listeners at the root container, using event delegation under the hood. Handlers are camelCase props like onClick and onChange, and receive the event with target, type and so on. Call e.preventDefault() to stop default behavior, such as a form reloading the page, and e.stopPropagation() to stop the event bubbling to parent handlers. Returning false doesn't work. The native event is e.nativeEvent.
- After: React wraps the native event in a synthetic event that works the same across browsers. Handlers are camelCase props like onClick and onChange. Call e.preventDefault() to stop default behavior, like a form reloading the page, and e.stopPropagation() to stop bubbling to parents.

**What's the difference between controlled and uncontrolled inputs?**

- Before: A controlled input keeps its value in React state: you pass it to value (or checked) and update it in onChange, <input value={name} onChange={e => setName(e.target.value)} />. React is the single source of truth, so validation, formatting and resetting are easy, at the cost of a re-render per keystroke. An uncontrolled input keeps its value in the DOM, and you read it with a ref or FormData when needed. That's simpler for some cases, and file inputs can only be uncontrolled.
- After: A controlled input keeps its value in React state: <input value={name} onChange={e => setName(e.target.value)} />. React is the single source of truth, so validation and resetting are easy. An uncontrolled input keeps its value in the DOM, and you read it with a ref when needed.

**How do you handle a form submission in React?**

- Before: Put an onSubmit handler on the form element, not an onClick on the button, so Enter works too. In the handler call e.preventDefault() to stop the browser reloading the page, then validate, send the data and track loading and error state. Use controlled inputs, or new FormData(e.target) for uncontrolled ones, or a library such as React Hook Form for bigger forms. Reset by setting the state back to its initial values.
- After: Put an onSubmit handler on the form, not an onClick on the button, so Enter works too. In it, call e.preventDefault() to stop the page reloading, then validate and send the data. Track loading and error state, and reset by setting state back to its initial values.

**What is derived state, and why should you avoid duplicating state?**

- Before: Derived state is a value you can calculate from existing state or props, such as a filtered list, a total or a count. Compute it during render: const total = items.reduce(...). Don't store it in another useState, because then you must keep two values in sync, which causes bugs and extra renders. Store the minimum, such as the raw list and the filter, and derive the rest.
- After: Derived state is a value you can calculate from existing state or props, like a filtered list or a total. Compute it during render: const total = items.reduce(...). Don't store it in another useState, because then you must keep two values in sync. Store the minimum and derive the rest.

**What does lifting state up mean?**

- Before: When sibling components need the same data, you move the state to their closest common parent, which passes the value down as props and passes setter functions or handlers down so children can update it. The parent becomes the single source of truth. Lift only as far as needed, because the higher the state, the more components re-render and the more props get passed down.
- After: When sibling components need the same data, you move the state to their closest common parent. It passes the value down as props, and passes handlers down so children can update it. Lift only as far as needed, because the higher the state, the more components re-render.

**How do you manage state in a large app, and when is state local or global?**

- Before: Keep state as local as possible with useState, and lift it to the closest common parent only when siblings need it. Use Context for global values that rarely change, such as the theme or logged-in user. When global state gets complex or changes often, use a store such as Redux Toolkit or Zustand. Server data fetched from an API is its own kind of state, usually best handled by a library like TanStack Query instead of being copied into useState.
- After: Keep state as local as possible with useState, and lift it to the closest common parent only when siblings need it. Use Context for global values that rarely change, like the theme or logged-in user. When global state gets complex, use a store such as Redux Toolkit or Zustand. Server data is usually best handled by a library like TanStack Query.

**How do you decide which component should own a piece of state?**

- Before: Find every component that uses the state, then pick their closest common parent and put the state there. If only one component uses it, keep it inside that component. Ask whether the data actually changes, and whether it can be derived. Also consider putting it in the URL if it should be shareable or bookmarkable, such as filters, pages or a selected item.
- After: Find every component that uses the state, then put it in their closest common parent. If only one component uses it, keep it there. Also ask whether it can be derived instead of stored, and consider the URL if it should be shareable, like filters or a selected page.

**What are common naming conventions for handlers and state?**

- Before: Name state and its setter as a pair: [items, setItems]. Name handler functions defined in a component with a handle prefix, like handleAddItem, and name callback props with an on prefix, like onAddItem, so it's clear which side defines and which side receives the function. These are conventions, not rules, but sticking to them makes code easier to read.
- After: Name state and its setter as a pair: [items, setItems]. Name handlers inside a component with a handle prefix, like handleAddItem, and callback props with an on prefix, like onAddItem. These are conventions, not rules, but they make code easier to read.

## How React Renders (05-how-react-renders.md)

**What triggers a render in React?**

- Before: There are two triggers: the initial render of the app, and a state update in a component instance. Props changes and context changes also lead to renders, but they come from a parent re-rendering or a context value changing. A state update re-renders that component and, by default, all of its descendants, not the whole app. Changing a plain variable or a ref triggers nothing.
- After: There are two triggers: the initial render of the app, and a state update. A state update re-renders that component and, by default, all of its children, not the whole app. Changing a plain variable or a ref triggers nothing.

**What are the phases of a React update, and what happens when you call a setter?**

- Before: Calling a setter doesn't change state immediately. React queues the update and schedules a render. Then comes the render phase, where React calls your components with all queued updates and compares the result with the previous tree. Then the commit phase, where it applies only the necessary changes to the DOM. Finally the browser paints. Render and commit are React's work, and painting is the browser's. Rendering doesn't mean the DOM changed.
- After: Calling a setter doesn't change state immediately. React queues the update and schedules a render. In the render phase it calls your components and compares the result with the previous tree. In the commit phase it applies only the needed changes to the DOM. Then the browser paints.

**What's the difference between the render phase and the commit phase?**

- Before: The render phase is calculation only: React runs your components, builds the new element tree and compares it with the previous one, and it has no visible effect, so it can be paused, restarted or thrown away. The commit phase is when React writes the changes to the DOM, runs layout effects and refs, and it's synchronous so the user never sees a half-updated UI. Effects run after commit.
- After: The render phase is calculation only: React runs your components and compares the new result with the previous one, with no visible effect. The commit phase is when React writes the changes to the DOM, and it happens in one go so the user never sees a half-updated UI. Effects run after commit.

**Does a re-render mean the DOM is updated?**

- Before: No. A re-render means React called your component again and compared the result with the previous one. Only the differences are written to the DOM during the commit. If the new output is identical, the DOM isn't touched at all. Re-rendering is usually cheap, because creating elements is fast, while writing to the DOM is the expensive part.
- After: No. A re-render means React called your component again and compared the result with the previous one. Only the differences are written to the DOM. If the output is identical, the DOM isn't touched. Re-rendering is usually cheap; writing to the DOM is the expensive part.

**Why do child components re-render when a parent re-renders?**

- Before: By default, React re-renders all children of a component that rendered, even if their props are unchanged, because it can't know whether a child depends on something that changed. Usually that's fine. If a child is expensive, wrap it in React.memo so it's skipped when its props are shallow-equal to last time. Passing new object or function props every render defeats memo, unless you stabilize them.
- After: By default, React re-renders all children of a component that rendered, even if their props are unchanged, because it can't know whether they depend on something that changed. Usually that's fine. For an expensive child, wrap it in React.memo so it's skipped when its props are the same.

**What is the virtual DOM?**

- Before: The virtual DOM is the tree of React elements that your components return on each render, a lightweight JavaScript description of the UI. On a state change React builds a new tree, compares it with the old one and applies only the differences to the real DOM, batching the changes. It isn't magically faster than carefully written DOM code. The value is that you describe the UI declaratively and React works out which nodes to update, so you don't track that by hand.
- After: The virtual DOM is the tree of React elements your components return, a lightweight description of the UI. On a state change React builds a new tree, compares it with the old one and applies only the differences to the real DOM. The value is that you describe the UI and React works out what to update.

**What is reconciliation, and what are the rules of the diffing algorithm?**

- Before: Reconciliation is how React decides what changed between two renders so it can reuse as much of the existing DOM as possible. It compares trees level by level using two heuristics. If the element type at a position differs, it destroys the old subtree, including state, and builds a new one. If the type is the same, it keeps the instance and its state and updates the props. In lists, keys identify items.
- After: Reconciliation is how React decides what changed between two renders so it can reuse the existing DOM. If the element type at a position differs, React destroys the old subtree, including state, and builds a new one. If the type is the same, it keeps the state and updates the props. In lists, keys tell React which item is which.

**How can you use the key prop to reset a component's state?**

- Before: A key identifies an instance. If an element at the same position gets a different key, React destroys the old instance and creates a fresh one, so its state is reset. That makes <Profile key={userId} /> a clean way to reset a form or editor whenever the selected item changes, instead of syncing state with an effect. A stable key, one that stays the same across renders, keeps the instance even if its position changes.
- After: A key identifies an instance. If an element at the same position gets a different key, React creates a fresh instance and its state resets. So <Profile key={userId} /> cleanly resets a form whenever the selected user changes, without an effect.

**What is Fiber?**

- Before: Fiber is React's internal reconciler architecture. Each component instance and DOM element has a fiber, a mutable object that stores its type, props, state and pending work. Fibers are kept and reused between renders, not recreated, and React keeps a current tree and a work-in-progress tree. Fiber makes it possible to split rendering into chunks and prioritize updates.
- After: Fiber is React's internal engine for rendering. Each component instance has a fiber, a long-lived object that stores its props, state and pending work. Fiber makes it possible to split rendering into chunks and prioritize urgent updates.

**What is concurrent rendering, and why does it matter?**

- Before: Because the render phase has no side effects on the screen, React can pause it, resume it, or throw it away. Concurrent features such as transitions (startTransition, useDeferredValue) and Suspense use this to keep the UI responsive: an urgent update like typing can interrupt a slow, low-priority render. Interruptible rendering only applies when you use those features. Ordinary updates run to completion, and the commit is always synchronous.
- After: The render phase has no side effects on the screen, so React can pause or discard it. Features like startTransition and Suspense use this to keep the UI responsive, so an urgent update like typing can interrupt a slow render. Ordinary updates run straight through.

**What rules must render logic follow?**

- Before: Render logic is the code at the top level of a component function, and it must be pure: the same props, state and context give the same output. It must not make API calls, start timers, touch the DOM, mutate variables or objects outside the function, or set state. Side effects belong in event handlers or useEffect. Event handlers aren't part of rendering, so they can change state and do anything.
- After: Render logic is the code at the top level of a component function, and it must be pure: the same props, state and context give the same output. It must not make API calls, start timers, touch the DOM, mutate outside variables or set state. Side effects belong in event handlers or useEffect.

**What does it mean for a component to be pure, and why does React care?**

- Before: A pure function returns the same output for the same input and has no side effects, meaning it doesn't change anything outside itself. A pure component returns the same JSX for the same props, state and context. React assumes this so it can render components more than once, skip renders, pause or discard them and still get consistent results. Mutating outside data during render breaks that assumption, and StrictMode's double render is designed to expose it.
- After: A pure function returns the same output for the same input and has no side effects. A pure component returns the same JSX for the same props, state and context. React relies on this to render components more than once or skip renders. StrictMode's double render exposes impure code.

**What is state update batching?**

- Before: React groups several state updates into one re-render instead of rendering after each. In a click handler that calls setA and setB, there is one render with both changes. Since React 18, batching is automatic everywhere, including timeouts, promises and native event handlers, when you use createRoot. Use flushSync from react-dom to force one update to apply immediately, which is rarely needed.
- After: React groups several state updates into one re-render instead of rendering after each. In a click handler that calls setA and setB, there is one render with both changes. Since React 18 this batching is automatic everywhere, including timeouts and promises.

**Why shouldn't you call a component as a regular function?**

- Before: Writing Button() instead of <Button /> runs the function inline as part of the caller. It doesn't create a separate component instance, so React can't give it its own state, effects or key, and its hooks become part of the parent's hooks, which breaks the rules of hooks if the call is conditional. Always render components with JSX or createElement.
- After: Writing Button() instead of <Button /> runs the function inline as part of the caller. It doesn't create a separate component instance, so it gets no state or effects of its own, and its hooks become part of the parent's, which can break the rules of hooks. Always render components with JSX.

**Why is setting state during render a problem?**

- Before: Setting state in the component body triggers another render, which sets state again, so you get an infinite loop and React throws a too many re-renders error. It's also a side effect inside render logic. Do the update in an event handler or an effect, or derive the value during render. The one allowed pattern is a guarded update of the component's own state while rendering, which is rarely the best solution.
- After: Setting state in the component body triggers another render, which sets state again, so you get an infinite loop and a too many re-renders error. Do the update in an event handler or an effect, or derive the value during render instead.

**What does React.memo do, and when is it useful?**

- Before: React.memo wraps a component so React skips re-rendering it when its props are shallow-equal to the previous ones, even if the parent re-rendered. It helps when a component is expensive to render and often gets the same props. It's different from useMemo, which caches a value inside a component, though they're often used together. It costs a props comparison on every render, so don't wrap everything. It only works if props are stable, so pair it with useCallback and useMemo for function and object props.
- After: React.memo wraps a component so React skips re-rendering it when its props are shallow-equal to last time, even if the parent re-rendered. It helps when a component is expensive. It only works if props are stable, so function and object props need useCallback or useMemo.

**What's the difference between useMemo and useCallback?**

- Before: useMemo caches the result of a calculation between renders: const sorted = useMemo(() => sort(items), [items]). useCallback caches the function itself so it keeps the same identity: useCallback(fn, deps) is the same as useMemo(() => fn, deps). Use useMemo for genuinely expensive calculations, and either one to keep a stable reference for a memoized child or an effect dependency. useCallback doesn't make a function faster. Don't add them by default, since they have a cost and add noise.
- After: useMemo caches the result of a calculation between renders: useMemo(() => sort(items), [items]). useCallback caches the function itself so it keeps the same identity. Use them for expensive work or to keep stable references for memoized children. Don't add them by default.

**How do you improve the performance of a React application?**

- Before: Measure first with the React DevTools Profiler, because most apps don't need much. Then reduce unnecessary re-renders: keep state local to where it's used, and use React.memo, useMemo and useCallback where the Profiler shows a real cost. Use stable keys in lists, split code with React.lazy and Suspense, debounce frequent handlers, and optimize images and bundle size. Don't memoize everything up front, since that adds complexity and has its own cost.
- After: Measure first with the React DevTools Profiler, because most apps don't need much. Then reduce unnecessary re-renders: keep state local, and use React.memo, useMemo and useCallback where the Profiler shows a real cost. Split code with React.lazy.

## Effects and Data Fetching (06-effects-and-data-fetching.md)

**What are the phases of a component's lifecycle?**

- Before: Mount, update and unmount. On mount the component instance is created, gets its initial state and props, and renders for the first time. It re-renders when its state changes, when its parent re-renders, or when a context it reads changes. On unmount React removes it from the DOM, its state is destroyed and its effect cleanups run, so that's where you remove listeners, clear timers, cancel requests and close subscriptions. Hooks like useEffect let you run code at those points.
- After: Mount, update and unmount. On mount the component is created and renders for the first time. It re-renders when its state, props or context change. On unmount React removes it from the DOM, and effect cleanups run, which is where you remove listeners and clear timers.

**How do useEffect and class lifecycle methods relate?**

- Before: Roughly, useEffect(fn, []) is componentDidMount, an effect with dependencies is like componentDidUpdate for those values, and its cleanup is like componentWillUnmount. It's only an approximation: an effect with dependencies also runs on mount, and the cleanup runs before every re-run, not only on unmount. The mental model is different. An effect synchronizes the component with something outside React, and runs whenever its dependencies change, instead of reacting to lifecycle moments.
- After: Roughly, useEffect(fn, []) is componentDidMount, an effect with dependencies is like componentDidUpdate, and its cleanup is like componentWillUnmount. It's only an approximation: an effect is better seen as synchronizing the component with something outside React whenever its dependencies change.

**What is a side effect in React, and where can you create one?**

- Before: A side effect is anything a component does that reaches outside of rendering: fetching data, subscribing to events, timers, changing the document title, writing to localStorage. Side effects can't run during render. You put them in event handlers when they're caused by a user action, which is the preferred place, or in useEffect when they need to stay in sync with something because the component is on screen.
- After: A side effect is anything a component does outside of rendering: fetching data, timers, subscribing to events, writing to localStorage. Side effects can't run during render. Put them in event handlers when a user action causes them, or in useEffect when they must stay in sync while the component is on screen.

**What does useEffect do, and when does it run?**

- Before: useEffect runs a function after React has rendered and committed to the DOM, so it's used to synchronize a component with an external system such as an API, a subscription or a browser API. It takes the function and an optional dependency array. It runs after the first render and again after later renders where a dependency changed. It runs after paint, so it doesn't block the screen.
- After: useEffect runs a function after React has rendered and updated the DOM, so you can synchronize with something external like an API or a subscription. It takes the function and an optional dependency array. It runs after the first render, and again after renders where a dependency changed.

**What's the difference between no dependency array, an empty one, and one with values?**

- Before: With no array, the effect runs after every render, which is rarely what you want. With an empty array, it runs after the first mount and its cleanup runs on unmount, so it's for setup that never depends on props or state. With values, such as [id], it runs on mount and again whenever one of them changes. The array tells React what the effect depends on.
- After: With no array, the effect runs after every render, which is rarely what you want. With an empty array, it runs once after mount, and cleanup runs on unmount. With values like [id], it runs on mount and whenever one of them changes.

**What goes in the dependency array, and what is a stale closure?**

- Before: Every reactive value the effect reads: props, state and variables or functions defined in the component. If you leave one out, the effect keeps using the value from the render where it was created, a stale closure, so it doesn't respond to changes. For example, a setTimeout in a click handler alerts the count from when the click happened, not the current count. The exhaustive-deps lint rule catches this. Fix it by adding the dependency, not by suppressing the rule.
- After: Every reactive value the effect reads: props, state and variables or functions defined in the component. If you leave one out, the effect keeps using an old value from the render where it was created, called a stale closure. The exhaustive-deps lint rule catches this, so add the dependency rather than silencing the rule.

**What is the cleanup function in useEffect, and when does it run?**

- Before: An effect can return a function that undoes what it did, for example clearing an interval, removing an event listener, aborting a request or closing a subscription. React runs it before the effect runs again because a dependency changed, and when the component unmounts. It doesn't run after every render. With an empty dependency array it runs only on unmount. Without it, listeners and timers leak and stack up.
- After: An effect can return a function that undoes what it did, like clearing an interval or removing an event listener. React runs it before the effect runs again and when the component unmounts. Without cleanup, listeners and timers leak and pile up.

**How would you write an effect that runs a timer?**

- Before: Start the interval inside the effect and return a function that clears it: useEffect(() => { const id = setInterval(() => setSeconds(s => s - 1), 1000); return () => clearInterval(id); }, []). Use the functional setter so the effect doesn't depend on the current value. Without the cleanup, leaving the component would keep the interval running, and effects would pile up multiple timers.
- After: Start the interval inside the effect and return a function that clears it: useEffect(() => { const id = setInterval(() => setSeconds(s => s - 1), 1000); return () => clearInterval(id); }, []). The functional setter avoids depending on the current value. Without the cleanup, the interval keeps running after unmount.

**Why do effects run twice in development?**

- Before: In StrictMode, React mounts, unmounts and remounts each component once in development to check that your effects clean up properly. If a fetch or subscription misbehaves when it runs twice, the effect is missing a cleanup. It doesn't happen in production. Fix the effect so setup, cleanup and setup again gives the same result, rather than removing StrictMode.
- After: In StrictMode, React mounts, unmounts and remounts each component once in development to check that effects clean up properly. If a fetch or subscription misbehaves when run twice, the effect is missing cleanup. It doesn't happen in production.

**Why can't you pass an async function to useEffect, and how do you fetch data?**

- Before: The effect callback must return either nothing or a cleanup function, and an async function always returns a promise. So define an async function inside the effect and call it: useEffect(() => { async function load() { ... } load(); }, [id]). Inside, set loading to true, await the fetch, store the data, catch errors into state, and set loading to false in finally.
- After: The effect callback must return nothing or a cleanup function, and an async function always returns a promise. So define an async function inside the effect and call it: useEffect(() => { async function load() { ... } load(); }, [id]). Inside, await the fetch and store the data.

**How do you handle loading and error states when fetching?**

- Before: Track them in state, or in one status value. Set loading to true before the request, then store data on success or an error message on failure, and set loading to false in a finally block. In the JSX, render a spinner or skeleton while loading, an error message if there is one, and the data otherwise. Remember that fetch only rejects on network failures, so check res.ok and throw on HTTP errors yourself.
- After: Track them in state. Set loading to true before the request, store the data on success or an error message on failure, and set loading to false in finally. Render a spinner, an error message or the data. Remember fetch only rejects on network failures, so check res.ok yourself.

**What are the common ways to fetch data in a React app?**

- Before: Four, from simplest to most capable. First, useEffect plus state: simple, but you handle loading, errors, races and caching yourself. Second, a custom hook such as useFetch that reuses that logic. Third, a data library such as TanStack Query or SWR, with caching, deduplication, retries, background refresh and loading and error states built in. Fourth, framework data loading, such as Next.js server components or React Router loaders, which fetch before or during render on the server.
- After: Three common ways. First, useEffect plus state: simple, but you handle loading, errors and caching yourself. Second, a data library such as TanStack Query or SWR, with caching, retries and loading states built in. Third, framework data loading, like Next.js server components or React Router loaders.

**What is a race condition in data fetching, and how do you prevent it?**

- Before: If the dependency changes quickly, like a search term, several requests are in flight, and an older one can finish last and overwrite newer results. Prevent it in the effect's cleanup: set an ignore flag so stale responses are discarded, or create an AbortController, pass its signal to fetch and call abort() in the cleanup, which cancels the old request.
- After: If the dependency changes quickly, like a search term, several requests are in flight and an older one can finish last and overwrite newer results. Prevent it in the cleanup: set an ignore flag, or call abort() on an AbortController passed to fetch.

**How do you handle the AbortError when you cancel a fetch?**

- Before: Aborting makes the fetch promise reject with an error whose name is AbortError. That isn't a real failure, so ignore it in the catch block: if (err.name !== 'AbortError') setError(err.message). Also clear any previous error when a new request starts, so a stale message doesn't linger.
- After: Aborting makes the fetch promise reject with an error named AbortError. That isn't a real failure, so ignore it in the catch block: if (err.name !== 'AbortError') setError(err.message).

**What's the difference between useEffect and useLayoutEffect?**

- Before: useLayoutEffect has the same signature but runs synchronously after React updates the DOM and before the browser paints, and it blocks painting until it finishes. useEffect runs after the paint. Use useLayoutEffect only when you must measure the layout or change the DOM before the user sees the frame, such as positioning a tooltip, so there's no flicker. Default to useEffect.
- After: useLayoutEffect runs synchronously after the DOM updates but before the browser paints, while useEffect runs after the paint. Use useLayoutEffect only when you must measure or adjust the layout before the user sees it, like positioning a tooltip. Default to useEffect.

**When don't you need an effect?**

- Before: Not for data you can calculate during render, such as filtering a list or computing a total. An effect that computes filteredItems and stores them in state causes an extra render and can drift out of sync; just compute it in the body. Also not for reacting to a user action, which belongs in an event handler, and not for resetting state when a prop changes, since a key does that. Effects are for synchronizing with external systems.
- After: Not for data you can calculate during render, like filtering a list. Storing it in state from an effect causes an extra render. Not for reacting to a user action either, which belongs in an event handler. Effects are for synchronizing with external systems.

**Why does an effect run in an infinite loop, and how do you debug it?**

- Before: Usually the effect sets state that's in its own dependencies, there's no dependency array at all, or a dependency is a new object, array or function created on every render, so it changes each time. Debug by logging inside the effect and checking which dependency changes between runs. Fix it by moving constants outside the component, memoizing with useMemo or useCallback, depending on primitive values, or restructuring so the effect doesn't set what it depends on. An empty array only works if the effect reads nothing reactive.
- After: Usually the effect sets state that's in its own dependencies, there's no dependency array, or a dependency is a new object or function created every render. Log inside the effect to see which dependency changes. Fix it by moving constants outside the component, depending on primitive values, or using useMemo or useCallback.

**Where should constants and API keys go in a React app?**

- Before: Constants that don't change, such as a base URL or an option list, go outside the component so they aren't recreated each render, and they don't need to be dependencies. Secret keys must never go in front-end code: anything bundled into the client is visible to users, including values in environment variables. Call the API from a server that holds the secret, and expose only public keys.
- After: Constants like a base URL or an option list go outside the component so they aren't recreated each render. Secret keys must never go in front-end code, because anything bundled into the client is visible to users. Call the API from a server that holds the secret.

**Why use a library like TanStack Query instead of fetching in useEffect?**

- Before: Fetching in useEffect leaves you to write loading and error state, race condition handling, caching, retries, deduplication and refetching by hand. TanStack Query and SWR do all of that. They especially help when several components need the same server data: it's fetched once, cached and shared, and refetched on focus or after mutations, with pagination and mutation support. They manage server state so you don't duplicate it in useState. For simple cases useEffect is fine; for real apps a data library, or a framework's loaders, is the current standard.
- After: Fetching in useEffect leaves you to write loading and error state, race condition handling, caching and retries by hand. TanStack Query and SWR do all of that, and share and cache server data across components. For simple cases useEffect is fine.

## Hooks, Refs and Custom Hooks (07-hooks-refs-and-custom-hooks.md)

**What are hooks, and what are the most common built-in ones?**

- Before: Hooks are functions that let function components use React features such as state, effects and context. They replaced most uses of class components and make logic reusable through custom hooks. The common ones are useState for state, useEffect for side effects, useRef for mutable values and DOM nodes, useContext for shared values, useReducer for complex state, useMemo and useCallback for caching, and useId and useTransition for more specific needs. Hooks start with use.
- After: Hooks are functions that let function components use React features like state, effects and context. The common ones are useState for state, useEffect for side effects, useRef for mutable values and DOM nodes, useContext for shared values, and useReducer for complex state. Their names start with use.

**What are the rules of hooks, and why do they exist?**

- Before: Call hooks only at the top level of a function component or a custom hook, never inside loops, conditions, nested functions or regular functions, and never in class components. React identifies each hook by the order in which it's called: it stores a linked list of hook values on the component's fiber. If the order changes between renders, state gets matched to the wrong hook.
- After: Call hooks only at the top level of a function component or a custom hook, never inside loops, conditions or nested functions. React identifies each hook by the order it's called. If the order changes between renders, state gets matched to the wrong hook.

**Why can't you call a hook conditionally, and what do you do instead?**

- Before: A conditional hook changes the number or order of hook calls between renders, so React hands the wrong stored value to later hooks and throws errors or corrupts state. Always call the hook, then put the condition inside it, or in the code that uses the result. If a component should skip some behavior, split it into a child component that has the hook and render that child conditionally.
- After: A conditional hook changes the order of hook calls between renders, so React gives the wrong stored value to later hooks. Always call the hook, and put the condition inside it or in the code that uses the result. Or split the part with the hook into a child component and render that conditionally.

**What does useRef return, and how is it different from state?**

- Before: useRef(initial) returns a plain object { current: initial } that React keeps the same across renders. Changing ref.current doesn't trigger a re-render, unlike state. It has two main uses: holding a DOM element, and storing a mutable value that must persist without causing a render, such as timer ids or previous values. Use state for data that affects what's displayed. Don't read or write ref.current during render, only in handlers and effects.
- After: useRef(initial) returns an object { current: initial } that stays the same across renders. Changing ref.current doesn't trigger a re-render, unlike state. Use it to hold a DOM element or a value that must persist without rendering, like a timer id. Use state for anything shown on screen.

**How do you use a ref to access a DOM element?**

- Before: Create a ref with useRef(null), attach it with the ref attribute, <input ref={inputRef} />, and React sets inputRef.current to the DOM node after it's rendered. Because the node doesn't exist until then, use it in an effect or an event handler, for example inputRef.current.focus(). Use refs for things React doesn't cover, such as focus, scrolling, measuring and integrating non-React libraries.
- After: Create a ref with useRef(null) and attach it: <input ref={inputRef} />. After rendering, React sets inputRef.current to the DOM node. Use it in an effect or event handler, for example inputRef.current.focus(), for things like focus, scrolling or measuring.

**How do you pass a ref to a child component?**

- Before: In React 19, ref is a normal prop on function components: the parent passes ref={inputRef} and the child forwards it to a DOM element, function Field({ ref, ...props }) { return <input ref={ref} {...props} />; }. Before React 19, you had to wrap the child in forwardRef, which gave the component a second ref argument. forwardRef still works but is no longer needed in new code.
- After: In React 19, ref is a normal prop on function components. The parent passes ref={inputRef} and the child hands it to a DOM element: function Field({ ref }) { return <input ref={ref} />; }. Before React 19 you had to wrap the child in forwardRef.

**What is a custom hook, and when should you write one?**

- Before: A custom hook is a function whose name starts with use and that calls other hooks, so you can reuse stateful logic across components. Write one when two or more components need the same combination of state and effects, such as form handling, fetching or syncing with local storage, or when a component is cluttered by logic that can be named and extracted. It returns whatever the caller needs: a value, an array or an object.
- After: A custom hook is a function whose name starts with use and that calls other hooks, so you can reuse stateful logic across components. Write one when several components need the same state and effects, such as form handling or fetching. It returns whatever the caller needs.

**Why do custom hooks have to start with use?**

- Before: It's a convention that tooling relies on. The lint plugin checks that hooks follow the rules only for functions named use something, and a name starting with use tells readers the function calls hooks and can't be called conditionally. Inside it you can call any hooks. Usually it returns an array, like useState, for a simple pair of values, or an object when there are more values.
- After: It's a convention that tooling relies on. The lint plugin checks the rules of hooks only for functions named use something, and the name tells readers the function calls hooks and can't be called conditionally.

**How would you write a custom hook that persists state in localStorage?**

- Before: Wrap useState with lazy initialization that reads from localStorage, and an effect that writes whenever the value changes: const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial); useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]); return [value, setValue]. Components then use it exactly like useState. Handle missing or invalid JSON with a try/catch.
- After: Wrap useState with a lazy initial value read from localStorage, and an effect that writes when the value changes: const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial); useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]); return [value, setValue]. Components use it like useState.

**How would you write a custom hook for debouncing a value?**

- Before: Keep the debounced value in state and update it from a timer in an effect: function useDebounce(value, delay) { const [debounced, setDebounced] = useState(value); useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id); }, [value, delay]); return debounced; }. Each new value clears the previous timer, so the state only changes after the user stops changing it for the delay.
- After: Keep the debounced value in state and update it from a timer in an effect: function useDebounce(value, delay) { const [debounced, setDebounced] = useState(value); useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id); }, [value, delay]); return debounced; }. Each new value clears the previous timer.

## useReducer and Context (08-usereducer-and-context.md)

**What is useReducer, and when do you use it instead of useState?**

- Before: useReducer manages state through a reducer function: you dispatch actions describing what happened, and the reducer calculates the next state. Use it when state is complex, when several values change together, or when the next state depends on many different kinds of events. useState is simpler and better for independent values. Reducers centralize update logic in one place, which makes it easier to read, test and debug.
- After: useReducer manages state through a reducer function: you dispatch actions describing what happened, and the reducer calculates the next state. Use it when state is complex or several values change together. useState is simpler for independent values. A reducer keeps update logic in one place, which is easier to test.

**What does useReducer take and return?**

- Before: const [state, dispatch] = useReducer(reducer, initialState). The reducer is a function (state, action) => newState. dispatch(action) sends an action to the reducer, React calls it with the current state and returns the new state, and the component re-renders. The dispatch function has a stable identity, so you can leave it out of dependency arrays and pass it to children without causing re-renders.
- After: const [state, dispatch] = useReducer(reducer, initialState). The reducer is a function (state, action) => newState. Calling dispatch(action) runs the reducer with the current state, and the component re-renders with the result.

**What does an action look like, and how is a reducer usually written?**

- Before: An action is a plain object with a type and, if needed, a payload: { type: 'added', payload: item }. The reducer usually uses a switch on action.type, and each case returns a new state object, copying the old one with spread: return { ...state, items: [...state.items, action.payload] }. The default case should throw an error for unknown actions, so typos show up immediately.
- After: An action is a plain object with a type and an optional payload: { type: 'added', payload: item }. The reducer usually uses a switch on action.type, and each case returns a new state: return { ...state, items: [...state.items, action.payload] }. The default case should throw for unknown actions.

**What rules must a reducer follow?**

- Before: It must be pure: the same state and action always give the same result, with no API calls, timers, random values or mutation of the old state. Always return a new object instead of changing the existing one. That's why it's defined outside the component, where it can't depend on props or state. StrictMode calls reducers twice in development to catch impurities.
- After: It must be pure: the same state and action always give the same result, with no API calls, timers or random values. Never mutate the old state; return a new object. That's why it's usually defined outside the component.

**How do you reset reducer state?**

- Before: Keep the starting state in a constant such as initialState, use it for the initial argument, and handle a reset or restart action by returning it: case 'reset': return initialState. If the initial state depends on props, write a function that builds it, and return that. Resetting is one line instead of setting several useState values back individually.
- After: Keep the starting state in a constant like initialState, and handle a reset action by returning it: case 'reset': return initialState. That's one line instead of setting several useState values back one by one.

**How would you model loading, success and error with a reducer?**

- Before: Keep a status field in state, such as 'idle', 'loading', 'ready' or 'error', and change it only through actions. Dispatch 'fetching' before the request, 'dataReceived' with the payload on success, and 'dataFailed' on failure. The UI renders by status. A single status value avoids impossible combinations like loading and error being true at once, which separate booleans allow.
- After: Keep a status field in state, like 'idle', 'loading', 'ready' or 'error'. Dispatch an action before the request, one with the data on success, and one on failure. The UI renders by status. This avoids impossible combinations, like loading and error both true, which separate booleans allow.

**Why put calculations inside the reducer instead of in event handlers?**

- Before: The reducer has the latest state and knows the rules of the app, so putting transitions there keeps the logic in one place: a handler only says what happened, such as an answer was selected, and the reducer decides how score, progress and status change. Spreading the same math across handlers makes it easy to forget a case. Values you can derive from state, like a total or max score, are computed during render instead of stored.
- After: The reducer has the latest state and knows the rules of the app, so keeping transitions there puts the logic in one place. A handler only says what happened, like an answer was selected, and the reducer decides how score and status change. Spreading that math across handlers makes it easy to miss a case.

**How would you build a countdown timer with useReducer and useEffect?**

- Before: Keep secondsRemaining in reducer state. In a component that is mounted only while the timer should run, an effect starts setInterval that dispatches { type: 'tick' } every second and returns a function that clears the interval. The reducer handles tick by decrementing the value, and when it reaches 0 it sets status to 'finished'. The cleanup runs on unmount and when dependencies change, not after every render.
- After: Keep secondsRemaining in reducer state. An effect starts a setInterval that dispatches { type: 'tick' } every second and returns a function that clears it. The reducer decrements the value on tick, and sets status to 'finished' at 0.

**What problem does Context solve?**

- Before: Context lets a parent make a value available to any component below it without passing props through every level, which solves prop drilling for data many components need, like the current user, theme or locale. You create it with createContext, wrap part of the tree in a Provider with a value, and read it anywhere below with useContext.
- After: Context lets a parent make a value available to any component below it without passing props through every level. That solves prop drilling for data many components need, like the current user or theme. You create it with createContext, wrap the tree in a provider, and read it with useContext.

**How do you create and use a context?**

- Before: Create it with const ThemeContext = createContext(defaultValue). Wrap the tree in <ThemeContext value={theme}> (in React 19 the context itself is the provider; earlier versions use ThemeContext.Provider). Read it in any descendant with const theme = useContext(ThemeContext). When the provided value changes, every component that reads that context re-renders. A common pattern is a custom hook, useTheme, that wraps useContext.
- After: Create it with const ThemeContext = createContext(defaultValue). Wrap the tree in <ThemeContext value={theme}> (earlier React versions use ThemeContext.Provider). Read it in any descendant with useContext(ThemeContext). When the value changes, every component reading it re-renders.

**What are the performance caveats of Context?**

- Before: Every component that calls useContext for a context re-renders when its value changes, even if it uses only part of it, and React.memo doesn't stop that. If you pass a new object as the value on each render, such as value={{ user, setUser }}, consumers re-render every time the provider does. Memoize the value with useMemo, split unrelated data into separate contexts, and keep frequently changing values out of context.
- After: Every component that reads a context re-renders when its value changes, even if it uses only part of it. Passing a new object as the value each render, like value={{ user, setUser }}, re-renders consumers every time. Memoize the value, and keep frequently changing values out of context.

**How do you combine useReducer and Context?**

- Before: Hold state with useReducer in a provider component, then provide state and dispatch through context, usually in two separate contexts so components that only dispatch don't re-render when state changes. Components anywhere below call dispatch with actions and read state, without prop drilling. It's a lightweight, Redux-like setup that works well for app-wide state of moderate size.
- After: Hold state with useReducer in a provider component, then provide state and dispatch through context. Components anywhere below read state and call dispatch without prop drilling. It's a lightweight, Redux-like setup that suits app-wide state of moderate size.

**When would you use Redux or Zustand instead of Context?**

- Before: Context is a way to pass a value down the tree, not a full state management tool: it has no selectors, so any change re-renders all consumers. For state that changes often or is read by many components, use a store like Redux Toolkit or Zustand, where components subscribe to only the slice they need, with devtools and middleware. For small, rarely changing data like theme or auth, Context is enough.
- After: Context passes a value down the tree but isn't a full state tool: any change re-renders all its consumers. For state that changes often or is read by many components, use a store like Redux Toolkit or Zustand, where components subscribe to just the slice they need. For theme or auth, Context is enough.

## React Router (09-react-router.md)

**What is client-side routing, and how does a single-page app navigate without reloading?**

- Before: In an SPA, the browser loads one HTML page, and JavaScript changes what's shown when the URL changes. The router uses the History API (pushState) to update the address bar without a request, then renders the component that matches the new URL. No full page reload means state and scroll position stay, and navigation feels instant. React Router implements this for React: routes, Link, useParams for dynamic segments, useNavigate for programmatic navigation and nested routes.
- After: In an SPA, the browser loads one HTML page, and JavaScript changes what's shown when the URL changes. The router updates the address bar with the History API without a request, then renders the component that matches. React Router implements this with routes, Link and hooks like useParams.

**What is a route, and how do you set up basic routing with React Router?**

- Before: A route maps a URL pattern to a component. In the declarative setup you wrap the app in BrowserRouter, put Routes where the pages should appear, and add a Route for each page with a path and an element: <Route path="/about" element={<About />} />. Path "/" is the home page, and path="*" matches anything unmatched, so it's used for a 404 page. Note that React Router v7 exports these from react-router, with react-router-dom still available as a re-export.
- After: A route maps a URL pattern to a component. You wrap the app in BrowserRouter, put Routes where pages appear, and add a Route for each page: <Route path="/about" element={<About />} />. Path "*" matches anything unmatched, so it's used for a 404 page.

**What's the difference between Link and NavLink?**

- Before: Both navigate without a page reload. NavLink additionally knows whether its destination matches the current URL, so it adds an active class and aria-current="page", and lets className or style take a function that receives isActive and isPending. Use NavLink for navigation menus where you want to highlight the current page, and Link everywhere else.
- After: Both navigate without a page reload. NavLink also knows whether its destination matches the current URL, so it adds an active class you can style. Use NavLink for menus where you highlight the current page, and Link everywhere else.

**Where should the navigation bar go, and how do you structure shared layouts?**

- Before: Navigation that should appear on many pages belongs inside the router but outside the individual page components. The usual way is a layout route: a parent Route whose element renders the shared UI, like a header and sidebar, plus an Outlet where the matching child route appears. Pages then don't repeat the layout, and the layout stays mounted as you navigate between children.
- After: Navigation shown on many pages belongs inside the router but outside the individual pages. Use a layout route: a parent Route that renders the shared UI, like a header, plus an Outlet where the matching child page appears. Pages don't repeat the layout.

**What are nested routes and how does Outlet work?**

- Before: You nest child Route elements inside a parent Route, and the child's path continues the parent's. The parent's element must render <Outlet /> to say where the matching child goes. That lets a section like a dashboard keep its sidebar while the content area changes between child routes. The URL shows the full path, such as /dashboard/settings.
- After: You nest child Route elements inside a parent Route, and the child's path continues the parent's. The parent must render <Outlet /> where the matching child goes. That lets a section like a dashboard keep its sidebar while the content changes.

**How do you read dynamic URL parameters?**

- Before: Declare a dynamic segment with a colon in the route path, such as /users/:id, and read it in the component with useParams: const { id } = useParams(). Params are always strings, so convert to a number if you need to. They identify which resource a page shows, such as one user or product, so the URL can be shared or bookmarked.
- After: Declare a dynamic segment with a colon in the path, like /users/:id, and read it with useParams: const { id } = useParams(). Params are always strings. They identify which resource the page shows, so the URL can be shared.

**What's the difference between URL params and query strings?**

- Before: Path params, like /users/42, identify a specific resource or page and are required for the route to match. Query strings, like ?sort=name&page=2, are optional extra state such as filters, sorting and pagination, and don't change which route matches. Read and update them with useSearchParams, which returns the params and a setter, for example setSearchParams({ page: 3 }).
- After: Path params, like /users/42, identify a specific resource and are needed for the route to match. Query strings, like ?sort=name&page=2, are optional extras like filters and pagination. Read them with useSearchParams.

**Why would you store state in the URL?**

- Before: State in the URL is shareable, bookmarkable and survives a refresh, and the back button works with it. Filters, search terms, the selected tab or page number are good candidates. It's also globally accessible, since any component can read it with a hook, without context or props. Don't put sensitive data or fast-changing values like keystrokes in the URL.
- After: State in the URL is shareable, bookmarkable and survives a refresh, and the back button works with it. Filters, search terms and page numbers are good candidates. Don't put sensitive data in the URL.

**What does the Navigate component do, and why use replace?**

- Before: Navigate is a component that redirects when it's rendered, so you can redirect declaratively: if (!user) return <Navigate to="/login" replace />. Without replace, the redirect adds a history entry, and when the user presses back they land on the page that just redirected them again, which traps them. With replace, the redirecting page is removed from history.
- After: Navigate is a component that redirects when rendered: if (!user) return <Navigate to="/login" replace />. Without replace, the redirect adds a history entry, so pressing back sends the user to the page that redirects them again. replace removes it from history.

**How would you protect routes that require login?**

- Before: Make a wrapper component that checks authentication and either renders the page or redirects: if (!isAuthenticated) return <Navigate to="/login" replace />, otherwise render children or an Outlet. Wrap the protected routes with it as a layout route. This only controls what the UI shows, so the server must still check authorization on every API request, because anyone can read the client code.
- After: Make a wrapper component that checks authentication and either renders the page or redirects: if (!isAuthenticated) return <Navigate to="/login" replace />. Wrap the protected routes with it. This only controls the UI, so the server must still check authorization on every request.

**Why does refreshing or opening a deep link return a 404 on a deployed SPA?**

- Before: The browser requests /users/42 from the server, but the server only has index.html, because the route only exists in JavaScript. For client-side routing to work, the server or host must be configured to return index.html for any path that isn't a real file, which is called a fallback or rewrite rule. The router then reads the URL and renders the right page.
- After: The browser requests /users/42 from the server, but the server only has index.html, because the route only exists in JavaScript. Configure the host to return index.html for any path that isn't a real file, called a fallback or rewrite rule. Then the router renders the right page.

## Styling React Apps (10-styling-react-apps.md)

**How do you use inline styles in JSX, and what are their limits?**

- Before: The style prop takes an object with camelCase properties, so you write two sets of braces: style={{ backgroundColor: 'red', fontSize: 16 }}. Numbers are treated as pixels for most properties. Inline styles can't express pseudo-classes like :hover, media queries or animations, and they have high specificity. Good for dynamic values such as a computed width, but not for general styling.
- After: The style prop takes an object with camelCase properties, so you write two sets of braces: style={{ backgroundColor: 'red', fontSize: 16 }}. Inline styles can't do :hover, media queries or animations. They're good for dynamic values like a computed width, but not for general styling.

**How do you use a regular CSS file in a React component, and what is the downside?**

- Before: Import the file, import './Button.css', and use className on elements, since class is a reserved word in JavaScript. The downside is that plain CSS is global: all imported files apply to the whole page, whichever component imported them, so two components using the class .title can collide. You then need naming conventions like BEM.
- After: Import the file, import './Button.css', and use className on elements, since class is a reserved word in JavaScript. The downside is that plain CSS is global, so two components using the class .title can collide.

**What are CSS Modules and how do they prevent naming conflicts?**

- Before: A CSS Module is a file named Component.module.css whose class names are local to the file. At build time the tool rewrites each class to a unique generated name, so .title in two modules never clash. You import the file as an object, import styles from './Card.module.css', and use className={styles.title}. It's plain CSS with automatic scoping, with no runtime cost.
- After: A CSS Module is a file named Component.module.css whose class names are local to it. The build tool gives each class a unique name, so .title in two modules never clash. You use it with import styles from './Card.module.css' and className={styles.title}.

**Where do you write global CSS, like body fonts or a reset, when using CSS Modules?**

- Before: Put it in a normal global stylesheet such as index.css, and import it once at the app's entry point, for example in main.jsx, so it applies to the whole page. Resets, CSS variables and base element styles like body and h1 live there. Inside a CSS Module you can also use a :global block to opt specific selectors out of scoping.
- After: Put it in a normal global stylesheet such as index.css and import it once in main.jsx. Resets, CSS variables and base styles like body and h1 live there. Inside a CSS Module, a :global block opts selectors out of scoping.

**What is the best way to scope styles to one component?**

- Before: There's no single best way. CSS Modules give scoped class names with zero runtime and are a very safe default. styled-components also scope styles by generating unique class names, but they add a runtime. Tailwind avoids the problem by using small utility classes. Pick based on team habits, performance needs and tooling, and stay consistent within a project.
- After: There's no single best way. CSS Modules give scoped class names with no runtime cost and are a safe default. styled-components scope styles too but add a runtime. Tailwind avoids the problem with utility classes. Pick what suits the team and stay consistent.

**What is styled-components, and how do you create a styled component?**

- Before: styled-components is a CSS-in-JS library that lets you write CSS in tagged template literals attached to a component. const Button = styled.button`padding: 8px; color: white;` creates a React component that renders a button with a generated class name and those styles injected. You use it like any component: <Button onClick={...}>. Styles are scoped and live next to the component.
- After: styled-components is a CSS-in-JS library that lets you write CSS in template literals: const Button = styled.button`padding: 8px; color: white;`. That creates a React component with scoped, generated class names. You use it like any component: <Button onClick={...}>.

**How do you make a styled component's styles depend on props?**

- Before: Interpolate a function in the template literal that receives the props: background: ${props => props.$primary ? 'blue' : 'gray'}. Use the transient prop prefix $, like $primary, so the prop is used for styling but isn't forwarded to the DOM element, which avoids unknown attribute warnings. It's how you build variants such as size or color without separate classes.
- After: Interpolate a function that receives the props: background: ${props => props.$primary ? 'blue' : 'gray'}. The $ prefix, like $primary, keeps the prop from being passed to the DOM element. That's how you build variants like size or color.

**How do you write hover states and nested selectors in styled-components?**

- Before: Use & to refer to the component's own generated class, like in Sass: &:hover { background: red; } or & > span { margin: 0 }. You can reference other selectors with the same nesting syntax, and you can write media queries inside the template. Everything in the block is scoped to that component.
- After: Use & to refer to the component's own class, like in Sass: &:hover { background: red; } or & > span { margin: 0 }. You can also write media queries inside the template. Everything is scoped to that component.

**What do the as prop and styled(Component) do?**

- Before: The as prop renders the same styles with a different element: <Button as="a" href="/home">. styled(Component) wraps an existing component, including third-party ones, and adds styles, but that component must accept a className prop and apply it to its root element, or the styles won't show. Both let you reuse styled components without duplicating CSS.
- After: The as prop renders the same styles with a different element: <Button as="a" href="/home">. styled(Component) wraps an existing component and adds styles, but that component must apply the className prop to its root element.

**How do you apply global styles and themes with styled-components?**

- Before: Define global CSS with createGlobalStyle and render the component once near the root, such as next to App. For themes, wrap the app in ThemeProvider with a theme object, and read it in any styled component through props.theme. For simple apps, plain CSS variables defined in a global stylesheet are often easier than a theme object.
- After: Define global CSS with createGlobalStyle and render it once near the root. For themes, wrap the app in ThemeProvider with a theme object and read it through props.theme. For simple apps, CSS variables in a global stylesheet are often easier.

**Where do you keep a styled component, in the same file or a separate one?**

- Before: If it's used only by one component, keep it in the same file, near the component, which is the point of colocation. If several components share it, move it to its own file and export it, often in a shared UI folder. Name styled components after what they are, such as Button or StyledButton, to tell them apart from the components that wrap them.
- After: If only one component uses it, keep it in the same file, near the component. If several share it, move it to its own file and export it. Name styled components clearly, like StyledButton, to tell them apart from the components that wrap them.

## Tailwind CSS (11-tailwind-css.md)

**What is Tailwind CSS, and what are its trade-offs?**

- Before: Tailwind is a utility-first CSS framework: you style elements by combining small single-purpose classes like flex, p-4 and text-center directly in the markup, instead of writing CSS files. Pros: fast to build, no naming or specificity problems, consistent design tokens, and only the CSS you use ships. Cons: long class lists in JSX, a learning curve for the class names, and the markup mixes structure with styling.
- After: Tailwind is a utility-first CSS framework: you style elements with small classes like flex, p-4 and text-center right in the markup. Pros: fast to build, consistent design, and only the CSS you use ships. Cons: long class lists in JSX and a learning curve.

**How do you set up Tailwind in a Vite project?**

- Before: In Tailwind v4, install tailwindcss and the @tailwindcss/vite plugin, add the plugin to vite.config, and put @import "tailwindcss"; in your main CSS file. There's no tailwind.config.js or PostCSS init step, and it automatically detects which files to scan for classes. In v3 you installed tailwindcss, postcss and autoprefixer, ran init, and listed your files in the content option of tailwind.config.js.
- After: In Tailwind v4, install tailwindcss and the @tailwindcss/vite plugin, add the plugin to vite.config, and put @import "tailwindcss"; in your main CSS file. There's no config file or init step needed, and it finds your files automatically.

**Why can't you build Tailwind class names dynamically with string concatenation?**

- Before: Because Tailwind finds classes by scanning your source as text. If you write className={`bg-${color}-500`}, the full class bg-red-500 never appears in the code, so no CSS is generated for it. Write complete class names, usually in an object that maps a prop value to a full class string, such as { primary: 'bg-blue-500', danger: 'bg-red-500' }[variant], or use clsx for conditions.
- After: Because Tailwind finds classes by scanning your source as text. With className={`bg-${color}-500`}, the full class bg-red-500 never appears, so no CSS is generated. Write complete class names, for example in an object: { primary: 'bg-blue-500', danger: 'bg-red-500' }[variant].

**How do you style hover, focus and other states in Tailwind?**

- Before: Prefix the utility with a variant: hover:bg-blue-600, focus:ring-2, disabled:opacity-50, active:scale-95, placeholder:text-gray-400. Variants can stack with breakpoints and each other, like md:hover:underline. For dark mode use dark:, and for styling based on a parent's state use group and group-hover:. This replaces hand-written pseudo-class CSS.
- After: Prefix the utility with a variant: hover:bg-blue-600, focus:ring-2, disabled:opacity-50. Variants can stack with breakpoints, like md:hover:underline. For dark mode use dark:. This replaces hand-written pseudo-class CSS.

**How do Tailwind's spacing and sizing utilities work?**

- Before: They use a scale based on a spacing unit: p-4 is padding of 1rem by default, with variants for sides, such as pt-2, px-4 (left and right) and py-2 (top and bottom). Margin works the same with m-. Between children, use gap-* on flex or grid containers, or space-x-* and space-y-* on the parent. Divide lines between children come from divide-y.
- After: They use a spacing scale: p-4 is 1rem of padding by default, with variants for sides like pt-2 and px-4. Margin works the same with m-. Between children, use gap-* on flex or grid containers.

**What are Tailwind's border-x and border-y utilities, and how do you center things?**

- Before: border-x sets the left and right borders, and border-y sets the top and bottom, not the other way around. To center a block horizontally use mx-auto with a set width, since margin auto splits free space. There's no p-auto, because padding can't be auto. To center content in a flex container use flex with justify-center and items-center, and in a grid use place-items-center.
- After: border-x sets the left and right borders, and border-y sets the top and bottom. To center a block horizontally use mx-auto with a set width. To center content in a flex container use flex with justify-center and items-center.

**How do you build flex and grid layouts in Tailwind?**

- Before: Add flex to the container and control it with flex-row or flex-col, justify-* for the main axis and items-* for the cross axis, plus gap-*. For grids, use grid with grid-cols-3 and grid-rows-*, plus gap-*, and col-span-* or row-span-* on children. Use h-screen or min-h-screen for full viewport height.
- After: Add flex to the container and control it with flex-row or flex-col, justify-* for the main axis, items-* for the cross axis and gap-*. For grids, use grid with grid-cols-3 and gap-*, and col-span-* on children.

**What are arbitrary values in Tailwind?**

- Before: Square brackets let you use a one-off value that isn't in the scale: w-[320px], text-[20px], bg-[#1a2b3c], grid-cols-[200px_1fr]. They're useful for exact designs, but if you use the same value repeatedly, define it in your theme so it's a named token. In v4 you define theme values in CSS with an @theme block, and in v3 under theme.extend in tailwind.config.js.
- After: Square brackets let you use a one-off value that isn't in the scale: w-[320px], bg-[#1a2b3c]. They suit exact designs, but if you repeat the same value, define it in your theme as a named token instead.

**How do you reuse Tailwind styles?**

- Before: The recommended way is to extract a React component, such as a Button that takes props like variant and disabled and maps them to class strings, so the classes live in one place. You can also use @apply in CSS to compose utilities into a class, but the Tailwind docs recommend it only sparingly, because it brings back naming and hides the utilities. Components keep the benefits.
- After: The recommended way is to extract a React component, like a Button that takes a variant prop and maps it to class strings, so the classes live in one place. @apply in CSS also works, but Tailwind recommends it only sparingly.

**How do you format Tailwind classes consistently in a team?**

- Before: Use the official prettier-plugin-tailwindcss, which sorts class names into the recommended order automatically on save, so class lists look the same everywhere and diffs stay clean. Use clsx or a similar helper to combine conditional classes. Editor extensions provide autocomplete and show the CSS behind each class.
- After: Use the official prettier-plugin-tailwindcss, which sorts class names into a consistent order on save. Use clsx to combine conditional classes. Editor extensions give autocomplete.

## Advanced React Patterns (12-advanced-react-patterns.md)

**What is the render props pattern, and when would you use it?**

- Before: A component receives a function as a prop, often called render or passed as children, and calls it to decide what to render, passing its own data to it. <DataList items={items} render={item => <Row item={item} />} />. It's an example of inversion of control: the caller decides how things look while the component handles the logic. Use it when plain children aren't enough because the component needs to give data back.
- After: A component receives a function as a prop and calls it to decide what to render, passing its own data to it: <DataList items={items} render={item => <Row item={item} />} />. The component handles the logic and the caller decides how things look. Use it when plain children aren't enough.

**Why are render props less common today?**

- Before: Hooks solved the main problem render props were used for, which is sharing stateful logic between components. A custom hook is simpler: no nesting, no wrapper elements and easier to read. Render props are still used when a component needs to give the caller control over how each item renders, such as in lists, tables and virtualized lists.
- After: Hooks solved the main problem render props were used for, sharing stateful logic. A custom hook is simpler, with no nesting. Render props are still used when the caller needs control over how each item renders, as in lists and tables.

**What is a higher-order component?**

- Before: A higher-order component, or HOC, is a function that takes a component and returns a new component with extra behavior or props: const EnhancedList = withLoading(List). By convention the name starts with with, like withAuth. HOCs were the main way to reuse logic with class components. Hooks replaced most uses, but you'll still meet them in older code and libraries, for example connect in Redux.
- After: A higher-order component, or HOC, is a function that takes a component and returns a new one with extra behavior: const EnhancedList = withLoading(List). It was the main way to reuse logic with class components. Hooks replaced most uses, but you still see HOCs in older code.

**What is the compound component pattern?**

- Before: Compound components are a set of components that work together and share implicit state, like HTML's select and option. A parent such as Menu owns the state and provides it through Context, and children such as Menu.Toggle, Menu.List and Menu.Item read it. The user composes them in JSX and the parts stay connected. It avoids prop explosion, where one component needs dozens of props, and gives flexible, readable APIs.
- After: Compound components are a set of components that work together and share state, like HTML's select and option. A parent such as Menu owns the state and shares it through Context, and children like Menu.Item read it. The user composes them in JSX, which avoids a component with dozens of props.

**How do you implement a compound component?**

- Before: Create a context in the parent file, make the parent a component that holds the state and wraps its children in the Provider, and write each child as a separate component that calls useContext to read state and handlers. Attach the children as properties of the parent, Menu.Toggle = Toggle, so users write <Menu><Menu.Toggle />...</Menu>. Guard the custom hook so it throws if used outside the provider.
- After: Create a context, make the parent hold the state and wrap its children in the provider, and write each child to read the context with useContext. Attach the children to the parent, Menu.Toggle = Toggle, so users write <Menu><Menu.Toggle /></Menu>.

**What is a React Portal, and when do you use one?**

- Before: A portal renders a component's output into a different DOM node outside its parent's DOM hierarchy, with createPortal(children, domNode) from react-dom. The component still behaves as part of the React tree, so context and events bubble through it as usual. Use it for modals, tooltips and dropdowns that must escape a parent's overflow: hidden, z-index or positioning, typically rendering into document.body.
- After: A portal renders a component's output into a different DOM node, using createPortal(children, domNode). It still behaves as part of the React tree, so context and events work as usual. Use it for modals and tooltips that must escape a parent's overflow: hidden or z-index, typically rendering into document.body.

**How would you build a reusable modal?**

- Before: Use the compound pattern: a Modal parent holds which window is open in state and provides it through context, with Modal.Open (a button that opens a named window) and Modal.Window (renders through a portal when its name matches the open one). Close it from a close button, the Escape key and clicks outside. Putting the open state inside the component means the parent doesn't have to manage it.
- After: Use the compound pattern: a Modal parent keeps the open state and shares it through context, with Modal.Open to open it and Modal.Window to render the content through a portal. Close it with a close button, the Escape key and clicks outside.

**How do you detect a click outside a component?**

- Before: Attach a click listener to the document in an effect, and in the handler check whether the event target is inside the element: if (ref.current && !ref.current.contains(e.target)) close(). Return a function that removes the listener. You can listen in the capture phase so a child calling stopPropagation doesn't hide the click. Package it as a custom hook, useOutsideClick(handler), that returns the ref.
- After: Attach a click listener to the document in an effect, and check whether the click was inside the element: if (ref.current && !ref.current.contains(e.target)) close(). Remove the listener in the cleanup. Package it as a custom hook, useOutsideClick.

**What does cloneElement do, and why is it discouraged?**

- Before: cloneElement(element, props) creates a copy of a React element with extra or overridden props, such as adding an onClick to a child you were given. It's fragile, because it breaks if the child is wrapped in another component, and it hides where props come from. React's docs list it as a legacy API. Prefer render props, context or compound components to inject behavior into children.
- After: cloneElement(element, props) copies a React element with extra or overridden props. It's discouraged because it's fragile, breaking if the child is wrapped, and it hides where props come from. Prefer render props, context or compound components.

**How do you position a dropdown or context menu next to a button?**

- Before: On click, call getBoundingClientRect() on the clicked element to get its position and size in the viewport, store the coordinates in state, and render the menu with position: fixed using those values, usually through a portal. Recalculate on resize or scroll, and close the menu on outside click. For production use, libraries like Floating UI handle collisions and flipping for you.
- After: On click, call getBoundingClientRect() on the clicked element to get its position, store the coordinates in state, and render the menu with position: fixed using them, usually through a portal. Close it on outside click. Libraries like Floating UI handle edge cases for you.

**What is an error boundary?**

- Before: An error boundary is a component that catches errors thrown while rendering its children, in lifecycle methods and constructors, and shows a fallback UI instead of crashing the whole app. It must still be a class component, even in React 19, with static getDerivedStateFromError and componentDidCatch. Most people use the react-error-boundary package, which wraps that for you. It doesn't catch errors in event handlers, async code or the boundary itself.
- After: An error boundary is a component that catches errors thrown while rendering its children and shows a fallback UI instead of crashing the whole app. It must still be a class component, so most people use the react-error-boundary package. It doesn't catch errors in event handlers or async code.

**What is code splitting, and how do React.lazy and Suspense do it?**

- Before: Code splitting breaks the bundle into chunks that load on demand, so the first page downloads less JavaScript. In React, const Settings = lazy(() => import('./Settings')) creates a component that loads its code on first render, and <Suspense fallback={<Spinner />}> shows the fallback while it loads. It's commonly applied per route, so users download only the code for the page they visit. Suspense also works with data fetching in frameworks.
- After: Code splitting breaks the bundle into chunks that load on demand, so the first page downloads less JavaScript. const Settings = lazy(() => import('./Settings')) loads a component's code when first rendered, and <Suspense fallback={<Spinner />}> shows a fallback meanwhile. It's commonly done per route.

**How do you share non-stateful logic between components?**

- Before: Use normal JavaScript functions: put the logic in a utility module and import it where it's needed, such as formatting, validation or calculations. It doesn't need to be a hook or component unless it uses state, effects or other hooks. Pick the lightest tool: a function for plain logic, a hook for stateful logic, and a component for shared UI.
- After: Use normal JavaScript functions: put the logic in a utility module and import it, for things like formatting or validation. It only needs to be a hook if it uses state or other hooks. Use a function for plain logic, a hook for stateful logic, and a component for shared UI.

## React Scenarios: State, Events and Forms (13-react-scenarios-state-events-and-forms.md)

**A form stores firstName, lastName and fullName in state. How would you simplify it?**

- Before: fullName is derived state, so it shouldn't be state at all. Storing it means you must keep three values in sync, which causes bugs and extra renders. Keep only firstName and lastName in state and calculate the rest during render: const fullName = `${firstName} ${lastName}`; Anything you can compute from existing state or props should be computed, not stored.
- After: fullName is derived state, so it shouldn't be state at all. Storing it means keeping three values in sync, which causes bugs. Keep only firstName and lastName and calculate it during render: const fullName = `${firstName} ${lastName}`;

**A text input won't accept typing after you add value={name}. Why, and how do you fix it?**

- Before: The input is now controlled: React forces it to show whatever value says, and without an onChange that updates the state, the value never changes, so typing seems ignored. React also warns that you provided a value without onChange. Add the handler: <input value={name} onChange={e => setName(e.target.value)} />. If you don't need React to own the value, drop value and use defaultValue, which makes it uncontrolled.
- After: The input is now controlled: React forces it to show value, and without an onChange that updates state, typing seems ignored. Add the handler: <input value={name} onChange={e => setName(e.target.value)} />. Or use defaultValue if you don't need React to own the value.

**How would you handle several text fields without writing a separate change handler for each one?**

- Before: Give each input a name that matches its key in a state object, and use one handler with a computed key: const [form, setForm] = useState({ firstName: '', email: '' }); function handleChange(e) { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); }. Then each input is <input name="email" value={form.email} onChange={handleChange} />. The functional update keeps the other fields intact.
- After: Give each input a name matching its key in a state object, and use one handler with a computed key: function handleChange(e) { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); }. Each input is then <input name="email" value={form.email} onChange={handleChange} />.

**A checkbox always saves the string "on" instead of true or false. What should change?**

- Before: A checkbox has no meaningful value property: its value attribute defaults to the string "on", and that's what e.target.value returns. Checkboxes use the checked property instead. Bind checked={form.agree} and read e.target.checked in the handler. In the shared handler for many fields, branch on the type: setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value })).
- After: A checkbox uses the checked property, not value, which defaults to the string "on". Bind checked={form.agree} and read e.target.checked in the handler.

**Clicking a delete button inside a clickable card also opens the card. How would you fix it?**

- Before: The click event bubbles from the button up to the card's onClick handler, so both run. Stop it in the button's handler with e.stopPropagation(): <button onClick={e => { e.stopPropagation(); onDelete(id); }}>Delete</button>. Use it sparingly, since it can hide the click from other listeners. If the button is inside a form or link, you may also need e.preventDefault() for the default action.
- After: The click event bubbles from the button up to the card's onClick, so both run. Stop it in the button's handler: <button onClick={e => { e.stopPropagation(); onDelete(id); }}>Delete</button>.

**A search input and a filtered list are sibling components. Where should the query state live?**

- Before: In their closest common parent, because siblings can't share state directly. This is lifting state up. The parent holds the query, passes query and an onChange handler to the input, and computes the filtered results during render, which it passes to the list as props. Don't store the filtered list in state as well, since it's derived from the list and the query.
- After: In their closest common parent, because siblings can't share state directly. This is lifting state up. The parent holds the query, passes it and an onChange handler to the input, and computes the filtered list during render for the list component.

**An input loses focus after every keystroke. What are the likely causes?**

- Before: Something makes React treat the input as a new element each render, so it unmounts and recreates it. The usual causes are a component defined inside another component, which creates a new component type on every render, and a key that changes every render, such as Math.random(). Move the component to the top level of the module and use a stable key. Defining it outside also keeps its state between renders.
- After: Something makes React treat the input as a new element each render, so it unmounts and recreates it. The usual causes are a component defined inside another component, and a key that changes every render, like Math.random(). Move the component to the top level and use a stable key.

**How would you add client-side validation to a registration form without showing errors too early?**

- Before: Show a field's error only after the user has finished with it: when it loses focus (onBlur), or after the first submit attempt. Track that with a touched object, and show the error only if touched.email && errors.email. After an error is shown, re-validate on every change so it disappears as soon as the value is fixed. Compute errors from the current values during render instead of storing them. Always validate again on the server, since client checks can be bypassed.
- After: Show a field's error only after the user has finished with it: on blur, or after the first submit attempt. Track that with a touched object, and show the error only if touched.email && errors.email. Compute errors from the current values during render, and always validate again on the server.

**How would you prevent duplicate submissions while an async form request is running?**

- Before: Track a submitting state. In the submit handler, return early if it's already true, set it to true before the request, and set it back to false in a finally block so it resets on success and failure. Disable the submit button while it's true: <button disabled={submitting}>. Repeated clicks or Enter presses are then ignored. For payments, also make the server idempotent, since the client guard alone can't stop retries.
- After: Track a submitting state. In the submit handler, return early if it's true, set it to true before the request, and back to false in a finally block. Disable the button too: <button disabled={submitting}>.

**When should a form be reset after submission, and how would you implement it?**

- Before: Reset only after a successful submission. On failure, keep the input and show the error so users don't lose what they typed. For a controlled form, set the state back to its initial values: setForm(initialValues). For an uncontrolled form, call e.target.reset(). Changing the form component's key also resets everything inside it, because React remounts it with fresh state.
- After: Reset only after a successful submission. On failure, keep the input so users don't lose what they typed. For a controlled form, set the state back to its initial values: setForm(initialValues). For an uncontrolled form, call e.target.reset().

**How would you build a file input that shows the selected file name and enforces a size limit?**

- Before: File inputs are uncontrolled, so read the file from the change event: function handleFile(e) { const f = e.target.files[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) { setError('Max 5MB'); setFile(null); e.target.value = ''; return; } setError(''); setFile(f); }. Render <input type="file" onChange={handleFile} />, then {file && <p>{file.name}</p>} and {error && <p role="alert">{error}</p>}. Enforce the limit on the server too.
- After: File inputs are uncontrolled, so read the file from the change event: const f = e.target.files[0]; if (f.size > 5 * 1024 * 1024) { setError('Max 5MB'); return; } setFile(f). Then show {file && <p>{file.name}</p>}. Enforce the limit on the server too.

**How would you implement dark mode in a React application?**

- Before: Define the colors as CSS variables for each theme, and switch themes by setting a data-theme attribute or class on the html element. Keep the choice in state, save it to localStorage, and default to the user's prefers-color-scheme. Share the toggle through Context if many components need it. To avoid a flash of the wrong theme on load, set the attribute from a small inline script before React renders. In Tailwind, use the dark: variant.
- After: Define the colors as CSS variables for each theme and switch themes with a data-theme attribute on the html element. Keep the choice in state, save it to localStorage, and default to the user's prefers-color-scheme. Share the toggle through Context if many components need it.

## React Scenarios: Effects, Data Fetching and Performance (14-react-scenarios-effects-data-and-performance.md)

**How would you fetch a list of posts when a component first mounts?**

- Before: Use an effect with an empty dependency array, define an async function inside it, and guard against stale updates: useEffect(() => { let ignore = false; async function load() { try { const res = await fetch('/api/posts'); if (!res.ok) throw new Error(`HTTP ${res.status}`); const data = await res.json(); if (!ignore) setPosts(data); } catch (err) { if (!ignore) setError(err); } } load(); return () => { ignore = true; }; }, []). The cleanup sets ignore, so a late response is discarded.
- After: Use an effect with an empty dependency array and an async function inside it: useEffect(() => { async function load() { try { const res = await fetch('/api/posts'); if (!res.ok) throw new Error(res.status); setPosts(await res.json()); } catch (err) { setError(err); } } load(); }, []). Add an ignore flag set in the cleanup if a late response could overwrite newer data.

**A fetch call returns a 404 response, but the catch block doesn't run. How would you fix it?**

- Before: This is expected: fetch only rejects on network failures, so HTTP errors like 404 and 500 resolve normally and your code carries on with an error response. Check the status yourself and throw: if (!res.ok) throw new Error(`HTTP ${res.status}`). Throwing inside the async function or a then callback rejects the promise, so catch runs. Check res.status === 404 first if you want a dedicated not found state.
- After: This is expected: fetch only rejects on network failures, so HTTP errors like 404 and 500 resolve normally. Check the status yourself and throw: if (!res.ok) throw new Error(`HTTP ${res.status}`). Then the catch block runs.

**How would you implement loading, error, empty and success states for a user list?**

- Before: Handle each state explicitly, and check them in order: loading, error, empty, then success. if (loading) return <Skeleton />; if (error) return <ErrorMessage error={error} onRetry={refetch} />; if (users.length === 0) return <p>No users yet.</p>; return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>. Set loading to true before the request and false in a finally block. Check the error before the empty case, so a failed request isn't shown as no users.
- After: Handle each state explicitly, in order: if (loading) return <Skeleton />; if (error) return <ErrorMessage />; if (users.length === 0) return <p>No users yet.</p>; return <ul>...</ul>. Check error before empty, so a failed request isn't shown as no users.

**When would you use a loading skeleton instead of a spinner?**

- Before: Use a skeleton for content-heavy pages and lists where you know the final layout: it mimics the content's shape, makes the wait feel shorter and reduces layout shift when the data arrives. Use a spinner for short, unpredictable waits, or for actions like a button submit, where the layout isn't known or nothing is being replaced. Show neither for very fast requests, to avoid a flash.
- After: Use a skeleton for content-heavy pages and lists where you know the final layout. It makes the wait feel shorter and reduces layout shift. Use a spinner for short, unpredictable waits or button actions.

**A profile should reload whenever userId changes, but if the user switches quickly the slower first response overwrites the second. How would you fix it?**

- Before: This is a race condition: responses can arrive out of order, and the old one calls setUser last. Put userId in the dependency array so the effect re-runs, and cancel the previous request in the cleanup: useEffect(() => { const controller = new AbortController(); fetch(`/api/users/${userId}`, { signal: controller.signal }).then(r => r.json()).then(setUser).catch(err => { if (err.name !== 'AbortError') setError(err); }); return () => controller.abort(); }, [userId]). An ignore flag works too.
- After: This is a race condition: responses can arrive out of order, and the old one sets state last. Put userId in the dependency array and cancel the previous request in the cleanup: const controller = new AbortController(); fetch(url, { signal: controller.signal }) ... return () => controller.abort(); An ignore flag works too.

**A component unmounts before its fetch finishes. How would you prevent the obsolete request from affecting the UI?**

- Before: Cancel it in the effect's cleanup, which runs on unmount. Create an AbortController inside the effect, pass its signal to fetch, call controller.abort() in the cleanup, and ignore the AbortError in catch. A simpler alternative is an ignore flag set in the cleanup, which stops the late response from setting state, though the request still completes. Cancelling also saves bandwidth.
- After: Cancel it in the effect's cleanup, which runs on unmount. Create an AbortController in the effect, pass its signal to fetch, call controller.abort() in the cleanup, and ignore the AbortError in catch. A simpler option is an ignore flag.

**A component adds a window resize listener in useEffect. What must its cleanup do?**

- Before: It must call removeEventListener with the same function reference and event name, otherwise the listener stays attached after unmount and a new one stacks up each time the effect re-runs. Define the handler inside the effect so both calls use it: useEffect(() => { function onResize() { setWidth(window.innerWidth); } window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize); }, []). An inline arrow passed to each call would be two different functions.
- After: It must call removeEventListener with the same function and event name, otherwise the listener stays after unmount. Define the handler inside the effect so both calls use it: function onResize() {...} window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize);

**How would you avoid sending an API request on every keystroke in a search field?**

- Before: Debounce the input: wait until the user stops typing for around 300ms, then fetch. Keep the input value in state, derive a debounced value with a useDebounce hook, which sets a timer in an effect and clears it in the cleanup, and run the fetch effect on the debounced value. Also cancel or ignore older requests, so a slow earlier response can't overwrite a newer one.
- After: Debounce the input: wait until the user stops typing for around 300ms, then fetch. Use a useDebounce hook that sets a timer in an effect and clears it in the cleanup, and run the fetch on the debounced value. Also ignore older requests so a slow one can't overwrite a newer one.

**How would you implement an optimistic toggle, such as a like button, that may fail on the server?**

- Before: Update the UI immediately, send the request, and roll back with an error message if it fails: const prev = liked; setLiked(!prev); try { await api.toggleLike(id); } catch { setLiked(prev); showError(); }. The UI feels instant, but you must handle the failure path and out-of-order or double clicks, for example by disabling the button while pending. React 19 has useOptimistic, which shows a temporary value during an async action and reverts it automatically.
- After: Update the UI immediately, send the request, and roll back if it fails: const prev = liked; setLiked(!prev); try { await api.toggleLike(id); } catch { setLiked(prev); }. The UI feels instant, but you must handle failures and double clicks. React 19 has useOptimistic for this.

**A child component re-renders whenever an unrelated parent counter changes. How would you investigate and fix it?**

- Before: This is the default behavior: when a parent re-renders, React re-renders all its children, even if their props are the same. Confirm with the React DevTools Profiler. Then fix it by moving the counter state into its own small component, so the parent doesn't re-render, or by passing the child as children from a higher component, which keeps the same element and lets React skip it. Wrapping the child in React.memo also works if its props are stable.
- After: This is the default behavior: when a parent re-renders, all its children re-render. Confirm with the React DevTools Profiler. Then move the counter state into its own small component, or wrap the child in React.memo if its props are stable.

**How would you investigate a React component that re-renders too frequently?**

- Before: Use the React DevTools Profiler to see what rendered and why, then look for the usual causes: state placed too high in the tree, new object, array or function props created on every render, a context value that changes often, and a parent that re-renders unnecessarily. Fix it by moving state down, splitting components, stabilizing props with useMemo and useCallback, and adding React.memo where the Profiler shows a real cost. Measure again afterwards.
- After: Use the React DevTools Profiler to see what rendered and why. Common causes are state placed too high, new object or function props every render, and a context value that changes often. Fix it by moving state down, splitting components, or adding React.memo where the Profiler shows a real cost.

**Your API call works locally but fails in production. What do you check first?**

- Before: Start with what the browser actually did, then work outward. Open the Network tab and check the real request URL, status and error. Check the API base URL: is it still localhost, or is the environment variable missing in production? In Vite, variables need the VITE_ prefix and are inlined at build time, so they must be set when you build. Then check CORS, whether the server allows the production origin, and finally the server logs and deployment status.
- After: Start with what the browser actually did. Check the Network tab for the real request URL and status. Check the API base URL: is it still localhost, or is the environment variable missing in production? In Vite, variables need the VITE_ prefix and are set at build time. Then check CORS and the server logs.

