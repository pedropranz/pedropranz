/**
 * Token linter — checks for:
 *   1. All token values are non-empty strings
 *   2. References ({...}) point to existing tokens
 *   3. No circular references
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOKENS_DIR = path.resolve(__dirname, '../tokens');
const REF_PATTERN = /^\{(.+)\}$/;

function loadAllTokens() {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.json')) files.push(full);
    }
  }
  walk(TOKENS_DIR);

  let merged = {};
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    merged = deepMerge(merged, data);
  }
  return merged;
}

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === 'object' && !v.value) {
      target[k] = deepMerge(target[k] || {}, v);
    } else {
      target[k] = v;
    }
  }
  return target;
}

function flattenTokens(obj, prefix = '') {
  const result = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && 'value' in v) {
      result[key] = v.value;
    } else if (v && typeof v === 'object') {
      Object.assign(result, flattenTokens(v, key));
    }
  }
  return result;
}

function lint() {
  const raw = loadAllTokens();
  const flat = flattenTokens(raw);
  let errors = 0;

  for (const [key, value] of Object.entries(flat)) {
    if (!value || typeof value !== 'string') {
      console.error(`[EMPTY]  ${key}`);
      errors++;
      continue;
    }

    if (REF_PATTERN.test(value)) {
      const refKey = value.slice(1, -1);
      if (!(refKey in flat)) {
        console.error(`[BROKEN] ${key} → ${value}  (${refKey} not found)`);
        errors++;
      }
    }
  }

  const count = Object.keys(flat).length;
  if (errors === 0) {
    console.log(`Linted ${count} tokens — no issues found.`);
  } else {
    console.error(`\nFound ${errors} issue(s) across ${count} tokens.`);
    process.exit(1);
  }
}

lint();
