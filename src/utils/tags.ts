import { getPublishedCollection } from './content';

export async function getAllTags() {
    const publications = await getPublishedCollection('publications');
    const talks = await getPublishedCollection('talks');
    const projects = await getPublishedCollection('projects');
    const posts = await getPublishedCollection('posts');
    const teaching = await getPublishedCollection('teaching');

    const allEntries = [...publications, ...talks, ...projects, ...posts, ...teaching];
    const tags: Record<string, number> = {};

    allEntries.forEach(entry => {
        const entryTags = entry.data.tags || [];
        entryTags.forEach((tag: string) => {
            const normalizedTag = tag.trim().toLowerCase();
            if (normalizedTag) {
                tags[normalizedTag] = (tags[normalizedTag] || 0) + 1;
            }
        });
    });

    return Object.entries(tags)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getContentByTag(tag: string) {
    const normalizedSearchTag = tag.toLowerCase();

    const publications = await getPublishedCollection('publications');
    const talks = await getPublishedCollection('talks');
    const projects = await getPublishedCollection('projects');
    const posts = await getPublishedCollection('posts');
    const teaching = await getPublishedCollection('teaching');

    const filterFn = (entry: { data: { tags?: string[] | undefined; date?: string | undefined } }) => {
        const entryTags = entry.data.tags || [];
        return entryTags.some((t: string) => t.toLowerCase() === normalizedSearchTag);
    };

    return [
        ...publications.filter(filterFn).map(e => ({ ...e, collection: 'publications' as const })),
        ...talks.filter(filterFn).map(e => ({ ...e, collection: 'talks' as const })),
        ...projects.filter(filterFn).map(e => ({ ...e, collection: 'projects' as const })),
        ...posts.filter(filterFn).map(e => ({ ...e, collection: 'posts' as const })),
        ...teaching.filter(filterFn).map(e => ({ ...e, collection: 'teaching' as const })),
    ].sort((a, b) => {
        const dateA = new Date((a.data as { date?: string }).date || 0);
        const dateB = new Date((b.data as { date?: string }).date || 0);
        return dateB.getTime() - dateA.getTime();
    });
}
