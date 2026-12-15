# Set: Authentication in Express
Description: Implementing signup, login, JWT-protected routes, cookies, password updates and the forgot and reset password flow in an Express API.

Q: Why put signup and login in an auth controller instead of the user controller?
A: The user controller does CRUD on the user resource. Signup, login and password reset are actions, not resources, so they go in an auth controller and router, at paths like /signup and /login, mostly with POST. It also lets you protect the user CRUD routes differently from the public auth routes.

Q: What is the mass assignment risk in a signup handler, and how do you prevent it?
A: If you pass req.body straight into User.create(req.body), a client can send extra fields like role: 'admin' and promote themselves. Pick only the allowed fields: User.create({ name: req.body.name, email: req.body.email, password: req.body.password }). The same rule applies to update handlers.

Q: How do you implement signup with JWT in Express?
A: Create the user with only the allowed fields, hash the password (usually in a model hook), sign a token and respond with 201: const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '90d' }); res.status(201).json({ token, data: { user } }). Never return the password.

Q: What goes in the JWT payload, and what does jwt.sign need?
A: jwt.sign(payload, secret, options) needs a payload, a secret key and options like expiresIn. Keep the payload small and not secret: the user's id is enough, since the payload is only base64-encoded, not encrypted. The library adds iat (issued at) and exp. Keep the secret long and random in an environment variable, and never commit it.

Q: How does a login handler work, and why is its error message vague?
A: Check that email and password were sent, find the user by email, and compare the password with the stored hash using bcrypt. If the user doesn't exist or the password is wrong, return the same 401 'Incorrect email or password'. A specific message would tell attackers which emails are registered. On success, sign and send a JWT.

Q: What does the protect middleware do, step by step?
A: It blocks access unless the request has a valid token for a current user. 1) Read the token from the Authorization: Bearer header or a cookie, 401 if missing. 2) Verify it with jwt.verify, 401 if invalid. 3) Check the user still exists. 4) Check they didn't change their password after the token was issued. 5) Set req.user and call next().

Q: Why check that the user still exists and hasn't changed their password after the token was issued?
A: A JWT stays valid until it expires, even if things changed on the server. A deleted user's old token would still pass, and a token stolen before a password change should stop working. So protect reloads the user and rejects tokens issued before the password change.

Q: How does the client send the JWT, and how do you read it?
A: The common way is the Authorization header: Authorization: Bearer <token>. In Express, read req.headers.authorization, check it starts with 'Bearer', and split off the token. Node lowercases header names, so use req.headers.authorization. Alternatively, send the token in a cookie and read req.cookies.jwt, which needs the cookie-parser middleware.

Q: How do you send the JWT in a cookie instead of the JSON body?
A: Use res.cookie: res.cookie('jwt', token, { expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000), httpOnly: true, secure: process.env.NODE_ENV === 'production' }). httpOnly stops page JavaScript from reading the cookie, which limits XSS damage. secure sends it only over HTTPS.

Q: How do you read cookies in Express, and how do you log out when using cookies?
A: Add the cookie-parser middleware, then read req.cookies.jwt. Since client JavaScript can't remove an httpOnly cookie, logout is a server route that clears it with res.clearCookie('jwt'). Because JWTs can't easily be revoked, keep their expiry short.

Q: How does a logged-in user change their own password?
A: Use a protected route, such as PATCH /updateMyPassword, that asks for the current password and the new one. Compare the current password with bcrypt, then set the new one and call save(), not findByIdAndUpdate, so the hashing hook runs. Then issue a new JWT.

Q: How does a forgot-password flow work?
A: Two steps. 1) POST /forgotPassword with an email: generate a random reset token, store a hash of it and a short expiry on the user, and email a link with the plain token. 2) PATCH /resetPassword/:token with the new password: hash the token, find the user with that hash and an unexpired time, set the password and clear the token fields.

Q: Why is the reset token stored hashed, and how is it generated?
A: Generate it with crypto.randomBytes(32).toString('hex'), store only its hash in the database, and email the plain token. If the database leaks, the attacker has hashes they can't use as links. When the user clicks the link, hash the token from the URL and look up that hash.

Q: What conditions must hold to accept a password reset?
A: The user must exist with a matching hashed token, and the token must not be expired: User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } }). If not, respond with 400. After setting the new password, clear the token fields so the link is single-use.

Q: How do you send the reset email, and what if sending fails?
A: Use Nodemailer: create a transporter with your SMTP settings and call transporter.sendMail with from, to, subject and text. In development use a test inbox like Mailtrap. If sending fails, clear the reset token and expiry on the user and respond with an error.

Q: How should the forgot-password response avoid revealing which emails are registered?
A: Return the same success message whether or not the email exists, like 'If that email is registered, a reset link has been sent'. A 404 for unknown emails would let an attacker test which addresses have accounts. Adding rate limiting to the route helps too.

Q: How should you build the reset URL in the email?
A: Course code often builds it from req.protocol and req.get('host'). The Host header comes from the client, so an attacker can send a forged one and make the email link to their site (host header injection). Build the link from a configured base URL in an environment variable instead, such as `${process.env.APP_URL}/reset-password/${token}`.

Q: Should the request wait for the email to be sent?
A: For a reset email, yes, because you want to tell the user if it failed and roll back the token. For non-critical emails like a welcome email, don't wait: call the send function without awaiting, and add .catch so a failure is logged and doesn't crash the app.
