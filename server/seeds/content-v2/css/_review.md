# css: before and after

26 answers changed, 0 left as they were (not listed).

## CSS Core: Cascade, Selectors and Box Model (01-cascade-selectors-box-model.md)

**What are the three ways to add CSS to an HTML page, and which do you prefer?**

- Before: You can use an external stylesheet, an internal style element, or an inline style attribute. I prefer an external stylesheet: <link rel="stylesheet" href="styles.css"> in the head. It keeps styles separate from markup, the browser caches the file across pages, and one change updates the whole site. An internal style block in the head is fine for a single page or critical CSS. Inline style attributes are hardest to maintain and override, because they have the highest specificity (apart from !important), so keep them for rare dynamic values.
- After: An external stylesheet, an internal style element, or an inline style attribute. I prefer an external file, linked with <link rel="stylesheet" href="styles.css">. It keeps styles out of the HTML, gets cached, and one change updates every page.

**Explain the CSS box model.**

- Before: Every element is a rectangular box made of content, padding, border and margin, from the inside out. Padding is space inside the border, between the content and the border. Margin is space outside the border that pushes neighbors away, and vertical margins between siblings can collapse into one. By default (content-box), width covers only the content, so padding and border make the element wider than you set. Setting box-sizing: border-box includes padding and border in the width, which is why most projects apply it to everything.
- After: Every element is a box made of content, padding, border and margin, from the inside out. By default, width covers only the content, so padding and border make the box bigger. box-sizing: border-box includes them in the width, so most projects set it everywhere.

**What is the cascade, and how does the browser resolve competing rules?**

- Before: The cascade is the set of rules for choosing a winner when several declarations target the same property on one element. The order is: origin and importance (browser defaults, then author styles, with !important flipping the order), then cascade layers (@layer), then specificity, then source order, where the later rule wins. Inline style attributes beat normal selectors. So a more specific selector beats a later one, and with equal specificity the last one written wins.
- After: The cascade is how the browser picks a winner when several rules set the same property. !important wins first, then the more specific selector, and if they tie, the rule written last wins. Inline styles beat normal selectors.

**What are the main types of CSS selectors?**

