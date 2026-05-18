# @tagline/overlay

Lit web components for Tagline's in-app overlay UI. Uses shadow DOM for CSS/JS isolation.

`@tagline/overlay` renders the element picker, annotation panel, and draggable tab inside the running app. It connects to the relay via WebSocket and queries the runtime for live component context. Because it uses shadow DOM, it does not interfere with the host application's styles or JavaScript.

## Status

Not yet published to npm. To use this package, clone the [Tagline monorepo](https://github.com/wmagev/tagline), run `pnpm install && pnpm build:all`, and link the built `dist/packages/` output into your app via a workspace or `file:` dependency.

This package is usually installed automatically by a framework adapter (`@tagline/next`, `@tagline/nuxt`) rather than added directly.

## Configuration

```ts
interface OverlayOptions {
  initialMode?: 'collapsed' | 'expanded' | 'capturing';
  debug?: boolean;
  sidebarWidth?: number;
}
```

| Option         | Type          | Default       | Description                                                                                                              |
| -------------- | ------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `initialMode`  | `OverlayMode` | `'collapsed'` | Initial display mode. `collapsed` shows just the tab, `expanded` shows the sidebar, `capturing` activates element picker |
| `debug`        | `boolean`     | `false`       | Enable debug logging                                                                                                     |
| `sidebarWidth` | `number`      | `360`         | Sidebar width in pixels                                                                                                  |

## Display Modes

- **collapsed** — Only the draggable tab is visible on the right edge of the viewport
- **expanded** — The sidebar panel is open, showing annotations and element details
- **capturing** — The element picker is active; clicking any element selects it and captures its runtime context

## Tab Persistence

The collapsed tab's vertical position is stored in `localStorage` as `tagline:tabOffsetY` (0-100%, default `50` = center). The tab is draggable along the right edge with a 4px drag threshold to distinguish a click from a drag.

## Shadow DOM

The overlay renders inside a shadow root to prevent CSS and JavaScript conflicts with the host application. This means:

- Host application styles do not bleed into the overlay
- Overlay styles do not bleed into the host application
- Playwright locators and `.click()` calls do not pierce shadow DOM — use `page.evaluate()` for automated testing of the overlay itself

## Links

Part of [Tagline](https://github.com/wmagev/tagline).

## License

MIT
