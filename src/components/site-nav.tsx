import { profile } from "@/content/profile";
import { DownloadIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { SoccerBall } from "./soccer-ball";
import { ViewToggle } from "./view-toggle";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#season", label: "Experience" },
  { href: "#highlights", label: "Projects" },
  { href: "#squad", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header data-nav className="site-nav fixed inset-x-0 top-0 z-50 text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-rm-blue focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="site-nav__bar bg-bg">
        <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
          <a href="#top" className="group flex shrink-0 items-center">
            <span className="sr-only">Zachary Duaibes, back to top</span>
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-full border-2 border-heading font-display text-lg font-extrabold leading-none tracking-tight text-heading transition-colors duration-200 group-hover:border-gold"
            >
              ZD
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-nav-link={link.href.slice(1)}
                  className="nav-link relative rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-heading after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ViewToggle />
            <a
              href={profile.links.resume}
              download
              className="inline-flex h-10 items-center gap-2 rounded-full bg-rm-blue px-3 text-xs font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:ring-2 active:scale-95 sm:px-4 sm:text-sm"
            >
              <DownloadIcon width={16} height={16} className="hidden sm:block" />
              Résumé
            </a>
            <MobileMenu links={navLinks} />
          </div>
        </nav>
      </div>

      {/* Progress line: JS sets --p (0–1). The ball carries the match minute with it. */}
      <div data-scroll-progress className="scroll-progress pointer-events-none" aria-hidden>
        <div className="scroll-progress__line bg-gold" />
        <div className="scroll-progress__rider">
          <SoccerBall id="nav" className="scroll-progress__ball" />
          <span data-match-clock className="scroll-progress__minute">
            0&apos;
          </span>
        </div>
      </div>
    </header>
  );
}