- Before: Selectors choose which elements a rule applies to. The common types are element (p), class (.card), id (#header), attribute ([type="text"]), descendant (nav a), child (ul > li), adjacent sibling (h1 + p), grouping (h1, h2), pseudo-class (:hover, :first-child) and pseudo-element (::before). Prefer class selectors for most styling, because they are reusable and keep specificity low.
- After: Selectors choose which elements a rule applies to. The common ones are element (p), class (.card), id (#header), descendant (nav a), child (ul > li), attribute ([type="text"]), pseudo-class (:hover) and pseudo-element (::before). I prefer classes because they are reusable.

**What is CSS specificity and how is it calculated?**

- Before: Specificity decides which selector wins when two rules of equal importance target the same element. Think of it as three counts compared column by column: IDs, then classes, attributes and pseudo-classes, then elements and pseudo-elements. #nav a is (1,0,1) and .menu .link is (0,2,0), so the ID selector wins because one ID beats any number of classes. Inline styles and !important are not part of this count. They are handled earlier in the cascade. The universal selector adds nothing.
- After: Specificity decides which selector wins when two rules target the same element. Compare IDs first, then classes, attributes and pseudo-classes, then elements. So #nav a beats .menu .link, because one ID beats any number of classes.

**A style isn't applying. How do you find out why and fix it?**

- Before: Open DevTools, select the element and read the Styles panel. It shows which rules match, which one wins, and which declarations are crossed out. Usually a more specific selector or a later rule is overriding yours, or the selector doesn't match at all because of a typo. Fix the cause by adjusting the selector or the order, and avoid reaching for !important, which only starts a specificity arms race. Keeping specificity low by styling with single classes prevents most conflicts.
- After: I open DevTools, select the element and read the Styles panel. It shows which rules match and which declarations are crossed out. Usually a more specific selector or a later rule is overriding mine, or there's a typo. I fix the selector instead of reaching for !important.

**What is BEM, and why would a team use it?**

- Before: BEM (Block, Element, Modifier) is a naming convention that gives classes a predictable structure: block__element--modifier, like card, card__title and card--dark. Every selector is one class, so specificity stays flat and styles are easy to override and to find. The name also tells you which component a class belongs to, which avoids collisions in a big global stylesheet. The cost is long class names. CSS Modules and utility classes solve the same problem differently.
- After: BEM (Block, Element, Modifier) is a class naming convention: block__element--modifier, like card, card__title and card--dark. Every selector is one class, so specificity stays low and names don't collide in a big stylesheet.

**What is inheritance in CSS, and which properties inherit?**

- Before: Inheritance means some properties pass from a parent to its children when the child has no value of its own. Text-related properties inherit, such as color, font-family, font-size, line-height and text-align. Box-related ones usually don't, such as margin, padding, border, background and width. That's why setting font-family on body styles the whole page, but a border on a parent doesn't appear on its children. You can force it with inherit, or reset a property with initial or unset.
- After: Inheritance means a child takes some property values from its parent. Text properties inherit, like color, font-family and line-height. Box properties like margin, padding and border don't. That's why font-family on body styles the whole page, but a border on a parent doesn't appear on its children.

**What's the difference between a pseudo-class and a pseudo-element?**

- Before: A pseudo-class selects an element in a particular state, written with one colon: :hover, :focus, :disabled, :checked, :first-child and :nth-child(). A pseudo-element selects a part of an element or inserts generated content, written with two colons: ::before, ::after, ::first-line and ::placeholder. ::before and ::after only show up if you set the content property, even content: ''. They are often used for decoration like icons or overlays without extra HTML.
- After: A pseudo-class selects an element in a certain state, with one colon, like :hover, :focus or :first-child. A pseudo-element selects a part of an element or adds generated content, with two colons, like ::before or ::after. Those two need the content property to show.

**What are CSS custom properties, and how are they different from Sass variables?**

- Before: CSS variables are properly called custom properties. You declare one with a double dash, like --brand: #3366ff, and read it with var(--brand). Unlike Sass variables, which are replaced at build time, custom properties live in the browser. They cascade and inherit, so you can define them on :root for a theme and override them on a single component or inside a media query. You can also change them at runtime, which makes dark mode a matter of swapping a few values.
- After: A custom property is a CSS variable: you declare --brand: #3366ff and read it with var(--brand). Sass variables are replaced at build time, but custom properties live in the browser, so they cascade and can change at runtime. That makes themes and dark mode easy.

**What's the difference between display: none, visibility: hidden and opacity: 0?**

- Before: display: none removes the element from layout entirely, so it takes no space and screen readers skip it. visibility: hidden hides it but keeps its space, and it can't be clicked or focused, and screen readers skip it too. opacity: 0 makes it invisible but it keeps its space, still receives clicks, can still be focused with the keyboard and is still read by screen readers. That makes opacity: 0 fine for fade animations but wrong for truly hiding something.
- After: display: none removes the element from layout, so it takes no space. visibility: hidden hides it but keeps its space. opacity: 0 also keeps the space, and the element can still be clicked and focused, so it's good for fades but not for truly hiding something.

**What's the difference between a CSS transition and an animation?**

- Before: A transition smoothly changes a property from one value to another when something triggers it, such as :hover or a class change. For example transition: background-color 0.2s ease. An animation uses @keyframes to define several steps and can start by itself, loop and run in alternate directions. Use a transition for a simple state change and an animation for anything with multiple steps. For smooth performance, animate transform and opacity rather than width, height or top.
- After: A transition smoothly changes a property between two values when something triggers it, like :hover, for example transition: background-color 0.2s ease. An animation uses @keyframes for several steps and can run on its own or loop. Animate transform and opacity for smooth performance.

**How do you handle users who prefer less motion?**

- Before: Use the prefers-reduced-motion media query, which reflects an operating system setting for people who get dizzy or distracted by movement. Write @media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; } } or, better, tone down only large movements like parallax and sliding while keeping simple fades. This is part of accessibility, since animations can trigger motion sickness for some users. It costs a few lines of CSS.
- After: Use the prefers-reduced-motion media query, which reflects an operating system setting. Inside @media (prefers-reduced-motion: reduce) you turn off or tone down animations. It matters because big movements can cause dizziness or motion sickness.

**Why shouldn't you remove the focus outline, and what's :focus-visible?**

