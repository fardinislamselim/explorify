import { NextRequest, NextResponse } from "next/server";
import { APP_ROUTES, GUEST_ONLY_ROUTES, PROTECTED_ROUTE_PREFIXES } from "@/constants/routes";

export const AUTH_SESSION_COOKIE = "auth_session";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const hasSession =
    Boolean(request.cookies.get(AUTH_SESSION_COOKIE)?.value) ||
    Boolean(request.cookies.get("refreshToken")?.value);

  const isProtectedRoute = PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isProtectedRoute && !hasSession) {
    const loginUrl = new URL(APP_ROUTES.LOGIN, request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  const isGuestOnlyRoute = GUEST_ONLY_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isGuestOnlyRoute && hasSession) {
    return NextResponse.redirect(new URL(APP_ROUTES.HOME, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images/).*)"],
};
