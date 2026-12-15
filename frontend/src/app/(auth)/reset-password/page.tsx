"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APP_ROUTES } from "@/constants/routes";
import { useResetPassword } from "@/hooks/useAuth";
import { ResetPasswordFormValues, resetPasswordFormSchema } from "@/schemas/auth.schema";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutate: resetPassword, isPending } = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      email: initialEmail,
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: ResetPasswordFormValues) => {
    resetPassword(values);
  };

  return (
    <AuthSplitLayout
      title="Set new password"
      description="Enter the 6-digit code sent to your email along with your new password."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reset-email" className="text-[14px] font-bold text-[#090a0b]">
            Email address
          </Label>
          <Input
            id="reset-email"
            type="email"
            readOnly={Boolean(initialEmail)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] read-only:bg-[#f8fafc] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("email")}
          />
          {errors.email && <p className="text-[13px] text-[#e11d48]">{errors.email.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="reset-otp" className="text-[14px] font-bold text-[#090a0b]">
            6-digit reset code
          </Label>
          <Input
            id="reset-otp"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="••••••"
            aria-invalid={Boolean(errors.otp)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-center text-[20px] font-bold tracking-[0.4em] text-[#0e76e2] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("otp")}
          />
          {errors.otp && <p className="text-[13px] text-[#e11d48]">{errors.otp.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="reset-new-password" className="text-[14px] font-bold text-[#090a0b]">
            New password
          </Label>
          <div className="relative">
            <Input
              id="reset-new-password"
              type={showNewPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter new password"
              aria-invalid={Boolean(errors.newPassword)}
              className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white pr-12 pl-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
              {...register("newPassword")}
            />
            <button
              type="button"
              onClick={() => setShowNewPassword((prev) => !prev)}
              aria-label={showNewPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-[#64748b] transition-colors hover:text-[#090a0b]"
            >
              {showNewPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {errors.newPassword && (
            <p className="text-[13px] text-[#e11d48]">{errors.newPassword.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="reset-confirm-password" className="text-[14px] font-bold text-[#090a0b]">
            Confirm new password
          </Label>
          <div className="relative">
            <Input
              id="reset-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm new password"
              aria-invalid={Boolean(errors.confirmPassword)}
              className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white pr-12 pl-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-[#64748b] transition-colors hover:text-[#090a0b]"
            >
              {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-[13px] text-[#e11d48]">{errors.confirmPassword.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="mt-1 h-[56px] w-full rounded-[8px] bg-[#0e76e2] text-[16px] font-bold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
        >
          {isPending ? <LoadingSpinner size="sm" className="text-white" /> : "Reset password"}
        </Button>

        <p className="mt-2 text-center text-[14px] text-[#40474f]">
          Back to{" "}
          <Link href={APP_ROUTES.LOGIN} className="font-bold text-[#0e76e2] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
