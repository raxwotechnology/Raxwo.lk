const servicePaths = {
  services: '/services',
  'development-hub': '/development-hub',
  'creative-design-studio': '/creative-design-studio',
  'marketing-lab': '/marketing-lab',
};

export const careersPortalUrl = 'https://manage.raxwo.net/careers';

export const isServiceRoute = (route) => Object.hasOwn(servicePaths, route);

const routesBelowHeader = new Set([
  'admin', 'admin-signin', 'order', 'checkout-customer', 'checkout-payment', 'order-success',
  'my-orders', 'customize',
]);

export const startsBelowHeader = (route) => routesBelowHeader.has(route);

export const routePaths = {
  home: '/',
  ...servicePaths,
  products: '/software-products',
  'product-detail': '/product-detail',
  pricing: '/pricing',
  customize: '/customize',
  order: '/order',
  'checkout-customer': '/checkout-customer',
  'checkout-payment': '/checkout-payment',
  'order-success': '/order-success',
  'my-orders': '/my-orders',
  admin: '/admin',
  'admin-signin': '/admin-signin',
  about: '/about',
  'privacy-policy': '/privacy-policy',
  'terms-conditions': '/terms-conditions-tc',
  portfolio: '/portfolio',
  clients: '/clients',
  'our-team': '/our-team',
  careers: '/careers',
  contact: '/contact',
  signin: '/signin'
};

const pathRoutes = Object.fromEntries(Object.entries(routePaths).map(([route, path]) => [path, route]));
pathRoutes['/products'] = 'products'; // Existing pathname bookmarks.
pathRoutes['/support'] = 'contact';
pathRoutes['/index.html'] = 'home';

export function routeFromPath(pathname = window.location.pathname) {
  if (/^\/careers\/[^/]+\/apply\/?$/.test(pathname)) return 'career-apply';
  if (/^\/careers\/[^/]+\/?$/.test(pathname)) return 'career-detail';
  return pathRoutes[pathname.replace(/\/$/, '') || '/'] || 'not-found';
}

export function routePath(route) {
  return routePaths[route] || '/';
}

export const isPublicEntryId = (id) => typeof id === 'string' && /^[a-z0-9][a-z0-9_-]{0,127}$/i.test(id);

export const productPath = (id) => `${routePath('product-detail')}?product=${encodeURIComponent(id)}`;

export const jobPath = (id) => `${routePath('careers')}/${encodeURIComponent(id)}`;

export function jobIdFromPath(pathname) {
  try {
    const id = decodeURIComponent(pathname.split('/')[2] ?? '');
    return isPublicEntryId(id) ? id : '';
  } catch {
    return '';
  }
}

export function redirectLegacyHash() {
  if (window.location.pathname.replace(/\/$/, '') === '/support') {
    window.history.replaceState(null, '', `/contact${window.location.search}`);
    return;
  }
  if (window.location.pathname !== '/') return;
  let hash;
  try {
    hash = decodeURIComponent(window.location.hash.slice(1)).replace(/^\//, '');
  } catch {
    return;
  }
  const route = hash === 'support' ? 'contact' : hash;
  if (route && routePaths[route] && route !== 'home') {
    window.history.replaceState(null, '', `${routePath(route)}${window.location.search}`);
  }
}

export function navigate(route, { replace = false, search = '', hash = '' } = {}) {
  const url = `${routePath(route)}${search}${hash}`;
  if (window.location.pathname + window.location.search + window.location.hash !== url) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  window.dispatchEvent(new Event('routechange'));
}

export function navigatePath(pathname, { replace = false } = {}) {
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (current !== pathname) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', pathname);
  }
  window.dispatchEvent(new Event('routechange'));
}

export function isPlainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
