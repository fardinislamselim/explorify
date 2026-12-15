import { Compass, Home } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center bg-[#f8fafc] px-5 py-20">
      <div className="flex w-full max-w-[480px] flex-col items-center gap-6 rounded-[14px] border border-[#d9e2ec] bg-white px-8 py-10 text-center shadow-xs">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f8ff] px-4 py-1.5 text-[13px] font-semibold text-[#0e76e2]">
          <Compass className="size-4" />
          <span>404 &middot; Lost in transit</span>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[56px] leading-none font-bold tracking-tight text-[#0e3672]">404</p>
          <h1 className="text-[26px] leading-[1.3] font-semibold text-[#142337]">Page not found</h1>
          <p className="text-[15px] leading-[1.5] text-[#64748b]">
            The page or stay you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>

        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "h-auto gap-2 rounded-[10px] bg-[#0e76e2] px-6 py-[13px] text-[14px] font-semibold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
          )}
        >
          <Home className="size-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
