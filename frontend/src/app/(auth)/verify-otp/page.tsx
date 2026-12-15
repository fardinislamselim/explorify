"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APP_ROUTES } from "@/constants/routes";
import { useResendOtp, useVerifyLoginOtp, useVerifyOtp } from "@/hooks/useAuth";
import { VerifyOtpFormValues, verifyOtpFormSchema } from "@/schemas/auth.schema";

function VerifyOtpContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";
  const mode = searchParams.get("mode") === "login" ? "login" : "register";

  const [countdown, setCountdown] = useState(60);

  const { mutate: verifyRegisterOtp, isPending: isVerifyingRegister } = useVerifyOtp();
  const { mutate: verifyLoginOtp, isPending: isVerifyingLogin } = useVerifyLoginOtp();
  const { mutate: resendOtp, isPending: isResending } = useResendOtp();

  const isPending = isVerifyingRegister || isVerifyingLogin;

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpFormSchema),
    defaultValues: {
      email: initialEmail,
      otp: "",
    },
  });

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const onSubmit = (values: VerifyOtpFormValues) => {
    if (mode === "login") {
      verifyLoginOtp(values);
    } else {
      verifyRegisterOtp(values);
    }
  };

  const handleResend = () => {
    const emailValue = getValues("email");
    if (!emailValue || countdown > 0) return;
    resendOtp(
      { email: emailValue },
      {
        onSuccess: () => setCountdown(60),
      }
    );
  };

  return (
    <AuthSplitLayout
      title={mode === "login" ? "Verify sign in" : "Verify your email"}
      description={
        initialEmail
          ? `Enter the 6-digit verification code sent to ${initialEmail}.`
          : "Enter your email and the 6-digit verification code sent to your inbox."
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="otp-email" className="text-[14px] font-bold text-[#090a0b]">
            Email address
          </Label>
          <Input
            id="otp-email"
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
          <Label htmlFor="otp-code" className="text-[14px] font-bold text-[#090a0b]">
            6-digit verification code
          </Label>
          <Input
            id="otp-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            autoComplete="one-time-code"
            placeholder="••••••"
            aria-invalid={Boolean(errors.otp)}
            className="h-[58px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-center text-[24px] font-bold tracking-[0.5em] text-[#0e76e2] placeholder:tracking-[0.3em] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("otp")}
          />
          {errors.otp && <p className="text-[13px] text-[#e11d48]">{errors.otp.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="h-[56px] w-full rounded-[8px] bg-[#0e76e2] text-[16px] font-bold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
        >
          {isPending ? <LoadingSpinner size="sm" className="text-white" /> : "Verify & continue"}
        </Button>

        <div className="flex items-center justify-between text-[14px] text-[#40474f]">
          <span>Didn&apos;t receive the code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={countdown > 0 || isResending}
            className="font-bold text-[#0e76e2] hover:underline disabled:cursor-not-allowed disabled:text-[#828f9b] disabled:no-underline"
          >
            {isResending ? "Sending..." : countdown > 0 ? `Resend in ${countdown}s` : "Resend OTP"}
          </button>
        </div>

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

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  );
}
