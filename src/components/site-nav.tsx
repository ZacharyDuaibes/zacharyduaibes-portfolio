import { profile } from "@/content/profile";
import { Ball, DownloadIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#season", label: "Season" },
  { href: "#highlights", label: "Highlights" },
  { href: "#squad", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header data-nav className="fixed inset-x-0 top-0 z-50 text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="border-b border-line bg-bg/85 backdrop-blur-md transition-colors duration-300 supports-[backdrop-filter]:bg-bg/70">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Zachary Duaibes, back to top">
            <span className="grid size-10 place-items-center rounded-full border-2 border-ink font-display text-lg font-extrabold leading-none tracking-tight transition-colors duration-200 group-hover:border-gold group-hover:text-gold-ink">
              ZD
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted sm:block">
              No. {profile.education.gradYear}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.links.resume}
              download
              className="hidden h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-bg transition-[transform,background-color] duration-200 hover:bg-ink-soft active:scale-95 sm:inline-flex"
            >
              <DownloadIcon width={16} height={16} />
              Résumé
            </a>
            <ThemeToggle />
            <MobileMenu links={navLinks} />
          </div>
        </nav>
      </div>

      {/* Ball-roll scroll indicator: JS sets --p (0–1) on this element. */}
      <div data-scroll-progress className="scroll-progress pointer-events-none" aria-hidden>
        <div className="scroll-progress__line bg-gold" />
        <Ball className="scroll-progress__ball" />
      </div>
    </header>
  );
}
