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
import { useLogin } from "@/hooks/useAuth";
import { LoginFormValues, loginFormSchema } from "@/schemas/auth.schema";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    login(values);
  };

  return (
    <AuthSplitLayout
      title="Welcome back"
      description="Sign in to manage your trips and discover somewhere new."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="login-email" className="text-[14px] font-bold text-[#090a0b]">
            Email address
          </Label>
          <Input
            id="login-email"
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
          <Label htmlFor="login-password" className="text-[14px] font-bold text-[#090a0b]">
            Password
          </Label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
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
          {errors.password && (
            <p className="text-[13px] text-[#e11d48]">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center justify-end">
          <Link
            href={APP_ROUTES.FORGOT_PASSWORD}
            className="text-[14px] font-bold text-[#0e76e2] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="h-[56px] w-full rounded-[8px] bg-[#0e76e2] text-[16px] font-bold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
        >
          {isPending ? <LoadingSpinner size="sm" className="text-white" /> : "Sign in"}
        </Button>

        <div className="my-1 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#d2d6db]" />
          <span className="text-[14px] text-[#40474f]">or</span>
          <div className="h-px flex-1 bg-[#d2d6db]" />
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info("Google sign-in will be available soon.")}
          className="h-[56px] w-full rounded-[8px] border-[#d2d6db] bg-white text-[16px] font-bold text-[#090a0b] shadow-none hover:bg-[#f8fafc]"
        >
          Continue with Google
        </Button>

        <p className="mt-2 text-center text-[14px] text-[#40474f]">
          New to Explorify?{" "}
          <Link href={APP_ROUTES.REGISTER} className="font-bold text-[#0e76e2] hover:underline">
            Create account
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
