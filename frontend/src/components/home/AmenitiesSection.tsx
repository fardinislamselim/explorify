import { HOTEL_AMENITIES } from "@/data/homeData";

export function AmenitiesSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-16 sm:px-8 lg:px-20">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[26px] leading-[1.45] font-semibold text-[#142337] sm:text-[30px]">
            Everything for a relaxing stay
          </h2>
          <p className="text-[15px] leading-[1.45] text-[#64748b]">
            Make the most of your time with amenities designed around you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOTEL_AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              className="flex flex-col gap-2.5 rounded-[12px] bg-[#f3f8ff] p-5 transition-colors hover:bg-[#e8f1ff]"
            >
              <h3 className="text-[16px] leading-[1.45] font-semibold text-[#0e3672]">
                {amenity.title}
              </h3>
              <p className="text-[13px] leading-[1.45] text-[#64748b]">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
