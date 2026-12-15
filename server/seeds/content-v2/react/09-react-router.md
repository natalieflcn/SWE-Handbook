# Set: React Router
Description: Client-side routing in a single-page app: routes, links, nested and layout routes, URL params and query strings, navigation, and common production issues.

Q: What is client-side routing, and how does a single-page app navigate without reloading?
A: In an SPA, the browser loads one HTML page, and JavaScript changes what's shown when the URL changes. The router updates the address bar with the History API without a request, then renders the component that matches. React Router implements this with routes, Link and hooks like useParams.

Q: What is a route, and how do you set up basic routing with React Router?
A: A route maps a URL pattern to a component. You wrap the app in BrowserRouter, put Routes where pages appear, and add a Route for each page: <Route path="/about" element={<About />} />. Path "*" matches anything unmatched, so it's used for a 404 page.

Q: Why use Link instead of an anchor tag?
A: A regular <a href> makes the browser request a new page from the server, reloading the whole app and losing in-memory state. Link renders an anchor but intercepts the click, updates the URL through the History API and lets the router render the new page, so there is no reload. Use a plain a tag for external sites.

Q: What's the difference between Link and NavLink?
A: Both navigate without a page reload. NavLink also knows whether its destination matches the current URL, so it adds an active class you can style. Use NavLink for menus where you highlight the current page, and Link everywhere else.

Q: Where should the navigation bar go, and how do you structure shared layouts?
A: Navigation shown on many pages belongs inside the router but outside the individual pages. Use a layout route: a parent Route that renders the shared UI, like a header, plus an Outlet where the matching child page appears. Pages don't repeat the layout.

Q: What are nested routes and how does Outlet work?
A: You nest child Route elements inside a parent Route, and the child's path continues the parent's. The parent must render <Outlet /> where the matching child goes. That lets a section like a dashboard keep its sidebar while the content changes.

Q: What is an index route?
A: An index route is the default child of a parent route, shown when the URL matches the parent exactly and no other child matches. You write <Route index element={<Overview />} />, with no path. For example, /dashboard shows the index route's element inside the dashboard layout's Outlet, while /dashboard/settings shows the settings route.

Q: How do you read dynamic URL parameters?
A: Declare a dynamic segment with a colon in the path, like /users/:id, and read it with useParams: const { id } = useParams(). Params are always strings. They identify which resource the page shows, so the URL can be shared.

Q: What's the difference between URL params and query strings?
A: Path params, like /users/42, identify a specific resource and are needed for the route to match. Query strings, like ?sort=name&page=2, are optional extras like filters and pagination. Read them with useSearchParams.

Q: Why would you store state in the URL?
A: State in the URL is shareable, bookmarkable and survives a refresh, and the back button works with it. Filters, search terms and page numbers are good candidates. Don't put sensitive data in the URL.

Q: How do you navigate programmatically in React Router?
A: useNavigate returns a function: const navigate = useNavigate(); navigate('/orders') moves to a route without a click, for example after a form submit or login. navigate(-1) goes back one step in history, and navigate(1) goes forward. Pass { replace: true } to replace the current history entry instead of adding one.

Q: What does the Navigate component do, and why use replace?
A: Navigate is a component that redirects when rendered: if (!user) return <Navigate to="/login" replace />. Without replace, the redirect adds a history entry, so pressing back sends the user to the page that redirects them again. replace removes it from history.

Q: How would you protect routes that require login?
A: Make a wrapper component that checks authentication and either renders the page or redirects: if (!isAuthenticated) return <Navigate to="/login" replace />. Wrap the protected routes with it. This only controls the UI, so the server must still check authorization on every request.

Q: Why does refreshing or opening a deep link return a 404 on a deployed SPA?
A: The browser requests /users/42 from the server, but the server only has index.html, because the route only exists in JavaScript. Configure the host to return index.html for any path that isn't a real file, called a fallback or rewrite rule. Then the router renders the right page.
