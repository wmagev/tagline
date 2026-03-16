#!/usr/bin/env node
/**
 * The tagline-mcp command
 */
import { program } from '../program.js';

program.parse(['npx', 'tagline', 'mcp', ...process.argv.slice(2)]);
