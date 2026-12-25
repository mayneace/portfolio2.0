import { profile } from "@/data/profile";
import { useEffect } from "react";

export interface SeoProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  /** Ask search engines not to list this page (404 and error pages) */
  noindex?: boolean;
}

/** Routes describe their SEO with: handle: { seo: { title, description } } */
export interface SeoHandle {
  seo?: SeoProps;
}

const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "").replace(/\/$/, "");

// Turns "/og-project.png" into "https://yourdomain.com/og-project.png"
const toAbsolute = (value: string): string =>
  /^https?:\/\//i.test(value) ? value : `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;

// Edits a tag that already exists in index.html (or adds it if missing) and
// returns a function that puts the old value back.
function setMeta(attr: "name" | "property", key: string, content: string): () => void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const created = !element;
  const previous = element?.getAttribute("content") ?? null;

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);

  return () => {
    if (created) element.remove();
    else if (previous !== null) element.setAttribute("content", previous);
  };
}

function setCanonical(href: string): () => void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const created = !element;
  const previous = element?.getAttribute("href") ?? null;

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);

  return () => {
    if (created) element.remove();
    else if (previous !== null) element.setAttribute("href", previous);
  };
}

/**
 * Changes the page title and share-preview tags for one page, and restores the
 * defaults from index.html when the page goes away. Pass only what you want to change.
 *
 * Search engines and share previews (WhatsApp, LinkedIn, X) read index.html, which already
 * has the full set of tags for the home page. Other pages set theirs in routes/index.tsx:
 *   handle: { seo: { title: "My blog post", description: "...", url: "/blog/my-post" } }
 * and routes/root.tsx passes them to this component.
 */
export function Seo({ title, description, image, url, noindex }: SeoProps) {
  useEffect(() => {
    const undo: Array<() => void> = [];
    const previousTitle = document.title;

    if (title) {
      const fullTitle = `${title} | ${profile.name}`;
      document.title = fullTitle;
      undo.push(setMeta("property", "og:title", fullTitle));
      undo.push(setMeta("name", "twitter:title", fullTitle));
    }
    if (description) {
      undo.push(setMeta("name", "description", description));
      undo.push(setMeta("property", "og:description", description));
      undo.push(setMeta("name", "twitter:description", description));
    }
    if (image) {
      const absoluteImage = toAbsolute(image);
      undo.push(setMeta("property", "og:image", absoluteImage));
      undo.push(setMeta("name", "twitter:image", absoluteImage));
    }
    if (url) {
      const absoluteUrl = toAbsolute(url);
      undo.push(setMeta("property", "og:url", absoluteUrl));
      undo.push(setCanonical(absoluteUrl));
    }

    if (noindex) {
      undo.push(setMeta("name", "robots", "noindex, nofollow"));
    }

    return () => {
      document.title = previousTitle;
      undo.forEach((restore) => restore());
    };
  }, [title, description, image, url, noindex]);

  return null;
}

export default Seo;