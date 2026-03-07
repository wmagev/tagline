/**
 * Auto-initializing entry point for Vue adapter.
 *
 * Importing this module automatically initializes RuntimeManager with VueAdapter.
 * Used by the webpack plugin which adds this as an entry point.
 *
 * When used with the webpack plugin, `__TAGLINE_RUNTIME_OPTIONS__` and
 * `__TAGLINE_ADAPTER_OPTIONS__` are injected via DefinePlugin. Falls back
 * to empty objects when not defined (e.g. direct import without the plugin).
 *
 * @module @tagline/vue/auto-init
 */
import { RuntimeManager } from '@tagline/runtime';
import { createVueAdapter } from './adapter/vue-adapter.js';

declare const __TAGLINE_RUNTIME_OPTIONS__:
  | Record<string, unknown>
  | undefined;
declare const __TAGLINE_ADAPTER_OPTIONS__:
  | Record<string, unknown>
  | undefined;

try {
  const runtimeOpts =
    typeof __TAGLINE_RUNTIME_OPTIONS__ !== 'undefined'
      ? __TAGLINE_RUNTIME_OPTIONS__
      : {};
  const adapterOpts =
    typeof __TAGLINE_ADAPTER_OPTIONS__ !== 'undefined'
      ? __TAGLINE_ADAPTER_OPTIONS__
      : {};

  RuntimeManager.getInstance().initialize({
    ...runtimeOpts,
    adapter: createVueAdapter({ ...adapterOpts }),
  });
} catch (e) {
  console.warn(
    '[tagline] Failed to auto-init Vue runtime:',
    e instanceof Error ? e.message : String(e),
  );
}
