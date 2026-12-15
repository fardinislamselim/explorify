"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APP_ROUTES } from "@/constants/routes";
import { useRegister } from "@/hooks/useAuth";
import { RegisterFormValues, registerFormSchema } from "@/schemas/auth.schema";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { mutate: registerUser, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: RegisterFormValues) => {
    registerUser({
      fullName: values.fullName,
      email: values.email,
      password: values.password,
      ...(values.phone ? { phone: values.phone } : {}),
    });
  };

  return (
    <AuthSplitLayout
      title="Create account"
      description="Join Explorify to book stays, manage reservations, and unlock member offers."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="register-name" className="text-[14px] font-bold text-[#090a0b]">
            Full name
          </Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-[13px] text-[#e11d48]">{errors.fullName.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-email" className="text-[14px] font-bold text-[#090a0b]">
            Email address
          </Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("email")}
          />
          {errors.email && <p className="text-[13px] text-[#e11d48]">{errors.email.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-phone" className="text-[14px] font-bold text-[#090a0b]">
            Phone number <span className="font-normal text-[#828f9b]">(optional)</span>
          </Label>
          <Input
            id="register-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 234 567 8900"
            aria-invalid={Boolean(errors.phone)}
            className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white px-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
            {...register("phone")}
          />
          {errors.phone && <p className="text-[13px] text-[#e11d48]">{errors.phone.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-password" className="text-[14px] font-bold text-[#090a0b]">
            Password
          </Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              aria-invalid={Boolean(errors.password)}
              className="h-[54px] rounded-[8px] border-[#d2d6db] bg-white pr-12 pl-4 text-[16px] text-[#090a0b] placeholder:text-[#828f9b] focus-visible:border-[#0e76e2] focus-visible:ring-[#0e76e2]/20"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-[#64748b] transition-colors hover:text-[#090a0b]"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          <p className="text-[12px] text-[#64748b]">Must be at least 8 characters long.</p>
          {errors.password && (
            <p className="text-[13px] text-[#e11d48]">{errors.password.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-confirm" className="text-[14px] font-bold text-[#090a0b]">
            Confirm password
          </Label>
          <div className="relative">
            <Input
              id="register-confirm"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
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
          {isPending ? <LoadingSpinner size="sm" className="text-white" /> : "Create account"}
        </Button>

        <div className="my-1 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#d2d6db]" />
          <span className="text-[14px] text-[#40474f]">or</span>
          <div className="h-px flex-1 bg-[#d2d6db]" />
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info("Google sign-up will be available soon.")}
          className="h-[56px] w-full rounded-[8px] border-[#d2d6db] bg-white text-[16px] font-bold text-[#090a0b] shadow-none hover:bg-[#f8fafc]"
        >
          Continue with Google
        </Button>

        <p className="mt-2 text-center text-[14px] text-[#40474f]">
          Already have an account?{" "}
          <Link href={APP_ROUTES.LOGIN} className="font-bold text-[#0e76e2] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
