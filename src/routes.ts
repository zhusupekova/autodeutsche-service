// Keep nested pages and section links reloadable on a static host.
const pages = import.meta.env.MODE === 'pages';
export function siteLink(path: string) {
  return pages && path.startsWith('/') ? '#' + path : path;
}
export function readRoute() {
  const {pathname, hash} = window.location;
  if (!pages) return {pathname, hash};
  const [path, anchor = ''] = hash.slice(1).split('#');
  return {pathname: path || '/', hash: anchor};
}
