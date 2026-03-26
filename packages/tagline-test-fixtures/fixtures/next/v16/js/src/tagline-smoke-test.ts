/**
 * Tagline Smoke Test - Console utilities for testing runtime context capture
 *
 * Usage in browser console:
 *   tagline.captureElement(element)      - Capture context for element (current strategy)
 *   tagline.captureSelector(selector)    - Capture context for selector (current strategy)
 *   tagline.setStrategy('fiber'|'devtools'|'best-effort') - Change strategy
 *   tagline.listTracked()                - List all tracked element IDs
 *   tagline.status()                     - Show runtime status
 */

import { RuntimeManager } from '@tagline/runtime';
import {
  CaptureStrategy,
  createReactAdapter,
  ReactAdapter,
} from '@tagline/react';

// Track adapters per strategy
const adapters = new Map<CaptureStrategy, ReactAdapter>();
let currentStrategy: CaptureStrategy = CaptureStrategy.FIBER;
let runtimeInitialized = false;

function getStrategyFromString(str: string): CaptureStrategy | null {
  const normalized = str.toLowerCase().replace(/[_-]/g, '');
  switch (normalized) {
    case 'fiber':
      return CaptureStrategy.FIBER;
    case 'devtools':
      return CaptureStrategy.DEVTOOLS;
    case 'besteffort':
      return CaptureStrategy.BEST_EFFORT;
    default:
      return null;
  }
}

async function initializeWithStrategy(
  strategy: CaptureStrategy,
): Promise<RuntimeManager> {
  const runtime = RuntimeManager.getInstance();

  if (!runtimeInitialized || currentStrategy !== strategy) {
    let adapter = adapters.get(strategy);
    if (!adapter) {
      adapter = createReactAdapter({
        strategy,
        debug: true,
      });
      adapters.set(strategy, adapter);
    }

    await runtime.initialize({
      adapter,
      debug: true,
    });

    currentStrategy = strategy;
    runtimeInitialized = true;

    console.log('[tagline] Runtime initialized');
    console.log('[tagline] Strategy:', strategy);
    console.log('[tagline] Adapter:', adapter.name, adapter.version);
    console.log('[tagline] Active strategy:', adapter.getActiveStrategy());
    console.log('[tagline] Has DevTools:', adapter.hasDevToolsAccess());
  }

  return runtime;
}

async function ensureRuntimeInitialized(): Promise<RuntimeManager> {
  return initializeWithStrategy(currentStrategy);
}

async function captureElement(element: HTMLElement): Promise<void> {
  if (!(element instanceof HTMLElement)) {
    console.error('[tagline] Error: Please provide an HTMLElement');
    return;
  }

  const runtime = await ensureRuntimeInitialized();
  const context = await runtime.captureContextForElement(element);

  console.log(
    `[tagline] Captured context for element (${currentStrategy}):`,
    element,
  );
  console.log('[tagline] Context:', context);
}

/**
 * Capture runtime context and return structured data (for E2E test assertions).
 * Unlike captureElement(), this returns the result instead of just logging it.
 */
async function captureElementData(element: HTMLElement): Promise<{
  componentName: string | null;
  props: Record<string, unknown> | null;
  propsKeys: string[];
  state: Record<string, unknown> | null;
  stateKeys: string[];
  dataDs: string | null;
} | null> {
  if (!(element instanceof HTMLElement)) {
    return null;
  }

  const runtime = await ensureRuntimeInitialized();
  const context = await runtime.captureContextForElement(element);

  // Get component name from element info (not part of RuntimeContext)
  const dataDs = element.getAttribute('data-ds');
  let componentName: string | null = null;
  if (dataDs) {
    const info = runtime.getElementInfo(dataDs);
    componentName = info?.componentName ?? null;
  }

  const props = (context?.componentProps as Record<string, unknown>) ?? null;
  const state = (context?.componentState as Record<string, unknown>) ?? null;

  return {
    componentName,
    props,
    propsKeys: props ? Object.keys(props) : [],
    state,
    stateKeys: state ? Object.keys(state) : [],
    dataDs,
  };
}

async function captureSelector(selector: string): Promise<void> {
  const element = document.querySelector(selector) as HTMLElement | null;
  if (!element) {
    console.error(`[tagline] No element found for selector: ${selector}`);
    return;
  }
  await captureElement(element);
}

async function setStrategy(
  strategyName: 'fiber' | 'devtools' | 'best-effort',
): Promise<void> {
  const strategy = getStrategyFromString(strategyName);
  if (!strategy) {
    console.error(
      `[tagline] Invalid strategy: ${strategyName}. Use 'fiber', 'devtools', or 'best-effort'`,
    );
    return;
  }
  await initializeWithStrategy(strategy);
  console.log(`[tagline] Strategy changed to: ${strategy}`);
}

async function listTracked(): Promise<void> {
  const runtime = await ensureRuntimeInitialized();
  const ids = runtime.getAllEntryIds();
  console.log(`[tagline] Tracked elements: ${ids.length}`);
}

async function status(): Promise<void> {
  const runtime = await ensureRuntimeInitialized();
  const adapter = adapters.get(currentStrategy);

  console.log('[tagline] Status:');
  console.table({
    Initialized: runtime.isReady(),
    'Current Strategy': currentStrategy,
    'Tracked Elements': runtime.getTrackedCount(),
    Adapter: adapter?.name || 'none',
  });
}

const taglineUtils = {
  captureElement,
  captureElementData,
  captureSelector,
  setStrategy,
  listTracked,
  status,
  strategies: {
    FIBER: CaptureStrategy.FIBER,
    DEVTOOLS: CaptureStrategy.DEVTOOLS,
    BEST_EFFORT: CaptureStrategy.BEST_EFFORT,
  },
};

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).tagline = taglineUtils;
  console.log('[tagline] Smoke test utilities loaded.');
}
