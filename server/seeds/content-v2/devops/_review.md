# devops: before and after

13 answers changed, 0 left as they were (not listed).

## Deploying Apps and CI/CD (01-deploying-apps-and-ci-cd.md)

**What is a build step, and what does it produce?**

- Before: A build step turns your source code into files a server or browser can run. For a React app built with Vite, npm run build compiles JSX and TypeScript, bundles and minifies the JavaScript and CSS, and writes static files to a dist folder. For a TypeScript API it compiles to plain JavaScript. You deploy that output, not your source, and the build output is usually git-ignored because CI can recreate it at any time.
- After: A build step turns your source code into files a server or browser can run. For a React app, npm run build bundles and minifies the code into a dist folder. You deploy that output, not your source.

**What's the difference between development, staging and production environments?**

- Before: Development is your own machine, where you change code freely. Production is the live app that real users depend on. Staging is a copy of production, with its own database and settings, where you test a release before it goes live. Each environment has its own config, like database URLs and API keys, set through environment variables so the same code runs in all of them. Never point development or staging at the production database.
- After: Development is your own machine, where you change code freely. Staging is a copy of production where you test a release before it goes live. Production is the live app real users depend on. Each has its own config, like database URLs, set through environment variables.

**What is cloud hosting, and what are some examples?**

- Before: Cloud hosting means running your app on servers rented from a provider instead of owning hardware. You pay for what you use and can scale up or down. Vercel and Netlify suit frontends, Render and Railway suit full-stack apps, and AWS, Azure and GCP cover nearly everything. Managed databases like Neon or MongoDB Atlas are cloud hosting for your data.
- After: Cloud hosting means running your app on servers rented from a provider instead of owning hardware, and you pay for what you use. Vercel and Netlify suit frontends, Render and Railway suit full-stack apps, and AWS, Azure and GCP cover almost everything.

**How would you deploy a MERN app?**

- Before: I'd split it into three parts. Build the React app and host it on a static host like Netlify or Vercel, with a rewrite rule that sends every path to index.html so React Router works on refresh. Run the Express API on an app host like Render. Use a managed database like MongoDB Atlas, with a database user that has only the permissions the app needs, and allow your server in Atlas's network access list. Set secrets and the API URL as environment variables in each host's dashboard, not in the repo, and set CORS on the API to allow only the frontend's origin.
- After: Split it into three parts. Host the built React app on a static host like Netlify or Vercel, run the Express API on a host like Render, and use a managed database like MongoDB Atlas. Keep secrets and the API URL in environment variables, and set CORS to allow only the frontend's origin.

**How do environment variables work for a React frontend, and what should never go in them?**

- Before: Environment variables on the frontend are replaced at build time, so their values end up inside the JavaScript that every visitor downloads. Vite only exposes variables that start with VITE_, read through import.meta.env.VITE_API_URL. That means they are public. Use them for things like the API URL, never for database passwords, private API keys or JWT secrets. Those stay on the backend. If you change one, you have to rebuild and redeploy the frontend.
- After: Frontend environment variables are baked into the JavaScript at build time, so every visitor can see them. In Vite they start with VITE_. Use them for public things like the API URL, never for database passwords or secret keys, which stay on the backend.

**After deploying a full-stack app, what do you check to make sure it works?**

- Before: First, open the live site over HTTPS and click through the main flows, like signing up, logging in and loading data. Then open the browser's Network tab to look for CORS errors or requests still pointing to localhost, which usually means a wrong API URL variable. Refresh on a deep link to confirm the SPA rewrite works. Finally, check the server logs and the health endpoint. Most first-deploy bugs are a wrong environment variable, a missing CORS origin or a database that rejects the server's connection.
- After: Open the live site and click through the main flows, like signing up and loading data. Check the browser's Network tab for CORS errors or requests still going to localhost. Then check the server logs. Most first-deploy bugs are a wrong environment variable or a missing CORS origin.

**What is continuous integration, and what happens when you open a pull request?**

