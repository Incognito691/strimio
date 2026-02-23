import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/movies(.*)",
  "/tv(.*)",
  "/movie(.*)",
  "/search(.*)",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/se_player.php"
]);

export default clerkMiddleware((auth, request) => {
  if (!isPublicRoute(request)) {
    auth().protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
