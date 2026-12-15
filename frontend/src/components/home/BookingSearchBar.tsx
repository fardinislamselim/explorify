"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";

export function BookingSearchBar() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 guests · 1 room");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests.trim()) params.set("guests", guests.trim());
    const query = params.toString();
    router.push(query ? `/hotels?${query}` : "/hotels");
  };

  return (
    <section aria-label="Booking search" className="w-full bg-[#f3f8ff]">
      <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 lg:px-20">
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 items-center gap-4 rounded-[14px] border border-[#d9e2ec] bg-[#fcfcfc] px-2.5 py-3 md:grid-cols-2 lg:grid-cols-[310px_205px_205px_280px_1fr] lg:gap-0"
        >
          <div className="flex flex-col gap-1 px-5 py-1 lg:border-r lg:border-[#e2e8f0]">
            <label
              htmlFor="search-destination"
              className="text-[12px] leading-[1.45] font-semibold text-[#142337]"
            >
              DESTINATION
            </label>
            <input
              id="search-destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where are you going?"
              className="w-full bg-transparent text-[14px] leading-[1.45] text-[#142337] placeholder:text-[#64748b] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1 px-5 py-1 lg:border-r lg:border-[#e2e8f0]">
            <label
              htmlFor="search-checkin"
              className="text-[12px] leading-[1.45] font-semibold text-[#142337]"
            >
              CHECK IN
            </label>
            <input
              id="search-checkin"
              type="text"
              onFocus={(e) => {
                e.currentTarget.type = "date";
              }}
              onBlur={(e) => {
                if (!e.currentTarget.value) e.currentTarget.type = "text";
              }}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              placeholder="Add date"
              className="w-full bg-transparent text-[14px] leading-[1.45] text-[#142337] placeholder:text-[#64748b] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1 px-5 py-1 lg:border-r lg:border-[#e2e8f0]">
            <label
              htmlFor="search-checkout"
              className="text-[12px] leading-[1.45] font-semibold text-[#142337]"
            >
              CHECK OUT
            </label>
            <input
              id="search-checkout"
              type="text"
              onFocus={(e) => {
                e.currentTarget.type = "date";
              }}
              onBlur={(e) => {
                if (!e.currentTarget.value) e.currentTarget.type = "text";
              }}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              placeholder="Add date"
              className="w-full bg-transparent text-[14px] leading-[1.45] text-[#142337] placeholder:text-[#64748b] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1 px-5 py-1">
            <label
              htmlFor="search-guests"
              className="text-[12px] leading-[1.45] font-semibold text-[#142337]"
            >
              GUESTS &amp; ROOMS
            </label>
            <input
              id="search-guests"
              type="text"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="2 guests · 1 room"
              className="w-full bg-transparent text-[14px] leading-[1.45] text-[#64748b] placeholder:text-[#64748b] focus:text-[#142337] focus:outline-none"
            />
          </div>

          <div className="px-2 md:col-span-2 lg:col-span-1 lg:px-0">
            <Button
              type="submit"
              className="h-auto w-full rounded-[10px] bg-[#0e76e2] px-6 py-[14px] text-[14px] leading-[1.45] font-semibold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
            >
              Search stays
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
