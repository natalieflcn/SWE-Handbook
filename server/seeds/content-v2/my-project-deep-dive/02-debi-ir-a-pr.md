# Set: Debí ir a PR
Description: Deep-dive answers on Debí ir a PR: the build, bugs and mistakes, data flow, errors, stack, file structure, security, auth, data modeling and working with AI.

Q: Walk me through how you created Debí ir a PR from scratch.
A: Tourists in Puerto Rico tend to visit the same few spots in San Juan, so I built Debí ir a PR to guide people through curated "explorations" across the island. It's a React frontend for explorers, ambassadors and admins, with an Express and MongoDB API of 38 endpoints and JWT auth. Images go straight to Cloudinary through signed uploads, so they never hit my server.

Q: Tell me about a time you made a mistake or broke something in Debí ir a PR. What did you learn from it?
A: I embedded locations inside explorations because a location can't exist without one. That made image uploads and updates heavy, and I should've referenced them instead. Rather than rewrite the schemas, I learned signed direct uploads from the client to Cloudinary. Next time I'll model data around how it's queried and updated, not just how it's owned.

Q: What was the hardest part about Debí ir a PR?
A: Realizing image uploads for my Exploration documents would overwhelm my server. Instead of having the server relay images to Cloudinary, it now just signs uploads that the client sends directly. In the future I'd use parent-referencing instead of embedding Locations in Explorations.

Q: What would you improve about Debí ir a PR?
A: I would make analytics more comprehensive for Ambassadors and Admins, like each explorer's performance, how explorers interact with each exploration, and the municipalities where the most locations have been visited. I'd produce it with an aggregation pipeline in the back-end instead of calculating statistics on the client.

Q: Show me a piece of code that you're proud of in Debí ir a PR? Why?
A: I'm proud of the Exploration overview. Instead of the schema having its own images array, I derive data from its locations array, so Ambassadors don't upload separate images. The overview shows a carousel of each Location's first image and a map of all their coordinates.

Q: What's a piece of code that you'd write today in Diapr?
A: I would clean up orphaned images on Cloudinary. Deleting or editing an exploration or location doesn't remove its images. I could use the publicId returned from Cloudinary uploads to delete them when an image, location, or exploration is deleted.

Q: How does data flow in diapr?
A: A user action in a React component calls the client services layer, which fetches an Express route. It passes through middleware, a controller, a Mongoose model and MongoDB, and the JSON response updates React state. On the Explorations page, a React Router loader does the same fetch and passes the data to the component. Opening one exploration loads it and the user's progress, which is cached in React Query.

Q: How did you handle errors, edge cases, or loading states in diapr?
A: Loading spinners show on isLoading, isPending, or isMutating state, and forms show error messages. I have a React error boundary page, a route error page, and an unauthorized page. The server returns status codes with errors and sends generic error messages, hiding the stack trace in production.

Q: Why did you choose your specific tech stack for diapr? Give a reason for each technology used.
A: React for the UI, React Hook Form for forms and validation, React Query for complex state, and React Router for routing. Node/Express for a REST API, and MongoDB for document-shaped data like explorations with nested locations. Cloudinary for hosted images so my server isn't storing files, Google Maps and Geocoding APIs for locations, and Netlify and Render for hosting.

Q: How did you organize your files and components in diapr? Why?
A: I organized the client by features, services and shared components, with a feature folder per area like admin, ambassador, auth and explorations. That made it easier to reuse shared components while defining different pages for each role. The backend is MVC: schemas in /models, handlers and middleware in /controllers, routes in /routes.

Q: Where are you storing your API keys? How did you protect against Cross-Site Scripting (XSS) if users can type text into the app?
A: Secrets like the JWT secret, database URI and Cloudinary secret are environment variables on Render, and .env is in .gitignore. Cloudinary uploads are signed on the server, and I restrict the Google Maps key by domain. For XSS, React escapes rendered text, I avoid dangerouslySetInnerHTML, and cookies are httpOnly.

Q: What is the authentication flow in diapr?
A: Registering validates the fields, hashes the password with bcrypt, saves the user, and sends a JWT cookie. Logging in compares the password and issues a JWT in an httpOnly, sameSite, secure cookie. The browser sends it on later requests, and the auth middleware verifies it and attaches the user. Logout clears the cookie and authContext.

Q: Where do you store passwords, and what do you store for auth?
A: I store hashed passwords (hashed with bcrypt and salted) in the database and the JWT token is stored in an httpOnly, secure, sameSite cookie so JavaScript can't read it. The user sends this cookie on every request to verify that they're authenticated.

Q: Did you embed or reference anything in diapr? Why?
A: I embedded locations and badge in explorations, since an exploration owns them and they wouldn't exist without it. I referenced users for createdBy, updatedBy and ExplorationProgress, because users are a separate domain. I decided parent-referencing was enough instead of virtually populating them.

Q: Did your schema change during development? How did you handle it?
A: Yes. I originally removed the visitLog and visitedAt fields from explorationProgress because I thought I didn't need that data. When I connected the front-end to back-end, I remembered it was there to show the most recent badge earned, so I added it back.

Q: How did you handle relationships in diapr?
A: 1) Many users can participate in many explorations 2) An ambassador can create many explorations, but an exploration can only be created by 1 ambassador 3) 1 exploration can only have 1 badge 4) 1 exploration can have many locations, a location can only belong with 1 exploration 5) 1 user can have many badges in their badge collection

Q: How much of your code does AI write, and how do you make sure when it's right?
A: I deliberately built the fundamentals myself for a year, so I understand the code I ship. Now I use AI as a tutor to break down complex concepts, and I verify against the docs, run the code, and test the edge cases. I don't paste anything I can't explain.
