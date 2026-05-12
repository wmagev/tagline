<p align="center">
  <img src="./docs/logo.png" alt="Tagline" width="200" />
</p>

<h1 align="center">Tagline</h1>

<p align="center">
  <a href="https://www.npmjs.com/search?q=%40tagline"><img src="https://img.shields.io/npm/v/%40tagline/core?label=npm&color=cb3837" alt="npm version" /></a>
  <a href="https://github.com/patchorbit/tagline/actions"><img src="https://img.shields.io/github/actions/workflow/status/patchorbit/tagline/ci.yml?label=CI" alt="CI status" /></a>
  <a href="#"><img src="https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/Narrator/1bedc40fc56874758abd3b7caf4d6748/raw/tagline-coverage.json" alt="test coverage" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/node-%3E%3D18-417e38?logo=node.js&logoColor=white" alt="Node.js >= 18" />
  <a href="https://github.com/patchorbit/tagline/pulls"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen" alt="PRs welcome" /></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@tagline/react"><img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black" alt="React" /></a>
  <a href="https://www.npmjs.com/package/@tagline/vue"><img src="https://img.shields.io/badge/Vue-4FC08D?style=flat&logo=vuedotjs&logoColor=white" alt="Vue" /></a>
  <a href="https://www.npmjs.com/package/@tagline/next"><img src="https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.npmjs.com/package/@tagline/nuxt"><img src="https://img.shields.io/badge/Nuxt-00DC82?style=flat&logo=nuxt&logoColor=white" alt="Nuxt" /></a>
  &nbsp;&nbsp;
  <a href="https://www.npmjs.com/package/@tagline/transform"><img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" /></a>
  <a href="https://www.npmjs.com/package/@tagline/transform"><img src="https://img.shields.io/badge/Webpack-8DD6F9?style=flat&logo=webpack&logoColor=black" alt="Webpack" /></a>
  <a href="https://www.npmjs.com/package/@tagline/transform"><img src="https://img.shields.io/badge/Turbopack-000000?style=flat&logo=turborepo&logoColor=white" alt="Turbopack" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Claude_Code-d97706?style=flat&logo=anthropic&logoColor=white" alt="Claude Code" />
  <img src="https://img.shields.io/badge/GitHub_Copilot-000?style=flat&logo=githubcopilot&logoColor=white" alt="GitHub Copilot" />
  <a href="https://cursor.directory/plugins/tagline"><img src="https://img.shields.io/badge/Cursor-000?style=flat&logo=cursor&logoColor=white" alt="Cursor" /></a>
  <a href="https://geminicli.com/extensions/?name=patchorbittagline"><img src="https://img.shields.io/badge/Gemini-4285F4?style=flat&logo=googlegemini&logoColor=white" alt="Gemini" /></a>
  <img src="https://img.shields.io/badge/Kiro-a855f7?style=flat&logoColor=white" alt="Kiro" />
</p>

<p align="center">
  <a href="https://tagline.com"><img src="./docs/demo.gif" alt="Tagline demo — click an element, capture context, resolve to source" /></a>
</p>

---

**AI coding agents edit your source files blind — they can't see your running frontend, and your frontend can't tell them where to look.**

Tagline bridges both directions: click a DOM element to tell your agent what to change, or let your agent query any source location to see exactly what it looks like live in the browser. Build-time stable IDs, deep runtime context (props, state, DOM), framework-agnostic, any MCP-compatible agent. Zero production impact.

---

## Getting Started

```bash
npx tagline init
```

The setup wizard walks you through two steps:

1. **Connect your coding agent** — select your agent (Claude Code, Copilot, Gemini, Kiro, or others) and the wizard installs the plugin automatically.
2. **Add to your app** — select your framework and bundler, the wizard installs the right package and shows you the config snippet to add.

That's it. Start your dev server and you're ready to go.

