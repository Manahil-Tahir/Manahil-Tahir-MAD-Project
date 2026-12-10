let lastShoppingRoute = '/store';

export function setLastShoppingRoute(route) {
  if (typeof route === 'string' && route.trim()) {
    lastShoppingRoute = route;
  } else if (route && typeof route === 'object' && typeof route.pathname === 'string') {
    lastShoppingRoute = {
      pathname: route.pathname,
      ...(route.params ? { params: { ...route.params } } : {}),
    };
  }
}

export function getLastShoppingRoute() {
  return lastShoppingRoute || '/store';
}
