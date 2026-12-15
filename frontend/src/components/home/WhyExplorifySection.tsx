import { WHY_EXPLORIFY_BENEFITS } from "@/data/homeData";

export function WhyExplorifySection() {
  return (
    <section className="w-full bg-[#fcfcfc]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-[72px] sm:px-8 lg:px-20">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[26px] leading-[1.45] font-semibold text-[#142337] sm:text-[30px]">
            More reasons to book with us
          </h2>
          <p className="text-[15px] leading-[1.45] text-[#64748b]">
            Thoughtful details make every part of your trip easier.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_EXPLORIFY_BENEFITS.map((benefit) => (
            <div
              key={benefit.number}
              className="flex flex-col gap-3 rounded-[12px] bg-[#f3f8ff] p-6"
            >
              <span className="text-[14px] leading-[1.45] font-bold text-[#0e76e2]">
                {benefit.number}
              </span>
              <h3 className="text-[18px] leading-[1.45] font-semibold text-[#142337]">
                {benefit.title}
              </h3>
              <p className="text-[14px] leading-[1.45] text-[#64748b]">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
