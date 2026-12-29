import { ExternalLink, Globe, Play } from "lucide-react";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/types";

export interface ProjectLink {
  label: string;
  url: string;
  icon: ReactNode;
}

/** The links a project has, in display order. Missing ones are left out. */
export function projectLinks(project: Project): ProjectLink[] {
  const links: { label: string; url: string | null; icon: ReactNode }[] = [
    {
      label: "Live demo",
      url: project.liveUrl,
      icon: <Globe aria-hidden className="size-4" />,
    },
    {
      label: "Video demo",
      url: project.videoUrl,
      icon: <Play aria-hidden className="size-4" />,
    },
    { label: "GitHub", url: project.repoUrl, icon: <GitHubIcon className="size-4" /> },
    {
      label: "Devpost",
      url: project.devpostUrl,
      icon: <ExternalLink aria-hidden className="size-4" />,
    },
  ];
  return links.filter((link): link is ProjectLink => link.url !== null);
}
