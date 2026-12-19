export type Project = {
  id: "linksy" | "frzi-labs" | "friziprompts" | "ithink";
  name: string;
  tag: string;
  description: string;
  href: string;
  buttonLabel: string;
  stack: string[];
};

/**
 * Projects are hardcoded on purpose.
 * The public site must keep showing work even if an external
 * database or auth service is unavailable.
 */
export const PROJECTS: Project[] = [
  {
    id: "linksy",
    name: "Linksy",
    tag: "Messaging app",
    description:
      "A private messaging app with view once photos, live presence and visual themes.",
    href: "https://hey-ankit.vercel.app",
    buttonLabel: "Open Linksy",
    stack: ["Realtime chat", "View once photos", "Themes"],
  },
  {
    id: "frzi-labs",
    name: "Frzi Labs",
    tag: "Learning tool",
    description:
      "An interactive periodic table with all 118 elements, made for students and teachers.",
    href: "https://frzilabs.vercel.app",
    buttonLabel: "Open Frzi Labs",
    stack: ["118 elements", "Interactive", "Chemistry"],
  },
  {
    id: "friziprompts",
    name: "FrziPrompts",
    tag: "Prompts AI",
    description:
      "An AI master prompt generator for image, video and text models.",
    href: "https://frziprompts.vercel.app",
    buttonLabel: "Open FrziPrompts",
    stack: ["Prompt generator", "Image models", "Video models"],
  },
  {
    id: "ithink",
    name: "iThink",
    tag: "Live project",
    description: "iThink, live on Vercel.",
    href: "https://i-thinkchat.vercel.app",
    buttonLabel: "Open iThink",
    stack: ["Vercel", "Live"],
  },
];
