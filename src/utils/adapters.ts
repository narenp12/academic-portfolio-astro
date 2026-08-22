import type { ListingItem, DetailItem, DisplayLink } from "../types";
import { collectionPath } from "./base";

/** Union of fields the adapters read from a collection entry's `data`.
 *  Kept structural so any content schema (posts, projects, publications,
 *  talks, teaching) is assignable without importing astro's generated types. */
interface ListingData {
    title: string;
    description?: string;
    date?: string;
    period?: string;
    author?: string;
    journal?: string;
    event?: string;
    institution?: string;
    tags?: string[];
    external_url?: string;
    draft?: boolean;
    featured?: boolean;
    links?: DisplayLink[];
    image?: string;
}

export type ListingEntry = {
    id: string;
    data: ListingData;
    body?: string;
};

function formatDate(dateValue: string | Date | undefined): string | undefined {
    if (!dateValue) return undefined;
    const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    if (isNaN(date.getTime())) return undefined;
    // Date-only strings ("2026-01-01") parse as UTC midnight. Format in UTC too,
    // or any timezone behind UTC renders the previous month — and, on Jan 1, the
    // previous year.
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
}

export function getListingItem(entry: ListingEntry): ListingItem {
    const d = entry.data;
    
    return {
        title: d.title,
        description: d.description,
        // A spanning role shows its period verbatim; everything else formats its single date.
        date: d.period ?? formatDate(d.date),
        authors: d.author,
        extraInput: d.journal || d.event || d.institution,
        tags: d.tags || [],
        externalUrl: d.external_url,
        draft: d.draft === true,
        links: d.links || [],
        image: d.image,
    };
}

export function getDetailItem(entry: ListingEntry, collection: string): DetailItem {
    const listing = getListingItem(entry);
    
    return {
        ...listing,
        backHref: collection === 'posts' ? '/posts' : collectionPath(collection),
    };
}