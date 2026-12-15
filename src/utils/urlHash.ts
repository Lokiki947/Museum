/**
 * Safe URL hash updater that degrades gracefully inside restricted iframes
 * where history.pushState/replaceState may throw a SecurityError.
 */
export function safeSetHash(hash: string, replace = false): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.location.hash === hash) return;
    if (replace) {
      window.history.replaceState(null, '', hash);
    } else {
      window.history.pushState(null, '', hash);
    }
  } catch {
    try {
      window.location.hash = hash;
    } catch {
      // Ignore if iframe restricts location mutations
    }
  }
}