- Before: Continuous integration means developers merge into the shared branch often, and every change is built and tested automatically, so integration problems show up in minutes instead of weeks. When you open a pull request, a CI server such as GitHub Actions starts a clean build, installs dependencies, runs the linter and type checks, runs the tests and builds the app. The result appears on the PR. If it fails, you fix it before merging, and teams usually make passing checks required.
- After: Continuous integration means developers merge often, and every change is built and tested automatically so problems show up fast. When you open a pull request, a CI server like GitHub Actions runs the linter, tests and build. If it fails, you fix it before merging.

**What stages does a CI/CD pipeline have, and what does it automate?**

- Before: A pipeline automates the path from a code change to running software, so releases are fast, repeatable and low-risk. A push or PR triggers it. It installs and builds, runs lint and tests, and stops if anything fails. Then it deploys the build to a staging environment, and after approval or automatically, to production. A good pipeline ends with monitoring: checking logs, errors and health after the release. Example: a GitHub Actions workflow that runs tests on every PR and deploys when main changes.
- After: A pipeline automates the path from a code change to running software. A push or PR triggers it: it installs, builds, runs lint and tests, and stops if anything fails. Then it deploys to staging and, automatically or after approval, to production.

**What's the difference between continuous delivery and continuous deployment?**

- Before: Both extend continuous integration by automating the release, and they differ only in the last step. With continuous delivery, every passing change is built and ready to release, but a person approves the push to production. With continuous deployment, every passing change goes to production automatically, with no approval. Continuous deployment needs strong automated tests and monitoring, because nothing stops a bad change except the pipeline.
- After: Both automate the release after CI, and differ in the last step. With continuous delivery, every passing change is ready to release but a person approves the push to production. With continuous deployment, every passing change goes live automatically.

**What do you do if a deploy breaks production?**

- Before: Restore service first, then find the cause. The fastest fix is usually a rollback: redeploy the last good version, which most hosts allow in one click, or revert the bad commit and let the pipeline redeploy. Then investigate using logs and the diff. Rolling back is harder when the deploy included a database migration, so make migrations backward compatible where possible. Afterwards, add a test or check so the same problem is caught before release.
- After: Restore service first, then find the cause. The fastest fix is usually a rollback: redeploy the last good version, or revert the bad commit and let the pipeline redeploy. Then use the logs to find the cause and add a test so it's caught next time.

**What is a health check endpoint, and why is it useful?**

- Before: A health check is a lightweight endpoint, like GET /health, that returns 200 when the app is running. Load balancers, container platforms and uptime monitors call it to decide whether to send traffic or restart the instance. In Express: app.get('/health', (req, res) => res.json({ status: 'ok' })). A deeper check also pings the database and returns 503 if it fails. Keep it fast and don't put it behind auth.
- After: A health check is a lightweight endpoint, like GET /health, that returns 200 when the app is running. Load balancers and uptime monitors call it to decide whether to send traffic or restart the app. In Express: app.get('/health', (req, res) => res.json({ status: 'ok' })). A deeper check can also ping the database and return 503 if it fails.

**What is Docker, and why is it useful for backend development?**

- Before: Docker packages an app with its runtime and dependencies into an image, and a container is a running copy of that image. Because everything ships together, the app runs the same on a laptop, in CI and in production, which avoids "works on my machine" problems. For a Node app, a Dockerfile picks a Node base image, copies the code, runs npm ci and sets the start command. Docker Compose can start the app and its database together locally.
- After: Docker packages an app with its runtime and dependencies into an image, and a container is a running copy of that image. Because everything ships together, the app runs the same on a laptop, in CI and in production, which avoids works-on-my-machine problems.

**What is DevOps, and what are its advantages?**

- Before: DevOps is a culture and set of practices that bring development and operations together so teams build, ship and run software as one loop. It relies on automation, CI/CD, infrastructure as code (for example Terraform or Docker files kept in version control), and monitoring with alerts. The advantages are faster and more reliable releases, quicker recovery from failures because deploys are small and repeatable, better collaboration, and fewer manual errors. For a junior full-stack developer it means owning how your code gets deployed and how it behaves in production, not just writing it.
- After: DevOps is a culture and set of practices that bring development and operations together, so one team builds, ships and runs the software. It relies on automation, CI/CD and monitoring, which means faster, more reliable releases and quicker recovery from failures.

