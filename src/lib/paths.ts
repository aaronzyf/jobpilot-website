/**
 * Routes page links and `public/` assets through Astro's configured base.
 * The site is deployed at its own domain root, so the base is usually empty;
 * keeping this helper makes local dev and any future subpath deployment work.
 */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function stripBase(pathname: string): string {
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
