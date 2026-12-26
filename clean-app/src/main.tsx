import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/noto-sans';
import './styles/tokens.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { invoke } from '@tauri-apps/api/core';
import App from './App';
import { bootPreferences } from './state/preferences';
import { isExtensionRuntime, isTauriRuntime, resolveAssetUrl } from './utils/assets';

bootPreferences();

if (isTauriRuntime()) {
  document.documentElement.dataset.runtime = 'tauri';
  window.addEventListener(
    'click',
    (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a');
      const href = anchor?.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      if (!/^(https?:|mailto:|tel:)/i.test(href)) return;
      event.preventDefault();
      void invoke('open_external', { url: href }).catch(() => {
        // Opening the system browser is best-effort
      });
    },
    true
  );
}

if (
  import.meta.env.PROD &&
  !isExtensionRuntime() &&
  !isTauriRuntime() &&
  typeof __BUILD_TARGET__ !== 'undefined' &&
  __BUILD_TARGET__ === 'web' &&
  'serviceWorker' in navigator
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(resolveAssetUrl('sw.js')).catch(() => {
      // Service worker registration is best-effort
    });
  });
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
