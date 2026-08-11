import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About Me",
        subtitle: "",
        isActive: true,
    },
    // No posts written yet. Flip isActive back to true once src/content/posts/ has entries —
    // an empty Blog tab in the nav is worse than no tab.
    blog: {
        title: "Blog",
        subtitle: "",
        isActive: false,
    },
    publications: {
        title: "Publications",
        subtitle: "Undergraduate course papers and preprints. Not peer reviewed.",
        isActive: true,
    },
    talks: {
        title: "Talks & Presentations",
        subtitle: "Conference, seminar, and showcase presentations.",
        isActive: true,
    },
    projects: {
        title: "Code & Projects",
        subtitle: "Coursework, industry work, and released software.",
        isActive: true,
    },
    teaching: {
        title: "Teaching",
        subtitle: "Course modules, lab sessions, and teaching tools.",
        isActive: true,
    },
    // These two pages build their own subheading — the tags index from the tag count, the CV
    // from cv.md — so a subtitle here would never render.
    tags: {
        title: "Tags",
        subtitle: "",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "",
        isActive: true,
    },
};
