import { existsSync } from "node:fs";
import { join } from "node:path";

export const links = {
  email: "mailto:eluecheelip@gmail.com",
  website: "https://edward-lcl.github.io",
  github: "https://github.com/edward-lcl",
  linkedin: "https://linkedin.com/in/edward-lue-chee-lip",
} as const;

export const resumePath = "/resume/Edward-Lue-Chee-Lip-Resume-2027.pdf";
export const resume = existsSync(join(process.cwd(), "public", resumePath))
  ? { label: "Resume (PDF)", url: resumePath }
  : null;

export const contacts = (Object.keys(links) as (keyof typeof links)[]).map((key) => ({
  key,
  url: links[key],
  address: links[key].replace(/^(mailto:|https:\/\/)/, ""),
  label: { email: "Email", website: "Website", github: "GitHub", linkedin: "LinkedIn" }[key],
}));

export const languagePairs = [
  ["/", "/zh/"],
  ["/research/factor-ut/", "/zh/research/factor-ut/"],
] as const;
