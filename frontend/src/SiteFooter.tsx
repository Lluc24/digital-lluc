"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialLinks } from "./SocialLinks";

const linkClassName =
  "flex h-11 min-w-11 items-center justify-center hover:text-night dark:hover:text-white";

export function SiteFooter() {
  const hasSocialCard = usePathname() === "/me";
  return (
    <footer className="mx-auto mt-12 flex max-w-3xl items-center justify-center gap-x-3 px-6 py-8 text-night/60 text-sm dark:text-white/60">
      {!hasSocialCard && (
        <SocialLinks
          names={["github", "linkedin", "email"]}
          linkClassName={linkClassName}
        />
      )}
      <Link href="/privacy" className={linkClassName}>
        Privacy
      </Link>
    </footer>
  );
}
