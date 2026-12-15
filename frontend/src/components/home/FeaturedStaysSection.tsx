import Image from "next/image";
import Link from "next/link";
import { FEATURED_STAYS } from "@/data/homeData";

export function FeaturedStaysSection() {
  return (
    <section className="w-full bg-[#fcfcfc]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-[72px] sm:px-8 lg:px-20">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[26px] leading-[1.45] font-semibold text-[#142337] sm:text-[30px]">
              Stays worth travelling for
            </h2>
            <p className="text-[15px] leading-[1.45] text-[#64748b]">
              Handpicked places for a getaway to remember.
            </p>
          </div>
          <Link
            href="/hotels"
            className="text-[14px] leading-[1.45] font-semibold whitespace-nowrap text-[#0e76e2] transition-colors hover:text-[#0b63be]"
          >
            View all stays &nbsp;&rarr;
          </Link>
        </div>

        {/* Hotel Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_STAYS.map((stay) => (
            <article
              key={stay.id}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-[#d9e2ec] bg-[#fcfcfc] transition-shadow hover:shadow-md"
            >
              <div className="relative h-[210px] w-full overflow-hidden">
                <Image
                  src={stay.image}
                  alt={stay.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-5 pt-[18px] pb-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] leading-[1.45] font-semibold text-[#142337]">
                    {stay.name}
                  </h3>
                  <span className="shrink-0 text-[14px] leading-[1.45] font-semibold text-[#c77b0a]">
                    &#9733; {stay.rating}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.45] text-[#64748b]">{stay.location}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <p className="text-[16px] leading-[1.45] font-semibold text-[#0e3672]">
                    ${stay.pricePerNight}{" "}
                    <span className="font-semibold text-[#0e3672]">/ night</span>
                  </p>
                  <Link
                    href={stay.href}
                    className="text-[13px] leading-[1.45] font-medium text-[#0e76e2] transition-colors hover:text-[#0b63be]"
                  >
                    View stay &nbsp;&rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
