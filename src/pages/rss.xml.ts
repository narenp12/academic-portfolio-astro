import rss from "@astrojs/rss";
import { SITE, PAGES } from "../config";
import { getPublishedCollection } from "../utils/content";
import { withBase } from "../utils/base";

export async function GET(context: any) {
    const posts = PAGES.blog.isActive !== false ? await getPublishedCollection("posts") : [];
    const publications = PAGES.publications.isActive !== false ? await getPublishedCollection("publications") : [];

    const items = [
        ...posts.map((post: any) => ({
            title: post.data.title,
            pubDate: post.data.date,
            description: post.data.description,
            link: withBase(`/posts/${post.id}/`),
        })),
        ...publications.map((pub: any) => ({
            title: `[Publication] ${pub.data.title}`,
            pubDate: pub.data.date,
            description: pub.data.description || `Published in ${pub.data.journal || 'Journal'}`,
            link: withBase(`/publications/${pub.id}/`),
        })),
    ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    return rss({
        title: SITE.title,
        description: SITE.desc,
        // context.site is the bare origin; the feed's own link needs the base too.
        site: new URL(import.meta.env.BASE_URL, context.site || SITE.website).href,
        items,
    });
}
