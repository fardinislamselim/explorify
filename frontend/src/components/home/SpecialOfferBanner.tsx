import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SpecialOfferBanner() {
  return (
    <section className="w-full bg-[#fcfcfc]">
      <div className="mx-auto max-w-[1440px] px-5 pb-[72px] sm:px-8 lg:px-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[16px] bg-[#0e3672] px-7 py-8 sm:px-12 sm:py-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <p className="text-[12px] leading-[1.45] font-semibold tracking-wide text-[#b7d8ff] uppercase">
              YOUR NEXT GETAWAY
            </p>
            <h2 className="text-[24px] leading-[1.45] font-semibold text-[#fcfcfc] sm:text-[28px]">
              Make more of your next escape.
            </h2>
            <p className="text-[15px] leading-[1.45] text-[#d8e8fa]">
              Discover special rates on stays selected for you.
            </p>
          </div>

          <Link
            href="/offers"
            className={cn(
              buttonVariants(),
              "h-auto shrink-0 rounded-[10px] bg-[#fcfcfc] px-6 py-[14px] text-[14px] leading-[1.45] font-semibold text-[#0e3672] shadow-none hover:bg-[#e8f1ff]"
            )}
          >
            Explore offers
          </Link>
        </div>
      </div>
    </section>
  );
}
