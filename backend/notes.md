  app.use(clerkMiddleware()) --->

    what it does is it adds the (userId) to the request object if the user is authenticated, so we can use it in our routes and   controllers to identify the user making the request.

    This middleware is essential for our authentication flow, as it allows us to easily access the authenticated user's information in our route handlers and controllers without having to manually extract it from the request each time.

    using getAuth and clerkClient 