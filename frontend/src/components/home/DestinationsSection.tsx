import Image from "next/image";
import Link from "next/link";
import { DESTINATIONS } from "@/data/homeData";

export function DestinationsSection() {
  return (
    <section className="w-full bg-[#f3f8ff]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-[72px] sm:px-8 lg:px-20">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[26px] leading-[1.45] font-semibold text-[#142337] sm:text-[30px]">
            Explore destinations
          </h2>
          <p className="text-[15px] leading-[1.45] text-[#64748b]">
            A little inspiration for wherever you want to go next.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((destination) => (
            <Link
              key={destination.id}
              href={destination.href}
              className="group relative flex h-[260px] flex-col justify-end overflow-hidden rounded-[14px] px-5 pb-5"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#071f3d]/35" />
              </div>
              <div className="relative z-10 flex flex-col">
                <h3 className="text-[19px] leading-[1.45] font-semibold text-[#fcfcfc]">
                  {destination.name}
                </h3>
                <p className="text-[13px] leading-[1.45] text-[#fcfcfc]">{destination.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
