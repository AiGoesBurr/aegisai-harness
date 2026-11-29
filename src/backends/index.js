// src/backends/index.js
// Multi-backend adapter (Ollama + OpenAI-compatible). Normalizes to Ollama shape.
const DEFAULT_URLS = {
  ollama: 'http://127.0.0.1:11434',
  llamacpp: 'http://127.0.0.1:8081',
  lmstudio: 'http://127.0.0.1:1234',
  openai: 'http://127.0.0.1:8000',
  strata: 'http://127.0.0.1:8000',
  robin: 'http://127.0.0.1:8000',
  hyperqwen: 'http://127.0.0.1:8000',
  exllamav3: 'http://127.0.0.1:8000',
  inproc: null, // ggml/llama.cpp in-process binding (no URL; uses GGMLBinding)
};
const state = {
  type: (process.env.BACKEND_TYPE || '').toLowerCase(),
  url: process.env.BACKEND_URL || process.env.OLLAMA_URL || 'http://127.0.0.1:11434',
  apiKey: process.env.BACKEND_API_KEY || '',
  explicit: !!(process.env.BACKEND_TYPE || process.env.BACKEND_URL || process.env.OLLAMA_URL),
  routerUrls: [],
  routerStrategy: process.env.BACKEND_ROUTER_STRATEGY || 'round-robin',
  routerIndex: 0,
};

function pickRouterUrl() {
  if (!state.routerUrls.length) return state.url;
  let u;
  if (state.routerStrategy === 'random') {
    u = state.routerUrls[Math.floor(Math.random() * state.routerUrls.length)];
  } else {
    u = state.routerUrls[state.routerIndex % state.routerUrls.length];
    state.routerIndex += 1;
  }
  state._routerCompat = !/11434/.test(u);
  return u;
}

// circuit breaker
const cb = { failures: 0, openUntil: 0, threshold: 5, cooldownMs: 30000 };
function isCircuitOpen() { return Date.now() < cb.openUntil; }
function recordSuccess() { cb.failures = 0; cb.openUntil = 0; }
function recordFailure() {
  cb.failures += 1;
  if (cb.failures >= cb.threshold) cb.openUntil = Date.now() + cb.cooldownMs;
}

function mergeToolCalls(existing, incoming) {
  if (!incoming) return existing;
  const parts = Array.isArray(incoming) ? incoming : [incoming];
  const out = Array.isArray(existing) ? existing.map((x) => Object.assign({}, x)) : [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i] || {};
    const idx = (typeof part.index === 'number') ? part.index : i;
    if (!out[idx]) out[idx] = {};
    const target = out[idx];
    if (part.id) target.id = part.id;
    if (part.type) target.type = part.type;
    const pf = part.function || part;
    if (!target.function) target.function = {};
    if (pf.name) target.function.name = pf.name;
    if (pf.arguments !== undefined) {
      if (typeof pf.arguments === 'string') {
        target.function.arguments = (target.function.arguments || '') + pf.arguments;
      } else {
        target.function.arguments = pf.arguments;
      }
    }
  }
  return out.filter(Boolean);
}

function getType() { return state.type; }
function getUrl() { return state.url; }
function getApiKey() { return state.apiKey; }
function isOpenaiCompat() {
  if (state.type === 'router') return !!state._routerCompat;
  const t = state.type;
  return ['llamacpp','lmstudio','openai','strata','robin','hyperqwen','exllamav3'].includes(t);
}
const BACKEND_ALIASES = {
  'llama.cpp': 'llamacpp',
  'llama-cpp': 'llamacpp',
  'llama_cpp': 'llamacpp',
  'llama cpp': 'llamacpp',
  'llama.cpp!': 'llamacpp',
  'lm studio': 'lmstudio',
  'lm-studio': 'lmstudio',
  'lm_studio': 'lmstudio',
  'open-ai': 'openai',
  'open ai': 'openai',
};
const SUPPORTED_BACKENDS = ['ollama', 'llamacpp', 'lmstudio', 'openai', 'router', 'strata', 'robin', 'hyperqwen', 'exllamav3', 'inproc'];

function normalizeBackendType(type) {
  const t = String(type || '').trim().toLowerCase();
  return BACKEND_ALIASES[t] || t;
}

function isSupportedBackend(type) {
  return SUPPORTED_BACKENDS.includes(normalizeBackendType(type));
}

function isKnownBackend(type) {
  return isSupportedBackend(type);
}

