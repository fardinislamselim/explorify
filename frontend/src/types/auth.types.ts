export type UserRole = "GUEST" | "STAFF" | "HOUSEKEEPING" | "MANAGER" | "ADMIN";

export type UserStatus = "active" | "blocked";

export interface IApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPage?: number;
  };
}

export interface IAuthUser {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IRegisterPayload {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface ILoginInitResponse {
  email: string;
  otpRequired: boolean;
  message: string;
}

export interface IVerifyOtpPayload {
  email: string;
  otp: string;
}

export interface IResendOtpPayload {
  email: string;
}

export interface IForgotPasswordPayload {
  email: string;
}

export interface IResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IAuthSuccessData {
  accessToken: string;
  user: IAuthUser;
}

export interface IRefreshTokenData {
  accessToken: string;
}
