import type { Metadata } from "next";
import Image from "next/image";
import {
  accentButtonClassName,
  glassClassName,
  pressableClassName,
} from "@/glass";
import { SocialLinks } from "@/SocialLinks";
import portrait from "./lluc.png";

export const metadata: Metadata = {
  title: "Lluc Santamaria",
  description: "AI engineer at Prosper AI",
};

export default function Me() {
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div
        className={`flex flex-col items-center gap-8 rounded-[32px] px-5 py-10 text-center sm:px-8 ${glassClassName}`}
      >
        <div className={`rounded-full p-1 ${accentButtonClassName}`}>
          <Image
            src={portrait}
            alt="Lluc Santamaria"
            preload
            sizes="160px"
            className="size-40 rounded-full"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-extrabold text-4xl tracking-tighter">
            Lluc Santamaria
          </h1>
          <p className="text-night/70 dark:text-white/70">
            AI engineer at Prosper AI
          </p>
        </div>
        <div className="flex w-full justify-center gap-2 sm:gap-3">
          <SocialLinks
            names={["github", "linkedin", "x", "instagram", "email"]}
            linkClassName={`flex aspect-square max-w-14 flex-1 items-center justify-center rounded-full ${glassClassName} ${pressableClassName}`}
          />
        </div>
      </div>
    </main>
  );
}
