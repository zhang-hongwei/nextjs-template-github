export { auth as middleware } from "@/auth";

export const config = {
  // Protect these routes
  matcher: [
    /*
     * Match all request paths except:
     * - api/auth/* (auth endpoints)
     * - api/register (registration endpoint)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - auth pages
     */
    "/((?!api/auth|api/register|_next/static|_next/image|favicon.ico|auth).*)",
  ],
};