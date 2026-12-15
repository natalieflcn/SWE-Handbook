# Set: The DOM
Description: What the DOM is and how to select, create, insert, change and remove elements, work with classes, styles and attributes, traverse the tree, and store data in the browser.

Q: What is the DOM?
A: The Document Object Model is the browser's tree-shaped representation of an HTML page, with a node for every element and piece of text. JavaScript uses it to read and change the page. It's provided by the browser, not the JavaScript language, which is why Node.js has no document.

Q: What types of nodes are in the DOM, and how are they related?
A: The main node types are Document (the root), Element, Text and Comment. They form a hierarchy: a button element inherits from HTMLElement, then Element, then Node. That's why every element gets methods like querySelector and addEventListener.

Q: What's the difference between querySelector, querySelectorAll and the getElementsBy methods?
A: querySelector returns the first element matching a CSS selector, and querySelectorAll returns all matches. getElementById returns one element by id. querySelector is the most flexible, since it accepts any CSS selector.

Q: What's the difference between a NodeList and an HTMLCollection?
A: An HTMLCollection, from getElementsByClassName, is live: it updates automatically when the DOM changes. The NodeList from querySelectorAll is a static snapshot. Neither is a real array, so use Array.from or spread to get map and filter.

Q: What's the difference between textContent, innerText and innerHTML?
A: textContent gets or sets the plain text of an element. innerText returns only the visible text, taking CSS into account. innerHTML gets or sets HTML markup. Never put user input into innerHTML, since it can run injected scripts (XSS); use textContent instead.

Q: How do you read and set the value of a form input?
A: Use the value property, input.value, not textContent, since form fields keep their current value separately from their text content. For checkboxes and radio buttons, use checked. value is always a string, so convert it with Number() when you need a number.

Q: How do you create elements and add them to the page?
A: Create one with document.createElement('div'), set its content and classes, then insert it. append adds it as the last child and prepend as the first, while before and after insert it as a sibling. Inserting an element that's already on the page moves it.

Q: What is insertAdjacentHTML, and what are its positions?
A: el.insertAdjacentHTML(position, html) parses an HTML string and inserts it relative to an element, without replacing existing content like innerHTML does. The positions are 'beforebegin', 'afterbegin', 'beforeend' and 'afterend'. Escape any user data first to avoid XSS.

Q: How do you render a list of items from data into the DOM efficiently?
A: Build all the markup first and insert it once, rather than inserting each item separately, which causes more layout work. For example, map the data to HTML strings with template literals, join them and use insertAdjacentHTML. Escape user data to avoid XSS.

Q: How do you remove an element from the DOM?
A: Call el.remove(). Removing an element also removes its children. If your code still holds a reference to it in a variable, it stays in memory.

Q: How do you add, remove and toggle CSS classes?
A: Use classList: add('active'), remove('active'), toggle('active') and contains('active'), which returns a boolean. Avoid setting className directly, since it replaces every class on the element. Toggling classes is usually cleaner than setting inline styles from JavaScript.

Q: How do you read and change an element's styles?
A: el.style.backgroundColor = 'red' sets an inline style, using camelCase names. But el.style only reads inline styles, not those from stylesheets. To read the style the browser actually applies, use getComputedStyle(el).

Q: What are CSS custom properties, and how do you change them from JavaScript?
A: CSS custom properties, or CSS variables, are values defined once, usually on :root, like --color-primary: #5ec576;, and reused with var(--color-primary). JavaScript can change them at runtime: document.documentElement.style.setProperty('--color-primary', 'orangered'). It's a common way to implement themes.

Q: How do you work with attributes?
A: getAttribute('name') reads an attribute, setAttribute('name', 'value') sets one, removeAttribute removes it and hasAttribute checks for it. Standard attributes like id and src are also available as properties, but img.src returns the full URL while getAttribute('src') returns what's written in the HTML.

Q: What are data attributes?
A: Data attributes are custom attributes starting with data-, like data-user-id="42", for storing extra information on HTML elements. JavaScript reads them through dataset, in camelCase: el.dataset.userId. Values are always strings.

Q: How do you move around the DOM tree from an element?
A: Going down, children gives the child elements. Going up, parentElement gives the parent and closest(selector) finds the nearest matching ancestor. Sideways, previousElementSibling and nextElementSibling give the neighbors.

Q: What does closest do, and why is it useful?
A: el.closest(selector) searches upward, starting with the element itself, and returns the first element that matches the selector, or null. It's essential for event delegation: when a click lands on an icon inside a button, e.target.closest('.btn') finds the button.

Q: How do you scroll to an element smoothly?
A: el.scrollIntoView({ behavior: 'smooth' }) is the simplest way. Setting scroll-behavior: smooth on the html element in CSS also makes anchor links scroll smoothly without any JavaScript.

Q: What is application state, and why keep it separate from the DOM?
A: State is all the data an app needs about its current situation, like the logged-in user or the items in a cart. Keep it in JavaScript and render the DOM from it, so there's one source of truth. Reading values back from the DOM leads to bugs. This is the core idea behind React.

Q: What is localStorage, and what are its limitations?
A: localStorage stores key-value pairs in the browser that persist across reloads, using setItem and getItem. It only stores strings, so use JSON.stringify and JSON.parse for objects. It holds about 5MB, and any script on the page can read it, so never store tokens there.

Q: What's the difference between localStorage, sessionStorage and cookies?
A: localStorage persists until it's cleared. sessionStorage has the same API but is cleared when the tab closes. Cookies are small, are sent to the server with every request, and can be marked HttpOnly so JavaScript can't read them, which makes them safer for session tokens.
