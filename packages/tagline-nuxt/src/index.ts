/**
 * @tagline/nuxt - Nuxt module for Tagline
 *
 * Zero-config Nuxt integration that provides:
 * - Build-time AST injection of stable element IDs (Vite + Webpack)
 * - Automatic RuntimeManager + VueAdapter initialization (client-only)
 * - Relay auto-start and overlay injection
 *
 * @module @tagline/nuxt
 */

export { taglineModule as default } from './module.js';
export type { TaglineNuxtOptions } from './types.js';
