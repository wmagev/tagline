/**
 * React-aware Tagline webpack plugin
 * @module @tagline/react/webpack/webpack-plugin
 */
import type { Compiler, WebpackPluginInstance } from 'webpack';
import {
  TaglineWebpackPlugin as BaseTaglineWebpackPlugin,
  type WebpackPluginOptions,
} from '@tagline/transform/plugins/webpack';
import type {
  TaglineRuntimeOptions,
  TaglineReactCaptureOptions,
} from '../vite/types.js';

/**
 * Unified options for the React webpack plugin.
 *
 * Extends the base transform options with `runtime` and `capture` namespaces
 * for configuring RuntimeManager and ReactAdapter behavior.
 */
export interface TaglineReactWebpackPluginOptions extends WebpackPluginOptions {
  /** RuntimeManager configuration (phase, PII redaction, block selectors). */
  runtime?: TaglineRuntimeOptions;
  /** React adapter capture configuration (strategy, tree depth, wrappers, hook resolvers). */
  capture?: TaglineReactCaptureOptions;
}

/**
 * Tagline webpack plugin for React projects.
 *
 * Creates the base transform plugin internally and adds `@tagline/react/auto-init`
 * as a webpack entry so that RuntimeManager + ReactAdapter are initialized
 * automatically — no entrypoint changes needed.
 *
 * @remarks
 * For framework-agnostic usage (no runtime capture), import `TaglineWebpackPlugin`
 * from `@tagline/transform/plugins/webpack` directly.
 *
 * Usage:
 * ```ts
 * // webpack.config.ts
 * import { TaglineWebpackPlugin } from '@tagline/react/webpack'
 *
 * export default {
 *   plugins: [new TaglineWebpackPlugin({ overlay: true })]
 * }
 * ```
 */
export class TaglineWebpackPlugin implements WebpackPluginInstance {
  private readonly basePlugin: BaseTaglineWebpackPlugin;
  private readonly runtimeOptions: TaglineRuntimeOptions;
  private readonly captureOptions: TaglineReactCaptureOptions;
  private readonly debug: boolean;

  constructor(options?: TaglineReactWebpackPluginOptions) {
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
        strategy: this.captureOptions.strategy,
        maxTreeDepth: this.captureOptions.maxTreeDepth,
        includeWrappers: this.captureOptions.includeWrappers,
        hookNameResolvers: this.captureOptions.hookNameResolvers,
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
        entry[firstKey].import.push('@tagline/react/auto-init');
      }
    }
  }
}
