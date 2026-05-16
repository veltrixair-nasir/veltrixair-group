'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function normalizePath(p) {
  if (p == null || p === '') return '/';
  let s = String(p);
  if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
  return s;
}

/** True when `pathname` is exactly `href` or a nested segment under it (e.g. /about/team). */
function isSameRoute(pathname, href) {
  const p = normalizePath(pathname);
  const h = normalizePath(href);
  if (!h || h === '#') return false;
  if (p === h) return true;
  if (h !== '/' && p.startsWith(`${h}/`)) return true;
  return false;
}

function scrollDocumentToTop(behavior = 'smooth') {
  const run = () => {
    window.scrollTo({ top: 0, left: 0, behavior });
    document.documentElement.scrollTop = 0;
    document.documentElement.scrollLeft = 0;
    document.body.scrollTop = 0;
    document.body.scrollLeft = 0;
  };
  run();
  requestAnimationFrame(() => {
    run();
    requestAnimationFrame(run);
  });
}

/**
 * When the user is already on `href`, scroll to top (and optional `onSameRoute`)
 * instead of a no-op client navigation.
 */
export default function ScrollTopLink({ href, onClick, onSameRoute, children, ...props }) {
  const pathname = usePathname();
  const target = typeof href === 'string' ? href : '';

  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (target && isSameRoute(pathname, target)) {
          e.preventDefault();
          onSameRoute?.();
          scrollDocumentToTop('smooth');
        }
      }}
    >
      {children}
    </Link>
  );
}
