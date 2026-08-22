import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About Me",
        subtitle: "",
        isActive: true,
    },
    // Gated off while there are no posts; blogging happens on naren-p.com.
    blog: {
        title: "Blog",
        subtitle: "",
        isActive: false,
    },
    // Deliberately not "Publications" — nothing here is peer reviewed, and a reader who clicks
    // that heading and finds coursework discounts everything else on the site. Key must match
    // the URL segment (/papers), which Navbar.astro derives from NAV_LINKS hrefs.
    papers: {
        title: "Papers & Preprints",
        subtitle: "Undergraduate research and course papers, with code and data for each. None peer reviewed.",
        isActive: true,
    },
    talks: {
        title: "Talks & Presentations",
        subtitle: "Conference, seminar, and showcase presentations.",
        isActive: true,
    },
    projects: {
        title: "Code & Projects",
        subtitle: "Released software and research code. Selected work first, everything else below it.",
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
