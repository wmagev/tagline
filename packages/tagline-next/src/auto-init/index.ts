/**
 * Auto-initialize Tagline runtime + overlay from the loader preamble.
 *
 * This module replaces TaglineDevProvider — it runs at module load time
 * instead of requiring a React component in the tree.  The turbopack loader
 * injects `import('@tagline/next/auto-init').catch(function(){})` into
 * every transformed file, guarded by a `__TAGLINE_AUTO_INIT__` flag to
 * ensure it only executes once.
 *
 * @module @tagline/next/auto-init
 */

if (typeof window !== 'undefined') {
  // Initialize runtime + React adapter
  Promise.all([import('@tagline/runtime'), import('@tagline/react')])
    .then(([{ RuntimeManager }, { createReactAdapter }]) => {
      RuntimeManager.getInstance().initialize({
        adapter: createReactAdapter(),
      });
    })
    .catch(() => {
      // Never break the app
    });

  // Initialize overlay if configured (globals set by loader preamble)
  const win = globalThis as Record<string, unknown>;
  if (win['__TAGLINE_OVERLAY_OPTIONS__']) {
    import('@tagline/overlay')
      .then(({ initOverlay }) => {
        initOverlay();
      })
      .catch(() => {
        // Overlay is optional
      });
  }
}
