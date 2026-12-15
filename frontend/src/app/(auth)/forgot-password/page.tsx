"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APP_ROUTES } from "@/constants/routes";
import { useForgotPassword } from "@/hooks/useAuth";
import { ForgotPasswordFormValues, forgotPasswordFormSchema } from "@/schemas/auth.schema";

export default function ForgotPasswordPage() {
  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    forgotPassword(values);
  };

  return (
    <AuthSplitLayout
      title="Reset password"
      description="Enter the email address associated with your account and we’ll send you a verification code."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="forgot-email" className="text-[14px] font-bold text-[#090a0b]">
            Email address
          </Label>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("email")}
          />
          {errors.email && <p className="text-[13px] text-[#e11d48]">{errors.email.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="h-[56px] w-full rounded-[8px] bg-[#0e76e2] text-[16px] font-bold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
        >
          {isPending ? <LoadingSpinner size="sm" className="text-white" /> : "Send reset code"}
        </Button>

        <p className="mt-2 text-center text-[14px] text-[#40474f]">
          Remember your password?{" "}
          <Link href={APP_ROUTES.LOGIN} className="font-bold text-[#0e76e2] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
