# Tagline Config Patterns

How to edit each framework's bundler config to integrate Tagline. The 8 framework combinations reduce to 4 distinct integration patterns.

---

## Next.js — HOF Wrapper

**Import to add:**

```typescript
import { withTagline } from '@tagline/next';
```

**How to edit:**

Wrap the existing default export with `withTagline()()`. This is a higher-order function that returns a config transformer.

- If the file has `export default <expression>` — change to `export default withTagline()(<expression>)`
- If the file has `const config = ...; export default config` — change to `export default withTagline()(config)`
- If the file already uses another wrapper (e.g., `withMDX`), compose them: `export default withTagline()(withMDX(config))`

**Full example (`next.config.ts`):**

```typescript
import type { NextConfig } from 'next';
import { withTagline } from '@tagline/next';

const nextConfig: NextConfig = {};

export default withTagline()(nextConfig);
```

---

## Nuxt — Module Registration

**How to edit:**

Add `'@tagline/nuxt'` as a string to the `modules` array inside `defineNuxtConfig()`. No import needed — Nuxt resolves the module by package name.

- If no `modules` key exists in the config object, add it: `modules: ['@tagline/nuxt']`
- If `modules` exists, append `'@tagline/nuxt'` to the array

**Full example (`nuxt.config.ts`):**

```typescript
export default defineNuxtConfig({
  modules: ['@tagline/nuxt'],
});
```

---

## Vite Plugin (React / Vue / Other)

Three variants — same pattern, different import path:

| Framework  | Import path                         |
| ---------- | ----------------------------------- |
| react-vite | `@tagline/react/vite`             |
| vue-vite   | `@tagline/vue/vite`               |
| other-vite | `@tagline/transform/plugins/vite` |

**Import to add** (use the path from the table above):

```typescript
import { tagline } from '@tagline/react/vite';
```

**How to edit:**

Add `tagline()` to the `plugins` array inside `defineConfig()`. Place it after the framework plugin (e.g., after `react()` or `vue()`).

- If `plugins` exists, append `tagline()` to the array
- If `plugins` doesn't exist, add `plugins: [tagline()]`

**Full example — React + Vite (`vite.config.ts`):**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tagline } from '@tagline/react/vite';

export default defineConfig({
  plugins: [react(), tagline()],
});
```

**Full example — Vue + Vite (`vite.config.ts`):**

```typescript
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { tagline } from '@tagline/vue/vite';

export default defineConfig({
  plugins: [vue(), tagline()],
});
```

**Full example — Other + Vite (`vite.config.ts`):**

```typescript
import { defineConfig } from 'vite';
import { tagline } from '@tagline/transform/plugins/vite';

export default defineConfig({
  plugins: [tagline()],
});
```

---

## Webpack Plugin + Loader (React / Vue / Other)

Three variants — same pattern, different import path:

| Framework     | Import path                            |
| ------------- | -------------------------------------- |
| react-webpack | `@tagline/react/webpack`             |
| vue-webpack   | `@tagline/vue/webpack`               |
| other-webpack | `@tagline/transform/plugins/webpack` |

**Two edits required:**

### Edit 1 — Add the transform loader rule

Add a pre-enforce loader rule to `module.rules`. This must run before other loaders:

```javascript
{
  test: /\.[jt]sx?$/,
  exclude: /node_modules/,
  enforce: 'pre',
  use: [
    {
      loader: '@tagline/transform/webpack-loader',
      options: { enabled: process.env.NODE_ENV !== 'production' },
    },
  ],
}
```

### Edit 2 — Add the webpack plugin

Add the plugin instance to the `plugins` array. Use the import path from the table above:

```javascript
const { TaglineWebpackPlugin } = require('@tagline/react/webpack');

// In the plugins array:
new TaglineWebpackPlugin({
  enabled: process.env.NODE_ENV !== 'production',
  overlay: true,
});
```

**Full example — React + Webpack (`webpack.config.js`):**

```javascript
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
      // ... existing loaders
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

---

## Package Manager Install Commands

| Lockfile                 | Package manager | Install command  |
| ------------------------ | --------------- | ---------------- |
| `pnpm-lock.yaml`         | pnpm            | `pnpm add -D`    |
| `yarn.lock`              | yarn            | `yarn add -D`    |
| `bun.lock` / `bun.lockb` | bun             | `bun add -D`     |
| (none)                   | npm             | `npm install -D` |

## Gitignore

If `.tagline` is not already listed in `.gitignore`, append:

```
# Tagline artifacts
.tagline
```
