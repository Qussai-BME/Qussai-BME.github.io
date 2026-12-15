/**
 * Per-route metadata on client-side navigation. The same values are written
 * into the static HTML by scripts/prerender.mjs, so crawlers that do not run
 * JavaScript see identical titles and descriptions.
 */
import { useEffect } from "react";
import { OG_IMAGE, SITE_NAME, canonicalFor, metaFor } from "@/content/routes";

function setMeta(selector: string, attr: string, value: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  if (el.tagName === "LINK") el.setAttribute("href", content);
  else el.setAttribute("content", content);
}

export function SEO({ path }: { path: string }) {
  useEffect(() => {
    const meta = metaFor(path);
    if (!meta) return;
    const fullTitle = meta.title === SITE_NAME ? meta.title : `${meta.title} | Qussai Adlbi`;
    document.title = fullTitle;
    const url = canonicalFor(path);
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:image"]', "property", "og:image", OG_IMAGE);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", OG_IMAGE);
    setMeta('link[rel="canonical"]', "rel", "canonical", url);
  }, [path]);
  return null;
}
