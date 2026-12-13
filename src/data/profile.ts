import { scope } from "./experience.ts";
import { publications } from "./publications.ts";

export const profile = {
  name: "Edward Lue Chee Lip",
  headline: "AI Systems Engineer & Researcher | LLM Agents, Evaluation & Data Infrastructure",
  location: "Fort Collins, CO · Remote / Open to Relocation",
  portrait: "/edward-with-dog-reframed.webp",
} as const;

export const firstAuthor = publications.filter(paper => paper.role === "First author");
export const highlights = [
  {
    label: `${firstAuthor.length}× first author`,
    text: "AI research at AAAI 2026, NeurIPS 2026 and COLM 2026, plus an AAAI-27 oral.",
  },
  {
    label: `${scope.deals} open deals`,
    text: `Tracked by Talos & Node Zero, the AI operations platform I built solo, across ${scope.channels} active project channels.`,
  },
  {
    label: `Up to ${scope.teams} teams`,
    text: `Evaluation, verification and agent tooling across concurrent research groups, contributing to ${publications.length} accepted papers.`,
  },
] as const;
