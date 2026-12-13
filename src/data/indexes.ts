import { researchArcs, framework, latestWriting, topics, publishedElsewhere } from "./notes";
import { visibleSystems, walkthroughUrl } from "./projects";
import { publications } from "./publications";

export const notesIntro = "I follow failures from memory and agents into the verifiers and institutions around them. These notes ask how the resulting feedback loops can stay open to correction.";
export const noteGroups = [
  { id: "recent", title: "Recent writing", notes: [framework, ...latestWriting] },
  ...topics,
  { id: "elsewhere", title: "Published elsewhere", notes: publishedElsewhere },
];

export const mapDescription = "A guide to every research page, project, and notebook essay on Edward’s personal site.";
export const mapGroups = [
  {
    title: "Start here",
    entries: [
      { title: "Home", url: "/", detail: "Research, projects, and a little about me" },
      { title: "中文首页", url: "/zh/", detail: "研究、项目与个人介绍" },
      { title: "CV", url: "/cv/", detail: "Publications and experience · printable" },
      { title: "Field notes", url: "/notes/", detail: "Writing organized by question" },
    ],
  },
  {
    title: "Research",
    entries: [
      ...publications.map(paper => ({
        title: paper.title,
        url: paper.url ?? paper.resources[0].url,
        detail: paper.venue,
      })),
      { title: "Factor(U,T) · 中文解读", url: "/zh/research/factor-ut/", detail: "只看计划，够吗？" },
    ],
  },
  {
    title: "Projects",
    entries: [
      ...visibleSystems.map(project => ({ title: project.name, url: project.url, detail: project.kind })),
      { title: "Try Eval Evidence", url: walkthroughUrl, detail: "A reproducible synthetic walkthrough" },
    ],
  },
  {
    title: "Notebook",
    entries: researchArcs.map(note => ({ title: note.title, url: note.url, detail: `Text revised ${note.revised}` })),
  },
];

export const artifactCaption = "Source material · availability checked 11 September 2026";
export const summary = {
  label: "Research summary",
  title: "The question, the test, the limits.",
  text: "A compact reference for what we tested, what the result supports, and what would challenge it.",
};
