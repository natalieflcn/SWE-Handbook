# Set: Rendering, Performance and Production
Description: How pages get rendered and delivered (CSR, SSR, SSG, SEO), how to find and fix slow load times, and how full-stack apps handle secrets and HTTPS in production.

Q: What's the difference between client-side rendering, server-side rendering and static site generation?
A: With CSR, the browser builds the page from JavaScript, so navigation is fast but the first load and SEO are weaker. With SSR, the server renders HTML on each request, so content shows up right away. With SSG, pages are built once ahead of time and served as static files, which is fastest but only fits content that rarely changes.

Q: How would you implement server-side rendering in a modern React app?
A: Use a framework like Next.js, which handles the server rendering for you. The server renders your components to HTML, so the user sees content before the JavaScript loads. The browser then hydrates the page, attaching event handlers so it becomes interactive.

Q: What can you do to improve the SEO of a React application?
A: A plain React app sends an almost empty HTML page, which crawlers may not read well. The biggest fix is SSR or SSG, for example with Next.js. Also give each page a unique title and meta description, and use semantic HTML.

Q: How would you find and fix slow load times on a website?
A: Measure first with Lighthouse and the Network tab. Common causes are large images, big JavaScript bundles and slow API or database calls. Fix them by compressing and lazy-loading images, code splitting, caching with a CDN and adding database indexes. Then re-measure.

Q: A client asks you to speed up their existing site. How do you approach it?
A: Start with an audit instead of guessing: run Lighthouse and check the Network tab. Agree on a goal with the client, then fix the biggest wins first, usually images, bundle size, caching and slow server or database responses. Change one thing at a time, re-measure each time, and report before-and-after numbers so the client sees the result.

Q: How do you approach performance monitoring in a full-stack application?
A: Watch both sides. On the frontend, track Core Web Vitals and errors with a tool like Sentry. On the backend, track response times, error rate and slow database queries. Set alerts so you hear about problems before users do.

Q: How do you manage environment variables and secrets across a full-stack app?
A: Keep configuration and secrets out of the code. Locally, use a git-ignored .env file, and in production set the values in the host's dashboard. Gotcha: anything bundled into the frontend is public, so it should only get non-secret values like the API URL.

Q: What does running a full-stack app on HTTPS in production involve?
A: HTTPS is HTTP over TLS: it encrypts traffic, stops it being changed in transit and proves the server's identity with a certificate. Most hosts issue and renew certificates for you. Redirect all HTTP traffic to HTTPS and mark session cookies Secure. If Express sits behind a proxy that ends TLS, set trust proxy so secure cookies work.
