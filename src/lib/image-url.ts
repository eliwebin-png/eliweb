/**
 * Normalizes known local and CDN image URLs to serve fast WebP assets.
 */
const LOCAL_WEBP_EXT_REGEX = /^\/(?!og-image\.(?:png|jpe?g)$|favicon1\.png$)([^?#]+\.)(png|jpe?g|avif|svg)([?#].*)?$/i;

export function toWebpUrl(url?: string | null, fallback = '/eliweb-logo.webp'): string {
  if (!url || !url.trim()) return fallback;
  const trimmed = url.trim();

  // Convert local non-WebP assets (except og-image.jpg/png and favicon1.png)
  if (trimmed.startsWith('/')) {
    return trimmed.replace(LOCAL_WEBP_EXT_REGEX, '/$1webp$3');
  }

  // Convert Unsplash URLs to WebP
  if (trimmed.includes('images.unsplash.com')) {
    if (/[?&]fm=webp(&|$)/i.test(trimmed)) return trimmed;
    if (/([?&])fm=[^&]+/i.test(trimmed)) {
      return trimmed.replace(/([?&])fm=[^&]+/i, '$1fm=webp');
    }
    return `${trimmed}${trimmed.includes('?') ? '&' : '?'}fm=webp`;
  }

  // Convert Cloudinary URLs to WebP
  if (trimmed.includes('res.cloudinary.com') && trimmed.includes('/image/upload/')) {
    if (trimmed.includes('f_auto')) {
      return trimmed.replace('f_auto', 'f_webp');
    }
    if (!trimmed.includes('f_webp')) {
      return trimmed.replace('/image/upload/', '/image/upload/f_webp,q_auto/');
    }
  }

  // Convert flagcdn.com PNG flags to WebP
  if (trimmed.includes('flagcdn.com') && /\.png(\?|$)/i.test(trimmed)) {
    return trimmed.replace(/\.png(\?|$)/i, '.webp$1');
  }

  return trimmed;
}
