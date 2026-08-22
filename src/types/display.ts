export interface DisplayMeta {
    label?: string;
    value: string;
    datetime?: string;
}

export interface DisplayLink {
    href: string;
    label: string;
    /** Defaults to true. Set false for in-site hrefs, which get base-prefixed. */
    external?: boolean;
}

export interface ListingItem {
    title: string;
    description?: string;
    date?: string;
    authors?: string;
    extraInput?: string;
    tags: string[];
    externalUrl?: string;
    draft?: boolean;
    links: DisplayLink[];
    image?: string;
    readingTime?: number;
}

export interface DetailItem extends ListingItem {
    backHref: string;
}