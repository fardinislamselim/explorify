import { UserRole } from "@/types/auth.types";

export const APP_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  VERIFY_OTP: "/verify-otp",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  HOTELS: "/hotels",
  DESTINATIONS: "/destinations",
  ABOUT: "/about",
} as const;

export const PROTECTED_ROUTE_PREFIXES = ["/dashboard", "/profile"] as const;

export const GUEST_ONLY_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
] as const;

export const STAFF_ROLES: UserRole[] = ["ADMIN", "MANAGER", "STAFF", "HOUSEKEEPING"];

export function getDefaultRouteForRole(role: UserRole): string {
  if (STAFF_ROLES.includes(role)) {
    return APP_ROUTES.DASHBOARD;
  }
  return APP_ROUTES.HOME;
}
