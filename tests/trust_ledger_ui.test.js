const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const ui = fs.readFileSync(path.join(root, 'public', 'app.js'), 'utf8');

test('trust UI: loads the ledger and hides it when unavailable', () => {
  assert.ok(ui.includes("API('/api/models/trust')"));
  assert.ok(ui.includes('ledger not installed yet'));
  assert.ok(ui.includes('setTrust(null)'));
  assert.ok(ui.includes('trust && Array.isArray(trust.models)'));
});

test('trust UI: canary is shown only when a run exists, never a zero placeholder', () => {
  assert.ok(ui.includes('m.canary ? html`'));
  assert.ok(ui.includes('canary: not run'));
  assert.ok(!ui.includes('score: 0'));
  assert.ok(ui.includes('passed-case count, not a safety proof'));
});

test('trust UI: trust toggle posts to the agreed endpoint and requires explicit click', () => {
  assert.ok(ui.includes("apiFetch('/api/models/trust', { method: 'POST'"));
  assert.ok(ui.includes('sha256: m.sha256'));
  assert.ok(ui.includes('trusted: !m.trusted'));
  assert.ok(ui.includes('Marked trusted'));
});

test('trust UI: warning count uses preflight warnings, not canary score', () => {
  assert.ok(ui.includes('m.preflight.warnings.length'));
  assert.ok(ui.includes('preflight warning(s)'));
});
