import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { buttonGhost } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell py-28 md:py-40">
      <Reveal>
        <h2 id="contact-title" className="display text-5xl md:text-8xl">
          Let’s talk markets, code, or both
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-xl break-all text-copper-ink underline decoration-1 underline-offset-[6px] hover:decoration-2 md:text-3xl"
        >
          {profile.email}
        </a>
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnetic>
            <CopyEmailButton />
          </Magnetic>
          <Magnetic>
            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonGhost}
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonGhost}
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          </Magnetic>
          {profile.devpost && (
            <Magnetic>
              <a
                href={profile.devpost.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonGhost}
              >
                Devpost
              </a>
            </Magnetic>
          )}
        </div>
      </Reveal>
    </section>
  );
}
