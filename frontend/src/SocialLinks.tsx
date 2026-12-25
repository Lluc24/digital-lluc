import { Icon, Logo } from "./icons";

const SOCIAL_LINKS = {
  github: {
    label: "GitHub",
    href: "https://github.com/Lluc24",
    icon: <Logo name="github" />,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/lluc-santamaria/",
    icon: <Logo name="linkedin" />,
  },
  x: {
    label: "X",
    href: "https://x.com/Lluc_24",
    icon: <Logo name="x" />,
  },
  instagram: {
    label: "Instagram",
    href: "https://instagram.com/lluc_24",
    icon: <Logo name="instagram" />,
  },
  email: {
    label: "Email",
    href: "mailto:lluc.santa@gmail.com",
    icon: (
      <Icon path="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm18 2-10 7L2 7" />
    ),
  },
} as const;

export function SocialLinks({
  names,
  linkClassName,
}: {
  names: readonly (keyof typeof SOCIAL_LINKS)[];
  linkClassName: string;
}) {
  return names.map((name) => {
    const { label, href, icon } = SOCIAL_LINKS[name];
    return (
      <a
        key={name}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        title={label}
        className={linkClassName}
      >
        {icon}
      </a>
    );
  });
}
