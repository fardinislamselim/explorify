import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

interface AuthSplitLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthSplitLayout({ title, description, children }: AuthSplitLayoutProps) {
  return (
    <section className="flex min-h-screen w-full bg-white">
      {/* Left Form Panel */}
      <div className="flex w-full flex-col justify-between px-6 py-10 sm:px-12 lg:w-1/2 lg:px-20 lg:py-14 xl:px-[120px]">
        {/* Top Explorify Logo */}
        <div className="mx-auto w-full max-w-[480px]">
          <Link href="/" aria-label="Explorify Home" className="relative inline-grid shrink-0">
            <div className="relative col-start-1 row-start-1 h-[40px] w-[167px]">
              <Image
                src="/images/logo-title.svg"
                alt="Explorify"
                width={167}
                height={40}
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <div className="pointer-events-none relative col-start-1 row-start-1 mt-[11.37px] ml-[80.28px] size-[21.45px]">
              <Image
                src="/images/logo-icon.png"
                alt=""
                width={22}
                height={22}
                priority
                className="size-full object-contain"
              />
            </div>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-8">
          <div className="mb-7 flex flex-col gap-3">
            <h1 className="font-heading text-[32px] leading-[1.2] font-bold text-[#090a0b] sm:text-[40px]">
              {title}
            </h1>
            <p className="font-heading text-[16px] leading-[1.4] text-[#40474f]">{description}</p>
          </div>

          {children}
        </div>

        <p className="mx-auto w-full max-w-[480px] text-[13px] leading-[1.4] text-[#40474f]">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="font-medium text-[#0e76e2] hover:underline">
            Terms of service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="font-medium text-[#0e76e2] hover:underline">
            Privacy policy
          </Link>
          .
        </p>
      </div>

      {/* Right Travel Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden p-16 lg:flex lg:w-1/2">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-bg.png"
            alt="Explore more with Explorify"
            fill
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#082b56]/48" />
        </div>

        <p className="relative z-10 text-[14px] leading-[1.2] font-bold tracking-wide text-[#fcfcfc] uppercase">
          EXPLORE MORE WITH EXPLORIFY
        </p>

        <div className="relative z-10 flex flex-col gap-4 text-[#fcfcfc]">
          <h2 className="font-heading text-[40px] leading-[1.2] font-bold">
            Your next great story starts here.
          </h2>
          <p className="max-w-[520px] text-[18px] leading-[1.45] text-[#fcfcfc]/90">
            Book curated stays, manage reservations seamlessly, and enjoy every moment of your
            journey.
          </p>
        </div>
      </div>
    </section>
  );
}
