import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulation } from '../shared/engine.js';
import { defaultConfig } from '../shared/model.js';
import { WES, VirtualPLC } from '../server/cps.js';
const config = () => structuredClone(defaultConfig);
test('exact completion time includes each process and transfer, including final dispatch', () => {
  const c = config(); c.arrivalInterval = 3600; c.stations.forEach(s => { s.seconds = 10; s.transfer = 2; });
  const sim = new Simulation(c); sim.advance(47); assert.equal(sim.completed, 0); sim.advance(48); assert.equal(sim.completed, 1); assert.equal(sim.snapshot().leadTime, 48);
});
test('finite buffers block upstream equipment and conserve every admitted product', () => {
  const c = config(); c.arrivalInterval = 1; c.stations.forEach(s => { s.capacity = 1; s.seconds = 2; s.transfer = 3; }); c.stations[2].seconds = 80;
  const sim = new Simulation(c);
  for (let t = 0; t <= 1000; t += 7) {
    const s = sim.advance(t);
    assert.equal(s.generated, s.released + s.rawBacklog);
    assert.equal(s.wip, s.stations.reduce((n, x) => n + x.queue + Number(x.jobId !== null), 0) + s.transfers.length);
    s.stations.forEach((x, i) => { assert.ok(x.queue + s.transfers.filter(z => z.to === i).length <= x.capacity); assert.ok(x.utilization + x.blocked <= 1.000001); });
  }
  assert.ok(sim.stations[0].blockedTime > 0); assert.ok(sim.completed > 0);
});
test('event stepping is independent of UI update frequency', () => {
  const a = new Simulation(config()), b = new Simulation(config()); a.advance(3600); for (let i = 0; i <= 3600; i += 3) b.advance(i);
  const clean = s => { const { history, ...rest } = s.snapshot(); return rest; }; assert.deepEqual(clean(a), clean(b));
});
test('removing assembly bottleneck increases measured throughput', () => {
  const a = new Simulation(config()), c = config(); c.stations.forEach(s => s.seconds = 22); const b = new Simulation(c);
  a.advance(28800); b.advance(28800); assert.ok(b.completed > a.completed); assert.ok(a.snapshot().throughput <= 100);
});
test('zero transfer times complete without hanging and time cannot rewind', () => {
  const c = config(); c.stations.forEach(s => s.transfer = 0); const sim = new Simulation(c); sim.advance(1000); assert.ok(sim.completed > 0); assert.throws(() => sim.advance(999));
});
test('invalid configuration is rejected without clearing current production', () => {
  const wes = new WES(); wes.command('run'); wes.tick(2); const before = wes.snapshot(); const c = config(); c.stations[0].capacity = 0;
  assert.throws(() => wes.command('configure', c)); assert.equal(wes.snapshot().telemetry.time, before.telemetry.time); assert.equal(wes.snapshot().running, true);
});
test('PLC → WES → MES counts agree, pause holds time, reset clears counters', () => {
  const wes = new WES(); wes.command('run'); wes.tick(10); const data = wes.snapshot();
  assert.ok(data.order.actual > 0); assert.equal(data.order.actual, data.telemetry.completed); assert.ok(data.tags.some(t => t.address === 'ST01.TotalCount' && t.value > 0));
  wes.command('pause'); const t = wes.snapshot().telemetry.time; wes.tick(10); assert.equal(wes.snapshot().telemetry.time, t);
  wes.command('reset'); assert.equal(wes.snapshot().order.actual, 0); assert.equal(wes.snapshot().telemetry.time, 0);
});
test('PLC rejects writes when disconnected', () => { const plc = new VirtualPLC(config()); plc.disconnect(); assert.throws(() => plc.write('RUN')); });
test('finish reaches horizon and cannot restart without reset', () => {
  const wes = new WES(); const result = wes.command('finish'); assert.equal(result.telemetry.time, 28800); assert.ok(result.order.actual > 0); wes.command('run'); assert.equal(wes.snapshot().running, false);
});