> Prefer to set things up manually, or need finer control? See the [manual setup](#manual-setup) instructions below.

---

## Features

### Code → UI: Let the agent see the browser

Your agent calls `tagline.query.bySource` with a file path and line number and gets back the live DOM snapshot, current props, component state, and rendered attributes — directly from the running browser. No human interaction needed.

<p align="center">
  <img src="./docs/code-to-ui.png" alt="Code → UI: Let the agent see the browser" width="900" />
</p>

> [!TIP]
> Agents don't spontaneously query runtime state — prompt them explicitly:
> _"Fix the button color — use tagline to check what CSS classes it has before changing anything."_
> Your dev server must be running with the target page open in the browser.

### UI → Code: Point and tell

Click any element in the browser overlay, describe the change in plain English, and submit. Tagline captures the element's source location, runtime context, and your instruction as an annotation. The agent claims it, navigates to the exact file and line, and implements the change. The overlay shows the agent's response in real time via WebSocket.

<p align="center">
  <img src="./docs/ui-to-code.png" alt="UI → Code: Point and tell" width="900" />
</p>

### More

- 🎯 **Build-time stable IDs** — deterministic `data-ds` attributes injected via AST, stable across HMR and fast refresh
- 🧩 **Framework-agnostic** — React 18-19, Vue 3, Next.js 15-16, Nuxt 3+, with an [extensible adapter interface](./packages/tagline-runtime/CUSTOM_ADAPTERS.md)
- 📦 **Any bundler** — Vite 5-7, Webpack 5, Turbopack
- 🔍 **Deep runtime capture** — live props, state, and DOM snapshots via React fiber walking and Vue VNode inspection
- 🛡️ **Zero production impact** — all instrumentation stripped in production builds, enforced in CI
- 🔒 **PII redaction** — emails, tokens, and sensitive patterns automatically scrubbed before leaving the browser
- 📁 **Annotations live in your repo** — stored as JSON files in `.tagline/annotations/`, exposed via REST APIs that MCP wraps for agent access
- 📡 **Real-time feedback** — WebSocket relay pushes agent responses to the browser overlay as they happen

---

## Manual Setup

> [!NOTE]
> `npx tagline init` handles both steps below automatically. Use manual setup only if you need finer control.

Tagline has two sides: **app-side** (bundler + framework plugins) and **agent-side** (MCP for your coding agent). Both are needed for the full workflow.

### App-Side — Add to Your Bundler

<details>
<summary><strong>Next.js (15 + 16)</strong> — <code>npm install -D @tagline/next</code></summary>

```ts
// next.config.ts
import type { NextConfig } from 'next';
import { withTagline } from '@tagline/next';

const nextConfig: NextConfig = {};

export default withTagline()(nextConfig);
```

</details>

<details>
<summary><strong>Nuxt 3+</strong> — <code>npm install -D @tagline/nuxt</code></summary>

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@tagline/nuxt'],
});
```

</details>

<details>
<summary><strong>React 18–19</strong> — <code>npm install -D @tagline/react</code></summary>

Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tagline } from '@tagline/react/vite';

export default defineConfig({
  plugins: [react(), tagline()],
});
```

Webpack plugin:

```js
// webpack.config.js
const { TaglineWebpackPlugin } = require('@tagline/react/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};
```

</details>

<details>
<summary><strong>Vue 3+</strong> — <code>npm install -D @tagline/vue</code></summary>

Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { tagline } from '@tagline/vue/vite';

