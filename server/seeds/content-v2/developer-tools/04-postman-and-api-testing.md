# Set: Postman and API Testing
Description: Testing and documenting APIs with Postman: environments and variables, scripting auth tokens, Bearer auth, collections, automated tests and publishing documentation safely.

Q: What is Postman, and why use it when building an API?
A: Postman is an API client for sending HTTP requests and inspecting responses without building a frontend. You can test endpoints as you write them, set headers, bodies and auth, and save requests in collections. Insomnia and curl do similar jobs.

Q: What is an environment in Postman, and why use one?
A: An environment is a named set of variables for one context, such as development or production. The usual one is the base URL, used as {{URL}} in requests. Switching environments changes every request at once, so you don't edit URLs by hand.

Q: What variable scopes does Postman have, and which should you use?
A: Postman has global, collection, environment and local scopes, and the narrowest scope wins when names collide. Use environment variables for values that change between deployments, like the base URL and tokens, and collection variables for values shared by one API. Globals are easy to overuse.

Q: How do you use a variable for the base URL in a request?
A: Create an environment variable, for example URL set to http://localhost:3000 in development and your real API address in production. Then write the request as {{URL}}/api/v1/users. Postman fills in the value of whichever environment is selected. If the variable shows as unresolved, no environment is selected or the name is misspelled.

Q: How do you log in once and reuse the token in every request?
A: Add a post-response script to the login request that saves the token: pm.environment.set("jwt", pm.response.json().token). Protected requests then use {{jwt}} for auth. Each login refreshes it, so you never copy and paste tokens.

Q: How do you send a JWT as a Bearer token in Postman?
A: On the request's Authorization tab, choose Bearer Token and enter {{jwt}}. Postman then sends the header Authorization: Bearer <token>. You can add the header by hand with the same value, but the tab is cleaner. Bearer auth is also what you'd use from any other client, so the header format is what you should remember.

Q: What if your API sends the JWT in a cookie instead of the response body?
A: Postman keeps cookies per domain and sends them back automatically, so after login a protected request may work without any Authorization header. You can view them under Cookies. Clear cookies when testing auth failures, because a stale cookie can hide a missing header.

Q: How do you avoid setting auth on every request in a collection?
A: Set the authorization once on the collection or a folder, for example Bearer {{jwt}}, and leave each request's auth set to Inherit from parent. Public requests like signup and login can be set to No Auth. This removes repetition, and changing how auth works means editing one place.

Q: How do you organize a collection?
A: Group requests into folders by resource, such as Auth, Users and Orders, and name each request by what it does, like Create order. Put shared auth and variables on the collection. Order requests so a flow reads top to bottom, like signup, login, then protected calls.

Q: What should you check when testing an endpoint?
A: Check the status code, the response body's shape and values, and useful headers like Content-Type. Test the happy path and the failures: missing or invalid fields (400 or 422), no token (401), wrong role (403), a missing resource (404). Also check side effects, such as that a created record shows up in the next GET and that a deleted one is gone.

Q: How do you write automated tests in Postman?
A: In a request's post-response script, use pm.test with pm.expect assertions, for example pm.test("returns 201", () => pm.response.to.have.status(201)) and pm.expect(pm.response.json().data.id).to.exist. Run a whole collection with the Collection Runner. Newman, Postman's command-line runner, lets you run the same collection in CI.

Q: Why is API documentation important?
A: It tells teammates and outside developers how to use the API without reading the code: endpoints, parameters, auth, and example requests and responses. It speeds up onboarding. It must be kept up to date, so generating it from a collection or OpenAPI spec beats writing it by hand.

Q: How do you publish API documentation without leaking secrets?
A: Remove real passwords, tokens and API keys from saved requests and use variables instead. Keep secrets in an environment variable's current value, which stays local, and leave the initial value empty or fake, since that one is shared. Don't publish the environment with real values.

Q: What does published Postman documentation give you beyond a plain description?
A: It gives a public web page generated from the collection, showing each request with example responses and code snippets in languages like cURL and JavaScript. It updates as you change the collection, so check what's visible before each publish.
