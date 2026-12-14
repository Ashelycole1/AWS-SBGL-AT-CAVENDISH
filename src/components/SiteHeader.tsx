"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { headerNav, nav } from "@/data/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const byHref = Object.fromEntries(nav.map((n) => [n.href, n]));

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes whatever is open; a click outside closes the About menu.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (menuOpen) menuButtonRef.current?.focus();
      setMenuOpen(false);
      setAboutOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  const close = () => {
    setMenuOpen(false);
    setAboutOpen(false);
  };

  const aboutActive = headerNav.about.some((h) => isActive(pathname, h));
  const link = (active: boolean) =>
    `flex h-11 items-center px-3.5 text-[13px] font-medium transition-colors hover:text-green-ink ${
      active ? "text-green-ink" : "text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-header backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-green focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <div className="flex h-16 items-stretch">
        <div className="flex items-center border-r border-line px-4 sm:px-6">
          <Logo compact />
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center lg:flex">
          <Link href="/" onClick={close} aria-current={pathname === "/" ? "page" : undefined} className={link(pathname === "/")}>
            Home
          </Link>
          <div ref={aboutRef} className="relative">
            <button
              type="button"
              aria-expanded={aboutOpen}
              aria-controls="about-menu"
              onClick={() => setAboutOpen((o) => !o)}
              className={`${link(aboutActive)} gap-1`}
            >
              About
              <ChevronDown aria-hidden="true" size={14} className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
            </button>
            <ul
              id="about-menu"
              hidden={!aboutOpen}
              className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 border border-line bg-panel p-1.5 shadow-2xl"
            >
              {headerNav.about.map((href) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className="block px-3 py-2.5 hover:bg-panel-2 aria-[current=page]:text-green-ink"
                  >
                    <span className="block text-sm font-semibold">{byHref[href].label}</span>
                    <span className="block text-xs text-muted">{byHref[href].blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {headerNav.primary.slice(1).map((href) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={isActive(pathname, href) ? "page" : undefined}
              className={link(isActive(pathname, href))}
            >
              {byHref[href].label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-stretch">
          <div className="flex items-center px-1">
            <ThemeToggle />
          </div>
          <Link
            href="/#join"
            onClick={close}
            className="flex items-center bg-green px-4 font-mono text-sm font-bold text-black transition-colors hover:bg-[#82ee5b] sm:px-6"
          >
            Join AWS SBG
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid w-14 place-items-center border-l border-line lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {nav.map((item) => (
            <li key={item.href} className="bg-bg">
              <Link
                href={item.href}
                onClick={close}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex flex-col px-5 py-4 hover:bg-panel aria-[current=page]:text-green-ink"
              >
                <span className="font-semibold">{item.label}</span>
                <span className="text-sm text-muted">{item.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
