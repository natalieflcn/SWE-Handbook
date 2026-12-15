# Set: Deploying Apps and CI/CD
Description: How a junior full-stack developer gets an app live and keeps it safe: deploying a MERN app, environments, builds, CI/CD, rollbacks, health checks and Docker.

Q: What is a build step, and what does it produce?
A: A build step turns your source code into files a server or browser can run. For a React app, npm run build bundles and minifies the code into a dist folder. You deploy that output, not your source.

Q: What's the difference between development, staging and production environments?
A: Development is your own machine, where you change code freely. Staging is a copy of production where you test a release before it goes live. Production is the live app real users depend on. Each has its own config, like database URLs, set through environment variables.

Q: What is cloud hosting, and what are some examples?
A: Cloud hosting means running your app on servers rented from a provider instead of owning hardware, and you pay for what you use. Vercel and Netlify suit frontends, Render and Railway suit full-stack apps, and AWS, Azure and GCP cover almost everything.

Q: How would you deploy a MERN app?
A: Split it into three parts. Host the built React app on a static host like Netlify or Vercel, run the Express API on a host like Render, and use a managed database like MongoDB Atlas. Keep secrets and the API URL in environment variables, and set CORS to allow only the frontend's origin.

Q: How do environment variables work for a React frontend, and what should never go in them?
A: Frontend environment variables are baked into the JavaScript at build time, so every visitor can see them. In Vite they start with VITE_. Use them for public things like the API URL, never for database passwords or secret keys, which stay on the backend.

Q: After deploying a full-stack app, what do you check to make sure it works?
A: Open the live site and click through the main flows, like signing up and loading data. Check the browser's Network tab for CORS errors or requests still going to localhost. Then check the server logs. Most first-deploy bugs are a wrong environment variable or a missing CORS origin.

Q: What is continuous integration, and what happens when you open a pull request?
A: Continuous integration means developers merge often, and every change is built and tested automatically so problems show up fast. When you open a pull request, a CI server like GitHub Actions runs the linter, tests and build. If it fails, you fix it before merging.

Q: What stages does a CI/CD pipeline have, and what does it automate?
A: A pipeline automates the path from a code change to running software. A push or PR triggers it: it installs, builds, runs lint and tests, and stops if anything fails. Then it deploys to staging and, automatically or after approval, to production.

Q: What's the difference between continuous delivery and continuous deployment?
A: Both automate the release after CI, and differ in the last step. With continuous delivery, every passing change is ready to release but a person approves the push to production. With continuous deployment, every passing change goes live automatically.

Q: What do you do if a deploy breaks production?
A: Restore service first, then find the cause. The fastest fix is usually a rollback: redeploy the last good version, or revert the bad commit and let the pipeline redeploy. Then use the logs to find the cause and add a test so it's caught next time.

Q: What is a health check endpoint, and why is it useful?
A: A health check is a lightweight endpoint, like GET /health, that returns 200 when the app is running. Load balancers and uptime monitors call it to decide whether to send traffic or restart the app. In Express: app.get('/health', (req, res) => res.json({ status: 'ok' })). A deeper check can also ping the database and return 503 if it fails.

Q: What is Docker, and why is it useful for backend development?
A: Docker packages an app with its runtime and dependencies into an image, and a container is a running copy of that image. Because everything ships together, the app runs the same on a laptop, in CI and in production, which avoids works-on-my-machine problems.

Q: What is DevOps, and what are its advantages?
A: DevOps is a culture and set of practices that bring development and operations together, so one team builds, ships and runs the software. It relies on automation, CI/CD and monitoring, which means faster, more reliable releases and quicker recovery from failures.
