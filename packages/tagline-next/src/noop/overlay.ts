/**
 * No-op stub for @tagline/overlay in production builds.
 *
 * TaglineDevProvider dynamically imports @tagline/overlay, which causes
 * the bundler to include the full overlay even in production builds.
 * withTagline() aliases @tagline/overlay to this module in production
 * so the bundle contains only this empty stub.
 *
 * @module @tagline/next/noop/overlay
 */
export function initOverlay(): void {
  // intentionally empty
}
