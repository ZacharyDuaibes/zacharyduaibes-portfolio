import { profile } from "@/content/profile";
import { DownloadIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { SoccerBall } from "./soccer-ball";
import { ThemeToggle } from "./theme-toggle";
import { PaletteButton, ViewToggle } from "./view-toggle";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#season", label: "Experience" },
  { href: "#highlights", label: "Projects" },
  { href: "#squad", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header data-nav className="fixed inset-x-0 top-0 z-50 text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-rm-blue focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="border-b border-line bg-bg/85 backdrop-blur-md transition-colors duration-300 supports-[backdrop-filter]:bg-bg/70">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8"
        >
          <a href="#top" className="group flex items-center gap-3">
            <span className="sr-only">Zachary Duaibes, back to top</span>
            <span aria-hidden className="grid size-10 place-items-center rounded-full border-2 border-heading font-display text-lg font-extrabold leading-none tracking-tight text-heading transition-colors duration-200 group-hover:border-gold">
              ZD
            </span>
            <span className="hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted sm:flex">
              <span className="hidden xl:inline">No. {profile.shirtNumber}</span>
              <span
                data-match-clock
                className="match-clock min-w-[3.25rem] rounded-full border border-line px-2 py-0.5 text-center tabular-nums tracking-[0.08em] text-heading"
                aria-hidden
              >
                0&apos;
              </span>
            </span>
          </a>

          <ul className="hidden items-center lg:flex xl:gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-nav-link={link.href.slice(1)}
                  className="nav-link relative rounded-full px-2.5 py-2 xl:px-3 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-heading after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ViewToggle />
            <PaletteButton />
            <a
              href={profile.links.resume}
              download
              className="hidden h-10 items-center gap-2 rounded-full bg-rm-blue px-3 text-sm font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:ring-2 active:scale-95 sm:inline-flex xl:px-4"
            >
              <DownloadIcon width={16} height={16} />
              <span className="sr-only xl:not-sr-only">Résumé</span>
            </a>
            <ThemeToggle />
            <MobileMenu links={navLinks} />
          </div>
        </nav>
      </div>

      {/* Ball-roll scroll indicator: JS sets --p (0–1) on this element. */}
      <div data-scroll-progress className="scroll-progress pointer-events-none" aria-hidden>
        <div className="scroll-progress__line bg-gold" />
        <SoccerBall id="nav" className="scroll-progress__ball" />
      </div>
    </header>
  );
}
