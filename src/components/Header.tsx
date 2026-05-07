"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { clsx } from "clsx";
import { navigation } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";
import { ReservationButton } from "./ReservationButton";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-40 transition duration-500",
          scrolled
            ? "bg-ivory/88 shadow-[0_10px_40px_rgba(23,20,18,0.08)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div
          className={clsx(
            "mx-auto flex h-20 max-w-7xl items-center justify-between border-x border-current/10 px-4 transition-colors md:px-8",
            scrolled ? "text-ink" : "text-ivory",
          )}
        >
          <Link href="/" className="font-serif text-3xl italic leading-none">
            Splendido
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link text-[0.68rem] font-bold uppercase tracking-[0.2em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <ReservationButton variant={scrolled ? "dark" : "light"} />
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="fixed right-4 top-[1.125rem] grid size-11 place-items-center border border-current/25 bg-ink/10 backdrop-blur md:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
