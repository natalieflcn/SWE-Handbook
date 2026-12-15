# html: before and after

25 answers changed, 0 left as they were (not listed).

## HTML, Forms and Accessibility (01-html-fundamentals-forms-and-accessibility.md)

**What does <!DOCTYPE html> do?**

- Before: It tells the browser to render the page in standards mode instead of quirks mode. Without it, browsers fall back to quirks mode, which imitates old browser behavior and can change things like box sizing and layout in confusing ways. It must be the very first line of the document. It doesn't declare a version: in modern HTML it is just the short form that triggers standards mode, and it isn't case-sensitive.
- After: It tells the browser to render the page in standards mode instead of quirks mode, which imitates old browser behavior and can break layouts. It must be the very first line of the document. It doesn't declare a version.

**Which tags do you always put in the head of a page, and what is a meta tag for?**

- Before: A meta tag gives the browser and search engines information about the page and shows nothing itself. I always include <meta charset="UTF-8"> near the top so text decodes correctly, <meta name="viewport" content="width=device-width, initial-scale=1"> so mobile layouts work, a <title>, which isn't a meta tag but matters for tabs and search results, and <meta name="description" content="..."> for the search snippet. Open Graph tags like og:title and og:image control link previews when the page is shared. Don't disable zoom in the viewport tag, because that hurts accessibility.
- After: A meta tag gives the browser and search engines information about the page and shows nothing itself. I always include <meta charset="UTF-8">, the viewport meta tag so mobile layouts work, a <title> for tabs and search results, and a meta description for the search snippet.

**What's the difference between <script>, <script async> and <script defer>, and what does type="module" do?**

- Before: A plain <script> stops HTML parsing while it downloads and runs. async downloads in parallel and runs as soon as it finishes, which can be before parsing is done and in any order, so it suits independent scripts like analytics. defer downloads in parallel but runs after parsing finishes, in document order, so it suits app code that needs the DOM. Scripts with type="module" are deferred by default, and adding async to a module makes it run as soon as it arrives. In modern code I put scripts in the head with defer or type="module".
- After: A plain <script> stops HTML parsing while it downloads and runs. async downloads in parallel and runs as soon as it's ready, in any order, which suits analytics. defer runs after parsing finishes, in order, which suits app code. type="module" scripts are deferred by default.

**What's the difference between <div> and <span>?**

- Before: Both are generic containers with no meaning. A div is block-level and groups sections of the page for layout, and a span is inline and wraps a piece of text so you can style it or hook into it with JavaScript. Reach for them only when no semantic element fits. A div used as a button or a navigation bar loses the meaning and behavior that real elements give you.
- After: Both are generic containers with no meaning. A div is block-level and groups sections for layout, and a span is inline and wraps a piece of text. Use them only when no semantic element fits, because a div used as a button loses the behavior a real button gives you.

**What's the difference between id and class?**

- Before: An id must be unique on the page and identifies one element. It is used for anchor links like #section, for connecting <label for="email"> to an input, and as a JavaScript hook. A class is reusable, and an element can have several, so classes are the main hook for styling. An id also has much higher CSS specificity, which makes it hard to override later, so I style with classes and keep ids for linking and labels.
- After: An id must be unique on the page and identifies one element. It's used for anchor links like #section and for <label for="email">. A class is reusable and an element can have several, so classes are what I use for styling.

**What's the difference between inline, block and inline-block elements?**

- Before: The display value is set by CSS, but every element has a default. Block elements like div, p and h1 start on a new line and fill the available width. Inline elements like span and a flow within text, and they ignore width, height and vertical margins. Their vertical padding is still painted, but it doesn't push the surrounding lines away, so it can overlap them. Inline-block flows like text but accepts width, height and vertical margin and padding. Images are inline by default but accept width and height because they are replaced elements.
- After: Block elements like div and p start on a new line and fill the width. Inline elements like span and a flow within text and ignore width, height and vertical margins. Inline-block flows like text but accepts width, height and margins.

**What is semantic HTML and why does it matter?**

