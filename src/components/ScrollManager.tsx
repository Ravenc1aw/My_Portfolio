import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Stop the browser from restoring the old scroll position on reload
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

// True when the page was loaded with the browser's reload button
const isReload = () => {
  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  return nav?.type === "reload";
};

let firstLoad = true;

export default function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    // On a reload, always start at the top: remove the #section from the address and scroll up
    if (firstLoad) {
      firstLoad = false;
      if (isReload()) {
        if (window.location.hash) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
    }

    // Normal navigation: jump to the #section if there is one, otherwise to the top
    const hash = window.location.hash;
    if (hash) {
      const t = setTimeout(
        () => document.querySelector(hash)?.scrollIntoView({ behavior: "instant" }),
        50
      );
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}