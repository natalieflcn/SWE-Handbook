# Set: HTML, Forms and Accessibility
Description: Core HTML for junior interviews: the document head and script loading, semantic elements, block and inline behavior, forms, accessibility basics, alt text, ARIA and images.

Q: What does <!DOCTYPE html> do?
A: It tells the browser to render the page in standards mode instead of quirks mode, which imitates old browser behavior and can break layouts. It must be the very first line of the document. It doesn't declare a version.

Q: Which tags do you always put in the head of a page, and what is a meta tag for?
A: A meta tag gives the browser and search engines information about the page and shows nothing itself. I always include <meta charset="UTF-8">, the viewport meta tag so mobile layouts work, a <title> for tabs and search results, and a meta description for the search snippet.

Q: What's the difference between <script>, <script async> and <script defer>, and what does type="module" do?
A: A plain <script> stops HTML parsing while it downloads and runs. async downloads in parallel and runs as soon as it's ready, in any order, which suits analytics. defer runs after parsing finishes, in order, which suits app code. type="module" scripts are deferred by default.

Q: What's the difference between <div> and <span>?
A: Both are generic containers with no meaning. A div is block-level and groups sections for layout, and a span is inline and wraps a piece of text. Use them only when no semantic element fits, because a div used as a button loses the behavior a real button gives you.

Q: What's the difference between id and class?
A: An id must be unique on the page and identifies one element. It's used for anchor links like #section and for <label for="email">. A class is reusable and an element can have several, so classes are what I use for styling.

Q: What's the difference between inline, block and inline-block elements?
A: Block elements like div and p start on a new line and fill the width. Inline elements like span and a flow within text and ignore width, height and vertical margins. Inline-block flows like text but accepts width, height and margins.

Q: What is semantic HTML and why does it matter?
A: It means using elements that describe their meaning, like header, nav, main, article, footer and button, instead of generic divs. Screen readers use them to announce roles and let users jump between sections. It also makes the code easier to read and helps search engines.

Q: How should you use headings, and why only one h1?
A: Headings outline the page, so use them by meaning, not size. Use one h1 for the main topic, then h2 for sections and h3 for subsections, without skipping levels. Screen reader users jump between headings, so a broken outline is hard to use. If it looks too big, fix it with CSS.

Q: When would you use <button> and when <a>, and why is a div with onClick wrong?
A: Use <a href> to navigate somewhere and <button> to perform an action, like submitting a form or opening a modal. A div with onClick can't be focused with Tab and doesn't respond to Enter or Space, so keyboard users can't use it. A real button gives you all of that for free.

Q: How do HTML forms submit data without JavaScript?
A: The browser collects every field that has a name attribute and sends the name and value pairs to the URL in action, using the method. GET puts the data in the query string and POST puts it in the request body. Then the page navigates to the response. A field without a name isn't sent, which is a common gotcha.

Q: How do you validate form input with just HTML?
A: Use built-in attributes like required, type="email", minlength, maxlength, min, max and pattern. The browser blocks submission and shows a message when a field is invalid. It's only a convenience, because users can bypass it, so the server must validate everything again.

Q: What makes a form field accessible?
A: It needs a visible label connected to the input, like <label for="email">Email</label> with <input id="email" type="email">. Wrapping the input inside the label also works. Placeholders are not labels, because they disappear when you type.

Q: What is the default type of a <button> inside a form?
A: It is submit. A <button> without a type attribute submits the form when clicked, even if you only meant it to open a menu, which causes surprise page reloads. Set type="button" for buttons that shouldn't submit.

Q: What does web accessibility mean, and why is it a developer's responsibility?
A: It means building sites that people with disabilities, such as vision, hearing, motor or cognitive ones, can use. Developers decide it through their markup, CSS and JavaScript, since a page built from clickable divs can't be used with a keyboard or screen reader. It's much cheaper to build in from the start.

Q: How would you check that a page is accessible?
A: I'd check the basics: semantic elements, labels, alt text and enough color contrast. Then I'd use only the keyboard and make sure everything is reachable with a visible focus outline. Last, I'd try a screen reader and a tool like Lighthouse or axe, which only catch part of the problems.

Q: How do you make a page work with only a keyboard?
A: Use native elements like links, buttons and inputs, because they're focusable and respond to Enter or Space by default. Keep the tab order matching the visual order. Never remove the focus outline without replacing it with a clear one.

Q: How do screen readers read a web page?
A: They read the browser's accessibility tree, which is built from the DOM and gives each element a role, a name and a state. Semantic elements give the right roles automatically. You help by adding labels, alt text and clear link text, and by keeping the DOM order logical.

Q: How do you write good alt text?
A: Describe the image's purpose, not its appearance, and skip "image of", because the screen reader already announces an image. For a decorative image, use an empty alt, alt="", so it's skipped. Leaving the attribute off entirely is worse, because some readers then read the file name.

Q: What is ARIA, and when would you use it?
A: ARIA is a set of attributes like role, aria-label and aria-expanded that add accessibility information when native HTML can't. The first rule is to use a native element if one can do the job, because wrong ARIA is worse than none. A typical use is aria-label on an icon-only button.

Q: How do you make a modal dialog accessible?
A: Use the native dialog element opened with showModal(). It moves focus into the dialog, blocks the rest of the page and closes on Escape. Give it a heading for its name and return focus to the button that opened it when it closes.

Q: How do you announce changes like form errors, toasts or loading states to screen readers?
A: A screen reader only reads what has focus, so changing content elsewhere needs a live region. role="status" (or aria-live="polite") announces new text politely, and role="alert" announces urgent errors immediately. The region must exist in the page before its text changes.

Q: What accessibility problems do single-page apps have with route changes, and how do you fix them?
A: Clicking a link swaps the content without a page load, so a screen reader user hears nothing about the new page and focus stays where it was. Fix it by updating document.title on every route and moving focus to the new page's main heading.

Q: How do you make an icon-only button accessible?
A: Give it an accessible name, because a screen reader otherwise announces just "button". Use <button aria-label="Close dialog"> and hide the decorative SVG with aria-hidden="true". Use a real button so it works with the keyboard.

Q: A design shows a whole card as clickable. How would you build it accessibly?
A: Put a real link around the card's heading, then stretch its clickable area over the whole card with CSS: .card { position: relative } and .card-link::after { content: ""; position: absolute; inset: 0; }. Keyboard and screen reader users get a normal link, which a div with onClick wouldn't give them.

Q: How do you stop images from causing layout shift, and how do you lazy-load them?
A: Put width and height attributes on every img, so the browser reserves space before the file arrives and the content below doesn't jump. For images below the fold, add loading="lazy". Don't lazy-load the main image at the top of the page.
