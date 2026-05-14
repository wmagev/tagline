/**
 * Options for the Vue-aware Tagline Vite plugin.
 *
 * Mirrors the base transform plugin options — all options are passed through.
 * Adds `runtime` and `capture` namespaces for configuring runtime behavior
 * and Vue adapter capture settings.
 *
 * @module @tagline/vue/vite/types
 */

import type { TaglineRuntimeOptions } from '@tagline/runtime';

export type { TaglineRuntimeOptions };

/**
 * Vue adapter capture configuration.
 */
export interface TaglineVueCaptureOptions {
  /** Maximum component tree depth. @default 50 */
  maxTreeDepth?: number;
}

export interface TaglineVuePluginOptions {
  include?: RegExp;
  exclude?: RegExp;
  debug?: boolean;
  relay?: {
    autoStart?: boolean;
    port?: number;
    host?: string;
    /**
     * Max request body size in bytes (only used if starting).
     *
     * @default 10485760 (10 MB)
     */
    bodyLimit?: number;
  };
  overlay?:
    | boolean
    | {
        initialMode?: 'collapsed' | 'expanded';
        debug?: boolean;
      };
  /** RuntimeManager configuration (phase, PII redaction, block selectors). */
  runtime?: TaglineRuntimeOptions;
  /** Vue adapter capture configuration (tree depth). */
  capture?: TaglineVueCaptureOptions;
}
