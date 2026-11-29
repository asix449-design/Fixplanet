/**
 * Serves static assets and forces HTTP 404 for missing pages.
 * /404 and /ru|pl|lv/404 exist as HTML, so the asset server would return 200.
 * Unknown paths under /ru, /pl, or /lv use that language's 404 page.
 * Any other status, including 301 from public/_redirects, is returned unchanged.
 */

const LOCALES = new Set(['ru', 'pl', 'lv']);

function cleanPath(pathname) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function isExplicit404(pathname) {
  const clean = cleanPath(pathname);
  return clean === '/404' || clean === '/ru/404' || clean === '/pl/404' || clean === '/lv/404';
}

function localePrefix(pathname) {
  const segment = pathname.split('/').filter(Boolean)[0];
  return LOCALES.has(segment) ? segment : 'en';
}

function templatePaths(locale) {
  if (locale === 'en') return ['/404', '/404/', '/404.html'];
  return [
    `/${locale}/404/`,
    `/${locale}/404`,
    `/${locale}/404.html`,
    `/${locale}/404/index.html`,
  ];
}

function as404(response) {
  const headers = new Headers(response.headers);
  headers.delete('location');
  return new Response(response.body, {
    status: 404,
    statusText: 'Not Found',
    headers,
  });
}

async function followToHtml(env, response, base) {
  if (response.status < 300 || response.status >= 400) return response;
  const location = response.headers.get('location');
  if (!location) return response;
  const next = new URL(location, base);
  return env.ASSETS.fetch(new Request(next, { method: 'GET' }));
}

async function fetchTemplate(env, origin, locale) {
  for (const path of templatePaths(locale)) {
    const url = new URL(path, origin);
    let response = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
    response = await followToHtml(env, response, url);
    const type = response.headers.get('content-type') || '';
    if (response.status === 200 && type.includes('text/html')) return response;
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (isExplicit404(url.pathname)) {
      const locale = localePrefix(url.pathname);
      const page = await fetchTemplate(env, url.origin, locale);
      if (page) return as404(page);
    }

    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) return asset;

    const locale = localePrefix(url.pathname);
    const page = (await fetchTemplate(env, url.origin, locale)) || (await fetchTemplate(env, url.origin, 'en'));
    if (!page) return asset;
    return as404(page);
  },
};
