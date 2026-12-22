import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Scrolls to the section named in the URL hash (/#about), or to the top when a
 * link opens another page. Back and forward are left to the browser, which
 * restores the previous position itself.
 */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(null);

  useEffect(() => {
    const firstLoad = previousPath.current === null;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    if (navigationType === "POP" && !firstLoad) return;

    // Animate within a page only. "auto" follows the CSS scroll-behavior, which
    // respects the visitor's reduced motion setting.
    const behavior = samePage ? "auto" : "instant";
    const section = hash && document.getElementById(hash.slice(1));

    if (section) {
      section.scrollIntoView({ behavior });
    } else if (!firstLoad) {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollToTop;
