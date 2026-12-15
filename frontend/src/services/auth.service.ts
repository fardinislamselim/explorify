import apiClient from "@/lib/axios";
import {
  IApiResponse,
  IAuthSuccessData,
  IAuthUser,
  IChangePasswordPayload,
  IForgotPasswordPayload,
  ILoginInitResponse,
  ILoginPayload,
  IRefreshTokenData,
  IRegisterPayload,
  IResendOtpPayload,
  IResetPasswordPayload,
  IVerifyOtpPayload,
} from "@/types/auth.types";

export const authService = {
  register: async (payload: IRegisterPayload): Promise<IApiResponse<IAuthUser>> => {
    const { data } = await apiClient.post<IApiResponse<IAuthUser>>("/auth/register", payload);
    return data;
  },

  verifyOtp: async (payload: IVerifyOtpPayload): Promise<IApiResponse<IAuthSuccessData>> => {
    const { data } = await apiClient.post<IApiResponse<IAuthSuccessData>>(
      "/auth/verify-otp",
      payload
    );
    return data;
  },

  resendOtp: async (payload: IResendOtpPayload): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/resend-otp", payload);
    return data;
  },

  login: async (payload: ILoginPayload): Promise<IApiResponse<ILoginInitResponse>> => {
    const { data } = await apiClient.post<IApiResponse<ILoginInitResponse>>("/auth/login", payload);
    return data;
  },

  verifyLoginOtp: async (payload: IVerifyOtpPayload): Promise<IApiResponse<IAuthSuccessData>> => {
    const { data } = await apiClient.post<IApiResponse<IAuthSuccessData>>(
      "/auth/verify-login-otp",
      payload
    );
    return data;
  },

  refreshToken: async (): Promise<IApiResponse<IRefreshTokenData>> => {
    const { data } = await apiClient.post<IApiResponse<IRefreshTokenData>>(
      "/auth/refresh-token",
      {}
    );
    return data;
  },

  forgotPassword: async (payload: IForgotPasswordPayload): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/forgot-password", payload);
    return data;
  },

  verifyResetOtp: async (payload: IVerifyOtpPayload): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/verify-reset-otp", payload);
    return data;
  },

  resetPassword: async (payload: IResetPasswordPayload): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/reset-password", payload);
    return data;
  },

  changePassword: async (payload: IChangePasswordPayload): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/change-password", payload);
    return data;
  },

  logout: async (): Promise<IApiResponse<null>> => {
    const { data } = await apiClient.post<IApiResponse<null>>("/auth/logout");
    return data;
  },

  getMe: async (): Promise<IApiResponse<IAuthUser>> => {
    const { data } = await apiClient.get<IApiResponse<IAuthUser>>("/auth/me");
    return data;
  },
};
