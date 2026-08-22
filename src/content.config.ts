import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const links = z.array(z.object({
    label: z.string(),
    // Absolute URL, or a root-relative in-site path that `withBase` will prefix.
    // Anything else is a typo that would otherwise ship as a dead link.
    href: z.string().refine(
        (v) => /^https?:\/\//.test(v) || v.startsWith("/"),
        { message: "href must be an http(s) URL or start with '/'" },
    ),
    // Root-relative hrefs are in-site: set false so they get base-prefixed and
    // open in the same tab.
    external: z.boolean().optional(),
}));

const publications = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
    schema: z.object({
        title: z.string(),
        author: z.string().optional(),
        date: z.string().optional(),
        journal: z.string().optional(),
        draft: z.boolean().optional(),
        external_url: z.string().optional(),
        links: links.optional(),
        image: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
    }),
});

const talks = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        event: z.string().optional(),
        draft: z.boolean().optional(),
        external_url: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        image: z.string().optional(),
    }),
});

const posts = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        description: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        draft: z.boolean().optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
    }),
});

const teaching = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
    schema: z.object({
        title: z.string(),
        institution: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        draft: z.boolean().optional(),
        external_url: z.string().url().optional(),
        // Teaching entries are roles held over a span, not artifacts published on a day.
        // `period` is what the card shows; `date` is the role's start, used only to sort.
        period: z.string().optional(),
        date: z.string().optional(),
    }),
});

const bio = defineCollection({
    loader: glob({ pattern: "bio.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        avatar: z.string(),
        shortBio: z.string().optional(),
        institution: z.string().optional(),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        draft: z.boolean().optional(),
        // Lifts an entry into the "Selected work" group on the listing page. Keep this to a
        // handful — the point is a shortlist, and every extra flag dilutes the ones before it.
        featured: z.boolean().optional(),
        external_url: z.string().optional(),
        links: links.optional(),
        image: z.string().optional(),
    }),
});

const cvTimelineItem = z.object({
    role: z.string(),
    subtitle: z.string(),
    location: z.string().optional(),
    period: z.string(),
    description: z.string().optional(),
    bullets: z.array(z.string()).optional(),
});

const cv = defineCollection({
    loader: glob({ pattern: "cv.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        contact: z.array(z.string()).optional(),
        pdf: z.string().optional(),
        sections: z.array(z.object({
            heading: z.string(),
            blocks: z.array(z.discriminatedUnion("type", [
                z.object({ type: z.literal("timeline"), items: z.array(cvTimelineItem) }),
                z.object({ type: z.literal("list"), items: z.array(z.string()) }),
                z.object({ type: z.literal("prose"), text: z.string() }),
            ])),
        })).optional(),
    }),
});

export const collections = {
    'publications': publications,
    'talks': talks,
    'posts': posts,
    'bio': bio,
    'projects': projects,
    'cv': cv,
    'teaching': teaching,
};
