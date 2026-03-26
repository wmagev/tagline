/**
 * Tagline Smoke Test - Console utilities for testing runtime context capture
 *
 * In Nuxt, the main runtime initialization is handled by the tagline.client.ts plugin.
 * This file is imported by app.vue to ensure the smoke test utilities are loaded.
 */

console.log('[tagline] Smoke test module loaded (Nuxt).');
console.log('[tagline] Runtime initialization handled by Nuxt plugin.');
console.log(
  '[tagline] Available commands: tagline.captureElement(el), tagline.captureSelector(sel), tagline.listTracked(), tagline.status()',
);
