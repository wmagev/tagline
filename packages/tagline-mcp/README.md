# @tagline/mcp

Standalone MCP server that connects coding agents to Tagline's runtime context via the Model Context Protocol.

## Status

Not yet published to npm. To use this package, clone the [Tagline monorepo](https://github.com/wmagev/tagline), run `pnpm install && pnpm build:all`, and link the built `dist/packages/` output into your app via a workspace or `file:` dependency.

Or use directly without installing:

```bash
npx -y @tagline/mcp
```

Requires Node.js 20 or later.

## Usage

Add `tagline` to your MCP server configuration. The server communicates over stdio and requires no additional setup beyond a running Tagline relay daemon.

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

The relay daemon starts automatically when you run your dev server with Tagline configured. The MCP server connects to it on localhost and exposes the full Tagline toolset to your coding agent.

## MCP Tools Reference

### Source Query (Code to UI)

Query source locations and retrieve live runtime context from the running browser session.

| Tool                       | Description                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `tagline.query.bySource` | Query a source file and line number to get live runtime context from the browser (props, state, DOM snapshot) |
| `tagline.manifest.query` | Find all manifest entries by file path, component name, or element ID                                         |
| `tagline.manifest.stats` | Manifest coverage statistics (entry count, file count, component count, cache hit rate)                       |

### Element Resolution (UI to Code)

Resolve `data-ds` element IDs injected at build time back to their source locations.

| Tool                      | Description                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `tagline.resolve`       | Resolve a single `data-ds` element ID to its ManifestEntry (file, line, col, component) |
| `tagline.resolve.batch` | Resolve multiple element IDs in one call                                                |

### Annotation Workflow

Annotations are created when a developer clicks an element in the Tagline overlay and enters intent. These tools drive the agent-side processing loop.

| Tool                                | Description                                                                                     |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `tagline.annotation.process`      | Atomically claim the next queued annotation (`claimNext`) — prevents concurrent agent conflicts |
| `tagline.annotation.respond`      | Attach agent response and transition annotation to `PROCESSED`                                  |
| `tagline.annotation.updateStatus` | Manually transition annotation status                                                           |
| `tagline.annotation.get`          | Retrieve annotation by ID                                                                       |
| `tagline.annotation.list`         | List annotations with status and filter options                                                 |
| `tagline.annotation.search`       | Full-text search across annotation content                                                      |

### System

| Tool               | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `tagline.status` | Relay daemon health, manifest stats, and queue counts |

## MCP Prompts

Pre-built prompts that guide agents through common Tagline workflows.

| Prompt              | Purpose                             |
| ------------------- | ----------------------------------- |
| `process_next`      | Guide through annotation processing |
| `check_status`      | Check relay status                  |
| `explore_component` | Explore component metadata          |
| `find_annotations`  | Search for annotations              |

## Example Responses

### `tagline.query.bySource`

Returns the source location matched in the manifest plus live runtime data captured from the browser.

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

### Annotation Object

Returned by `tagline.annotation.get`, `tagline.annotation.process`, and related tools.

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

## Links

Part of [Tagline](https://github.com/wmagev/tagline).

## License

MIT
