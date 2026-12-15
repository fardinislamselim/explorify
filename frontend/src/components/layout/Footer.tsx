import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/homeData";

export function Footer() {
  return (
    <footer className="w-full bg-[#0e3672] text-[#fcfcfc]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 pt-14 pb-9 sm:px-8 lg:px-20">
        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[340px_1fr_1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Link href="/" className="text-[24px] leading-[1.45] font-bold text-[#fcfcfc]">
              Explorify
            </Link>
            <p className="text-[14px] leading-[1.45] text-[#d8e8fa]">
              Make every journey a story worth sharing.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-2.5">
              <h3 className="text-[14px] leading-[1.45] font-semibold text-[#fcfcfc]">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-[1.45] text-[#d8e8fa] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12px] leading-[1.45] text-[#d8e8fa] sm:flex-row sm:items-center">
          <p>&copy; 2025 Explorify. All rights reserved.</p>
          <p>English &nbsp;&middot;&nbsp; USD</p>
        </div>
      </div>
    </footer>
  );
}
