const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const ui = fs.readFileSync(path.join(root, 'public', 'app.js'), 'utf8');
const api = fs.readFileSync(path.join(root, 'src', 'index.js'), 'utf8');

test('UI safety card uses only the agreed existing endpoints', () => {
  assert.ok(ui.includes("API('/api/hardware-profile')"));
  assert.ok(ui.includes("'/api/backend/setup' + (type ? '?type='"));
  assert.ok(ui.includes("API('/api/context')"));
  assert.ok(ui.includes('m.safety'));
  assert.ok(ui.includes('Model safety and status'));
});

test('UI safety card does not duplicate held backend/context patches', () => {
  assert.ok(!ui.includes('backend_runtime'));
  assert.ok(!ui.includes('context_limit'));
  assert.ok(!api.includes('/api/model-preflight'));
});

test('UI safety card resolves backend type without an active profile', () => {
  assert.ok(ui.includes("'/api/backend/setup' + (type ? '?type=' + encodeURIComponent(type) : '')"));
  assert.ok(!ui.includes("|| 'ollama'"));
  assert.ok(ui.includes('local.BACKEND_TYPE'));
});

test('UI safety card shows no fabricated trust or canary scores', () => {
  assert.ok(ui.includes('Trust/canary fields are intentionally not rendered'));
  assert.ok(!ui.includes('canaryScore'));
});
