import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

export default function Loading() {
  return (
    <section
      role="status"
      aria-label="Loading..."
      className="flex min-h-[70vh] w-full items-center justify-center bg-[#fcfcfc] px-5 py-20"
    >
      <div className="flex w-full max-w-[380px] flex-col items-center gap-5 rounded-[14px] border border-[#d9e2ec] bg-white px-8 py-10 text-center shadow-xs">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#f3f8ff]">
          <LoadingSpinner size="lg" label="Loading..." />
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-[18px] leading-[1.45] font-semibold text-[#142337]">
            Preparing your stay
          </p>
          <p className="text-[14px] leading-[1.45] text-[#64748b]">
            Please wait a moment while we load the page.
          </p>
        </div>
      </div>
    </section>
  );
}
