import { EventEmitter } from 'node:events';
import { Simulation } from '../shared/engine.js';
import { defaultConfig, validateConfig } from '../shared/model.js';
// Adapter boundary: hardware drivers implement connect/read/write/disconnect.
// Only this virtual driver knows the simulation engine. WES and MES consume its contract.
export class VirtualPLC {
  constructor(config) { this.load(config); this.connected = true; }
  load(config) { this.engine = new Simulation(config); this.running = false; }
  configure(config) { this.load(config); }
  complete() { this.write('STOP'); this.engine.advance(this.engine.config.horizon); }
  connect() { this.connected = true; }
  disconnect() { this.connected = false; this.running = false; }
  write(command) {
    if (!this.connected) throw new Error('PLC is disconnected');
    if (command === 'RUN') this.running = this.engine.time < this.engine.config.horizon;
    else if (command === 'STOP') this.running = false;
    else if (command === 'RESET') this.load(this.engine.config);
    else throw new Error('Unsupported PLC command');
  }
  tick(seconds) { if (this.running && this.connected) this.engine.advance(this.engine.time + seconds); if (this.engine.time >= this.engine.config.horizon) this.running = false; }
  read() {
    const telemetry = this.engine.snapshot();
    const tags = telemetry.stations.flatMap(s => [
      { address: `${s.id}.Run`, value: s.state === 'running', type: 'BOOL' },
      { address: `${s.id}.Blocked`, value: s.state === 'blocked', type: 'BOOL' },
      { address: `${s.id}.BufferCount`, value: s.queue, type: 'INT' },
      { address: `${s.id}.TotalCount`, value: s.processed, type: 'DINT' }
    ]);
    return { telemetry, tags, running: this.running, connected: this.connected };
  }
}
export class MESProjection {
  update(telemetry, config) { this.order = { id: 'WO-2026-0842', product: '모듈 어셈블리 · Type A', target: config.target, actual: telemetry.completed, attainment: telemetry.completed / config.target }; return this.order; }
}
export class WES extends EventEmitter {
  constructor(config = defaultConfig, plc = new VirtualPLC(config)) {
    super(); this.config = validateConfig(config); this.plc = plc; this.mes = new MESProjection(); this.events = []; this.seq = 0; this.version = 1; this.log('SYSTEM', '가상 PLC 연결 · 생산라인 준비 완료');
  }
  log(layer, message) { this.events.unshift({ id: ++this.seq, time: this.plc.read().telemetry.time, layer, message }); this.events = this.events.slice(0, 80); }
  command(action, config) {
    if (!['run', 'pause', 'reset', 'finish', 'configure'].includes(action)) throw new Error('지원하지 않는 명령입니다.');
    if (action === 'configure') { const next = validateConfig(config); this.config = next; this.plc.configure(next); this.version++; this.log('WES', '시나리오 적용 · 생산 실적 초기화'); }
    else if (action === 'finish') { this.plc.complete(); this.log('MES', `실행 완료 · ${this.plc.read().telemetry.completed}개 생산`); }
    else { this.plc.write({ run: 'RUN', pause: 'STOP', reset: 'RESET' }[action]); if (action === 'reset') this.version++; this.log('WES', { run: '작업 지시 전송 → PLC RUN', pause: '설비 일시정지 → PLC STOP', reset: '시뮬레이션 초기화' }[action]); }
    this.emit('state', this.snapshot()); return this.snapshot();
  }
  tick(seconds) {
    const before = this.plc.read(); this.plc.tick(seconds * this.config.speed); const after = this.plc.read();
    if (after.telemetry.completed !== before.telemetry.completed) this.log('MES', `생산 실적 수신 · 누적 ${after.telemetry.completed}개`);
    after.telemetry.stations.forEach((s, i) => { if (s.state === 'blocked' && before.telemetry.stations[i].state !== 'blocked') this.log('PLC', `${s.id} 배출 대기 · 후공정 버퍼 포화`); });
    if (before.running && !after.running) this.log('WES', '설정된 시뮬레이션 시간 종료');
    this.emit('state', this.snapshot());
  }
  snapshot() { const data = this.plc.read(); return { ...data, config: this.config, version: this.version, order: this.mes.update(data.telemetry, this.config), events: this.events, adapter: 'virtual-plc', protocol: 'forge.telemetry.v1' }; }
}