- Before: Semantic HTML means choosing elements that describe their meaning, like header, nav, main, article, section, footer and button, instead of generic div and span. Screen readers use them to announce roles and let users jump between landmarks. Some, like button and a, also bring keyboard behavior for free. It also makes the code easier to read and can help search engines understand the page. A typical page has one main, with header, nav and footer around it.
- After: It means using elements that describe their meaning, like header, nav, main, article, footer and button, instead of generic divs. Screen readers use them to announce roles and let users jump between sections. It also makes the code easier to read and helps search engines.

**How should you use headings, and why only one h1?**

- Before: Headings outline the page, so use them by meaning, not by size. Use one h1 for the page's main topic, then h2 for its sections, h3 for subsections, and never skip levels just to get a smaller font. Screen reader users often navigate by jumping through headings, so a broken outline makes the page hard to use. If a heading looks too big or small, fix it with CSS instead of changing the level.
- After: Headings outline the page, so use them by meaning, not size. Use one h1 for the main topic, then h2 for sections and h3 for subsections, without skipping levels. Screen reader users jump between headings, so a broken outline is hard to use. If it looks too big, fix it with CSS.

**When would you use <button> and when <a>, and why is a div with onClick wrong?**

- Before: Use <a href> to navigate somewhere and <button> to perform an action, like submitting a form, toggling a menu or opening a modal. A div with onClick has no role, can't be focused with Tab, and doesn't respond to Enter or Space, so keyboard and screen reader users can't use it. You'd have to add tabindex, a role and key handlers yourself, and a real button already does all of that. A link also lets users open it in a new tab, which a click handler can't.
- After: Use <a href> to navigate somewhere and <button> to perform an action, like submitting a form or opening a modal. A div with onClick can't be focused with Tab and doesn't respond to Enter or Space, so keyboard users can't use it. A real button gives you all of that for free.

**How do HTML forms submit data without JavaScript?**

- Before: When a form is submitted, the browser collects every field that has a name attribute and sends the name and value pairs to the URL in action, using the method. GET puts the data in the query string, and POST puts it in the request body. Then the browser navigates to the response, which reloads the page. A field without a name isn't sent, which is a common gotcha. In JavaScript apps you handle the submit event, call event.preventDefault() and send the data with fetch instead.
- After: The browser collects every field that has a name attribute and sends the name and value pairs to the URL in action, using the method. GET puts the data in the query string and POST puts it in the request body. Then the page navigates to the response. A field without a name isn't sent, which is a common gotcha.

**How do you validate form input with just HTML?**

- Before: Use built-in attributes: required, type="email" or type="url", minlength, maxlength, min, max and pattern. The browser blocks submission and shows a message when a field is invalid, and you can style it with the :invalid and :user-invalid pseudo-classes. The right type also gives mobile users a better keyboard, and type="password" hides the characters. This is only a convenience, because users can bypass it, so the server must validate everything again.
- After: Use built-in attributes like required, type="email", minlength, maxlength, min, max and pattern. The browser blocks submission and shows a message when a field is invalid. It's only a convenience, because users can bypass it, so the server must validate everything again.

**What makes a form field accessible?**

- Before: It needs a visible label that is programmatically connected to the input. The usual way is <label for="email">Email</label> with <input id="email" type="email">. Wrapping the input inside the label also works without for and id. Placeholders are not labels, because they disappear when you type. Also use the right type and an autocomplete value like autocomplete="email" so browsers and password managers can help. Clicking the label focuses the input, which gives a bigger tap target.
- After: It needs a visible label connected to the input, like <label for="email">Email</label> with <input id="email" type="email">. Wrapping the input inside the label also works. Placeholders are not labels, because they disappear when you type.

**What is the default type of a <button> inside a form?**

- Before: It is submit. A <button> without a type attribute submits the form it's in when clicked, even if you only meant it to open a menu or run some JavaScript, and that causes surprise page reloads. Set type="button" for buttons that shouldn't submit, and type="submit" for the one that should. Outside a form, the type doesn't matter much, but it's good practice to write it anyway.
- After: It is submit. A <button> without a type attribute submits the form when clicked, even if you only meant it to open a menu, which causes surprise page reloads. Set type="button" for buttons that shouldn't submit.