function setBackend(type, url) {
  if (type) {
    const newType = normalizeBackendType(type);
    const changed = newType !== state.type;
    state.type = newType;
    if (url) state.url = url;
    else if (changed && DEFAULT_URLS[newType]) state.url = DEFAULT_URLS[newType];
    else if (!state.url && DEFAULT_URLS[newType]) state.url = DEFAULT_URLS[newType];
    // Special: inproc has no URL
    if (newType === 'inproc') state.url = 'inproc://ggml-binding';
  } else if (url) {
    state.url = url;
  }
  if (type || url) state.explicit = true;
}

async function detectBackend() {
  if (state.type === 'router') {
    state.routerUrls = (state.url || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (state.routerUrls.length === 0) state.routerUrls = ['http://127.0.0.1:11434'];
    state.explicit = true;
    return;
  }
  if (state.explicit) {
    if (!state.type) state.type = 'ollama';
    if (!state.url) state.url = 'http://127.0.0.1:11434';
    return;
  }
  // Check for explicit inproc binding (ggml/llama.cpp in-process)
  if (process.env.AEGISAI_BACKEND_TYPE === 'inproc') {
    state.type = 'inproc';
    state.url = 'inproc://ggml-binding';
    state.explicit = true;
    return;
  }
  const probes = [
    { type: 'ollama', url: 'http://127.0.0.1:11434', path: '/api/version' },
    { type: 'lmstudio', url: 'http://127.0.0.1:1234', path: '/v1/models' },
    { type: 'llamacpp', url: 'http://127.0.0.1:8081', path: '/v1/models' },
    { type: 'openai', url: 'http://127.0.0.1:8000', path: '/v1/models' },
  ];
  for (const p of probes) {
    try {
      const r = await fetch(p.url + p.path, { signal: AbortSignal.timeout(2000) });
      if (r.ok) { state.type = p.type; state.url = p.url; return; }
    } catch (e) {}
  }
  // Auto-start Ollama if not running (unless disabled via AEGISAI_AUTO_START_OLLAMA=false)
  if (!state.type && process.env.AEGISAI_AUTO_START_OLLAMA !== 'false') {
    try {
      // Harness-owned child; shutdown kills only what we started here.
      require('../backend_setup').startOwned('ollama', 'http://127.0.0.1:11434', 'ollama', ['serve']);
      // Wait for Ollama to start (up to 10 seconds)
      for (let i = 0; i < 10; i++) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        try {
          const r = await fetch('http://127.0.0.1:11434/api/version', { signal: AbortSignal.timeout(2000) });
          if (r.ok) { state.type = 'ollama'; state.url = 'http://127.0.0.1:11434'; return; }
        } catch (e) {}
      }
    } catch (e) {}
  }
  if (!state.type) { state.type = 'ollama'; state.url = state.url || 'http://127.0.0.1:11434'; }
}

