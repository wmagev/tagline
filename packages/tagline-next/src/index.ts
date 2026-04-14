/**
 * @tagline/next - Next.js integration for Tagline
 *
 * Zero-config Next.js integration that provides:
 * - Build-time AST injection of stable element IDs (Turbopack + Webpack)
 * - Auto-initialization of runtime + overlay via loader preamble
 * - Relay auto-start and overlay injection via loader-injected window globals
 *
 * @module @tagline/next
 */

export { withTagline } from './with-tagline.js';
export type { TaglineNextOptions } from './types.js';
