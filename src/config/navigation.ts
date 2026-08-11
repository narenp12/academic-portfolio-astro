import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "About", isActive: true },
    { href: "/publications", label: "Publications", isActive: true },
    { href: "/projects", label: "Projects", isActive: true },
    { href: "/talks", label: "Talks", isActive: true },
    { href: "/teaching", label: "Teaching", isActive: true },
    // Keep in sync with PAGES.blog.isActive in ./pages.ts — this flag controls the nav link,
    // that one controls whether the pages build. Turning on only one leaves a dead link.
    { href: "/posts", label: "Blog", isActive: false },
    { href: "/tags", label: "Tags", isActive: true },
    { href: "/cv", label: "CV", isActive: true },
];
