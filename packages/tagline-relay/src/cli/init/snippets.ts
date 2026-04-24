/**
 * Config snippets displayed to the user after framework selection.
 * @module @tagline/relay/cli/init/snippets
 */
import type { FrameworkId } from './types.js';

/**
 * Config snippet for each framework + bundler combination.
 * Displayed with syntax highlighting after package installation.
 */
export const CONFIG_SNIPPETS: Record<FrameworkId, string> = {
  next: `import type { NextConfig } from 'next';
import { withTagline } from '@tagline/next';

const nextConfig: NextConfig = {};

export default withTagline()(nextConfig);`,

  nuxt: `export default defineNuxtConfig({
  modules: ['@tagline/nuxt'],
});`,

  'react-vite': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tagline } from '@tagline/react/vite';

export default defineConfig({
  plugins: [react(), tagline()],
});`,

  'react-webpack': `const { TaglineWebpackPlugin } = require('@tagline/react/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
      // ... your other loaders
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};`,

  'vue-vite': `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { tagline } from '@tagline/vue/vite';

export default defineConfig({
  plugins: [vue(), tagline()],
});`,

  'vue-webpack': `const { TaglineWebpackPlugin } = require('@tagline/vue/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
      // ... your other loaders
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};`,

  'other-vite': `import { defineConfig } from 'vite';
import { tagline } from '@tagline/transform/plugins/vite';

export default defineConfig({
  plugins: [tagline()],
});`,

  'other-webpack': `const {
  TaglineWebpackPlugin,
} = require('@tagline/transform/plugins/webpack');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  module: {
    rules: [
      {
        test: /\\.[jt]sx?$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [
          {
            loader: '@tagline/transform/webpack-loader',
            options: { enabled: isDevelopment },
          },
        ],
      },
      // ... your other loaders
    ],
  },
  plugins: [
    new TaglineWebpackPlugin({
      enabled: isDevelopment,
      overlay: true,
    }),
  ],
};`,
};
