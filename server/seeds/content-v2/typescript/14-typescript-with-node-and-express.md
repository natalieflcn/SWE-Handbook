# Set: TypeScript with Node and Express
Description: Setting up a TypeScript Express API, typing handlers, params, bodies and responses, adding req.user, typing error middleware and pg query results, and ES module import paths.

Q: How do you set up an Express API with TypeScript?
A: Install typescript, @types/express and @types/node as dev dependencies, plus tsx to run files in development. In tsconfig, turn on strict and set an outDir like dist. Add a tsc --noEmit script for type checking, and for production compile with tsc and run node dist/server.js.

Q: How do you type an Express route handler?
A: Inline handlers get req and res typed for you. In a separate controller file, import the types and annotate them: import type { Request, Response } from "express"; function getUser(req: Request, res: Response). The types give autocomplete but don't know what the client actually sent.

Q: How do you type req.params, req.body and the response body in Express?
A: Request takes type parameters in order: params, response body, request body, query. Request<{ id: string }, UserResponse, UpdateUserBody> is typed, but req.body is only labeled, not checked. Validate the body with a schema and use the parsed result.

Q: How do you add a user property to Express's Request type after authentication middleware?
A: Use declaration merging to extend Express's Request interface in a .d.ts file: declare global { namespace Express { interface Request { user?: AuthUser } } }. Keeping it optional is honest, because routes without the auth middleware won't have it.

Q: How do you type Express error-handling middleware?
A: It must take four parameters, which is how Express recognizes it: (err: unknown, req: Request, res: Response, next: NextFunction). Type err as unknown and narrow it, because anything can be thrown. A common pattern is a custom AppError class with a statusCode.

Q: How do you type the rows returned by node-postgres?
A: pool.query accepts a row type: pool.query<UserRow>("SELECT ...") gives rows the type UserRow[]. Like a cast, nothing checks the SQL really returns those columns. Also remember pg returns bigint and numeric columns as strings.

Q: Why do relative imports in a Node TypeScript project need a .js extension?
A: Node's ES modules need the real file name in an import, because Node doesn't guess extensions. TypeScript doesn't rewrite import paths by default, so you write "./db.js" in the .ts file, the name the file will have after compiling, and TypeScript knows to look at db.ts.