**What does web accessibility mean, and why is it a developer's responsibility?**

- Before: Accessibility means building sites that people with disabilities, such as vision, hearing, motor or cognitive ones, can use. Developers decide it through their markup, CSS and JavaScript, since a page built from clickable divs can't be used with a keyboard or screen reader. It's much cheaper to build it in from the start than to fix it later. Many countries also have laws about it, such as the ADA in the US and the European Accessibility Act, and they usually point to the WCAG guidelines. WCAG 2.2 level AA is the usual target.
- After: It means building sites that people with disabilities, such as vision, hearing, motor or cognitive ones, can use. Developers decide it through their markup, CSS and JavaScript, since a page built from clickable divs can't be used with a keyboard or screen reader. It's much cheaper to build in from the start.

**How would you check that a page is accessible?**

- Before: I'd start with the basics: semantic elements and a logical heading order, a lang attribute on the html tag, labels on every field, alt text on images, and enough color contrast, which is 4.5:1 for normal text at level AA. Then I'd unplug the mouse and use only the keyboard, checking that everything is reachable and the focus outline is visible. Last, I'd try a screen reader and run a tool like Lighthouse or axe, knowing that tools only catch part of the problems.
- After: I'd check the basics: semantic elements, labels, alt text and enough color contrast. Then I'd use only the keyboard and make sure everything is reachable with a visible focus outline. Last, I'd try a screen reader and a tool like Lighthouse or axe, which only catch part of the problems.

**How do you make a page work with only a keyboard?**

- Before: Use native interactive elements, because links, buttons and inputs are focusable and respond to Enter or Space by default. Keep the tab order the same as the visual order, which means following the DOM order and avoiding positive tabindex values. Never remove the focus outline without replacing it with a clear one. For modals, use the native <dialog> element with showModal(), which traps focus inside, closes on Escape and returns focus afterwards. A skip link at the top helps users jump past the navigation.
- After: Use native elements like links, buttons and inputs, because they're focusable and respond to Enter or Space by default. Keep the tab order matching the visual order. Never remove the focus outline without replacing it with a clear one.

**How do screen readers read a web page?**

- Before: They read the browser's accessibility tree, which is built from the DOM and exposes each element's role, name and state. For example, a button element becomes role button, and its name comes from its text. Semantic elements give the right roles automatically. You help by providing accessible names, through labels, alt text, link text or aria-label, and by keeping the DOM order logical, since that's the order they read. Link text like "click here" is poor, because users often hear links out of context.
- After: They read the browser's accessibility tree, which is built from the DOM and gives each element a role, a name and a state. Semantic elements give the right roles automatically. You help by adding labels, alt text and clear link text, and by keeping the DOM order logical.

**How do you write good alt text?**

- Before: Describe the image's purpose, not its appearance, and skip phrases like "image of", because the screen reader already announces it as an image. For a product photo, say what the product is. For an image inside a link, describe where the link goes. For a decorative image, use an empty alt, alt="", so screen readers skip it. Leaving the attribute off entirely is worse, because some readers then read the file name. Alt text is also shown when the image fails to load, and search engines use it.
- After: Describe the image's purpose, not its appearance, and skip "image of", because the screen reader already announces an image. For a decorative image, use an empty alt, alt="", so it's skipped. Leaving the attribute off entirely is worse, because some readers then read the file name.

**What is ARIA, and when would you use it?**

- Before: ARIA is a set of attributes like role, aria-label, aria-expanded and aria-live that add accessibility information when native HTML can't express it. The first rule is to use a native element if one can do the job, because wrong ARIA is worse than none. It doesn't add behavior either, so you still have to handle keyboard events yourself. Typical uses are aria-expanded on a dropdown toggle, aria-label on an icon-only button, and aria-live on a status message that updates without a page reload.
- After: ARIA is a set of attributes like role, aria-label and aria-expanded that add accessibility information when native HTML can't. The first rule is to use a native element if one can do the job, because wrong ARIA is worse than none. A typical use is aria-label on an icon-only button.

