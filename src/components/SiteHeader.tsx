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

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-header/95 text-header-ink backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-contrast"
      >
        Skip to content
      </a>
      <div className="flex h-16 items-stretch">
        <div className="flex items-center border-r border-white/10 pl-5 sm:pl-6">
          <Logo compact />
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {headerNav.primary.slice(0, 1).map((href) => (
            <NavLink key={href} href={href} active={isActive(pathname, href)} onNavigate={close} />
          ))}
          <div ref={aboutRef} className="relative">
            <button
              type="button"
              aria-expanded={aboutOpen}
              aria-controls="about-menu"
              onClick={() => setAboutOpen((o) => !o)}
              className={`flex h-11 items-center gap-1 px-3 text-sm font-medium transition-colors hover:text-accent ${
                aboutActive ? "text-accent" : "text-header-muted"
              }`}
            >
              About
              <ChevronDown
                aria-hidden="true"
                size={15}
                className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`}
              />
            </button>
            <ul
              id="about-menu"
              hidden={!aboutOpen}
              className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 border border-white/10 bg-header p-2 shadow-2xl"
            >
              {headerNav.about.map((href) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className="block px-3 py-2.5 hover:bg-white/10 aria-[current=page]:text-accent"
                  >
                    <span className="block text-sm font-semibold">{byHref[href].label}</span>
                    <span className="block text-xs text-header-muted">{byHref[href].blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {headerNav.primary.slice(1).map((href) => (
            <NavLink key={href} href={href} active={isActive(pathname, href)} onNavigate={close} />
          ))}
        </nav>

        <div className="ml-auto flex items-stretch">
          <div className="flex items-center px-2">
            <ThemeToggle />
          </div>
          <Link
            href="/#join"
            onClick={close}
            className="flex items-center bg-accent px-4 font-mono text-sm font-bold text-accent-contrast transition-colors hover:bg-[#ffad33] sm:px-6"
          >
            Join us
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid w-14 place-items-center border-l border-white/10 lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-header lg:hidden"
      >
        <ul className="grid gap-px bg-white/10 sm:grid-cols-2">
          {nav.map((item) => (
            <li key={item.href} className="bg-header">
              <Link
                href={item.href}
                onClick={close}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex flex-col px-5 py-4 hover:bg-white/5 aria-[current=page]:text-accent"
              >
                <span className="font-semibold">{item.label}</span>
                <span className="text-sm text-header-muted">{item.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function NavLink({
  href,
  active,
  onNavigate,
}: {
  href: string;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex h-11 items-center px-3 text-sm font-medium transition-colors hover:text-accent ${
        active ? "text-accent" : "text-header-muted"
      }`}
    >
      {byHref[href].label}
    </Link>
  );
}
