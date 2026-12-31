"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navigation, profile } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";

const sectionIds = navigation.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const menu = useRef<HTMLDialogElement>(null);

  // The menu only exists below the lg breakpoint, so close it when crossing.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:pt-5">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-4xl items-center justify-between rounded-full border border-line bg-ink/75 pl-3 pr-2 shadow-[0_16px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
      >
        <Link href="/#home" aria-label={`${profile.name}, home`} className="group grid size-12 place-items-center rounded-full">
          <Logo className="h-6 w-auto transition-transform duration-500 ease-out-soft group-hover:-rotate-6 group-hover:scale-110" />
        </Link>

        <ul className="hidden items-center lg:flex">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="block rounded-full px-4 py-2.5 text-sm text-muted transition-colors duration-300 hover:text-fg aria-[current]:bg-white/[0.08] aria-[current]:text-fg"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a href={profile.resumeUrl} download className={buttonClass("primary", "!min-h-12 !px-5 text-sm")}>
            Resume
            <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="grid size-12 place-items-center rounded-full text-fg lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none translate-y-3 bg-ink text-fg opacity-0 transition-[opacity,translate,display,overlay] duration-300 transition-discrete open:translate-y-0 open:opacity-100 starting:open:translate-y-3 starting:open:opacity-0"
      >
        <div className="flex min-h-full flex-col px-6 pb-8 pt-3 sm:pt-5">
          <div className="flex h-16 items-center justify-between">
            <Logo className="h-7 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="grid size-12 place-items-center rounded-full border border-line"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <ul className="my-auto py-6">
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-b border-line">
                <Link
                  href={`/#${id}`}
                  onClick={closeMenu}
                  aria-current={active === id ? "location" : undefined}
                  className="block py-3.5 font-display text-[2rem] font-medium tracking-[-0.03em] aria-[current]:text-violet"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
      </dialog>
    </header>
  );
}
