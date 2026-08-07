// Rewrites root-relative /... src/href on img/a nodes in a hast tree,
// prefixing the site `base` so content markdown resolves on subpath deploys.

function baseUrl(url, base) {
  if (!url || !url.startsWith("/") || url.startsWith("//")) return url;
  if (/^[a-z]+:/i.test(url)) return url; // absolute scheme (http:, https:, data:)
  const cleanBase = (base || "").replace(/\/+$/, "");
  if (!cleanBase || cleanBase === "") return url; // root deploy / base missing
  if (url.startsWith(cleanBase + "/")) return url; // already prefixed
  return url === "/" ? cleanBase + "/" : cleanBase + url;
}

function rehypeBasePrefix(options = {}) {
  const base = options.base || "";
  function walk(node) {
    if (!node || typeof node !== "object") return;
    const p = node.properties;
    if (node.tagName === "img" && p && p.src) p.src = baseUrl(p.src, base);
    else if (node.tagName === "a" && p && p.href) p.href = baseUrl(p.href, base);
    if (Array.isArray(node.children)) for (const c of node.children) walk(c);
  }
  return (tree) => {
    if (base) walk(tree);
    return tree;
  };
}

export { rehypeBasePrefix };