# Set: Introduction and Naty's Pokédex
Description: My intro, and deep-dive answers on Naty's Pokédex: the build, bugs, mistakes, the hardest part, data flow, errors, stack and file structure.

Q: Tell me about yourself and your projects.
A: I studied Computer Science at Lehman College while working at non-profits. After graduating I became a program manager, working between stakeholders and an offshore dev team. That reminded me I got my degree to build, so I left and taught myself JavaScript, React, and Node over the next year. I built Naty's Pokédex in vanilla HTML, CSS, and JavaScript, and Debí ir a PR, a full-stack app with React, Express, and MongoDB. Now I want a junior full-stack role where I can combine coding with an understanding of requirements and users.

Q: Walk me through how you created Naty's Pokédex from scratch.
A: I read the PokéAPI docs, saw the data was spread across several endpoints, and designed mockups in Procreate. I built every view in plain HTML and CSS with mock data first, then added real PokéAPI data, URL state and localStorage. Later I refactored to MVC, added debounced search, and saved Google Maps for last so users can log where they caught each Pokémon.

Q: Tell me about a challenging bug in Naty's Pokédex. How did you solve it?
A: My first race condition. The search ran on every keystroke, and when I typed fast, an old slow response could arrive after a newer one and overwrite it. I found it by accident, because at my normal typing speed the searches were inconsistent, and the Network tab showed requests finishing out of order. I fixed it with a debounce and an AbortController to cancel stale requests. Async responses don't arrive in the order you send them.

Q: Tell me about a time you made a mistake or broke something in Naty's Pokédex. What did you learn from it?
A: After learning React and MVC, I refactored Naty's Pokédex and renamed files from uppercase to lowercase, but some imports kept the old names. The Netlify build kept failing for a couple of days until a software engineer friend helped. Git still tracked the original casing, so it didn't match my imports. I cloned the repo fresh, fixed the names and redeployed. Working locally doesn't mean it works in production.

Q: What was the hardest part about Naty's Pokédex?
A: Client-side routing without a library: keeping the URL, history and UI in sync. On the Profile page, the UI drifted from the URL when toggling between Favorited and Caught, on refresh and with Back and Forward. The fix was treating the URL as the source of truth, using the History API and the popstate event. It made me appreciate what React Router does.

Q: What would you improve about Naty's Pokédex?
A: Though it is responsive, it's not accessible so I could definitely make the app more accessible through ARIA labels and such. If I had allocated more time for this project, I'd also implement features to sort Pokemon by type -- in the Search module, Favorites list, and Caught list. That was a feature that was definitely nice-to-have, but not necessary for the MVP.

Q: Show me a piece of code that you're proud of in Naty's Pokédex. Why?
A: I'm proud of the Google Maps API integration, my first time integrating a popular API into a project. I customized it with a retro theme, a marker based on each Pokémon's sprite, and an InfoWindow showing the Pokémon's name, id, types, and location caught. It was my favorite part and what set my Pokédex apart from a standard tutorial.

Q: What's a piece of code that you'd rewrite today in Naty's Pokédex?
A: I would rewrite my Google Maps markers. I'm using the deprecated marker because I followed outdated docs, and I kept it since it gave me the basic functionality I needed. Today I'd use AdvancedMarkerElement instead.

Q: How does data flow in Naty's Pokedex?
A: A keystroke triggers an event listener, searchController fetches from the PokéAPI, and resultsView renders the results. Clicking a result fetches that Pokémon and panelView shows it. Favoriting saves it to localStorage and profileView lists it. Marking it caught takes you to the Map module, where clicking the map reverse-geocodes an address, and logging the entry saves it to localStorage and shows it on the map and in the Caught list.

Q: How did you handle errors, edge cases, or loading states in Naty's Pokedex?
A: A spinning Pokeball shows while data loads. A failed API request shows an error page with the status code, a message and a custom Gastly GIF I made. No search results shows "We could not find that Pokemon! Please try again." A wrong URL shows a 404 with another custom GIF.

Q: Why did you choose your specific tech stack for Naty's Pokedex? Give a reason for each technology used.
A: HTML for structure, CSS for styling, and vanilla JavaScript so I could learn the DOM and fundamentals before a framework. PokéAPI for data. localStorage to persist data across reloads, since it doesn't warrant any auth. Google Maps API for the map and custom markers, and the Reverse Geocoding API for an address from a clicked point.

Q: How did you organize your files in Naty's Pokédex? Why?
A: I reorganized into models, controllers, and views so data logic, flow, and rendering are separate, which made things easier to find and change. Within each, I organized by domain: the search, map and profile modules.
