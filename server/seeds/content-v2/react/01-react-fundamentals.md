# Set: React Fundamentals
Description: What React is, the declarative component model, SPAs versus server rendering, how a project starts, and the tooling around it today.

Q: What is React, and is it a library or a framework?
A: React is a JavaScript library for building user interfaces out of reusable components. It handles rendering and state, but not routing or data fetching, so you add other libraries. That's why it's called a library, not a framework. Frameworks like Next.js are built on top of it.

Q: What problem does React solve compared with vanilla JavaScript?
A: It keeps the UI in sync with your data. In vanilla JavaScript you find DOM nodes and update them by hand whenever data changes, which gets error-prone. In React you update state and React updates the DOM for you. The same state always produces the same UI.

Q: What does it mean that React is declarative?
A: You describe what the UI should look like for the current state, not the steps to change the DOM. Imperative code says: find this node, set its text. React code says: render a list with these items, and React works out the DOM changes. That makes code easier to read.

Q: What is a React component, and what can it return?
A: A component is a reusable function that takes props and returns a description of some UI, usually JSX. It can hold its own state with hooks. It can return an element, a string, an array or null to render nothing, and its name must start with a capital letter.

Q: What's the difference between a component, a component instance and a React element?
A: A component is the function, the blueprint. An instance is one use of it in the tree, with its own state: two Button elements are two instances. A React element is a plain object that describes what to render, such as the result of <Button />, and it is created again on every render.

Q: What's the difference between a single-page application and server-side rendering?
A: With server-side rendering, the server builds the HTML for each page and the browser loads a new page on each navigation. With a single-page app, the server sends one HTML shell and a JavaScript bundle, and the client swaps views without full reloads. SPAs have a slower first load and weaker SEO by default.

Q: How do you start a new React project today, and what happened to Create React App?
A: Create React App is deprecated. For a client-side app, use a build tool like Vite: run npm create vite@latest and pick the React template. For apps that need routing and server rendering, the React team recommends a framework such as Next.js.

Q: What's different about a Vite React project compared with Create React App?
A: Vite serves source files as native ES modules, so startup and hot reload are fast, while CRA bundled everything with webpack first. The entry file is src/main.jsx, components use .jsx, you start with npm run dev instead of npm start, and index.html sits at the project root.

Q: How does a React app start up in the browser?
A: index.html has an empty root div and a script tag for the entry file. The entry file calls createRoot with that div, then root.render with the App component, usually wrapped in StrictMode. React then renders the whole component tree inside the root.

Q: What does React.StrictMode do?
A: It's a development-only tool that helps you find impure code. It renders components twice and runs effects an extra mount, unmount, mount cycle to expose bugs like side effects in render or missing cleanup. It does nothing in production and renders nothing visible.

Q: What's the difference between the react and react-dom packages?
A: react contains the core: components, hooks and elements. react-dom is the renderer for the browser: it creates the root and applies changes to the DOM. Other renderers, like React Native, plug into the same core, so React isn't tied to the web.

Q: What is Next.js, and what does it add over plain React?
A: Next.js is a React framework. It adds file-based routing, server-side rendering, server components and image optimization. That solves what plain client-rendered React leaves to you, like SEO and first-load speed. For a client-only app such as a dashboard, plain React with Vite is enough.

Q: Can you write React without JSX or a build step?
A: Yes. JSX is just syntax sugar, so you can call React.createElement(type, props, ...children) yourself and load React from a script tag. Nobody does this in real projects, but it shows that JSX is only function calls.

Q: What does ESLint add to a React project, and how is it set up today?
A: ESLint catches mistakes while you type. The key React rules come from eslint-plugin-react-hooks: rules-of-hooks flags hooks called conditionally, and exhaustive-deps flags missing effect dependencies. The Vite React template ships with ESLint already configured.
