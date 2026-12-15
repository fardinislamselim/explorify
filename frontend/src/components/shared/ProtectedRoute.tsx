"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";
import { toast } from "sonner";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { APP_ROUTES } from "@/constants/routes";
import { useCurrentUser, useHasAuthToken } from "@/hooks/useAuth";
import { UserRole } from "@/types/auth.types";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo = APP_ROUTES.HOME,
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const hasToken = useHasAuthToken();
  const { data: user, isLoading, isFetching } = useCurrentUser();
  const hasNotifiedRef = useRef(false);

  const isResolving = hasToken && (isLoading || isFetching);
  const isAuthorized =
    Boolean(user) && (!allowedRoles?.length || (user ? allowedRoles.includes(user.role) : false));

  useEffect(() => {
    if (isResolving) return;

    if (!hasToken || !user) {
      const loginUrl = `${APP_ROUTES.LOGIN}?redirect=${encodeURIComponent(pathname || APP_ROUTES.HOME)}`;
      router.replace(loginUrl);
      return;
    }

    if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
      if (!hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        toast.error("You do not have permission to access this page.");
      }
      router.replace(redirectTo);
    }
  }, [isResolving, hasToken, user, allowedRoles, pathname, redirectTo, router]);

  if (isResolving || !isAuthorized) {
    return (
      <div className="flex min-h-[70vh] w-full items-center justify-center bg-[#fcfcfc]">
        <LoadingSpinner size="lg" label="Checking permissions..." />
      </div>
    );
  }

  return <>{children}</>;
}
