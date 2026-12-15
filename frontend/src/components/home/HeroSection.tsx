import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[420px] w-full items-center overflow-hidden lg:h-[480px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="Luxury resort and hostel escape"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#082c50]/53" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-4 px-5 py-16 sm:px-8 lg:px-20">
        <p className="text-[14px] leading-[1.45] font-semibold tracking-[1.5px] text-[#fcfcfc] uppercase">
          FIND YOUR PERFECT STAY
        </p>
        <h1 className="max-w-[680px] text-[34px] leading-[1.2] font-bold text-[#fcfcfc] sm:text-[42px] lg:text-[48px]">
          Find a place that feels
          <br />
          like your kind of escape.
        </h1>
        <p className="max-w-[560px] text-[16px] leading-[1.45] font-normal text-[#fcfcfc] sm:text-[17px]">
          Discover memorable stays, wherever your next journey takes you.
        </p>
      </div>
    </section>
  );
}
