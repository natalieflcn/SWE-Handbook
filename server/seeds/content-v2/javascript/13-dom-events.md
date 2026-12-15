# Set: DOM Events
Description: How browser events work: listeners, capturing and bubbling, event delegation, Intersection Observer, debouncing, page lifecycle events, and loading scripts with defer and async.

Q: What is an event, and how do you listen for one?
A: An event is a signal that something happened on the page, like a click or a form submit. You listen with el.addEventListener('click', handler), and the handler receives an event object describing what happened. Unlike onclick, you can attach several handlers to the same event.

Q: How do you remove an event listener, and why does it need the same function?
A: Call el.removeEventListener('click', handler) with the same event type and the same function you passed to addEventListener. An inline arrow function can't be removed this way, because writing it again creates a new function. Keep the handler in a variable.

Q: What is event propagation?
A: When an event happens, it travels through the DOM in three phases: capturing goes down from the document to the target, then the target phase, then bubbling goes back up through every ancestor. Listeners run during bubbling by default, so a click on a button also triggers its parents' click listeners.

Q: What's the difference between event bubbling and capturing?
A: Capturing runs from the top of the DOM down to the target, and bubbling runs from the target back up. Listeners respond during bubbling by default. Bubbling is what makes event delegation possible.

Q: What's the difference between e.target and e.currentTarget?
A: e.target is the element where the event originally happened, like an icon inside the button. e.currentTarget is the element whose listener is running, the one you called addEventListener on. They differ when the event bubbles up from a child.

Q: What does stopPropagation do, and when should you use it?
A: e.stopPropagation() stops an event from bubbling up, so listeners on ancestors don't run. Use it sparingly, because it can break other code that relies on bubbling, like event delegation. Checking e.target in the parent's handler is often better.

Q: What does preventDefault do?
A: e.preventDefault() stops the browser's default action for an event, like a form submitting and reloading the page or a link navigating. It doesn't stop propagation. It's standard in submit handlers where JavaScript handles the submission.

Q: What is event delegation?
A: Event delegation attaches one listener to a common parent instead of one on every child. Because events bubble, a click on any child reaches the parent, and you find which child was clicked with e.target.closest('.item'). If that returns null, return early.

Q: Why use event delegation?
A: It's more efficient, since one listener replaces possibly hundreds. More importantly, it handles elements added to the DOM later, because their events still bubble up to the parent. It's the standard approach for lists and dynamically rendered content.

Q: How would you build a tabbed component in plain JavaScript?
A: Give each tab a data attribute pointing to its panel, like data-tab="2". Attach one click listener to the tab container and use e.target.closest('.tab') to find the clicked tab. Remove the active class from all tabs and panels, then add it to the clicked tab and its panel. CSS shows only the active panel.

Q: What are debouncing and throttling?
A: Both limit how often a function runs for frequent events. Debouncing waits until the events stop for a set time, then runs once, which suits search-as-you-type. Throttling runs the function at most once per interval, which suits scroll and resize handlers.

Q: What is the Intersection Observer API?
A: It runs a callback when an element enters or leaves the viewport, without listening to scroll events. You create new IntersectionObserver(callback, options) and call observer.observe(el). The threshold option sets how much of the element must be visible to trigger it.

Q: Why use Intersection Observer instead of the scroll event?
A: The scroll event fires many times per second, and doing calculations on each one can make scrolling janky. Intersection Observer only calls your code when an element crosses the threshold you set. It's used for lazy loading images, revealing sections and infinite scroll.

Q: How do you lazy load images?
A: The simplest way is to add loading="lazy" to the img tag, so the browser waits to load the image until it's near the viewport. For more control, keep the real URL in data-src and use Intersection Observer to copy it into src when the image enters the viewport.

Q: How would you build a sticky navigation bar?
A: The simplest way is CSS position: sticky. If you need to add a class once the user scrolls past a section, observe that section with Intersection Observer. When it stops intersecting, add the sticky class, and remove it when it intersects again. This avoids scroll listeners.

Q: What's the difference between DOMContentLoaded and load?
A: DOMContentLoaded fires when the HTML is parsed and the DOM is built, without waiting for images. load fires when everything, including images and stylesheets, has finished loading. Use DOMContentLoaded to start code that needs the DOM.

Q: What is the beforeunload event used for?
A: beforeunload fires on window just before the user leaves the page. Calling e.preventDefault() makes the browser show a generic "Leave site?" confirmation, which is useful for warning about unsaved changes. Browsers don't let you customize the message.

Q: What's the difference between a regular script, async and defer?
A: A regular script stops HTML parsing while it downloads and runs. async downloads during parsing but runs as soon as it arrives, in any order. defer downloads during parsing and runs after the HTML is parsed, in order. Use defer for app code and async for independent scripts like analytics.