async function backendChatImpl(bodyObj, onChunk, signal) {
  // In-process ggml/llama.cpp binding — use native model loading
  if (state.type === 'inproc') {
    const GGMLBinding = require('../ggml-binding');
    const binding = new GGMLBinding({
      modelPath: process.env.AEGISAI_MODEL || bodyObj.model || '',
    });
    await binding.load();
    return await binding.generate(bodyObj.messages?.[bodyObj.messages.length - 1]?.content || '', {
      maxTokens: bodyObj.maxTokens,
      temperature: bodyObj.options?.temperature,
    });
  }

  if (state.type === 'router') {
    if (state.routerStrategy === 'capability') {
      const msgs = bodyObj.messages || [];
      const lastUser = [...msgs].reverse().find((m) => m.role === 'user');
      const text = (lastUser && (typeof lastUser.content === 'string' ? lastUser.content : '')) || '';
      const complex = text.length > 200 || (bodyObj.tools && bodyObj.tools.length > 5);
      state.url = complex ? state.routerUrls[state.routerUrls.length - 1] : state.routerUrls[0];
      state._routerCompat = !/11434/.test(state.url);
    } else if (state.routerStrategy === 'escalation' || state.routerStrategy === 'stage' || state.routerStrategy === 'advisor') {
      const msgs = bodyObj.messages || [];
      if (state.routerStrategy === 'advisor') {
        // advisor: use capable when tools present in last assistant turn, else efficient
        const hasTools = msgs.some((m) => m.role === 'assistant' && m.tool_calls);
        state.url = hasTools && state.routerUrls.length > 1 ? state.routerUrls[state.routerUrls.length - 1] : state.routerUrls[0];
      } else {
        const lastTool = [...msgs].reverse().find((m) => m.role === 'tool');
        const failed = lastTool && /error|BLOCKED|failed|timeout/i.test(String(lastTool.content || ''));
        if (failed && state.routerUrls.length > 1) {
          state.url = state.routerUrls[state.routerUrls.length - 1];
        } else {
          state.url = state.routerUrls[0];
        }
      }
      state._routerCompat = !/11434/.test(state.url);
    } else {
      state.url = pickRouterUrl();
    }
  }
  if (!isOpenaiCompat()) {
    const ollamaBody = Object.assign({}, bodyObj);
    if (bodyObj.maxTokens && bodyObj.maxTokens > 0) {
      ollamaBody.options = Object.assign({}, bodyObj.options || {}, { num_predict: bodyObj.maxTokens });
    }
    if (bodyObj.stream === false) {
      const r = await fetch(state.url + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({}, ollamaBody, { stream: false })), signal });
      if (!r.ok) throw new Error('Chat failed: ' + r.status);
      const data = await r.json();
      const msg = data.message || {};
      return { status: 200, data: { message: { role: 'assistant', content: msg.content || '', reasoning_content: msg.thinking || msg.reasoning_content || '', tool_calls: msg.tool_calls }, done: true, eval_count: data.eval_count || 0, prompt_eval_count: data.prompt_eval_count || 0 } };
    }
    const r = await fetch(state.url + '/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ollamaBody), signal,
    });
    if (!r.ok) throw new Error('Chat failed: ' + r.status);
    const reader = r.body.getReader();
    const decoder = new TextDecoder();
    let buf = '', fullContent = '', fullReasoning = '', toolCalls = null, promptTokens = 0, completionTokens = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split('\n'); buf = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const obj = JSON.parse(trimmed);
          if (obj.message) {
            if (obj.message.content) { fullContent += obj.message.content; if (onChunk) onChunk({ type: 'token', content: obj.message.content }); }
            if (obj.message.thinking) { fullReasoning += obj.message.thinking; if (onChunk) onChunk({ type: 'thinking', content: obj.message.thinking }); }
            if (obj.message.tool_calls) { toolCalls = mergeToolCalls(toolCalls, obj.message.tool_calls); if (onChunk) onChunk({ type: 'tool_calls', tool_calls: obj.message.tool_calls }); }
          }
          if (obj.eval_count) completionTokens = obj.eval_count;
          if (obj.prompt_eval_count) promptTokens = obj.prompt_eval_count;
          if (obj.done && onChunk) onChunk({ type: 'done' });
        } catch (e) {}
      }
    }
    return { status: 200, data: { message: { role: 'assistant', content: fullContent, reasoning_content: fullReasoning, tool_calls: toolCalls }, done: true, eval_count: completionTokens, prompt_eval_count: promptTokens } };
  }

  // OpenAI-compat
  const oaiBody = {
    model: bodyObj.model,
    messages: bodyObj.messages || [],
    stream: bodyObj.stream !== false,
    temperature: bodyObj.options && bodyObj.options.temperature,
  };
  if (bodyObj.maxTokens && bodyObj.maxTokens > 0) oaiBody.max_tokens = bodyObj.maxTokens;
  if (Array.isArray(bodyObj.tools) && bodyObj.tools.length > 0) {
    oaiBody.tools = bodyObj.tools;
    if (bodyObj.tool_choice) oaiBody.tool_choice = bodyObj.tool_choice;
  }
  // Ask OpenAI-compatible servers to include usage in the final stream chunk
  // so the profiler can record prompt/completion token counts (llama.cpp etc.).
  if (oaiBody.stream !== false) oaiBody.stream_options = { include_usage: true };
  const headers = { 'Content-Type': 'application/json' };
  if (state.apiKey) headers['Authorization'] = 'Bearer ' + state.apiKey;
  const r = await fetch(state.url + '/v1/chat/completions', { method: 'POST', headers, body: JSON.stringify(oaiBody), signal });
  if (!r.ok) throw new Error('Chat failed: ' + r.status + ' ' + (await r.text()));

  // Non-streaming mode: parse a single JSON response instead of SSE frames.
  if (oaiBody.stream === false) {
    const data = await r.json();
    const choice = (data && data.choices && data.choices[0]) || {};
    const msg = choice.message || {};
    const reasoning = msg.reasoning_content || msg.thinking || '';
    const usage = (data && data.usage) || {};
    if (onChunk && msg.content) onChunk({ type: 'token', content: msg.content });
    if (onChunk) onChunk({ type: 'done' });
    return { status: 200, data: {
      message: { role: msg.role || 'assistant', content: msg.content || '', reasoning_content: reasoning, tool_calls: msg.tool_calls || null },
      done: true,
      eval_count: usage.completion_tokens || 0,
      prompt_eval_count: usage.prompt_tokens || 0,
    } };
  }

  const reader = r.body.getReader();
  const decoder = new TextDecoder();
  let fullContent = '', fullReasoning = '', buf = '', promptTokens = 0, completionTokens = 0, toolCalls = null;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n'); buf = lines.pop() || '';
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === '[DONE]') continue;
      try {
        const obj = JSON.parse(payload);
        const delta = (obj.choices && obj.choices[0] && obj.choices[0].delta) || {};
        if (delta.content) { fullContent += delta.content; if (onChunk) onChunk({ type: 'token', content: delta.content }); }
        if (delta.reasoning_content || delta.thinking) fullReasoning += (delta.reasoning_content || delta.thinking);
        if (delta.tool_calls) { toolCalls = mergeToolCalls(toolCalls, delta.tool_calls); if (onChunk) onChunk({ type: 'tool_calls', tool_calls: delta.tool_calls }); }
        if (obj.usage) { promptTokens = obj.usage.prompt_tokens || promptTokens; completionTokens = obj.usage.completion_tokens || completionTokens; }
      } catch (_) {}
    }
  }
  if (onChunk) onChunk({ type: 'done' });
  return { status: 200, data: { message: { role: 'assistant', content: fullContent, reasoning_content: fullReasoning, tool_calls: toolCalls }, done: true, eval_count: completionTokens, prompt_eval_count: promptTokens } };
}

