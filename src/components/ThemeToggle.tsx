"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Switches between light and dark. The icon shown is driven by CSS
 * (`dark:` variant), so server and client render the same markup.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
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
      className={`grid h-11 w-11 place-items-center text-header-ink transition-colors hover:bg-white/10 ${className}`}
    >
      <Moon aria-hidden="true" size={18} className="dark:hidden" />
      <Sun aria-hidden="true" size={18} className="hidden dark:block" />
      <span className="sr-only">Switch between light and dark theme</span>
    </button>
  );
}

/** Runs before first paint (inlined in <head>) so there is no flash of the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})();`;
