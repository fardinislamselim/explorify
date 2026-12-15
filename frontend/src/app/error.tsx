"use client";

import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center bg-[#f8fafc] px-5 py-20">
      <div className="flex w-full max-w-[480px] flex-col items-center gap-6 rounded-[14px] border border-[#d9e2ec] bg-white px-8 py-10 text-center shadow-xs">
        <div className="flex size-14 items-center justify-center rounded-full bg-[#e11d48]/10 text-[#e11d48]">
          <AlertTriangle className="size-7" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-[26px] leading-[1.3] font-semibold text-[#142337]">
            Something went wrong
          </h1>
          <p className="text-[15px] leading-[1.5] text-[#64748b]">
            We encountered an unexpected issue while loading this page. Please try again or return
            to the homepage.
          </p>
          {error.digest && (
            <p className="mt-1 text-[12px] text-[#94a3b8]">Reference ID: {error.digest}</p>
          )}
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            type="button"
            onClick={reset}
            className="h-auto gap-2 rounded-[10px] bg-[#0e76e2] px-6 py-[12px] text-[14px] font-semibold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
          >
            <RotateCcw className="size-4" />
            Try Again
          </Button>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-auto gap-2 rounded-[10px] border-[#d9e2ec] px-6 py-[12px] text-[14px] font-semibold text-[#142337] hover:bg-[#f3f8ff]"
            )}
          >
            <Home className="size-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
