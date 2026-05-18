# @tagline/vue

Vue 3 adapter for Tagline — VNode resolution, Composition + Options API support, and bundler plugins.

## Status

Not yet published to npm. To use this package, clone the [Tagline monorepo](https://github.com/wmagev/tagline), run `pnpm install && pnpm build:all`, and link the built `dist/packages/` output into your app via a workspace or `file:` dependency.

## Vite

```ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { tagline } from '@tagline/vue/vite';

export default defineConfig({
  plugins: [vue(), tagline()],
});
```

## Webpack

```js
const { TaglineWebpackPlugin } = require('@tagline/vue/webpack');

// Add to plugins array + add webpack loader rule
// (see @tagline/transform README for full webpack config)
```

## Plugin Options

The Vue plugin extends the base transform plugin options with `runtime` and `capture` namespaces:

```ts
interface TaglineVuePluginOptions {
  // Base transform options
  include?: RegExp;
  exclude?: RegExp;
  debug?: boolean;
  relay?: { autoStart?: boolean; port?: number; host?: string };
  overlay?:
    | boolean
    | { initialMode?: 'collapsed' | 'expanded'; debug?: boolean };

  // Vue-specific
  runtime?: TaglineRuntimeOptions;
  capture?: TaglineVueCaptureOptions;
}
```

### Runtime Options

| Option           | Type                       | Default     | Description                                                                                            |
| ---------------- | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------ |
| `phase`          | `1 \| 2`                   | `1`         | Feature phase gate (Phase 1: props/state, Phase 2: events/perf)                                        |
| `redactPII`      | `boolean`                  | `true`      | Redact sensitive values in captured data                                                               |
| `blockSelectors` | `string[]`                 | `[]`        | CSS selectors to exclude from capture                                                                  |
| `serialization`  | `SerializationConstraints` | `undefined` | Serialization bounds (maxDepth, maxArrayLength, maxTotalBytes, etc.) — see `@tagline/runtime` README |

### Capture Options

| Option         | Type     | Default | Description                              |
| -------------- | -------- | ------- | ---------------------------------------- |
| `maxTreeDepth` | `number` | `50`    | Maximum component tree depth to traverse |

## Subpath Exports

- `@tagline/vue/vite` — Vite plugin with Vue adapter
- `@tagline/vue/webpack` — Webpack plugin with Vue adapter
- `@tagline/vue/auto-init` — Auto-initialization module

---

Part of the [Tagline](https://github.com/wmagev/tagline) monorepo. License: MIT.
