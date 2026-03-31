<p align="center">
  <img src="./docs/logo.png" alt="Tagline" width="200" />
</p>

<h1 align="center">Tagline</h1>

<p align="center">
  <a href="https://www.npmjs.com/search?q=%40tagline"><img src="https://img.shields.io/npm/v/%40tagline/core?label=npm&color=cb3837" alt="npm version" /></a>
  <a href="https://github.com/patchorbit/tagline/actions"><img src="https://img.shields.io/github/actions/workflow/status/tagline/tagline/ci.yml?label=CI" alt="CI status" /></a>
  <a href="#"><img src="https://img.shields.io/badge/coverage-80%25+-brightgreen" alt="test coverage" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
</p>

<p align="center">
  <img src="./docs/demo.gif" alt="Tagline demo — click an element, capture context, resolve to source" width="720" />
</p>

---

**AI coding agents edit your source files blind — they can't see your running frontend, and your frontend can't tell them where to look.**

Tagline bridges both directions: click a DOM element to tell your agent what to change, or let your agent query any source location to see exactly what it looks like live in the browser. Build-time stable IDs, deep runtime context (props, state, DOM), framework-agnostic, any MCP-compatible agent. Zero production impact.

---

## What Tagline Does

### Code → UI: Let the agent see the browser

Your agent is editing `Button.tsx` line 12. It calls `tagline.query.bySource` and instantly gets back the live DOM snapshot, current props, component state, and rendered attributes — without any human interaction. The agent can verify what an element looks like _before_ changing it and confirm the result _after_.


<p align="center">
  <img src="./docs/code-to-ui.png" alt="Code → UI: Let the agent see the browser" />
</p>

Here's an example response that the agent might get back:

```json
{
  "sourceLocation": {
    "file": "src/components/Button.tsx",
    "line": 12,
    "column": 4,
    "componentName": "Button",
    "tagName": "button"
  },
  "runtime": {
    "componentProps": { "variant": "secondary", "onClick": "[Function]" },
    "componentState": { "hook_0": false, "hook_1": "idle" },
    "domSnapshot": {
      "tagName": "button",
      "attributes": { "class": "btn-secondary", "type": "submit" },
      "innerText": "Save changes"
    }
  },
  "browserConnected": true
}
```

### UI → Code: Point and tell

A developer clicks an element in the browser overlay, types "make this button use the primary color," and submits. Tagline captures the element's source location, runtime context, and user intent as an annotation. The agent claims it, navigates to the exact file and line, and implements the change.

<p align="center">
  <img src="./docs/ui-to-code.png" alt="UI → Code: Point and tell" />
</p>

The annotation is stored as a JSON file in your repository in the `.tagline/annotations` directory. Here's an example:

```json
{
  "found": true,
  "annotationId": "ann_A1B2C3D4_1710500000",
  "userIntent": "Make this button use the primary color from the design system",
  "element": {
    "tagName": "button",
    "dataDs": "A1B2C3D4",
    "selector": "main > div > button",
    "attributes": { "class": "btn-secondary", "type": "submit" },
    "innerText": "Save changes"
  },
  "sourceLocation": {
    "file": "src/components/Button.tsx",
    "line": 12,
    "column": 4,
    "componentName": "Button",
    "tagName": "button"
  },
  "runtimeContext": {
    "componentProps": { "variant": "secondary", "onClick": "[Function]" },
    "componentState": { "hook_0": false, "hook_1": "idle" }
  }
}
```

Once the agent is done with the edits, it calls `tagline.annotation.respond` with a description of what it did. The overlay shows the result in real time via WebSocket.

---

## Install

Tagline has two sides: **app-side** (bundler + framework plugins) and **agent-side** (MCP for your coding agent). Both are needed for the full workflow.

### Step 1 — Add to Your App

#### Next.js (15 + 16)

```bash
npm install -D @tagline/next
```

```ts
// next.config.ts
import type { NextConfig } from 'next';
import { withTagline } from '@tagline/next';

const nextConfig: NextConfig = {};

export default withTagline()(nextConfig);
```

#### Nuxt 3+

```bash
npm install -D @tagline/nuxt
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@tagline/nuxt'],
});
```

#### React 18-19

```bash
npm install -D @tagline/react
```

You can use the vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tagline } from '@tagline/react/vite';

export default defineConfig({
  plugins: [react(), tagline()],
});
```

Or use the webpack plugin:

```ts
// webpack.config.js
const { TaglineWebpackPlugin } = require('@tagline/react/webpack');

