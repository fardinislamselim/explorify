"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { APP_ROUTES } from "@/constants/routes";
import { ACCESS_TOKEN_KEY } from "@/lib/axios";
import { authService } from "@/services/auth.service";
import {
  IApiResponse,
  IForgotPasswordPayload,
  ILoginPayload,
  IRegisterPayload,
  IResendOtpPayload,
  IResetPasswordPayload,
  IVerifyOtpPayload,
} from "@/types/auth.types";

export const AUTH_QUERY_KEY = ["auth", "me"] as const;
const AUTH_SESSION_COOKIE = "auth_session";

interface BackendErrorResponse {
  message?: string;
  errorSources?: { path?: string; message?: string }[];
}

const setAuthSession = (accessToken: string) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  document.cookie = `${AUTH_SESSION_COOKIE}=1; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
};

const clearAuthSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  document.cookie = `${AUTH_SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
};

const getSafeRedirectPath = (): string => {
  if (typeof window === "undefined") return APP_ROUTES.HOME;
  const redirect = new URLSearchParams(window.location.search).get("redirect");
  if (redirect && redirect.startsWith("/") && !redirect.startsWith("//")) {
    return redirect;
  }
  return APP_ROUTES.HOME;
};

export const getApiErrorMessage = (error: unknown, fallback = "Something went wrong"): string => {
  if (error instanceof AxiosError) {
    const data = error.response?.data as BackendErrorResponse | undefined;
    if (data?.errorSources?.[0]?.message) {
      return data.errorSources[0].message;
    }
    if (data?.message) {
      return data.message;
    }
    if (error.message) {
      return error.message;
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
};

const emptySubscribe = () => () => {};

export function useHasAuthToken(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => Boolean(localStorage.getItem(ACCESS_TOKEN_KEY)),
    () => false
  );
}

export function useCurrentUser() {
  const hasToken = useHasAuthToken();

  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: async () => {
      const res = await authService.getMe();
      return res.data;
    },
    enabled: hasToken,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: ILoginPayload) => authService.login(payload),
    onSuccess: (res) => {
      toast.success(res.message);
      const email = encodeURIComponent(res.data.email);
      const redirect =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("redirect")
          : null;
      const redirectParam = redirect ? `&redirect=${encodeURIComponent(redirect)}` : "";
      router.push(`${APP_ROUTES.VERIFY_OTP}?email=${email}&mode=login${redirectParam}`);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to sign in"));
    },
  });
}

export function useVerifyLoginOtp() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IVerifyOtpPayload) => authService.verifyLoginOtp(payload),
    onSuccess: (res) => {
      setAuthSession(res.data.accessToken);
      queryClient.setQueryData(AUTH_QUERY_KEY, res.data.user);
      toast.success(res.message);
      router.push(getSafeRedirectPath());
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Invalid verification code"));
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: IRegisterPayload) => authService.register(payload),
    onSuccess: (res) => {
      toast.success(res.message);
      const email = encodeURIComponent(res.data.email);
      router.push(`${APP_ROUTES.VERIFY_OTP}?email=${email}&mode=register`);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create account"));
    },
  });
}

export function useVerifyOtp() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IVerifyOtpPayload) => authService.verifyOtp(payload),
    onSuccess: (res) => {
      setAuthSession(res.data.accessToken);
      queryClient.setQueryData(AUTH_QUERY_KEY, res.data.user);
      toast.success(res.message);
      router.push(getSafeRedirectPath());
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Verification failed"));
    },
  });
}

export function useResendOtp() {
  return useMutation({
    mutationFn: (payload: IResendOtpPayload) => authService.resendOtp(payload),
    onSuccess: (res: IApiResponse<null>) => {
      toast.success(res.message);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to resend verification code"));
    },
  });
}

export function useForgotPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: IForgotPasswordPayload) => authService.forgotPassword(payload),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      const email = encodeURIComponent(variables.email);
      router.push(`${APP_ROUTES.RESET_PASSWORD}?email=${email}`);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to send reset code"));
    },
  });
}

export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: IResetPasswordPayload) => authService.resetPassword(payload),
    onSuccess: (res) => {
      toast.success(res.message);
      router.push(APP_ROUTES.LOGIN);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to reset password"));
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: (res) => {
      clearAuthSession();
      queryClient.setQueryData(AUTH_QUERY_KEY, null);
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY });
      toast.success(res.message);
      router.push(APP_ROUTES.LOGIN);
    },
    onError: (error) => {
      clearAuthSession();
      queryClient.setQueryData(AUTH_QUERY_KEY, null);
      toast.error(getApiErrorMessage(error, "Signed out locally"));
      router.push(APP_ROUTES.LOGIN);
    },
  });
}
