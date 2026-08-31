import { useEffect, useState } from 'react';

// Toggles true once the page has scrolled past `offset` px — used for the glass navbar.
export function useScrollSpy(offset = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > offset); }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}