- Before: The outline shows keyboard users where they are on the page, so writing outline: none without a replacement makes the page unusable without a mouse. The :focus-visible pseudo-class applies only when the browser decides a focus indicator is helpful, which means keyboard focus but usually not a mouse click on a button. So you can style a clear ring with button:focus-visible { outline: 2px solid; outline-offset: 2px; } and avoid the ring on mouse clicks. Never leave focusable elements with no visible focus style.
- After: The outline shows keyboard users where they are, so outline: none without a replacement makes the page hard to use without a mouse. :focus-visible styles focus only when it helps, mainly for keyboard users and not mouse clicks. So I style a clear ring with it.

## Positioning, Layout and Responsive Design (02-positioning-layout-responsive.md)

**What's the difference between position relative, absolute, fixed and sticky?**

- Before: relative offsets an element from its normal spot and keeps its original space in the flow. It also becomes the reference point for absolute children. absolute removes the element from the flow and places it relative to its nearest positioned ancestor (any ancestor whose position isn't static), or the initial containing block if there is none. fixed pins it to the viewport so it stays put on scroll. sticky acts like relative until you scroll past a threshold such as top: 0, then sticks within its parent. A common pattern is a position: relative card with an absolute badge in its corner.
- After: relative offsets an element from its normal spot and keeps its space. absolute removes it from the flow and places it relative to its nearest positioned ancestor. fixed pins it to the viewport. sticky acts like relative until you scroll to a threshold, then sticks. A common pattern is an absolute badge inside a relative card.

**What is z-index, and why does z-index: 9999 sometimes not work?**

- Before: z-index controls which overlapping element is drawn on top, but it only works on positioned elements (anything other than static) and on flex or grid items. Elements are also grouped into stacking contexts, and a child's z-index is only compared with siblings inside its own context. A context is created by the root, by position with a z-index value, by position: fixed or sticky, and by opacity below 1, transform, filter or isolation: isolate. So a dropdown with 9999 can still sit under something in a higher context. Check the parents for those triggers.
- After: z-index controls which overlapping element is on top, but it only works on positioned elements and flex or grid items. Elements are grouped into stacking contexts, created by things like transform or opacity below 1, and z-index only compares within one context. So 9999 can still lose to a parent in a higher context.

**How does the overflow property work, and how do you deal with unwanted horizontal scrolling?**

- Before: overflow controls what happens when content is bigger than its box. hidden clips it, scroll always shows scrollbars, and auto shows them only when needed. visible is the default and lets content spill out. For an unwanted horizontal scrollbar on mobile, don't just hide it on body. Find the element that is too wide, usually a fixed width, an image without max-width: 100%, or a long unbroken string, and fix that. overflow-wrap: anywhere helps with long words.
- After: overflow controls what happens when content is bigger than its box: visible spills out, hidden clips, and scroll or auto add scrollbars. For an unwanted horizontal scrollbar, don't just hide it. Find the element that is too wide, like a fixed width or an image without max-width: 100%, and fix that.

**What are the differences between px, em, rem, %, vw and vh?**

- Before: px is a fixed unit. rem is relative to the root font size, so it respects the user's browser font setting, which makes it the best choice for font sizes and spacing. em is relative to the parent's font size when used on font-size, but to the element's own font size on other properties like padding, so nested ems can compound. % depends on the property: width is a percentage of the parent's width, font-size of the parent's font size. vw and vh are 1% of the viewport width and height. On mobile, 100vh can be taller than the visible area because of the browser toolbar, so use dvh or svh.
- After: px is fixed. rem is relative to the root font size, so it respects the user's browser settings and suits font sizes. em is relative to the parent's font size, so nested ems compound. % is relative to the parent. vw and vh are 1% of the viewport width and height.

**How does Flexbox work? Explain the main axis and the cross axis.**

- Before: Flexbox is a one-dimensional layout system. You set display: flex on a container and its children line up along one axis. The main axis follows flex-direction (row by default) and the cross axis is perpendicular. justify-content aligns items along the main axis, align-items aligns them along the cross axis, flex-wrap lets them wrap onto new lines, and gap sets the spacing between items. With flex-direction: column the axes swap, so justify-content then works vertically.
- After: Flexbox is a one-dimensional layout system: you set display: flex on a container and its children line up along one axis. The main axis follows flex-direction (row by default) and the cross axis is perpendicular. justify-content aligns along the main axis and align-items along the cross axis.

**What does flex: 1 mean on a flex item?**

- Before: flex is shorthand for flex-grow, flex-shrink and flex-basis, and flex: 1 means flex: 1 1 0. The item may grow to share the free space, may shrink if there isn't enough, and starts from a basis of zero. So three siblings with flex: 1 get equal widths, and one item with flex: 1 next to fixed-width items fills the rest. A common gotcha is a flex item with long content refusing to shrink, which you fix with min-width: 0.
- After: It lets the item grow to share the free space. Three siblings with flex: 1 get equal widths, and one with flex: 1 next to fixed-width items fills the rest. A common gotcha is a flex item with long content that won't shrink, fixed with min-width: 0.

**What is CSS Grid, and how do you make a responsive card grid with it?**

- Before: Grid is a two-dimensional layout system that controls rows and columns at the same time. You set display: grid on a container, define columns with grid-template-columns, and space items with gap. For a responsive card grid that needs no media queries, use .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }. It fits as many columns as the width allows and stretches them evenly. Grid also supports named areas, which are handy for page layouts.
- After: Grid is a two-dimensional layout system that controls rows and columns together. For a responsive card grid: display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem. It fits as many columns as the width allows, with no media queries.

