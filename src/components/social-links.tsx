import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

export function SocialLinks() {
  return <ul aria-label="Contact links" className="flex items-center">
    {links.map(({ href, label, Icon, external }) => (
      <li key={label}>
        <a href={href} aria-label={label} title={label} className="grid size-11 place-items-center rounded-full hover:text-accent-ink"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon width={18} height={18} />
        </a>
      </li>
    ))}
  </ul>;
}
