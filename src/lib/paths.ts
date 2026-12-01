/**
 * GitHub Pages serves this repository from a project subpath. Every link to a
 * page or a file in `public/` goes through here so the same source works both
 * on localhost and at /jobpilot-website/.
 */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function stripBase(pathname: string): string {
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
