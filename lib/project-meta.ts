import type { Project } from "@/data/types";

export function projectMeta(project: Project): string {
  return [project.context, project.date, project.status].filter(Boolean).join(", ");
}
