/**
 * Tagline Nuxt Plugin
 *
 * Client-side plugin that initializes the Tagline runtime
 * and exposes smoke test utilities to the console.
 */

import { RuntimeManager } from '@tagline/runtime';
import { createVueAdapter } from '@tagline/vue';

export default defineNuxtPlugin(() => {
  const adapter = createVueAdapter({ debug: true });

  RuntimeManager.getInstance().initialize({
    adapter,
    debug: true,
  });

  // Expose smoke test utilities
  const taglineUtils = {
    async captureElement(element: HTMLElement) {
      const runtime = RuntimeManager.getInstance();
      const context = await runtime.captureContextForElement(element);
      console.log('[tagline] Captured:', context);
      return context;
    },
    async captureSelector(selector: string) {
      const el = document.querySelector(selector) as HTMLElement | null;
      if (!el) {
        console.error(`[tagline] No element found for: ${selector}`);
        return null;
      }
      return taglineUtils.captureElement(el);
    },
    listTracked() {
      const runtime = RuntimeManager.getInstance();
      const ids = runtime.getAllEntryIds();
      console.log(`[tagline] Tracked elements: ${ids.length}`);
      return ids;
    },
    status() {
      const runtime = RuntimeManager.getInstance();
      console.table({
        Initialized: runtime.isReady(),
        'Tracked Elements': runtime.getTrackedCount(),
        Adapter: adapter.name,
      });
    },
  };

  (window as unknown as Record<string, unknown>).tagline = taglineUtils;
  console.log(
    '[tagline] Nuxt plugin loaded. Smoke test utilities available.',
  );
});
