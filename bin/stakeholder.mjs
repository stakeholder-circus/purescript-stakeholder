#!/usr/bin/env node
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const compiled = require('../output/Main/index.js');
const registryJson = compiled.registryJson;
const catalog = JSON.parse(compiled.catalogJson);

function normalizeFamily(value) { return value.toLowerCase().replaceAll('-', '_'); }
function registryId(value) { return value.replaceAll('_', '-'); }
function hashText(value) { let hash = 2166136261 >>> 0; for (const ch of Buffer.from(value)) hash = Math.imul(hash, 16777619) + ch >>> 0; return hash >>> 0; }
function pad2(value) { return value < 10 ? `0${value}` : `${value}`; }
function findFamily(value) { const normalized = normalizeFamily(value); return catalog.find((family) => family.id === normalized); }
function fail(message) { process.stderr.write(`${message}\n`); process.exit(2); }
function payload(family, seed, outputFormat) {
  const hash = hashText(`${seed}::${family.id}`);
  const seconds = hash % 86400;
  const hour = Math.floor(seconds / 3600);
  const minute = Math.floor((seconds % 3600) / 60);
  const second = seconds % 60;
  const sequence = 1000 + (hash % 9000);
  const timestamp = `2026-01-01T${pad2(hour)}:${pad2(minute)}:${pad2(second)}Z`;
  const fingerprint = `${registryId(family.id)}-${hash.toString(16)}`;
  if (outputFormat === 'json') {
    return JSON.stringify({
      eventType: 'stakeholder.generator.output',
      sequence,
      family: family.id,
      message: `Deterministic purescript tranche for ${family.id}`,
      timestamp,
      context: {
        rendererKey: family.rendererKey,
        [family.contextKey]: family.contextValue,
        seedFingerprint: fingerprint,
        tranche: family.tranche,
        purescriptProfile: 'compiled-constant-catalog-node-runner'
      },
      generationProvenance: {
        sourceRepo: 'purescript-stakeholder',
        baseline: 'local-small-tranche-family-focus',
        experimental: false,
        adapterType: 'compiled-purescript-catalog',
        promptVersion: null
      },
      outputFormat: 'json'
    });
  }
  return `family: ${family.id}\nrenderer: ${family.rendererKey}\ntranche: ${family.tranche}\nsequence: ${sequence}\ntimestamp: ${timestamp}\nmessage: Deterministic purescript tranche for ${family.id}`;
}

let focusFamily = '';
let seed = 'default-seed';
let outputFormat = 'text';
let listValues = false;
const args = process.argv.slice(2);
for (let i = 0; i < args.length;) {
  const arg = args[i];
  if (arg === '--list-values') { listValues = true; i += 1; }
  else if (arg === '--focus-family') { if (i + 1 >= args.length) fail('missing value for --focus-family'); focusFamily = args[i + 1]; i += 2; }
  else if (arg === '--seed') { if (i + 1 >= args.length) fail('missing value for --seed'); seed = args[i + 1]; i += 2; }
  else if (arg === '--output-format') { if (i + 1 >= args.length) fail('missing value for --output-format'); const candidate = args[i + 1]; if (candidate !== 'text' && candidate !== 'json') fail(`invalid --output-format: ${candidate}`); outputFormat = candidate; i += 2; }
  else if (arg === '--experimental-provider') { if (i + 1 >= args.length) fail('missing value for --experimental-provider'); fail(`experimental provider is not enabled in the deterministic first tranche: ${args[i + 1]}`); }
  else if (arg.startsWith('--experimental-')) fail('experimental flags require --experimental-provider');
  else fail(`unknown argument: ${arg}`);
}
if (listValues) { process.stdout.write(`${registryJson}\n`); process.exit(0); }
if (!focusFamily) fail('focus-family is required and must be a known generator family');
const family = findFamily(focusFamily);
if (!family) fail(`invalid --focus-family: ${focusFamily}`);
process.stdout.write(`${payload(family, seed, outputFormat)}\n`);
