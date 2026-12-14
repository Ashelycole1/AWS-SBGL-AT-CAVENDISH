"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Switches between the default dark look and a light theme. The icon shown is
 * driven by CSS (`light:` variant), so server and client render the same markup.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be blocked; the choice still applies to this page */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`grid h-11 w-11 place-items-center text-muted transition-colors hover:text-ink ${className}`}
    >
      <Sun aria-hidden="true" size={17} className="light:hidden" />
      <Moon aria-hidden="true" size={17} className="hidden light:block" />
      <span className="sr-only">Switch between dark and light theme</span>
    </button>
  );
}

/** Runs before first paint: dark unless the visitor chose light before. */
export const themeScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})();`;