module.exports = {
  plugins: [new TaglineWebpackPlugin()],
};
```

#### Vue 3+

```bash
npm install -D @tagline/vue
```

You can use the vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { tagline } from '@tagline/vue/vite';

export default defineConfig({
  plugins: [vue(), tagline()],
});
```

Or use the webpack plugin:

```ts
// webpack.config.js
const { TaglineWebpackPlugin } = require('@tagline/vue/webpack');

module.exports = {
  plugins: [new TaglineWebpackPlugin()],
};
```

#### Any framework

If you only need DOM→source mapping without runtime context capture (props/state), install the transform plugin directly:

```bash
npm install -D @tagline/transform
```

You can use the vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { tagline } from '@tagline/transform/plugins/vite';

export default defineConfig({
  plugins: [tagline()],
});
```

Or use the webpack plugin:

```js
// webpack.config.js
const {
  TaglineWebpackPlugin,
} = require('@tagline/transform/plugins/webpack');

module.exports = {
  plugins: [new TaglineWebpackPlugin()],
};
```

> **Working examples:** See [`packages/tagline-test-fixtures/fixtures/`](./packages/tagline-test-fixtures/fixtures/) for complete app setups across every supported framework and bundler combination.

### Step 2 — Connect Your Coding Agent

Tagline exposes its full tool surface (12 tools + 4 prompts) via MCP. Agent plugins bundle the MCP config and a skill file that teaches the agent how to use the tools effectively.

For agents with first-class plugin support, install the plugin and you're done:

| Agent          | Integration                          |
| -------------- | ------------------------------------ |
| Claude Code    | ✅ Plugin with skills and MCP config |
| Cursor         | ✅ Plugin with skills and MCP config |
| GitHub Copilot | ✅ Plugin with skills and MCP config |
| Gemini CLI     | ✅ Plugin with skills and MCP config |
| Amazon Kiro    | ✅ Plugin with skills and MCP config |

No plugin for your agent? No problem! Install our skills:

```sh
npx skills add patchorbit/tagline
```

Then add this MCP config to your agent:

```json
{
  "mcpServers": {
    "tagline": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tagline/mcp"]
    }
  }
}
```

---

## How It Works

<p align="center">
  <img src="./docs/architecture.png" alt="Tagline architecture diagram" />
</p>

**1. Inject.** At build time, `TaglineInjector` hooks into your bundler's transform phase (Vite, Webpack, or Turbopack). It parses each source file, finds every JSX/Vue template element, generates an HMR-stable ID via xxhash64 content hashing, and injects `data-ds="{id}"`. Each ID is recorded in `.tagline/manifest.jsonl` with its file path, line, column, tag name, and component name.

**2. Capture.** At runtime, framework adapters (React fiber walking, Vue VNode inspection) extract live props, state, and component metadata from every instrumented element. The overlay UI (Lit web components in shadow DOM) lets you click any element and see its full context.

**3. Relay.** The relay daemon (Fastify, localhost-only) connects the browser and your agent. It exposes REST endpoints, WebSocket real-time events, and an MCP stdio adapter. A file lock at `.tagline/relay.lock` prevents duplicate instances across dev server restarts.

**4. Agent.** Your coding agent connects via MCP and gets two capabilities. It can **query by source** to see what any line of code looks like live in the browser. And it can **process annotations** — user-submitted instructions attached to specific elements — to claim, implement, and respond to UI change requests.

---

## Comparison

| Feature               | Tagline                                    | Stagewise                | DevInspector MCP                         | React Grab                          | Frontman                  | Inspector        | JSX Tool             | Onlook                            |
| --------------------- | -------------------------------------------- | ------------------------ | ---------------------------------------- | ----------------------------------- | ------------------------- | ---------------- | -------------------- | --------------------------------- |
| Build-time stable IDs | ✅ `data-ds` via AST                         | ❌ Proxy-based           | ❌ No stable IDs                         | ❌ `_debugSource`                   | ❌ Source maps            | ❌               | ❌                   | ⚠️ `data-oid` (different purpose) |
| DOM→source manifest   | ✅ JSONL, append-only                        | ❌                       | ❌                                       | ❌                                  | ❌                        | ❌               | ❌                   | ❌                                |
| Code→live DOM query   | ✅ Agent queries source, gets live runtime   | ❌                       | ❌                                       | ❌                                  | ❌                        | ❌               | ❌                   | ❌                                |
| Runtime props/state   | ✅ Fiber + VNode walking                     | ⚠️ Shallow               | ⚠️ DOM-level + JS eval                   | ⚠️ Shallow (bippy)                  | ⚠️ Framework APIs         | ❌               | ⚠️ DOM context       | ❌                                |
| Multi-framework       | ✅ React · Vue · Next.js · Nuxt · extensible | ✅ React + Vue + Angular | ✅ React + Vue + Svelte + Solid + Preact | ❌ React only                       | ⚠️ Next.js + Astro + Vite | ❌ React only    | ❌ React only        | ❌ React only (Next.js)           |
| Multi-bundler         | ✅ Vite + Webpack + Turbopack                | ❌ N/A (proxy)           | ✅ Vite + Webpack + Turbopack            | ❌ N/A                              | ❌ Dev server middleware  | ❌               | ❌                   | ❌ Webpack (Babel)                |
| MCP tools             | ✅ 12 tools + 4 prompts                      | ⚠️ Framework plugins     | ✅ 9 tools                               | ⚠️ Lightweight add-on               | ❌ Built-in agent         | ❌               | ❌                   | ❌                                |
| Agent-agnostic        | ✅ Any MCP client                            | ✅                       | ✅                                       | ✅                                  | ❌ Bundled Elixir agent   | ✅               | ✅                   | ❌ Built-in editor                |
| In-app element picker | ✅ Lit shadow DOM                            | ✅ Toolbar               | ✅ Inspector bar                         | ✅ Click-to-capture                 | ✅ Chat interface         | ✅ Visual editor | ✅ Browser extension | ✅ Visual editor                  |
| Source mapping        | ✅ Deterministic (AST IDs)                   | ⚠️ AI-inferred           | ⚠️ Source maps                           | ❌ `_debugSource` (broken React 19) | ⚠️ Source maps            | ⚠️ Unclear       | ⚠️ Browser extension | ✅ Deterministic (AST)            |
| License               | ✅ MIT                                       | ⚠️ AGPL                  | ✅ Open source                           | ✅ Open source                      | ⚠️ Apache + AGPL          | ❌ Closed        | ✅ MIT               | ✅ Open source                    |

No single competitor combines build-time stable IDs, deep runtime capture, bidirectional source↔DOM querying, and an MCP tool surface in a framework-agnostic way.

---

## Bundler Support — DOM→Source Mapping

The transform plugins work with any framework. Install one and every JSX/Vue template element gets a `data-ds` ID mapped to its exact source location.

| Bundler   | Plugin                                 | Parser                   |
| --------- | -------------------------------------- | ------------------------ |
| Vite 5    | `@tagline/transform/plugins/vite`    | Acorn (JS/JSX) or VueSFC |
| Webpack 5 | `@tagline/transform/plugins/webpack` | Babel (TS/JSX) or VueSFC |
| Turbopack | Self-initializing loader               | Babel (TS/JSX)           |

## Framework Support — Runtime Context Capture

Framework adapters capture live props, state, and component metadata from the running app. We ship adapters for:

| Framework     | Adapter            | Capture Strategy                                 |
| ------------- | ------------------ | ------------------------------------------------ |
| React 18–19   | `@tagline/react` | Fiber walking, DevTools hook, BestEffort         |
| Vue 3         | `@tagline/vue`   | VNode inspection, Composition + Options API      |
| Next.js 15–16 | `@tagline/next`  | React adapter + `withTagline()` config wrapper |
| Nuxt 3+       | `@tagline/nuxt`  | Vue adapter + auto-configured Nuxt module        |

Using a different framework? The `FrameworkAdapter` interface in `@tagline/runtime` lets you build your own adapter — implement `getComponentInstance`, `captureProps`, and `captureState`, and the rest of the pipeline (element tracking, PII redaction, relay transmission) works automatically. See the [Custom Adapters Guide](./packages/tagline-runtime/CUSTOM_ADAPTERS.md) for the full interface, a worked example, and integration instructions.

---

## MCP Tools Reference

### Source Query (Code → UI)

| Tool                       | Description                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `tagline.query.bySource` | Query a source file + line and get live runtime context from the browser (props, state, DOM snapshot) |
| `tagline.manifest.query` | Find all manifest entries by file path, component name, or element ID                                 |
| `tagline.manifest.stats` | Manifest coverage statistics (entry count, file count, component count, cache hit rate)               |

### Element Resolution (UI → Code)

| Tool                      | Description                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `tagline.resolve`       | Resolve a single `data-ds` element ID to its ManifestEntry (file, line, col, component) |
| `tagline.resolve.batch` | Resolve multiple element IDs in one call                                                |

### Annotation Workflow

| Tool                                | Description                                                                                     |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `tagline.annotation.process`      | Atomically claim the next queued annotation (`claimNext` — prevents concurrent agent conflicts) |
| `tagline.annotation.respond`      | Attach agent response and transition to `PROCESSED`                                             |
| `tagline.annotation.updateStatus` | Manually transition annotation status                                                           |
| `tagline.annotation.get`          | Retrieve annotation by ID                                                                       |
| `tagline.annotation.list`         | List annotations with status/filter options                                                     |
| `tagline.annotation.search`       | Full-text search across annotation content                                                      |

### System

| Tool               | Description                                       |
| ------------------ | ------------------------------------------------- |
| `tagline.status` | Relay daemon health, manifest stats, queue counts |

### MCP Prompts

| Prompt              | Purpose                             |
| ------------------- | ----------------------------------- |
| `process_next`      | Guide through annotation processing |
| `check_status`      | Check relay status                  |
| `explore_component` | Explore component metadata          |
| `find_annotations`  | Search for annotations              |

---

## Annotation Lifecycle

| From         | To           | Trigger                                    |
| ------------ | ------------ | ------------------------------------------ |
| `QUEUED`     | `PROCESSING` | Agent calls `tagline.annotation.process` |
| `PROCESSING` | `PROCESSED`  | Agent calls `tagline.annotation.respond` |
| `PROCESSING` | `FAILED`     | Agent error or timeout                     |
| `PROCESSED`  | `ARCHIVED`   | Developer archives via overlay             |

A developer clicks an element in picker mode, types an instruction in the sidebar, and submits. The annotation is stored as `QUEUED`. A coding agent picks it up via `tagline.annotation.process` (atomic — no two agents process the same annotation), resolves the source location, edits the code, and calls `tagline.annotation.respond`. The overlay receives a WebSocket broadcast and shows the agent's response in real time.

---

## Relay CLI

```bash
tagline serve     # Start relay server (foreground or --daemon)
tagline status    # Check relay daemon status
tagline stop      # Stop relay daemon
tagline init      # Initialize workspace (.tagline directory)
tagline mcp       # Run as MCP server via stdio
```

For agent MCP configuration, use the standalone binary:

```bash
tagline-mcp       # Standalone MCP server binary (use this in your agent's MCP config)
```

---

## Zero Production Impact

`withTagline()` and the Nuxt module only activate in dev mode. In production, `@tagline/overlay` is aliased to a no-op stub — zero `data-ds` attributes, zero relay connections, zero overlay scripts in the production bundle. This is enforced by `production-strip.test.ts` in CI, which runs against every real fixture.

---

## Integration Tests

CI runs three jobs: checks (lint/test/build/typecheck), integration, and e2e. All tests run against real published packages via a Verdaccio local registry — no mocked package resolution. Fixtures cover React 18/19 (Vite 5, Webpack 5), Next.js 15/16, Vue 3 (Vite 5, Webpack 5), and Nuxt 3. E2E tests use Playwright with real browser interaction including shadow DOM piercing.

---

## Packages

| Package                    | Description                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `@tagline/core`          | Zod schemas, RFC 7807 error system, ID generation, PII redaction, constants         |
| `@tagline/manifest`      | Append-only JSONL manifest, IDStabilizer (xxhash64), BatchWriter, ManifestCompactor |
| `@tagline/relay`         | Fastify HTTP/WS server, MCP stdio adapter, CLI, annotation lifecycle                |
| `@tagline/transform`     | Parser-agnostic AST injection (Acorn, Babel, VueSFC), bundler plugins               |
| `@tagline/runtime`       | Browser-side ElementTracker, ContextCapturer, BridgeDispatch                        |
| `@tagline/overlay`       | Lit web components (shadow DOM), element picker, annotation UI                      |
| `@tagline/react`         | React fiber walking, props/state extraction, Vite + Webpack plugins                 |
| `@tagline/vue`           | Vue 3 VNode resolution, Composition + Options API support, Vite + Webpack plugins   |
| `@tagline/next`          | `withTagline()` config wrapper for Next.js 15 + 16                                |
| `@tagline/nuxt`          | Nuxt 3+ module with auto-relay and runtime plugin                                   |
| `@tagline/test-fixtures` | Black-box integration + e2e suite (not published)                                   |

---

## Contributing

```bash
pnpm install
nx run-many -t build test lint typecheck
```

Conventions are in `.claude/rules/`. PRs welcome.

---

## License

[MIT](./LICENSE)
