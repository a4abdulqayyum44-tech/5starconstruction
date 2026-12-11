import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// On every navigation: scroll to the #section in the URL, or to the top of the page.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }
    // Wait a frame so the target page has rendered before scrolling.
    const id = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname, hash, key]);

  return null;
}
