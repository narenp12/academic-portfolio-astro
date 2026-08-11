import rss from "@astrojs/rss";
import { SITE, PAGES } from "../config";
import { getPublishedCollection } from "../utils/content";
import { withBase } from "../utils/base";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
    const posts = PAGES.blog.isActive !== false ? await getPublishedCollection("posts") : [];
    const publications = PAGES.publications.isActive !== false ? await getPublishedCollection("publications") : [];

    const items = [
        ...posts.map((post: typeof posts[number]) => ({
            title: post.data.title,
            pubDate: new Date(post.data.date || 0),
            description: post.data.description,
            link: withBase(`/posts/${post.id}/`),
        })),
        ...publications.map((pub: typeof publications[number]) => ({
            title: `[Publication] ${pub.data.title}`,
            pubDate: new Date(pub.data.date || 0),
            description: pub.data.description || `Published in ${pub.data.journal || 'Journal'}`,
            link: withBase(`/publications/${pub.id}/`),
        })),
    ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

    return rss({
        title: SITE.title,
        description: SITE.desc,
        // context.site is the bare origin; the feed's own link needs the base too.
        site: new URL(import.meta.env.BASE_URL, context.site || SITE.website).href,
        items,
    });
}
