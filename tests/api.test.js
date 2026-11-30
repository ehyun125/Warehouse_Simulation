import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { existsSync } from 'node:fs';
import { defaultWarehouse, analyzeWarehouse } from '../shared/warehouse.js';
let child, base;
before(async () => {
  child = spawn(process.execPath, ['server/index.js'], { env: { ...process.env, PORT: '0', HOST: '127.0.0.1' }, stdio: ['ignore', 'pipe', 'inherit'] });
  base = await new Promise((resolve, reject) => { const timer = setTimeout(() => reject(new Error('API startup timed out')), 10000); child.once('error', reject); child.stdout.on('data', chunk => { const m = String(chunk).match(/ready on port (\d+)/); if (m) { clearTimeout(timer); resolve(`http://127.0.0.1:${m[1]}`); } }); });
});
after(async () => { if (child && child.exitCode === null) { const exit = once(child, 'exit'); child.kill(); await exit; } });
const command = body => fetch(base + '/api/commands', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: JSON.stringify(body) });
test('static root resolves inside dist and compiled assets are served', async () => {
  const res = await fetch(base + '/');
  if (!existsSync(new URL('../dist/index.html', import.meta.url))) { assert.equal(res.status, 404); return; }
  assert.equal(res.status, 200); const html = await res.text(); const asset = html.match(/src="([^"]+\.js)"/); assert.ok(asset); assert.equal((await fetch(base + asset[1])).status, 200);
});
test('HTTP commands publish consistent MES results over WebSocket', async () => {
  const health = await (await fetch(base + '/api/health')).json(); assert.equal(health.adapter, 'virtual-plc');
  const ws = new WebSocket(base.replace('http', 'ws') + '/ws', { origin: base });
  try {
    const initial = JSON.parse((await once(ws, 'message'))[0]); assert.equal(initial.telemetry.completed, 0);
    const published = new Promise(resolve => ws.on('message', raw => { const s = JSON.parse(String(raw)); if (s.telemetry.time === 28800) resolve(s); }));
    const response = await command({ action: 'finish' }); assert.equal(response.status, 200); const data = await response.json();
    assert.ok(data.order.actual > 0); const state = await published; assert.equal(state.order.actual, data.order.actual);
  } finally { ws.close(); }
});
test('API rejects invalid config, unknown commands, and foreign origins', async () => {
  const state = await (await fetch(base + '/api/state')).json();
  assert.equal((await command({ action: 'configure', config: {} })).status, 400);
  assert.equal((await command({ action: 'invalid' })).status, 400);
  const foreign = await fetch(base + '/api/commands', { method: 'POST', headers: { Origin: 'https://other.example', 'Content-Type': 'application/json' }, body: '{"action":"reset"}' }); assert.equal(foreign.status, 403);
  assert.equal((await (await fetch(base + '/api/state')).json()).telemetry.completed, state.telemetry.completed);
});
test('warehouse API exposes 15 assets and calculates the same product-aware capacity as the shared model',async()=>{
  const catalog=await(await fetch(base+'/api/warehouse/catalog')).json();assert.equal(catalog.length,15);
  const c=defaultWarehouse();c.products[0].weight=100;
  const response=await fetch(base+'/api/warehouse/analyze',{method:'POST',headers:{'Content-Type':'application/json',Origin:base},body:JSON.stringify(c)});assert.equal(response.status,200);const actual=await response.json();assert.deepEqual(actual,analyzeWarehouse(c));assert.equal(actual.capacity,0);
  const invalid=await fetch(base+'/api/warehouse/analyze',{method:'POST',body:'{}'});assert.equal(invalid.status,400);
});
