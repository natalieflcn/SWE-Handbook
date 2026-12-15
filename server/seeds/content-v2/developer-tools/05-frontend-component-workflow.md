# Set: Frontend Component Workflow
Description: Tools and habits for building UI components on a team: developing components in isolation with Storybook, turning a design into a component, and inspecting the DOM and network in DevTools.

Q: What is Storybook, and how does it help frontend teams?
A: Storybook is a tool for building UI components in isolation, outside the app. A story renders a component in one state, like loading, error or disabled, so you can develop each state easily. Teams also use it as living documentation of the component library.

Q: You receive a Figma design for a responsive dashboard card. How would you turn it into a React component?
A: Inspect the design for layout, spacing, colors and states like hover and empty. Identify the reusable pieces and the props they need. Build semantic, accessible HTML first, then style it and make it responsive, mobile-first. Handle edge cases like long text, then compare it to the design.

Q: How do you inspect the DOM and network requests in the browser?
A: Open DevTools by right-clicking an element and choosing Inspect, or with F12. The Elements tab shows the live DOM and CSS, and you can edit both to test changes. The Network tab lists every request with its status, headers, timing and response, which helps debug API calls. The Console tab lets you run JavaScript against the page.
