import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

export function SocialLinks() {
  return <ul aria-label="Resume and contact links" className="flex items-center">
    <li><a href={profile.links.resume} target="_blank" rel="noopener noreferrer"
      className="header-resume inline-flex min-h-11 items-center px-2 text-sm font-medium">
      Resume<span className="sr-only"> (opens in a new tab)</span>
    </a></li>
    {links.map(({ href, label, Icon, external }) => (
      <li key={label}>
        <a href={href} aria-label={label} title={label} className="grid size-11 place-items-center rounded-full text-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon width={18} height={18} />
        </a>
      </li>
    ))}
  </ul>;
}
