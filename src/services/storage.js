// Browser storage helpers. Admin and customer sessions deliberately use separate keys.
export const STORE_KEY = 'gm-atelier-v2';
export const USER_SESSION_KEY = 'gm-user-session';
export const ADMIN_SESSION_KEY = 'gm-admin-session';
export const CART_KEY = 'gm-cart';

const seed = {
  products: null,
  users: [],
  orders: [],
  coupons: [{ code: 'ATELIER15', discount: 15, active: true }],
  reviews: [],
  ribbon: { active: true, text: '15% OFF YOUR FIRST GOODYEAR-WELTED PAIR', code: 'ATELIER15' },
};

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function loadStore() {
  const saved = readJson(STORE_KEY, {});
  return { ...seed, ...saved };
}

export function saveStore(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

// Migrate the old shared session key without allowing an admin to become a customer.
function legacySession() {
  const old = readJson('gm-session', null);
  if (!old) return null;
  if (old.role === 'admin') {
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(old));
  } else {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(old));
  }
  localStorage.removeItem('gm-session');
  return old;
}

export function getUserSession() {
  if (!localStorage.getItem(USER_SESSION_KEY) && !localStorage.getItem(ADMIN_SESSION_KEY)) legacySession();
  return readJson(USER_SESSION_KEY, null);
}
export function setUserSession(user) {
  localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
}
export function clearUserSession() {
  localStorage.removeItem(USER_SESSION_KEY);
}
export function getAdminSession() {
  if (!localStorage.getItem(USER_SESSION_KEY) && !localStorage.getItem(ADMIN_SESSION_KEY)) legacySession();
  return readJson(ADMIN_SESSION_KEY, null);
}
export function setAdminSession(admin) {
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(admin));
}
export function clearAdminSession() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

export function getCart() { return readJson(CART_KEY, []); }
export function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
