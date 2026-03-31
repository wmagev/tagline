#!/usr/bin/env node
import { program } from '@tagline/relay/program';

program.parse(['npx', 'tagline', 'mcp', ...process.argv.slice(2)]);
