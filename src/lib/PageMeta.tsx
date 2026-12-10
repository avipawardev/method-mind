import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl, seoFor } from "./seo";

function setMeta(selector: string, attribute: string, value: string, create: () => HTMLElement) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = create();
    document.head.appendChild(node);
  }
  node.setAttribute(attribute, value);
}

export function PageMeta() {
  const location = useLocation();

  useEffect(() => {
    const page = seoFor(location.pathname);
    const url = canonicalUrl(page);
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description, () => {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      return meta;
    });
    setMeta('meta[name="robots"]', "content", page.index ? "index, follow" : "noindex, nofollow", () => {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      return meta;
    });
    setMeta('link[rel="canonical"]', "href", url, () => {
      const link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      return link;
    });
    setMeta('meta[property="og:title"]', "content", page.title, () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      return meta;
    });
    setMeta('meta[property="og:description"]', "content", page.description, () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      return meta;
    });
    setMeta('meta[property="og:url"]', "content", url, () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:url");
      return meta;
    });
  }, [location.pathname]);

  return null;
}
