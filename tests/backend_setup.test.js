const { test } = require('node:test');
const assert = require('node:assert');
const { EventEmitter } = require('node:events');
const fs = require('fs');
const path = require('path');
const bs = require('../src/backend_setup');

test('backend_setup: spec covers installable and manual backends', () => {
  const ollama = bs.spec('ollama');
  assert.equal(ollama.ok, true);
  assert.equal(ollama.binary, 'ollama');
  assert.ok(ollama.install[process.platform]);
  assert.deepEqual(ollama.start, { cmd: 'ollama', args: ['serve'] });
  assert.equal(bs.spec('llamacpp').install, null);
  assert.equal(bs.spec('openai').binary, null);
  assert.equal(bs.spec('nope').ok, false);
});

test('backend_setup: aliases are normalized', () => {
  assert.equal(bs.spec('llama.cpp').type, 'llamacpp');
  assert.equal(bs.spec('LM Studio').type, 'lmstudio');
});

test('backend_setup: ensure requires explicit confirmation', async () => {
  const r = await bs.ensure('ollama', { install: true, start: true });
  assert.equal(r.ok, false);
  assert.match(r.error, /confirmation required/);
});

test('backend_setup: offline mode blocks install', async () => {
  const prev = process.env.AEGISAI_OFFLINE;
  process.env.AEGISAI_OFFLINE = 'true';
  const r = await bs.ensure('ollama', { install: true, confirmed: true });
  assert.equal(r.ok, false);
  assert.match(r.error, /offline/);
  if (prev == null) delete process.env.AEGISAI_OFFLINE; else process.env.AEGISAI_OFFLINE = prev;
});

test('backend_setup: llama.cpp uses official prebuilt binaries and a model path', async () => {
  const s = bs.SPECS.llamacpp;
  assert.deepEqual(s.download.win32, ['win-vulkan-x64', 'win-cpu-x64']);
  assert.ok(s.download.linux.includes('ubuntu-vulkan-x64'));
  const exe = process.platform === 'win32' ? 'llama-server.exe' : 'llama-server';
  assert.ok(bs.knownPaths('llama-server')[0].endsWith(exe));
  const p = await bs.plan('llamacpp');
  assert.ok(Array.isArray(p.download) && p.download.length > 0);
  assert.ok(p.download.includes(s.download[process.platform][0]));
  assert.deepEqual(s.start.args, ['--host', '127.0.0.1', '--port', '8081']);
});

test('backend_setup: hardware profile fields become llama-server args', () => {
  const s = bs.spec('llamacpp');
  const args = bs.launchArgs(s, { model: 'D:\\m.gguf', context: 16384, threads: 12, gpuLayers: 999, device: 'Vulkan0' });
  assert.deepEqual(args, ['-m', 'D:\\m.gguf', '--host', '127.0.0.1', '--port', '8081', '-c', '16384', '-t', '12', '-ngl', '999', '-dev', 'Vulkan0']);
  assert.equal(bs.launchArgs(s, {}), null);
});

test('backend_setup: profile auto-restart guards non-llamacpp and missing model', async () => {
  const skip1 = await bs.ensureFromProfile({ backendType: 'ollama', model: 'x' }, {});
  assert.equal(skip1.skipped, true);
  const skip2 = await bs.ensureFromProfile({ backendType: 'llamacpp' }, {});
  assert.equal(skip2.skipped, true);
  assert.match(skip2.reason, /no model/);
  const args = bs.launchArgs(bs.spec('llamacpp'), { model: 'm.gguf', context: 16384, threads: 8, gpuLayers: 999, device: 'Vulkan0' });
  assert.ok(args.includes('-dev') && args.includes('Vulkan0'));
});

test('backend_setup: only harness-owned children are stopped', async () => {
  const url = 'http://127.0.0.1:8081';
  const owned = new EventEmitter();
  owned.exitCode = null; owned.signalCode = null; owned.killed = false;
  owned.kill = (signal) => { owned.killed = true; owned.signalCode = signal; owned.emit('exit', null, signal); return true; };
  const external = new EventEmitter();
  external.exitCode = null; external.signalCode = null; external.killed = false;
  external.kill = () => { external.killed = true; return true; };

  assert.equal(bs.isHarnessOwned('llamacpp', url), false);
  bs.trackOwned('llamacpp', url + '/', owned);
  assert.equal(bs.isHarnessOwned('llamacpp', url), true);
  await bs.stopOwnedChildren();
  assert.equal(owned.killed, true);
  assert.equal(bs.isHarnessOwned('llamacpp', url), false);
  assert.equal(external.killed, false); // external backends are never registered, never killed
});

test('backend_setup: status returns structured capability', async () => {
  const s = await bs.status('ollama');
  assert.equal(s.ok, true);
  assert.equal(s.type, 'ollama');
  assert.equal(typeof s.installed, 'boolean');
  assert.equal(typeof s.running, 'boolean');
  assert.equal(typeof s.canInstall, 'boolean');
  assert.ok(s.url.startsWith('http://127.0.0.1'));
});

test('backend_setup: HTTP routes and UI wiring present', () => {
  const root = path.join(__dirname, '..');
  const idx = fs.readFileSync(path.join(root, 'src', 'index.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'public', 'app.js'), 'utf8');
  const back = fs.readFileSync(path.join(root, 'src', 'backends', 'index.js'), 'utf8');
  assert.ok(idx.includes("'/api/backend/setup'"));
  assert.ok(ui.includes('/api/backend/setup'));
  assert.ok(ui.includes('Install & start'));
  assert.ok(back.includes('No backend is reachable at'));
});
