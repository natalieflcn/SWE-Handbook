# Set: Experience and Projects
Description: Personal answers about your projects, hardest challenge, refactoring story, full-stack experience, education, certifications and favorite languages.

Q: Describe your favorite project on which you've worked.
A: Debí ir a PR is my proudest project. Tourists in Puerto Rico tend to go to the same few spots or stay at their resort, so I built an app where people can follow "explorations": curated itineraries across the whole island, not just San Juan. Local ambassadors can create their own explorations, on top of the 35 I seeded, because who better to spread love about the island than someone who's from there? It's React, Node/Express, and MongoDB, with 38 REST endpoints and JWT auth in httpOnly cookies. The hardest part was image uploads. A submission could mean up to 100 images, too much for my server. So the server signs upload requests, the client uploads directly to Cloudinary, and I only store the URLs. If I rebuilt it, I'd reference locations instead of embedding them in explorations, so each location's images could upload with that location.

Q: What's the most difficult coding challenge you've experienced?
A: Implementing client-side routing in Naty's Pokédex without a routing library. On the Profile page, the user can toggle between their Favorited and Caught Pokemon, and it was a struggle keeping the UI consistent with the URL: there were inconsistencies when the user toggled modes, refreshed the page (the URL stayed the same but rendered the default /caught), moved between sections, or used browser navigation. The important architectural change was to treat the URL as the source of truth for the active Profile view, rather than the toggle's internal JavaScript state. I used the History API to update the URL, parsed the current URL to determine which view to render, and used the popstate event to handle Back and Forward. It taught me how client-side routing actually works under the hood, and gave me a much greater appreciation for tools like React Router, because I understood firsthand the complexity they abstract away.

Q: Describe a time when you improved an existing piece of code. What motivated the change?
A: After learning React, I went back to Naty's Pokédex before starting my next project, because I wanted to finish my SPA properly first. I saw how disorganized the old codebase was and I cringed, which told me how much I'd grown. I reorganized it into models, controllers, and views, since I'd actually misunderstood MVC the first time. While refactoring I found a bug I'd missed the first time around: race conditions while searching for Pokemon. A search ran on every keystroke, so a slow early response could arrive after a newer one and overwrite it or show nothing at all. I fixed it with a debounce, to cut the number of requests, and an AbortController, to cancel stale in-flight requests. The code is easier to navigate, and search results now always match what's typed. Revisiting and refactoring old code is how I found bugs I couldn't see when I wrote it.

Q: What experience do you have working as a full-stack developer?
A: I haven't held a full-stack title yet, but I've built projects, the latest being Debí ir a PR to practice those skills: a React front-end, Express API with 38 endpoints, JWT authentication with httpOnly, sameSite, secure cookies, direct signed uploads to Cloudinary, MongoDB database, and deployments on both Netlify and Render.

Q: How has your experience prepared you for this position?
A: My Bachelor's Degree has instilled in me my programming fundamentals -- to always be ready to adapt, grow, and learn and I am moving forward. Two years working with an offshore dev team taught me how requirements, bug reports, and handoffs work from the other side, so I can also understand project requirements and communicate well in async, remote settings. Combined with the projects I've built out of my own initiative, I've solidified my fundamentals and I am ready to communicate technically and I'll be easy to train.

Q: In what ways has your education prepared you for this role?
A: My CS degree gave me my fundamentals, and I earned it while working full-time, which really taught me resilience. Two years working with an offshore dev team taught me how requirements, bug reports, and handoffs work from the other side. And a year of building projects shows I can apply it. I've also completed Udemy courses in JavaScript, Data Structures & Algorithms, React, Node.js, Express, MongoDB, but the projects are what I'm proudest of.

Q: Do you have any technical certifications?
A: Udemy certificates - JS, Data Structures, and Algorithms, React, Node.js, Express, MongoDB

Q: What's your favorite coding language? Why?
A: JavaScript is my favorite because I can use it on the frontend and backend, and the feedback loop is fast. Java was my first, and I picked up JS during one of my later classes into the degree. I honestly was surprised by how flexible JavaScript is, compared to Java syntax, when I first started, and I'm excited to learn TypeScript in the future because I started off using a typed-language, Java.

Q: Which programming language did you learn first?
A: I learned Java first in school.
