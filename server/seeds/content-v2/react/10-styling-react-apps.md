# Set: Styling React Apps
Description: Inline styles, plain CSS, CSS Modules and global CSS, and CSS-in-JS with styled-components, including how to choose between approaches.

Q: What are the main ways to style React components?
A: Inline styles with the style prop, plain or Sass CSS files imported into components, CSS Modules for locally scoped class names, CSS-in-JS libraries such as styled-components, and utility frameworks such as Tailwind. None is the one right answer. They trade off scoping, performance, tooling and how much CSS you write.

Q: How do you use inline styles in JSX, and what are their limits?
A: The style prop takes an object with camelCase properties, so you write two sets of braces: style={{ backgroundColor: 'red', fontSize: 16 }}. Inline styles can't do :hover, media queries or animations. They're good for dynamic values like a computed width, but not for general styling.

Q: How do you use a regular CSS file in a React component, and what is the downside?
A: Import the file, import './Button.css', and use className on elements, since class is a reserved word in JavaScript. The downside is that plain CSS is global, so two components using the class .title can collide.

Q: What are CSS Modules and how do they prevent naming conflicts?
A: A CSS Module is a file named Component.module.css whose class names are local to it. The build tool gives each class a unique name, so .title in two modules never clash. You use it with import styles from './Card.module.css' and className={styles.title}.

Q: Where do you write global CSS, like body fonts or a reset, when using CSS Modules?
A: Put it in a normal global stylesheet such as index.css and import it once in main.jsx. Resets, CSS variables and base styles like body and h1 live there. Inside a CSS Module, a :global block opts selectors out of scoping.

Q: What is the best way to scope styles to one component?
A: There's no single best way. CSS Modules give scoped class names with no runtime cost and are a safe default. styled-components scope styles too but add a runtime. Tailwind avoids the problem with utility classes. Pick what suits the team and stay consistent.

Q: What is styled-components, and how do you create a styled component?
A: styled-components is a CSS-in-JS library that lets you write CSS in template literals: const Button = styled.button`padding: 8px; color: white;`. That creates a React component with scoped, generated class names. You use it like any component: <Button onClick={...}>.

Q: How do you make a styled component's styles depend on props?
A: Interpolate a function that receives the props: background: ${props => props.$primary ? 'blue' : 'gray'}. The $ prefix, like $primary, keeps the prop from being passed to the DOM element. That's how you build variants like size or color.

Q: How do you write hover states and nested selectors in styled-components?
A: Use & to refer to the component's own class, like in Sass: &:hover { background: red; } or & > span { margin: 0 }. You can also write media queries inside the template. Everything is scoped to that component.

Q: What do the as prop and styled(Component) do?
A: The as prop renders the same styles with a different element: <Button as="a" href="/home">. styled(Component) wraps an existing component and adds styles, but that component must apply the className prop to its root element.

Q: How do you apply global styles and themes with styled-components?
A: Define global CSS with createGlobalStyle and render it once near the root. For themes, wrap the app in ThemeProvider with a theme object and read it through props.theme. For simple apps, CSS variables in a global stylesheet are often easier.

Q: What are the trade-offs of CSS-in-JS like styled-components?
A: Pros: styles scoped automatically, colocated with the component, dynamic styling from props and no dead CSS. Cons: runtime cost since styles are generated and injected while rendering, more complexity with server rendering and React Server Components, and larger bundles.

Q: Where do you keep a styled component, in the same file or a separate one?
A: If only one component uses it, keep it in the same file, near the component. If several share it, move it to its own file and export it. Name styled components clearly, like StyledButton, to tell them apart from the components that wrap them.
