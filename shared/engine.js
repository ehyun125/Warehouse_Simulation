import { validateConfig } from './model.js';
// Deterministic discrete-event serial line. Downstream capacity is reserved during transport.
// A finished job occupies its machine until downstream capacity is available (blocking after service).
export class Simulation {
  constructor(config) {
    this.config = validateConfig(config); this.time = 0; this.nextArrival = 0; this.generated = 0;
    this.released = 0; this.completed = 0; this.raw = []; this.transfers = []; this.leadTotal = 0;
    this.stations = config.stations.map(s => ({ ...s, queue: [], job: null, finish: Infinity, done: false, busyTime: 0, blockedTime: 0, queueArea: 0, processed: 0 }));
    this.history = [{ time: 0, completed: 0 }];
  }
  settle() {
    let changed;
    do {
      changed = false;
      for (let i = this.stations.length - 1; i >= 0; i--) {
        const s = this.stations[i], next = this.stations[i + 1];
        const reserved = this.transfers.filter(t => t.to === i + 1).length;
        if (s.job && s.done && (!next || next.queue.length + reserved < next.capacity)) {
          this.transfers.push({ job: s.job, from: i, to: i + 1, start: this.time, at: this.time + s.transfer });
          s.job = null; s.done = false; s.finish = Infinity; s.processed++; changed = true;
        }
        if (!s.job && s.queue.length) { s.job = s.queue.shift(); s.finish = this.time + s.seconds; changed = true; }
      }
      const first = this.stations[0];
      while (this.raw.length && first.queue.length < first.capacity) { first.queue.push(this.raw.shift()); this.released++; changed = true; }
      const due = this.transfers.filter(t => t.at <= this.time);
      if (due.length) {
        this.transfers = this.transfers.filter(t => t.at > this.time);
        for (const t of due) {
          if (t.to === this.stations.length) { this.completed++; this.leadTotal += this.time - t.job.releasedAt; }
          else this.stations[t.to].queue.push(t.job);
        }
        changed = true;
      }
      // Lead time starts at admission to the factory, excluding external raw-material backlog.
      for (const s of this.stations) { for (const j of s.queue) j.releasedAt ??= this.time; if (s.job) s.job.releasedAt ??= this.time; }
    } while (changed);
  }
  advance(target) {
    target = Math.min(this.config.horizon, target);
    if (!Number.isFinite(target) || target < this.time) throw new Error('Simulation time must be finite and monotonic');
    while (true) {
      const next = Math.min(this.nextArrival, ...this.stations.map(s => s.finish), ...this.transfers.map(t => t.at));
      const end = Math.min(target, next), dt = end - this.time;
      for (const s of this.stations) { if (s.job) { if (s.done) s.blockedTime += dt; else s.busyTime += dt; } s.queueArea += s.queue.length * dt; }
      this.time = end;
      if (next > target) break;
      if (this.nextArrival === next) { this.generated++; this.raw.push({ id: this.generated, createdAt: next }); this.nextArrival += this.config.arrivalInterval; }
      for (const s of this.stations) if (s.finish === next && s.job) { s.done = true; s.finish = Infinity; }
      this.settle();
      if (this.time === target) break;
    }
    if (this.history.at(-1).time !== this.time) this.history.push({ time: this.time, completed: this.completed });
    if (this.history.length > 240) this.history.splice(1, 1);
    return this.snapshot();
  }
  snapshot() {
    const time = this.time;
    const stations = this.stations.map(s => ({ id: s.id, name: s.name, seconds: s.seconds, capacity: s.capacity, queue: s.queue.length, processed: s.processed, jobId: s.job?.id ?? null, state: !s.job ? 'idle' : s.done ? 'blocked' : 'running', progress: s.job ? s.done ? 1 : Math.max(0, 1 - (s.finish - time) / s.seconds) : 0, utilization: time ? s.busyTime / time : 0, blocked: time ? s.blockedTime / time : 0, averageQueue: time ? s.queueArea / time : 0 }));
    return { time, generated: this.generated, released: this.released, completed: this.completed, rawBacklog: this.raw.length, wip: this.released - this.completed, throughput: time ? this.completed * 3600 / time : 0, leadTime: this.completed ? this.leadTotal / this.completed : 0, stations, transfers: this.transfers.map(t => ({ id: t.job.id, from: t.from, to: t.to, progress: t.at === t.start ? 1 : (time - t.start) / (t.at - t.start) })), history: this.history };
  }
}
