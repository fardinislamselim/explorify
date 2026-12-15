"use client";

import { LogOut, Menu, User as UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { APP_ROUTES } from "@/constants/routes";
import { NAV_LINKS } from "@/data/homeData";
import { useCurrentUser, useLogout } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: user } = useCurrentUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const handleLogout = () => {
    setOpen(false);
    logout();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-transparent bg-[#fcfcfc]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-[100px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-20">
        {/* Explorify Logo */}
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

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[15px] leading-[1.45] whitespace-nowrap transition-colors hover:text-[#0e76e2]",
                  isActive ? "font-semibold text-[#0e76e2]" : "font-medium text-[#142337]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Account Actions */}
        <div className="hidden items-center gap-5 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-2xl border border-[#d9e2ec] bg-[#f3f8ff] px-3.5 py-2">
                <UserIcon className="size-4 text-[#0e76e2]" />
                <span className="max-w-35 truncate text-[13px] font-semibold text-[#142337]">
                  {user.fullName}
                </span>
                <span className="rounded bg-[#0e3672] px-1.5 py-0.5 text-[10px] font-semibold text-white uppercase">
                  {user.role}
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="h-auto gap-1.5 rounded-2xl border-[#d9e2ec] px-4 py-2.5 text-[13px] font-semibold text-[#142337] hover:bg-[#f3f8ff]"
              >
                <LogOut className="size-4" />
                {isLoggingOut ? "Signing out..." : "Sign out"}
              </Button>
            </div>
          ) : (
            <>
              <Link
                href={APP_ROUTES.LOGIN}
                className="text-[14px] leading-[1.45] font-medium whitespace-nowrap text-[#0e3672] transition-colors hover:text-[#0e76e2]"
              >
                Sign in
              </Link>
              <Link
                href={APP_ROUTES.REGISTER}
                className={cn(
                  buttonVariants(),
                  "h-auto rounded-2xl bg-[#0e76e2] px-6 py-3.5 text-[14px] leading-[1.45] font-semibold text-[#fcfcfc] shadow-none hover:bg-[#0b63be]"
                )}
              >
                Create account
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
              <Menu className="size-6 text-[#142337]" />
            </SheetTrigger>
            <SheetContent side="right" className="w-75 bg-[#fcfcfc] p-6">
              <SheetHeader className="text-left">
                <SheetTitle className="text-[18px] font-bold text-[#142337]">Explorify</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-4">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2 text-[15px] transition-colors hover:bg-[#f3f8ff]",
                        isActive ? "font-semibold text-[#0e76e2]" : "font-medium text-[#142337]"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-4 flex flex-col gap-3 border-t border-[#d9e2ec] pt-4">
                  {user ? (
                    <>
                      <div className="flex items-center gap-2 rounded-lg bg-[#f3f8ff] px-3 py-2.5">
                        <UserIcon className="size-4 text-[#0e76e2]" />
                        <span className="truncate text-[14px] font-semibold text-[#142337]">
                          {user.fullName}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="h-auto w-full gap-2 rounded-2xl border-[#d9e2ec] py-3 text-[14px] font-semibold text-[#142337]"
                      >
                        <LogOut className="size-4" />
                        {isLoggingOut ? "Signing out..." : "Sign out"}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link
                        href={APP_ROUTES.LOGIN}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-2 text-center text-[14px] font-medium text-[#0e3672] hover:bg-[#f3f8ff]"
                      >
                        Sign in
                      </Link>
                      <Link
                        href={APP_ROUTES.REGISTER}
                        onClick={() => setOpen(false)}
                        className={cn(
                          buttonVariants(),
                          "h-auto rounded-2xl bg-[#0e76e2] px-6 py-3 text-[14px] font-semibold text-[#fcfcfc] hover:bg-[#0b63be]"
                        )}
                        rounded-2xl
                      >
                        Create account
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
