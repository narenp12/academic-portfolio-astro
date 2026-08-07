import { getCollection } from 'astro:content';

/**
 * Drafts stay visible while developing and are dropped from production builds,
 * so `npm run dev` shows work in progress but `npm run build` never ships it.
 */
export const showDrafts = import.meta.env.DEV;

export function isPublished(entry: any): boolean {
    return showDrafts || entry.data.draft !== true;
}

/** getCollection with drafts filtered out of production builds. */
export async function getPublishedCollection(collection: any) {
    return (await getCollection(collection)).filter(isPublished);
}
