import { GUEST_REVIEWS } from "@/data/homeData";

export function GuestStoriesSection() {
  return (
    <section className="w-full bg-[#fcfcfc]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 pb-[72px] sm:px-8 lg:px-20">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[26px] leading-[1.45] font-semibold text-[#142337] sm:text-[30px]">
            Loved by travellers
          </h2>
          <p className="text-[15px] leading-[1.45] text-[#64748b]">
            A few words from guests who booked with Explorify.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col gap-3.5 rounded-[12px] border border-[#d9e2ec] bg-[#fcfcfc] p-6"
            >
              <p className="text-[15px] leading-[1.45] font-semibold text-[#c77b0a]">
                {review.rating}
              </p>
              <p className="text-[14px] leading-[1.45] text-[#142337]">{review.quote}</p>
              <p className="mt-auto text-[12px] leading-[1.45] font-medium text-[#64748b]">
                {review.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
