# Set: Positioning, Layout and Responsive Design
Description: Positioning and stacking, overflow, CSS units, Flexbox, Grid, centering, and building and debugging responsive layouts with media queries.

Q: What's the difference between position relative, absolute, fixed and sticky?
A: relative offsets an element from its normal spot and keeps its space. absolute removes it from the flow and places it relative to its nearest positioned ancestor. fixed pins it to the viewport. sticky acts like relative until you scroll to a threshold, then sticks. A common pattern is an absolute badge inside a relative card.

Q: What is z-index, and why does z-index: 9999 sometimes not work?
A: z-index controls which overlapping element is on top, but it only works on positioned elements and flex or grid items. Elements are grouped into stacking contexts, created by things like transform or opacity below 1, and z-index only compares within one context. So 9999 can still lose to a parent in a higher context.

Q: How does the overflow property work, and how do you deal with unwanted horizontal scrolling?
A: overflow controls what happens when content is bigger than its box: visible spills out, hidden clips, and scroll or auto add scrollbars. For an unwanted horizontal scrollbar, don't just hide it. Find the element that is too wide, like a fixed width or an image without max-width: 100%, and fix that.

Q: What are the differences between px, em, rem, %, vw and vh?
A: px is fixed. rem is relative to the root font size, so it respects the user's browser settings and suits font sizes. em is relative to the parent's font size, so nested ems compound. % is relative to the parent. vw and vh are 1% of the viewport width and height.

Q: How does Flexbox work? Explain the main axis and the cross axis.
A: Flexbox is a one-dimensional layout system: you set display: flex on a container and its children line up along one axis. The main axis follows flex-direction (row by default) and the cross axis is perpendicular. justify-content aligns along the main axis and align-items along the cross axis.

Q: What does flex: 1 mean on a flex item?
A: It lets the item grow to share the free space. Three siblings with flex: 1 get equal widths, and one with flex: 1 next to fixed-width items fills the rest. A common gotcha is a flex item with long content that won't shrink, fixed with min-width: 0.

Q: What is CSS Grid, and how do you make a responsive card grid with it?
A: Grid is a two-dimensional layout system that controls rows and columns together. For a responsive card grid: display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem. It fits as many columns as the width allows, with no media queries.

Q: What's the difference between Flexbox and Grid, and when do you pick each?
A: Flexbox is one-dimensional, a row or a column, and the content decides the sizes. Grid is two-dimensional, with rows and columns you define. I use Flexbox for navbars and aligning items in a component, and Grid for page layouts and card grids. They combine well.

Q: How do you center an element horizontally and vertically?
A: With Grid: .parent { display: grid; place-items: center; }. With Flexbox: display: flex; justify-content: center; align-items: center. The parent needs a height, like min-height: 100vh, for the vertical centering to show.

Q: How do you approach building a responsive layout?
A: I go mobile-first: base styles for small screens, then media queries where the content starts to look bad. I use flexible tools like Flexbox, Grid and max-width, plus images with max-width: 100%. The page also needs the viewport meta tag, or phones show a zoomed-out desktop layout.

Q: How do CSS media queries work, and what does mobile-first mean?
A: A media query applies styles only when a condition is true, usually viewport width, like @media (min-width: 768px) { ... }. Mobile-first means the base styles are for small screens and you add min-width queries for larger ones, so you override less.

Q: A user reports that the layout breaks on their phone. How do you approach fixing it?
A: I reproduce it in DevTools device mode at their screen size, and check the viewport meta tag exists. Then I look for horizontal overflow, usually from fixed widths, big images or long unbroken text, and fix it with flexible sizing or a media query. Then I retest at several sizes.
