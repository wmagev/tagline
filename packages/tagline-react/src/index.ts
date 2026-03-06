/**
 * @tagline/react - React framework adapter for Tagline
 *
 * Provides runtime context capture for React applications, including:
 * - Props and state extraction
 * - Component name resolution
 * - Fiber tree traversal
 *
 * @module @tagline/react
 */

// ============================================================================
// Adapter
// ============================================================================
export { ReactAdapter, createReactAdapter } from './adapter/react-adapter.js';

// ============================================================================
// Types
// ============================================================================
export type {
  ReactAdapterOptions,
  ReactFrameworkAdapter,
} from './adapter/types.js';
export { CaptureStrategy } from './adapter/types.js';
