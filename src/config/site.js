// Restaurant details shown in the footer. Replace each null with the real
// value and it appears on the site; until then a clear placeholder is shown.
export const restaurant = {
  name: "SAAFI Coffee • Kitchen",
  tagline: "Comforting favourites, fresh flavours and a warm welcome.",
  address: null, // e.g. "Street, Area, City"
  phone: null, // e.g. "+254 ..."
  email: null,
  hours: null,
  social: { instagram: null, facebook: null, tiktok: null }, // full https:// links
};

/* ---------- Public address used by the QR code ---------- */

const STORAGE_KEY = "saafi-site-url";

/** Returns a clean https address, or null if it could not work on a guest's phone. */
export function toPublicUrl(value) {
  if (!value) return null;
  const text = value.trim();
  let url;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  const isPrivate =
    !host.includes(".") || // localhost and machine names
    host.includes(":") || // IPv6
    /^[\d.]+$/.test(host) || // raw IP addresses
    /\.(localhost|local|test|internal|example|invalid)$/.test(host);
  if (url.protocol !== "https:" || isPrivate) return null;
  return `${url.origin}${url.pathname}`;
}

/** Order: address saved on the QR page, build setting, then the live address. */
export function getSiteUrl() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage can be blocked; fall through */
  }
  return (
    toPublicUrl(saved) ||
    toPublicUrl(__SITE_URL__) ||
    toPublicUrl(window.location.origin + import.meta.env.BASE_URL)
  );
}

export function saveSiteUrl(url) {
  try {
    if (url) localStorage.setItem(STORAGE_KEY, url);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* the address still applies until the page is closed */
  }
}
