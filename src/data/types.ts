export type ReadingSection = {
  code?: string;
  title: string;
  body: readonly string[];
  inlineLinks?: readonly { label: string; url: string }[];
  points?: readonly string[];
  links?: readonly { label: string; url: string }[];
};
