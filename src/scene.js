import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createFactory(container, select) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#e5eae7'); scene.fog = new THREE.Fog('#e5eae7', 36, 82);
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 150); camera.position.set(25, 24, 29);
  const renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement); renderer.domElement.setAttribute('aria-label', '마우스로 회전·확대할 수 있는 3D 생산라인');
  const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(0, 0, 0); controls.enableDamping = true; controls.maxPolarAngle = Math.PI / 2.15; controls.minDistance = 16; controls.maxDistance = 60;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x78857d, 2.6));
  const sun = new THREE.DirectionalLight(0xfff9ea, 3.5); sun.position.set(4, 20, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 20, bottom: -20 }); sun.shadow.normalBias = .04; scene.add(sun);
  const material = (color, roughness = .7, metalness = .1) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const mats = { floor: material('#c9d1ca'), white: material('#eff0df'), body: material('#567d76'), dark: material('#263d3b'), steel: material('#8a9b95', .4, .6), yellow: material('#e4bc54'), teal: material('#21b59b'), orange: material('#d59947'), rack: material('#5c7772'), box: material('#c6a776') };
  function box(w, h, d, mat, x, y, z, parent = scene) { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); mesh.position.set(x, y, z); mesh.castShadow = h > .1; mesh.receiveShadow = true; parent.add(mesh); return mesh; }
  box(33, .35, 20, mats.floor, 0, -.3, 0);
  const grid = new THREE.GridHelper(32, 32, '#acb9af', '#bac5bc'); grid.position.y = -.11; scene.add(grid);
  // Aisle markings and end-of-line storage are spatial context, not simulated resources.
  for (const z of [-3.4, 3.4]) { box(30, .012, .07, mats.yellow, 0, -.105, z); for (let x = -14; x < 15; x += 1.5) box(.7, .015, .045, mats.white, x, -.1, z + (z < 0 ? -.4 : .4)); }
  for (const z of [-7.4, 7.4]) for (const x of [-11, -5.5, 0, 5.5, 11]) {
    for (const dx of [-1.8, 1.8]) for (const dz of [-.7, .7]) box(.12, 3.5, .12, mats.rack, x + dx, 1.65, z + dz);
    for (const y of [.15, 1.55, 3]) { box(3.8, .1, 1.6, mats.orange, x, y, z); for (const dx of [-1.1, 0, 1.1]) box(.88, .82, 1.15, mats.box, x + dx, y + .46, z); }
  }
  const xs = [-10.5, -3.5, 3.5, 10.5], machines = [], pickable = [], labels = [];
  function label(text, x, z) {
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 80; const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1d3834'; ctx.fillRect(0, 0, 256, 80); ctx.fillStyle = '#ecf7e5'; ctx.font = 'bold 35px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(text, 128, 52);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), depthTest: false })); sprite.scale.set(2.2, .68, 1); sprite.position.set(x, 4.6, z); scene.add(sprite); labels.push(sprite);
  }
  // One continuous roller conveyor connects all stations.
  box(29, .26, 1.25, mats.dark, 0, .68, .2);
  for (let x = -14; x < 14.2; x += .38) {
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1.1, 8), mats.steel); roller.rotation.x = Math.PI / 2; roller.position.set(x, .86, .2); scene.add(roller);
  }
  for (let x = -14; x < 15; x += 2) for (const z of [-.3, .7]) box(.12, .7, .12, mats.dark, x, .26, z);
  xs.forEach((x, i) => {
    const g = new THREE.Group(); g.position.x = x; scene.add(g);
    box(3.3, .3, 3.4, mats.dark, 0, .1, 0, g);
    box(2.9, 2.25, 1.6, mats.body, 0, 1.4, -1.05, g);
    box(3, .22, 1.85, mats.white, 0, 2.64, -1, g);
    box(.38, 2.6, 1.2, mats.white, -1.3, 1.48, .2, g);
    box(.38, 2.6, 1.2, mats.white, 1.3, 1.48, .2, g);
    box(2.6, .35, 1.2, mats.white, 0, 2.6, .2, g);
    box(1.7, 1, .04, mats.dark, 0, 1.75, -.19, g);
    const head = box(.5, .55, .5, mats.steel, 0, 1.65, .15, g);
    box(.45, .6, .16, mats.dark, 1.55, 1.75, .7, g); box(.29, .29, .03, mats.teal, 1.55, 1.85, .8, g);
    box(.06, .45, .06, mats.steel, 1.1, 3, -1, g);
    const lamp = box(.18, .22, .18, mats.teal.clone(), 1.1, 3.28, -1, g);
    const hit = box(3.4, 3.5, 3.4, new THREE.MeshBasicMaterial({ visible: false }), 0, 1.6, 0, g); hit.userData.station = i; pickable.push(hit);
    const pallet = box(.85, .28, .8, mats.yellow, 0, 1.07, .2, g);
    const queues = []; for (let j = 0; j < 4; j++) queues.push(box(.38, .3, .55, mats.box, -2.7 + j * .4, 1.04, .2, g));
    machines.push({ g, head, lamp, pallet, queues }); label(`ST 0${i + 1}`, x, -.3);
  });
  label('IN', -14.7, .2); label('OUT', 14.7, .2);
  const moving = new Map(); let state = null, selected = 1;
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.05, 2.1, 64), new THREE.MeshBasicMaterial({ color: '#0f8c77', side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(xs[selected], -.07, 0); scene.add(ring);
  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2(); let down;
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const r = renderer.domElement.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(pickable)[0]; if (hit) { selected = hit.object.userData.station; ring.position.x = xs[selected]; select(selected); }
  });
  new ResizeObserver(() => { const { width, height } = container.getBoundingClientRect(); renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix(); }).observe(container);
  let lastFrame = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (now - lastFrame < 1000 / 30 || document.hidden) return; lastFrame = now; controls.update();
    if (state) {
      state.stations.forEach((s, i) => { const m = machines[i]; m.lamp.material.color.set(s.state === 'running' ? '#29d7ae' : s.state === 'blocked' ? '#f3ac46' : '#91a29b'); m.pallet.visible = s.jobId !== null; m.head.position.y = 1.7 + (s.state === 'running' ? Math.sin(now * .005) * .13 : 0); m.queues.forEach((q, j) => q.visible = j < s.queue); });
      const ids = new Set(state.transfers.map(t => t.id)); for (const [id, mesh] of moving) if (!ids.has(id)) { scene.remove(mesh); mesh.geometry.dispose(); moving.delete(id); }
      for (const t of state.transfers) { let m = moving.get(t.id); if (!m) { m = box(.7, .3, .7, mats.yellow, 0, 1.06, .2); moving.set(t.id, m); } const from = xs[t.from], to = xs[t.to] ?? 14.7; m.position.x = from + (to - from) * t.progress; }
    }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  return { update: next => { state = next; }, select: i => { selected = i; ring.position.x = xs[i]; }, resetCamera: () => { camera.position.set(25, 24, 29); controls.target.set(0, 0, 0); } };
}