export default defineConfig({
  plugins: [vue(), tagline()],
});
```

Webpack plugin:

```js
// webpack.config.js
const { TaglineWebpackPlugin } = require('@tagline/vue/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};
```

</details>

<details>
<summary><strong>Any framework</strong> — <code>npm install -D @tagline/transform</code> (DOM→source mapping only, no runtime capture)</summary>

Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { tagline } from '@tagline/transform/plugins/vite';

export default defineConfig({
  plugins: [tagline()],
});
```

Webpack plugin:

```js
// webpack.config.js
const {
  TaglineWebpackPlugin,
} = require('@tagline/transform/plugins/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};
```

</details>

> **Working examples:** See [`packages/tagline-test-fixtures/fixtures/`](./packages/tagline-test-fixtures/fixtures/) for complete app setups across every supported framework and bundler combination.

For plugin configuration options, see the [`@tagline/transform` README](./packages/tagline-transform/README.md).

#### Monorepos

If your frontend app is in a subdirectory (e.g. `apps/web`), pass `--app-root` during init:

```bash
npx tagline init --app-root apps/web
```

Or run `npx tagline init` and follow the prompts — the wizard asks if you're in a monorepo.

This creates a `tagline.config.json` at your repo root that tells all Tagline tools where your app lives. CLI commands (`serve`, `stop`, `status`) and agent MCP connections automatically resolve the app root from this config — no extra flags needed.

### Agent-Side — Connect Your Coding Agent

Tagline exposes 12 tools and 4 prompts via MCP. Agent plugins bundle the MCP config and a skill file that teaches the agent how to use the tools effectively.

#### Claude Code

```shell
claude plugin marketplace add patchorbit/tagline
claude plugin install tagline@tagline
```

#### GitHub Copilot

```bash
copilot plugin install patchorbit/tagline
```

#### Gemini CLI

```bash
gemini extensions install https://github.com/patchorbit/tagline
```

#### Amazon Kiro

Open the Powers panel → **Add power from GitHub** → enter `https://github.com/patchorbit/tagline/tree/main/tagline-power`.

#### Cursor

<a href="https://cursor.directory/plugins/tagline"><img src="https://img.shields.io/badge/Add_to_Cursor-000?style=for-the-badge&logo=cursor&logoColor=white" alt="Add to Cursor" /></a>

#### Any agent (Skills and MCP)

Install the Tagline skills:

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

**1. Inject.** The bundler plugin parses each source file, injects HMR-stable `data-ds` IDs via xxhash64, and records each mapping in `.tagline/manifest.jsonl`.

**2. Capture.** Framework adapters (React fiber walking, Vue VNode inspection) extract live props, state, and component metadata. The overlay UI lets you click any element and see its full context.

**3. Relay.** A localhost Fastify daemon connects the browser and your agent via REST, WebSocket, and MCP stdio. A file lock prevents duplicate instances across dev server restarts.

**4. Agent.** Your coding agent connects via MCP to **query by source** (see what any line looks like live) or **process annotations** (claim, implement, and respond to UI change requests).

---

## Comparison

| Feature               | Tagline                                    | [Stagewise](https://github.com/stagewise-io/stagewise) | [DevInspector MCP](https://github.com/mcpc-tech/dev-inspector-mcp) | [React Grab](https://github.com/aidenybai/react-grab) | [Frontman](https://github.com/frontman-ai/frontman) |
| --------------------- | -------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------- | --------------------------------------------------- |
| Build-time stable IDs | ✅ `data-ds` via AST                         | ❌ Runtime (CDP)                                       | ❌ No stable IDs                                                   | ❌ `_debugSource`                                     | ❌ Runtime framework introspection                  |
| DOM→source manifest   | ✅ JSONL, append-only                        | ❌                                                     | ❌                                                                 | ❌                                                    | ❌                                                  |
| Code→live DOM query   | ✅ Agent queries source, gets live runtime   | ❌                                                     | ❌                                                                 | ❌                                                    | ❌                                                  |
| Runtime props/state   | ✅ Fiber + VNode walking                     | ⚠️ Shallow                                             | ⚠️ DOM-level + JS eval                                             | ❌ HTML + component names only                        | ⚠️ Props only (framework APIs)                      |
| Multi-framework       | ✅ React · Vue · Next.js · Nuxt · extensible | ⚠️ React only                                          | ✅ React + Vue + Svelte + Solid + Preact                           | ❌ React only                                         | ⚠️ Next.js + Astro + Vite                           |
| Multi-bundler         | ✅ Vite + Webpack + Turbopack                | ❌ N/A (Electron browser)                              | ✅ Vite + Webpack + Turbopack                                      | ❌ N/A                                                | ❌ Dev server middleware                            |
| MCP tools             | ✅ 12 tools + 4 prompts                      | ❌ Proprietary protocol (Karton)                       | ✅ 9 tools                                                         | ⚠️ Lightweight add-on                                 | ❌ Internal MCP only                                |
| Agent-agnostic        | ✅ Any MCP client                            | ❌ Bundled Electron agent                              | ✅                                                                 | ✅                                                    | ❌ Bundled Elixir agent                             |
| In-app element picker | ✅ Lit shadow DOM                            | ✅ Built-in browser selector                           | ✅ Inspector bar                                                   | ✅ Hover-to-capture                                   | ✅ Chat interface                                   |
| Source mapping        | ✅ Deterministic (AST IDs)                   | ⚠️ AI-inferred                                         | ⚠️ AST-injected (not stable)                                       | ⚠️ `_debugSource` (workaround needed)                 | ⚠️ Runtime framework introspection                  |
| License               | ✅ MIT                                       | ⚠️ AGPL                                                | ✅ MIT                                                             | ✅ MIT                                                | ⚠️ Apache + AGPL                                    |

No single competitor combines build-time stable IDs, deep runtime capture, bidirectional source↔DOM querying, and an MCP tool surface in a framework-agnostic way.

---

## MCP Tools

| Tool                                | Description                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------- |
| `tagline.query.bySource`          | Query a source file + line and get live runtime context (props, state, DOM snapshot)    |
| `tagline.manifest.query`          | Find manifest entries by file path, component name, or element ID                       |
| `tagline.manifest.stats`          | Manifest coverage statistics (entry count, file count, component count, cache hit rate) |
| `tagline.resolve`                 | Resolve a `data-ds` element ID to its source location (file, line, col, component)      |
| `tagline.resolve.batch`           | Resolve multiple element IDs in one call                                                |
| `tagline.annotation.process`      | Atomically claim the next queued annotation (prevents concurrent agent conflicts)       |
| `tagline.annotation.respond`      | Attach agent response and transition to `PROCESSED`                                     |
| `tagline.annotation.updateStatus` | Manually transition annotation status                                                   |
| `tagline.annotation.get`          | Retrieve annotation by ID                                                               |
| `tagline.annotation.list`         | List annotations with status/filter options                                             |
| `tagline.annotation.search`       | Full-text search across annotation content                                              |
| `tagline.status`                  | Relay daemon health, manifest stats, queue counts                                       |

See the [`@tagline/mcp` README](./packages/tagline-mcp/README.md) for detailed tool schemas, response formats, and prompt definitions.

---

## Packages

| Package                    | Description                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `@tagline/core`          | Zod schemas, RFC 7807 error system, ID generation, PII redaction, constants         |
| `@tagline/manifest`      | Append-only JSONL manifest, IDStabilizer (xxhash64), BatchWriter, ManifestCompactor |
| `@tagline/relay`         | Fastify HTTP/WS server, MCP stdio adapter, annotation lifecycle                     |
| `@tagline/transform`     | Parser-agnostic AST injection (Acorn, Babel, VueSFC), bundler plugins               |
| `@tagline/runtime`       | Browser-side ElementTracker, ContextCapturer, BridgeDispatch                        |
| `@tagline/overlay`       | Lit web components (shadow DOM), element picker, annotation UI                      |
| `@tagline/react`         | React fiber walking, props/state extraction, Vite + Webpack plugins                 |
| `@tagline/vue`           | Vue 3 VNode resolution, Composition + Options API support, Vite + Webpack plugins   |
| `@tagline/next`          | `withTagline()` config wrapper for Next.js 15 + 16                                |
| `@tagline/nuxt`          | Nuxt 3+ module with auto-relay and runtime plugin                                   |
| `tagline`                | CLI binary (`tagline serve`, `status`, `stop`, `init`, `mcp`)                     |
| `@tagline/mcp`           | Standalone MCP server binary (`tagline-mcp`)                                      |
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
