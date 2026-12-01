export type ProjectStatus = "live" | "in-progress" | "tool";

export interface Project {
  slug: string;
  tag: string;
  title: string;
  description: string;
  /** Short role description shown on the card */
  role?: string;
  /** Live site URL — used for title/image link and "explore" CTA. Optional. */
  siteHref?: string;
  /** GitHub repo URL — always shown in footer. */
  githubHref: string;
  accent: string;
  bgColor: string;
  status: ProjectStatus;
  image?: string;
  /** Public release date, e.g. "Sep 2026" */
  releasedAt?: string;
}

export const projects: Project[] = [
  {
    slug: "sackar-atlas",
    tag: "data · history",
    title: "Sackar Atlas",
    role: "product owner · AI pipeline designer · editorial lead",
    description:
      "Making the 2023 NSW Special Commission of Inquiry into LGBTIQ hate crimes navigable. AI-assisted extraction pipeline with paragraph-level citations — building the public record LGBTIQ organisations will need as the Commission\u2019s recommendations are implemented.",
    siteHref: "https://sackar-atlas.bitsloppy.com",
    githubHref: "https://github.com/bitsloppy/sackar-atlas",
    accent: "#7c3aed",
    bgColor: "#3b1a78",
    status: "in-progress",
    image: "/images/sackar-atlas-hero.jpg",
  },
  {
    slug: "curriculum-remix",
    tag: "data · education",
    title: "Curriculum Remix",
    role: "sole builder",
    description:
      "The same dataset behind curriculum.nsw.edu.au rebuilt as a browsable interface — 88 syllabuses, filterable by learning area, stage, and course type. NSW teachers use this data daily, including at schools like Pymble. Understanding how the curriculum works at the data level matters when you\u2019re trying to help educators get more out of it.",
    siteHref: "https://curriculum-remix.bitsloppy.com",
    githubHref: "https://github.com/bitsloppy/curriculum-remix",
    accent: "#3a9874",
    bgColor: "#1e5c47",
    status: "live",
    image: "/images/curriculum-remix-hero.jpg",
    releasedAt: "Sep 2026",
  },
  {
    slug: "aus-gov-style-rules",
    tag: "ai · reference",
    title: "AGSM Rules",
    role: "sole designer and builder",
    description:
      "The Australian Government Style Manual compiled as 270 portable, AI-native rules — structured by what each check actually requires. As AI drafting embeds in professional work, shared standards matter: either outputs quietly diverge from the guide, or every team reinvents its own prompt. Three formats from paste-into-prompt quickstart to full pipeline kit.",
    githubHref: "https://github.com/bitsloppy/aus-gov-style-rules",
    accent: "#4a6b8c",
    bgColor: "#23405a",
    status: "tool",
    image: "/images/aus-gov-style-rules-hero.jpg",
    releasedAt: "Sep 2026",
  },
];
