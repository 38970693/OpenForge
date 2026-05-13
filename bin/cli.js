#!/usr/bin/env node
/**
 * OpenForge CLI - Umbrella entry point
 * Proxies to @openforge/cli bin for cross-platform compatibility.
 */
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const cliPath = join(__dirname, '..', 'v3', '@openforge', 'cli', 'bin', 'cli.js');
await import(pathToFileURL(cliPath).href);
