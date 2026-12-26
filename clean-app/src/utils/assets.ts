interface ChromeRuntimeLike {
  id?: string;
  getURL?: (path: string) => string;
}

function getChromeRuntime(): ChromeRuntimeLike | undefined {
  return (globalThis as { chrome?: { runtime?: ChromeRuntimeLike } }).chrome?.runtime;
}

export function isExtensionRuntime(): boolean {
  return Boolean(getChromeRuntime()?.id);
}

export function isTauriRuntime(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ === 'object'
  );
}

export function resolveAssetUrl(assetPath: string): string {
  const clean = assetPath.replace(/^\/+/, '');
  const runtime = getChromeRuntime();
  if (runtime?.id && typeof runtime.getURL === 'function') {
    return runtime.getURL(clean);
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean}`;
}
