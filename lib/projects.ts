import rawProjects from "@/public/projects.json";

export type Project = {
  title: string;
  githubUsername: string;
  repoName: string;
  description: string;
  imageUrl: string;
  tags?: string[];
  categories?: string[];
};

type RawProject = Omit<Project, "description"> & {
  description: string | string[];
};

function normalizeProject(project: RawProject): Project {
  return {
    ...project,
    description: Array.isArray(project.description)
      ? project.description.join("\n\n")
      : project.description,
  };
}

const FEATURED_LIMIT = 4;

export const allProjects: Project[] = (rawProjects as RawProject[]).map(
  normalizeProject
);

export function getFeaturedProjects(): Project[] {
  return allProjects
    .filter((project) => project.categories?.includes("featured"))
    .slice(0, FEATURED_LIMIT);
}

export type ProjectCategory = {
  name: string;
  projects: Project[];
};

export function getProjectsByCategory(): ProjectCategory[] {
  const order: string[] = [];
  const byCategory = new Map<string, Project[]>();

  for (const project of allProjects) {
    const names = project.categories?.length
      ? project.categories
      : ["other"];
    for (const name of names) {
      if (!byCategory.has(name)) {
        byCategory.set(name, []);
        order.push(name);
      }
      byCategory.get(name)?.push(project);
    }
  }

  return order
    .sort((a, b) => (a === "featured" ? -1 : b === "featured" ? 1 : 0))
    .map((name) => ({ name, projects: byCategory.get(name) ?? [] }));
}
