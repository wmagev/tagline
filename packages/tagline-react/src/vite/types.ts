/**
 * Options for the React-aware Tagline Vite plugin.
 *
 * Mirrors the base transform plugin options — all options are passed through.
 * Adds `runtime` and `capture` namespaces for configuring runtime behavior
 * and React adapter capture settings.
 *
 * @module @tagline/react/vite/types
 */

/**
 * RuntimeManager configuration (minus adapter, which is framework-specific).
 */
export interface TaglineRuntimeOptions {
  /** Capture phase. @default 1 */
  phase?: 1 | 2;
  /** Redact PII from captured data. @default true */
  redactPII?: boolean;
  /** CSS selectors to block from capture. @default [] */
  blockSelectors?: string[];
}

/**
 * React adapter capture configuration.
 *
 * @remarks
 * `hookNameResolvers` uses plain objects (JSON-serializable) in plugin options.
 * Converted to `Map<string, Map<number, string>>` at runtime.
 */
export interface TaglineReactCaptureOptions {
  /** Capture strategy. @default 'best-effort' */
  strategy?: 'devtools' | 'fiber' | 'best-effort';
  /** Maximum component tree depth. @default 50 */
  maxTreeDepth?: number;
  /** Include wrapper/HOC components. @default true */
  includeWrappers?: boolean;
  /** Hook name resolvers as plain objects. Keys are component names, values map hook index to name. */
  hookNameResolvers?: Record<string, Record<number, string>>;
}

export interface TaglineReactPluginOptions {
  include?: RegExp;
  exclude?: RegExp;
  debug?: boolean;
  relay?: {
    autoStart?: boolean;
    port?: number;
    host?: string;
  };
  overlay?:
    | boolean
    | {
        initialMode?: 'collapsed' | 'expanded';
        debug?: boolean;
      };
  /** RuntimeManager configuration (phase, PII redaction, block selectors). */
  runtime?: TaglineRuntimeOptions;
  /** React adapter capture configuration (strategy, tree depth, wrappers, hook resolvers). */
  capture?: TaglineReactCaptureOptions;
}
