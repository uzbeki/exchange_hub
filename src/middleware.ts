import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all paths except API routes, the admin area (own auth), Next internals,
  // and anything that looks like a file (has a dot).
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"],
};
