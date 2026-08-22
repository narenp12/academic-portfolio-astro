/** Prefix a path with the configured `base` so links/assets resolve on subpath deployments.
 *  Absolute URLs (http/https/data) and root-relative paths that already carry the base pass through unchanged. */
export function withBase(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  if (path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `${base}/${clean}`;
}

/** Public URL segment for a content collection. The publications collection
 *  lives at /papers (the content folder and collection name stay "publications"). */
const COLLECTION_PATHS: Record<string, string> = {
  publications: "papers",
};

export function collectionPath(collection: string): string {
  return `/${COLLECTION_PATHS[collection] ?? collection}`;
}