**What's the difference between Flexbox and Grid, and when do you pick each?**

- Before: Flexbox is one-dimensional: it lays items out in a row or a column and lets the content decide the sizes. Grid is two-dimensional: you define rows and columns and place items into them. I use Flexbox for navbars, button groups and aligning items inside a component. I use Grid for overall page layouts and card grids where rows and columns need to line up. They combine well, such as a grid page layout with flex inside each card.
- After: Flexbox is one-dimensional, a row or a column, and the content decides the sizes. Grid is two-dimensional, with rows and columns you define. I use Flexbox for navbars and aligning items in a component, and Grid for page layouts and card grids. They combine well.

**How do you center an element horizontally and vertically?**

- Before: The shortest way today is Grid: .parent { display: grid; place-items: center; }. The Flexbox version is .parent { display: flex; justify-content: center; align-items: center; }. Either way, the parent needs a height for vertical centering to be visible, such as min-height: 100vh. To center horizontally only, a block with a set width can use margin: 0 auto, and text uses text-align: center.
- After: With Grid: .parent { display: grid; place-items: center; }. With Flexbox: display: flex; justify-content: center; align-items: center. The parent needs a height, like min-height: 100vh, for the vertical centering to show.

**How do you approach building a responsive layout?**

- Before: I design mobile-first: write base styles for small screens, then add media queries at the widths where the content starts to look bad, rather than at specific devices. I use flexible layout tools (Flexbox, Grid, percentages and max-width), relative units like rem, and make images responsive with max-width: 100% and height: auto. The page also needs the viewport meta tag, <meta name="viewport" content="width=device-width, initial-scale=1">, or phones render a zoomed-out desktop layout. Then I test in DevTools device mode and on a real phone.
- After: I go mobile-first: base styles for small screens, then media queries where the content starts to look bad. I use flexible tools like Flexbox, Grid and max-width, plus images with max-width: 100%. The page also needs the viewport meta tag, or phones show a zoomed-out desktop layout.

**How do CSS media queries work, and what does mobile-first mean?**

- Before: A media query applies styles only when a condition is true, most often viewport width, like @media (min-width: 768px) { ... }. Mobile-first means the base styles are for small screens and you layer on min-width queries for larger ones, so phones load the simplest CSS and you override less. Media queries can also check things like prefers-color-scheme and prefers-reduced-motion. Container queries are a newer option that respond to a component's container size instead of the viewport.
- After: A media query applies styles only when a condition is true, usually viewport width, like @media (min-width: 768px) { ... }. Mobile-first means the base styles are for small screens and you add min-width queries for larger ones, so you override less.

**A user reports that the layout breaks on their phone. How do you approach fixing it?**

- Before: First I reproduce it in DevTools device mode, ideally with their screen size, and on a real device if I can. I check that the viewport meta tag exists. Then I look for horizontal overflow, which usually comes from fixed widths, oversized images or long unbroken text, and use the Elements panel to find the element that sticks out. I fix it with flexible sizing or a media query for that breakpoint, instead of hiding the overflow. Finally I retest at several sizes and in other browsers.
- After: I reproduce it in DevTools device mode at their screen size, and check the viewport meta tag exists. Then I look for horizontal overflow, usually from fixed widths, big images or long unbroken text, and fix it with flexible sizing or a media query. Then I retest at several sizes.

