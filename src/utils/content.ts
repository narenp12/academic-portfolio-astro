import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

/** Collections published via getPublishedCollection; bio/cv have no `draft`. */
export type PublishableCollectionName =
    | "posts"
    | "projects"
    | "publications"
    | "talks"
    | "teaching";

/**
 * Drafts stay visible while developing and are dropped from production builds,
 * so `npm run dev` shows work in progress but `npm run build` never ships it.
 */
export const showDrafts = import.meta.env.DEV;

export function isPublished(entry: { data: { draft?: boolean } }): boolean {
    return showDrafts || entry.data.draft !== true;
}

/** getCollection with drafts filtered out of production builds. */
export async function getPublishedCollection<C extends PublishableCollectionName>(
    collection: C,
): Promise<CollectionEntry<C>[]> {
    return (await getCollection(collection)).filter(isPublished);
}
