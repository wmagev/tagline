/**
 * Vue-aware Tagline webpack plugin
 * @module @tagline/vue/webpack/webpack-plugin
 */
import type { Compiler, WebpackPluginInstance } from 'webpack';
import {
  TaglineWebpackPlugin as BaseTaglineWebpackPlugin,
  type WebpackPluginOptions,
} from '@tagline/transform/plugins/webpack';
import type {
  TaglineRuntimeOptions,
  TaglineVueCaptureOptions,
} from '../vite/types.js';

/**
 * Unified options for the Vue webpack plugin.
 *
 * Extends the base transform options with `runtime` and `capture` namespaces
 * for configuring RuntimeManager and VueAdapter behavior.
 */
export interface TaglineVueWebpackPluginOptions extends WebpackPluginOptions {
  /** RuntimeManager configuration (phase, PII redaction, block selectors). */
  runtime?: TaglineRuntimeOptions;
  /** Vue adapter capture configuration (tree depth). */
  capture?: TaglineVueCaptureOptions;
}

/**
 * Tagline webpack plugin for Vue projects.
 *
 * Creates the base transform plugin internally and adds `@tagline/vue/auto-init`
 * as a webpack entry so that RuntimeManager + VueAdapter are initialized
 * automatically — no entrypoint changes needed.
 *
 * @remarks
 * For framework-agnostic usage (no runtime capture), import `TaglineWebpackPlugin`
 * from `@tagline/transform/plugins/webpack` directly.
 *
 * Usage:
 * ```ts
 * // webpack.config.ts
 * import { TaglineWebpackPlugin } from '@tagline/vue/webpack'
 *
 * export default {
 *   plugins: [new TaglineWebpackPlugin({ overlay: true })]
 * }
 * ```
 */
export class TaglineWebpackPlugin implements WebpackPluginInstance {
  private readonly basePlugin: BaseTaglineWebpackPlugin;
  private readonly runtimeOptions: TaglineRuntimeOptions;
  private readonly captureOptions: TaglineVueCaptureOptions;
  private readonly debug: boolean;

  constructor(options?: TaglineVueWebpackPluginOptions) {
    this.basePlugin = new BaseTaglineWebpackPlugin(options);
    this.runtimeOptions = options?.runtime ?? {};
    this.captureOptions = options?.capture ?? {};
    this.debug = options?.debug ?? false;
  }

  apply(compiler: Compiler): void {
    const { DefinePlugin } = compiler.webpack;
    new DefinePlugin({
      __TAGLINE_RUNTIME_OPTIONS__: JSON.stringify({
        phase: this.runtimeOptions.phase,
        debug: this.debug,
        redactPII: this.runtimeOptions.redactPII,
        blockSelectors: this.runtimeOptions.blockSelectors,
      }),
      __TAGLINE_ADAPTER_OPTIONS__: JSON.stringify({
        maxTreeDepth: this.captureOptions.maxTreeDepth,
        debug: this.debug,
      }),
    }).apply(compiler);
    this.addAdapterEntry(compiler);
    this.basePlugin.apply(compiler);
  }

  private addAdapterEntry(compiler: Compiler): void {
    const entry = compiler.options.entry;

    if (typeof entry === 'object' && !Array.isArray(entry)) {
      const firstKey = Object.keys(entry)[0];
      if (firstKey && entry[firstKey]?.import) {
        entry[firstKey].import.push('@tagline/vue/auto-init');
      }
    }
  }
}
