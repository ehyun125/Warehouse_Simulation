import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { WES } from './cps.js';
import { analyzeWarehouse, equipmentCatalog } from '../shared/warehouse.js';
const wes = new WES(), root = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const send = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(data)); };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && pathname === '/api/state') return send(res, 200, wes.snapshot());
    if (req.method === 'GET' && pathname === '/api/health') return send(res, 200, { status: 'ok', adapter: 'virtual-plc', protocol: 'forge.telemetry.v1' });
    if (req.method === 'GET' && pathname === '/api/warehouse/catalog') return send(res, 200, equipmentCatalog);
    if (req.method === 'POST' && pathname === '/api/warehouse/analyze') {
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res, 403, { error: '동일 출처에서만 분석할 수 있습니다.' });
      let body=''; for await(const chunk of req) { body+=chunk; if(body.length>500000) return send(res,413,{error:'모델 요청은 500KB 이하만 지원합니다.'}); }
      return send(res,200,analyzeWarehouse(JSON.parse(body)));
    }
    if (req.method === 'POST' && pathname === '/api/commands') {
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res, 403, { error: '동일 출처에서만 명령할 수 있습니다.' });
      let body = ''; for await (const chunk of req) { body += chunk; if (body.length > 16384) return send(res, 413, { error: '요청이 너무 큽니다.' }); }
      const input = JSON.parse(body); return send(res, 200, wes.command(input.action, input.config));
    }
    if (pathname.startsWith('/api/')) return send(res, 404, { error: 'Not found' });
    if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed' });
    let file = path.resolve(root, '.' + decodeURIComponent(pathname));
    if (file !== root && !file.startsWith(root + path.sep)) return send(res, 403, { error: 'Forbidden' });
    try { if (!(await stat(file)).isFile()) file = path.join(root, 'index.html'); } catch { file = path.join(root, 'index.html'); }
    const body = await readFile(file); res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }); res.end(body);
  } catch (error) { send(res, error.code === 'ENOENT' ? 404 : 400, { error: error.code === 'ENOENT' ? 'Run npm run build first, or use npm run dev.' : error.message }); }
});
const wss = new WebSocketServer({ server, path: '/ws', verifyClient: info => !info.origin || (() => { try { return new URL(info.origin).host === info.req.headers.host; } catch { return false; } })() });
wss.on('connection', ws => ws.send(JSON.stringify(wes.snapshot())));
wes.on('state', state => { const payload = JSON.stringify(state); for (const ws of wss.clients) if (ws.readyState === WebSocket.OPEN) ws.send(payload); });
let previous = performance.now();
const timer = setInterval(() => { const now = performance.now(); wes.tick(Math.min((now - previous) / 1000, 1)); previous = now; }, 200);
server.listen(Number(process.env.PORT || 3001), process.env.HOST || '0.0.0.0', () => console.log("Ehyun's Warehouse Studio ready on port " + server.address().port));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { clearInterval(timer); wss.close(); server.close(); for (const ws of wss.clients) ws.close(); });
