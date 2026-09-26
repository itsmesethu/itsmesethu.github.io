// Known technology names, matched against each project's own description
// text so the case-study page can surface a "Built with" list without
// inventing any technology that isn't literally mentioned in the data.
const KNOWN_TECHNOLOGIES = [
  "React Native",
  "React.js",
  "React JS",
  "React",
  "Next.js",
  "Next JS",
  "TypeScript",
  "JavaScript",
  "SCSS",
  "CSS",
  "HTML",
  "Node.js",
  "Stripe",
  "Google Maps",
  "Azure DevOps",
  "CI/CD",
  "C#",
  ".NET",
  "ASP.NET MVC",
  "MVC",
  "SQL",
  "REST APIs",
  "RESTful",
  "Unity",
  "Python",
];

const DISPLAY_OVERRIDES: Record<string, string> = {
  "React.js": "React",
  "React JS": "React",
  "Next JS": "Next.js",
  RESTful: "REST APIs",
};

export function extractTechStack(description: string): string[] {
  const found = new Set<string>();

  for (const term of KNOWN_TECHNOLOGIES) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`\\b${escaped}\\b`, "i");
    if (pattern.test(description)) {
      found.add(DISPLAY_OVERRIDES[term] ?? term);
    }
  }

  return Array.from(found);
}
