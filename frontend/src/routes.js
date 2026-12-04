export const routePaths = {
  home: '/',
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
  support: '/support',
  about: '/about',
  'our-team': '/our-team',
  careers: '/careers',
  contact: '/contact',
  signin: '/signin'
};

const pathRoutes = Object.fromEntries(Object.entries(routePaths).map(([route, path]) => [path, route]));
pathRoutes['/products'] = 'products'; // Existing pathname bookmarks.

export function routeFromPath(pathname = window.location.pathname) {
  return pathRoutes[pathname.replace(/\/$/, '') || '/'] || 'home';
}

export function routePath(route) {
  return routePaths[route] || '/';
}

export function redirectLegacyHash() {
  if (window.location.pathname !== '/') return;
  const hash = decodeURIComponent(window.location.hash.slice(1)).replace(/^\//, '');
  if (hash && routePaths[hash] && hash !== 'home') {
    window.history.replaceState(null, '', `${routePath(hash)}${window.location.search}`);
  }
}

export function navigate(route, { replace = false, hash = '' } = {}) {
  const url = `${routePath(route)}${hash}`;
  if (window.location.pathname + window.location.hash !== url) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  window.dispatchEvent(new Event('routechange'));
}

export function isPlainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
