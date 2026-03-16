/**
 * CLI utility functions
 * @module @tagline/relay/cli/utils
 */
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

/**
 * Locate the workspace root by walking up from cwd looking for a `.tagline` directory.
 */
export function getWorkspaceRoot(): string | undefined {
  // Check if .tagline directory exists
  const cwd = process.cwd();
  const taglineDir = path.join(cwd, '.tagline');

  if (existsSync(taglineDir)) {
    return cwd;
  }

  // Walk up to find .tagline directory
  return walkUpToFindTagline(cwd);
}

function walkUpToFindTagline(startPath: string): string | undefined {
  let dir = path.resolve(startPath);

  // Handle if startPath is a file
  if (!statSync(dir).isDirectory()) {
    dir = path.dirname(dir);
  }

  while (true) {
    if (existsSync(path.join(dir, '.tagline'))) {
      return dir;
    }

    const parent = path.dirname(dir);
    if (parent === dir) {
      // Hit filesystem root
      return;
    }
    dir = parent;
  }
}
