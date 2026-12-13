import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';
import { site } from '../config/site.js';
import { metadata } from '../config/pages.js';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

export function MainLayout() {
  const { pathname, hash, key } = useLocation();
  const mainRef = useRef(null);
  const path = pathname.replace(/\/$/, '') || '/';
  const anchorKey = hash ? key : null;
  const previousPath = useRef(path);

  useEffect(() => {
    const { title, description } = metadata(path);
    document.title = title;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(tag => {
      tag.setAttribute('content', description);
    });
  }, [path]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      } else if (previousPath.current !== path || !hash) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (previousPath.current !== path) mainRef.current?.focus({ preventScroll: true });
      }
      previousPath.current = path;
    });
    return () => cancelAnimationFrame(frame);
  }, [path, hash, anchorKey]);

  useSectionReveal(mainRef, path);
  return (
    <>
      <Header brand={site.brand} navigation={site.navigation} contact={site.contact} />
      <main ref={mainRef} id="contenido" tabIndex={-1}>
        <Outlet key={path} />
      </main>
      <Footer {...site.footer} home={site.brand.home} brandName={site.brand.name} />
    </>
  );
}