async function backendListModels() {
  // In-process binding: return empty model list (models loaded via GGUF files)
  if (state.type === 'inproc') { return { models: [] }; }
  if (!isOpenaiCompat()) {
    const r = await fetch(state.url + '/api/tags');
    if (!r.ok) throw new Error('Failed to list models: ' + r.status);
    return r.json();
  }
  const headers = { 'Content-Type': 'application/json' };
  if (state.apiKey) headers['Authorization'] = 'Bearer ' + state.apiKey;
  const r = await fetch(state.url + '/v1/models', { headers });
  if (!r.ok) throw new Error('Failed to list models: ' + r.status);
  const data = await r.json();
  const models = (data.data || []).map((m) => ({ name: m.id, model: m.id }));
  return { models };
}

async function backendChat(bodyObj, onChunk, signal) {
  if (!signal) {
    const ms = parseInt(process.env.AEGISAI_BACKEND_TIMEOUT_MS || '300000', 10);
    signal = AbortSignal.timeout(ms);
  }
  if (isCircuitOpen()) throw new Error('circuit breaker open');
  // escalation strategy: try efficient, then capable on failure/empty
  if (state.type === 'router' && state.routerStrategy === 'escalation' && state.routerUrls.length > 1) {
    try {
      const r = await backendChatImpl(bodyObj, onChunk, signal);
      const content = (r && r.data && r.data.message && r.data.message.content) || '';
      if (content && content.trim().length > 0) { recordSuccess(); return r; }
      // escalate
      state.url = state.routerUrls[state.routerUrls.length - 1];
      state._routerCompat = !/11434/.test(state.url);
      const r2 = await backendChatImpl(bodyObj, onChunk, signal);
      recordSuccess();
      return r2;
    } catch (e) {
      recordFailure();
      state.url = state.routerUrls[state.routerUrls.length - 1];
      state._routerCompat = !/11434/.test(state.url);
      const r2 = await backendChatImpl(bodyObj, onChunk, signal);
      recordSuccess();
      return r2;
    }
  }
  const retries = 3;
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const r = await backendChatImpl(bodyObj, onChunk, signal);
      recordSuccess();
      return r;
    } catch (e) {
      lastErr = e;
      recordFailure();
      if (i < retries - 1) await new Promise((res) => setTimeout(res, 500 * (i + 1)));
    }
  }
  if (lastErr && /fetch failed|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up/i.test(String(lastErr.message || lastErr))) {
    const hint = state.type === 'openai'
      ? 'Check BACKEND_API_KEY and BACKEND_URL.'
      : `No backend is reachable at ${getUrl()} (${state.type || 'ollama'}). Use Settings → Backend → Install & start, or set BACKEND_URL to a running server.`;
    throw new Error(hint + ' (' + String(lastErr.message || lastErr) + ')');
  }
  throw lastErr;
}

async function healthCheck() {
  // In-process binding always "healthy" once loaded
  if (state.type === 'inproc') { return true; }
  try {
    const r = await fetch(state.url + (isOpenaiCompat() ? '/v1/models' : '/api/version'), { signal: AbortSignal.timeout(3000) });
    return r.ok;
  } catch (e) { return false; }
}

module.exports = { state, getType, getUrl, getApiKey, isOpenaiCompat, setBackend, detectBackend, backendChat, backendListModels, healthCheck, isCircuitOpen, DEFAULT_URLS, normalizeBackendType, isSupportedBackend, isKnownBackend, SUPPORTED_BACKENDS };