**How do you make a modal dialog accessible?**

- Before: The easiest way is the native dialog element opened with showModal(). It moves focus into the dialog, makes the rest of the page inert so keyboard and screen reader users can't wander behind it, and closes on Escape. Give it an accessible name with aria-labelledby pointing to its heading, include a visible close button, and when it closes, return focus to the button that opened it. Building a modal from a div means doing all of that yourself (role="dialog", aria-modal, trapping focus), which is why many teams use a tested component library.
- After: Use the native dialog element opened with showModal(). It moves focus into the dialog, blocks the rest of the page and closes on Escape. Give it a heading for its name and return focus to the button that opened it when it closes.

**How do you announce changes like form errors, toasts or loading states to screen readers?**

- Before: A screen reader only reads what has focus or what the user moves to, so content that changes elsewhere on the page needs a live region. role="status" (or aria-live="polite") announces new text when the user pauses, which suits "Saved" messages or search result counts. role="alert" announces immediately, for urgent errors. The region has to exist in the page before its text changes. For field errors, link the message to the input with aria-describedby and set aria-invalid="true", so the error is read when the field gets focus.
- After: A screen reader only reads what has focus, so changing content elsewhere needs a live region. role="status" (or aria-live="polite") announces new text politely, and role="alert" announces urgent errors immediately. The region must exist in the page before its text changes.

**What accessibility problems do single-page apps have with route changes, and how do you fix them?**

- Before: In a single-page app, clicking a link swaps the content without a page load. A screen reader user hears nothing about the new page, and focus stays on the link, or is lost if that link disappears. Fix it by updating document.title for every route, then moving focus to the new page's main heading (an h1 with tabIndex={-1}, focused in an effect) or announcing the page title in a live region. React Router doesn't do this for you; some frameworks, like Next.js, include a route announcer.
- After: Clicking a link swaps the content without a page load, so a screen reader user hears nothing about the new page and focus stays where it was. Fix it by updating document.title on every route and moving focus to the new page's main heading.

**How do you make an icon-only button accessible?**

- Before: Give it an accessible name, because a screen reader otherwise announces just "button". Use <button aria-label="Close dialog"> or visually hidden text inside the button, and hide the decorative SVG with aria-hidden="true". A tooltip or a title attribute alone isn't reliable. Use a real button element so it works with the keyboard, keep a visible focus style, and make the click target big enough, at least 24 by 24 CSS pixels under WCAG 2.2, and larger is better on touch screens.
- After: Give it an accessible name, because a screen reader otherwise announces just "button". Use <button aria-label="Close dialog"> and hide the decorative SVG with aria-hidden="true". Use a real button so it works with the keyboard.

**A design shows a whole card as clickable. How would you build it accessibly?**

- Before: Put a real link inside the card, usually around the heading, and stretch its clickable area over the whole card with CSS. For example: <article class="card"><h3><a href="/post/1" class="card-link">Post title</a></h3></article> with .card { position: relative } and .card-link::after { content: ""; position: absolute; inset: 0; }. This keeps the card focusable and announced as a link, and it works with middle-click. Wrapping the card in a div with onClick is the wrong approach, because keyboard and screen reader users can't use it.
- After: Put a real link around the card's heading, then stretch its clickable area over the whole card with CSS: .card { position: relative } and .card-link::after { content: ""; position: absolute; inset: 0; }. Keyboard and screen reader users get a normal link, which a div with onClick wouldn't give them.

**How do you stop images from causing layout shift, and how do you lazy-load them?**

- Before: Put width and height attributes on every img. The browser uses them to compute the aspect ratio and reserve space before the file arrives, so the content below doesn't jump when the image loads. CSS like max-width: 100%; height: auto still keeps it responsive. For images below the fold, add loading="lazy" so the browser waits until they're near the viewport. Don't lazy-load the main image at the top of the page, because that delays the largest content shown and hurts load time.
- After: Put width and height attributes on every img, so the browser reserves space before the file arrives and the content below doesn't jump. For images below the fold, add loading="lazy". Don't lazy-load the main image at the top of the page.

