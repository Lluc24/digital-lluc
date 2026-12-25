import Link from "next/link";
import { Icon, Logo } from "./icons";

const EXTERNAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Lluc24",
    icon: <Logo name="github" />,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/lluc-santamaria/",
    icon: <Logo name="linkedin" />,
  },
  {
    label: "Email",
    href: "mailto:lluc.santa@gmail.com",
    icon: (
      <Icon path="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm18 2-10 7L2 7" />
    ),
  },
] as const;

const linkClassName =
  "flex h-11 min-w-11 items-center justify-center hover:text-night dark:hover:text-white";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-12 flex max-w-3xl items-center justify-center gap-x-3 px-6 py-8 text-night/60 text-sm dark:text-white/60">
      {EXTERNAL_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={link.label}
          title={link.label}
          className={linkClassName}
        >
          {link.icon}
        </a>
      ))}
      <Link href="/privacy" className={linkClassName}>
        Privacy
      </Link>
    </footer>
  );
}
