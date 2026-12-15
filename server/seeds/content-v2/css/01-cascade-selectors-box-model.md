# Set: CSS Core: Cascade, Selectors and Box Model
Description: How CSS decides which style wins (cascade, specificity, inheritance), selectors, the box model, custom properties, hiding elements, transitions and basic accessibility habits.

Q: What are the three ways to add CSS to an HTML page, and which do you prefer?
A: An external stylesheet, an internal style element, or an inline style attribute. I prefer an external file, linked with <link rel="stylesheet" href="styles.css">. It keeps styles out of the HTML, gets cached, and one change updates every page.

Q: Explain the CSS box model.
A: Every element is a box made of content, padding, border and margin, from the inside out. By default, width covers only the content, so padding and border make the box bigger. box-sizing: border-box includes them in the width, so most projects set it everywhere.

Q: What is the cascade, and how does the browser resolve competing rules?
A: The cascade is how the browser picks a winner when several rules set the same property. !important wins first, then the more specific selector, and if they tie, the rule written last wins. Inline styles beat normal selectors.

Q: What are the main types of CSS selectors?
A: Selectors choose which elements a rule applies to. The common ones are element (p), class (.card), id (#header), descendant (nav a), child (ul > li), attribute ([type="text"]), pseudo-class (:hover) and pseudo-element (::before). I prefer classes because they are reusable.

Q: What is CSS specificity and how is it calculated?
A: Specificity decides which selector wins when two rules target the same element. Compare IDs first, then classes, attributes and pseudo-classes, then elements. So #nav a beats .menu .link, because one ID beats any number of classes.

Q: A style isn't applying. How do you find out why and fix it?
A: I open DevTools, select the element and read the Styles panel. It shows which rules match and which declarations are crossed out. Usually a more specific selector or a later rule is overriding mine, or there's a typo. I fix the selector instead of reaching for !important.

Q: What is BEM, and why would a team use it?
A: BEM (Block, Element, Modifier) is a class naming convention: block__element--modifier, like card, card__title and card--dark. Every selector is one class, so specificity stays low and names don't collide in a big stylesheet.

Q: What is inheritance in CSS, and which properties inherit?
A: Inheritance means a child takes some property values from its parent. Text properties inherit, like color, font-family and line-height. Box properties like margin, padding and border don't. That's why font-family on body styles the whole page, but a border on a parent doesn't appear on its children.

Q: What's the difference between a pseudo-class and a pseudo-element?
A: A pseudo-class selects an element in a certain state, with one colon, like :hover, :focus or :first-child. A pseudo-element selects a part of an element or adds generated content, with two colons, like ::before or ::after. Those two need the content property to show.

Q: What are CSS custom properties, and how are they different from Sass variables?
A: A custom property is a CSS variable: you declare --brand: #3366ff and read it with var(--brand). Sass variables are replaced at build time, but custom properties live in the browser, so they cascade and can change at runtime. That makes themes and dark mode easy.

Q: What's the difference between display: none, visibility: hidden and opacity: 0?
A: display: none removes the element from layout, so it takes no space. visibility: hidden hides it but keeps its space. opacity: 0 also keeps the space, and the element can still be clicked and focused, so it's good for fades but not for truly hiding something.

Q: What's the difference between a CSS transition and an animation?
A: A transition smoothly changes a property between two values when something triggers it, like :hover, for example transition: background-color 0.2s ease. An animation uses @keyframes for several steps and can run on its own or loop. Animate transform and opacity for smooth performance.

Q: How do you handle users who prefer less motion?
A: Use the prefers-reduced-motion media query, which reflects an operating system setting. Inside @media (prefers-reduced-motion: reduce) you turn off or tone down animations. It matters because big movements can cause dizziness or motion sickness.

Q: Why shouldn't you remove the focus outline, and what's :focus-visible?
A: The outline shows keyboard users where they are, so outline: none without a replacement makes the page hard to use without a mouse. :focus-visible styles focus only when it helps, mainly for keyboard users and not mouse clicks. So I style a clear ring with it.
