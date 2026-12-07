import {defaultBuilding,validateLayout,checkInterference} from './layout.js';
import {validateSIProject} from './si-project.js';
// SI units internally: equipment m, m/min, kg; handling-unit dimensions mm.
const conveyor = { length: 5, width: .8, height: .8, speed: 30, rise: 1.5, radius: 2, angle: 90, maxLoad: 50, maxHeight: 1, lineLoad: 100 };
const machine = { length: 6, width: 1.5, height: 5, speed: 90, verticalSpeed: 30, maxLoad: 1500, maxHeight: 2, loadSeconds: 8, dwell: 2, levels: 5, bays: 5 };
const entry = (type, name, family, units, defaults, description) => ({ type, name, family, units, defaults: { ...conveyor, ...machine, gap: .2, count: 1, efficiency: 85, x: 0, z: 0, rotation: 0, ...defaults }, description });
export const equipmentCatalog = [
  entry('roller', '롤러 컨베이어', 'conveyor', ['box','plt','tote'], conveyor, '롤러 피치 기반 연속 이송'),
  entry('belt', '벨트 컨베이어', 'conveyor', ['box','tote'], conveyor, '벨트 위 단열 연속 이송'),
  entry('incline', 'Inclined Conveyor', 'conveyor', ['box','tote'], { ...conveyor, length: 6 }, '경사 상승 · 기장은 경사면 실길이'),
  entry('decline', 'Declined Conveyor', 'conveyor', ['box','tote'], { ...conveyor, length: 6 }, '경사 하강 · 기장은 경사면 실길이'),
  entry('curve', 'Curved Conveyor', 'conveyor', ['box','tote'], conveyor, '중심 반경·회전각으로 호 길이 산정'),
  entry('plt-lift', 'PLT Lift', 'lift', ['plt'], { ...machine, length: 2, width: 1.5 }, '단일 팔레트 왕복 수직 이송'),
  entry('box-lift', 'Box / Tote Lift', 'lift', ['box','tote'], { ...machine, length: 1.2, width: .9, maxLoad: 80, maxHeight: 1, height: 3 }, '단일 Box·Tote 왕복 수직 이송'),
  entry('asrs', 'PLT AS/RS · Stacker Crane', 'storage', ['plt'], { ...machine, length: 18, width: 5, height: 9, levels: 5, bays: 8 }, '단일 명령 입출고 · 수평/수직 동시 이동'),
  entry('plt-shuttle', 'PLT Shuttle', 'storage', ['plt'], { ...machine, length: 12, width: 4, height: 5, levels: 3 }, '채널 내부 왕복 · 층간 리프트 제외'),
  entry('box-shuttle', 'Box Shuttle', 'storage', ['box','tote'], { ...machine, length: 10, width: 2, height: 4, maxLoad: 50, maxHeight: .7 }, '단일 셔틀 왕복 · 층간 리프트 제외'),
  entry('amr', 'AMR', 'vehicle', ['box','tote'], { ...machine, length: 1.1, width: .8, height: .35, maxLoad: 300, route: 20, speed: 72, maxHeight: 1.5 }, '설정 편도 거리 왕복 · 교통 간섭 제외'),
  entry('agf', 'AGF', 'vehicle', ['plt'], { ...machine, length: 2.5, width: 1.4, height: 2.4, maxLoad: 1500, route: 25, speed: 90 }, '무인 지게차 · 단일 PLT 이송'),
  entry('rgv', 'RGV', 'vehicle', ['box','plt','tote'], { ...machine, length: 2, width: 1.5, height: .5, maxLoad: 1500, route: 15, speed: 120 }, '고정 레일 왕복 이송'),
  entry('palletizer', 'Robot · Palletizer', 'robot', ['box','tote'], { ...machine, length: 4, width: 3.5, height: 2.8, maxLoad: 40, maxHeight: 1, reach: 2.2, robotCycle: 6, itemsPerPick: 1 }, '단위 제품 적재 · PLT 변환 흐름은 미포함'),
  entry('depalletizer', 'Robot · Depalletizer', 'robot', ['box','tote'], { ...machine, length: 4, width: 3.5, height: 2.8, maxLoad: 40, maxHeight: 1, reach: 2.2, robotCycle: 7, itemsPerPick: 1 }, '단위 제품 해체 · PLT 변환 흐름은 미포함')
];
const importedType=entry('custom','가져온 3D 설비','imported',['box','plt','tote'],machine,'보유 3D 모델 · 배치/간섭 전용, CAPA 제외');
export const getType = type => type==='custom'?importedType:equipmentCatalog.find(e => e.type === type);
export const defaultProducts = [
  { id:'sku-box', unit: 'box', name: '표준 Box', length: 600, width: 400, height: 350, weight: 15 },
  { id:'sku-plt', unit: 'plt', name: '적재 PLT', length: 1100, width: 1100, height: 1500, weight: 800 },
  { id:'sku-tote', unit: 'tote', name: '표준 Tote', length: 600, width: 400, height: 300, weight: 12 }
];
export function createEquipment(type, id, x = 0, z = 0) { const c = getType(type); if (!c) throw new Error('알 수 없는 설비'); return { ...structuredClone(c.defaults), id, type, name: c.name, x, y:0, z, route: c.defaults.route ?? 20, reach: c.defaults.reach ?? 2, robotCycle: c.defaults.robotCycle ?? 6, itemsPerPick: c.defaults.itemsPerPick ?? 1 }; }
export const defaultWarehouse = () => ({ schema: 'forge.warehouse.v1', unit: 'box', selectedProducts:{box:'sku-box',plt:'sku-plt',tote:'sku-tote'}, hours: 8, demand: 600, products: structuredClone(defaultProducts), equipment: [createEquipment('roller','EQ-001',-9,0),createEquipment('belt','EQ-002',-3,0),createEquipment('box-lift','EQ-003',1,0),createEquipment('box-shuttle','EQ-004',8,0)] });
export const warehouseProduct=config=>config.products.find(p=>p.unit===config.unit&&p.id===config.selectedProducts?.[config.unit])??config.products.find(p=>p.unit===config.unit);
const bounds = { length:[.3,100], width:[.3,30], height:[.1,30], speed:[.1,600], verticalSpeed:[.1,300], rise:[0,20], radius:[.3,30], angle:[15,180], maxLoad:[.1,50000], maxHeight:[.1,10], lineLoad:[.1,50000], loadSeconds:[0,600], dwell:[0,600], levels:[1,30], bays:[1,100], gap:[0,5], count:[1,100], efficiency:[1,100], x:[-150,150], z:[-150,150], rotation:[-360,360], route:[.1,1000], reach:[.1,10], robotCycle:[.1,600], itemsPerPick:[1,50] };
export function validateWarehouse(input) {
  const fail = msg => { throw new Error(msg); }, finite = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
  if (!input || input.schema !== 'forge.warehouse.v1' || !['box','plt','tote'].includes(input.unit)) fail('창고 모델 형식 또는 취급 단위를 확인하세요.');
  if (!finite(input.hours,.1,24) || !finite(input.demand,1,100000)) fail('운영 시간 0.1~24h, 요구량 1~100000/h를 입력하세요.');
  if (!Array.isArray(input.products) || input.products.length<3 || input.products.length>100 || new Set(input.products.map(p=>p.unit)).size !== 3) fail('Box·PLT·Tote 규격이 각각 필요하며 상품은 최대 100개입니다.');
  for (const p of input.products) { if (!['box','plt','tote'].includes(p.unit) || typeof p.name !== 'string' || p.name.length>60 || ![p.length,p.width,p.height].every(n=>finite(n,10,6000)) || !finite(p.weight,.01,50000)) fail('상품 규격은 10~6000mm, 총중량은 0.01~50000kg입니다.'); }
  if (!Array.isArray(input.equipment) || input.equipment.length > 40) fail('설비는 최대 40개까지 배치할 수 있습니다.');
  const ids = new Set();
  for (const e of input.equipment) {
    if (!getType(e.type) || !/^EQ-[A-Za-z0-9-]{1,40}$/.test(e.id) || ids.has(e.id) || typeof e.name !== 'string' || !e.name.trim() || e.name.length>80) fail('설비 형식·이름·고유 ID를 확인하세요.'); ids.add(e.id);
    for (const [key,[lo,hi]] of Object.entries(bounds)) if (!finite(e[key],lo,hi)) fail(`${e.name}: ${key} 허용 범위 ${lo}~${hi}`);
    for (const key of ['levels','bays','count','itemsPerPick']) if (!Number.isInteger(e[key])) fail(`${e.name}: ${key}는 정수여야 합니다.`);
    if (['incline','decline'].includes(e.type) && e.rise >= e.length) fail('상승/하강 높이는 경사면 기장보다 작아야 합니다.');
    if (e.type === 'curve' && e.radius <= e.width/2) fail('곡선 중심 반경은 유효 폭의 절반보다 커야 합니다.');
  }
  const result=structuredClone(input);delete result.analysis;
  // Accept early v0.2 drafts without SKU identifiers; normalize once on import.
  result.products.forEach((p,i)=>p.id??=`sku-${p.unit}-${i+1}`);
  if(result.products.some(p=>typeof p.id!=='string'||!/^sku-[A-Za-z0-9-]{1,60}$/.test(p.id))||new Set(result.products.map(p=>p.id)).size!==result.products.length)fail('상품 ID가 중복되었거나 형식이 잘못되었습니다.');
  result.selectedProducts??={};
  for(const unit of ['box','plt','tote'])if(!result.products.some(p=>p.unit===unit&&p.id===result.selectedProducts[unit]))result.selectedProducts[unit]=result.products.find(p=>p.unit===unit).id;
  result.building=validateLayout(result);
  let assetBytes=0;
  for(const e of result.equipment){e.y??=0;if(!finite(e.y,0,40))fail('설비 기준 높이 Y는 0~40m입니다.');if(e.model){if(!['glb','gltf','stl','obj'].includes(e.model.format)||typeof e.model.name!=='string'||e.model.name.length>120)fail('3D 파일 메타데이터를 확인하세요.');if(e.model.data){if(typeof e.model.data!=='string'||e.model.data.length>14000000||!/^[A-Za-z0-9+/]*={0,2}$/.test(e.model.data))fail('3D 파일은 최대 10MB입니다.');assetBytes+=e.model.data.length;}}}
  if(assetBytes>28000000)fail('포함된 3D 파일의 합계는 약 20MB 이하여야 합니다.');
  result.si=validateSIProject(result.si,result.equipment);
  return result;
}
export function analyzeEquipment(e, p) {
  const c = getType(e.type), L = p.length/1000, W = p.width/1000, H = p.height/1000, pitch = L + e.gap;
  if(e.type==='custom')return{id:e.id,name:e.name,type:e.type,layoutOnly:true,compatible:true,issues:[],nominal:0,effective:0,cycle:0,latency:0,storage:null,formula:'배치·간섭 전용 모델. CAPA 계산에는 포함하지 않습니다.'};
  const issues = [], add = (condition, text) => { if (condition) issues.push(text); };
  add(!c.units.includes(p.unit), `${p.unit.toUpperCase()} 미지원`);
  const clearWidth=c.family==='storage'?e.width*.3:e.width;
  add(W > clearWidth, c.family==='storage'?'상품 폭 > 랙 유효 깊이(전체 폭의 30%)':'상품 폭 > 설비 유효 폭'); add(H > e.maxHeight, '상품 높이 > 허용 화물 높이');
  add(p.weight * (c.family==='robot' ? e.itemsPerPick : 1) > e.maxLoad, '화물 중량 > 정격 하중');
  let cycle, nominal, latency, slots, formula, path = e.length, storage = null;
  if (c.family === 'conveyor') {
    path = e.type === 'curve' ? e.radius * e.angle * Math.PI/180 : e.length;
    add(L > path, '상품 길이 > 이송 경로 길이'); add(p.weight/pitch > e.lineLoad, '피치당 하중 > 허용 분포하중');
    cycle = pitch/e.speed*60; nominal=3600/cycle; latency=path/e.speed*60; slots=Math.floor((path+e.gap)/pitch);
    formula='60 × 속도(m/min) ÷ (상품 길이(m) + 간격(m))';
  } else if (c.family === 'lift') {
    add(L > e.length, '상품 길이 > 플랫폼 길이');
    cycle=2*e.height/e.verticalSpeed*60+2*e.loadSeconds+e.dwell; nominal=3600/cycle; latency=cycle; slots=1;
    formula='3600 ÷ (2 × 승강높이 ÷ 수직속도 × 60 + 2 × 이재시간 + 대기)';
  } else if (c.family === 'storage') {
    const horizontal=e.length/e.speed*60, vertical=e.height/e.verticalSpeed*60;
    cycle=2*(e.type==='asrs'?Math.max(horizontal,vertical):horizontal)+2*e.loadSeconds+e.dwell; nominal=3600/cycle; latency=cycle; slots=1;
    const cellHeight=e.height/e.levels, cellLength=e.length/e.bays;
    add(H+.15 > cellHeight, '상품 높이 + 여유 150mm > 랙 층고'); add(L+.1 > cellLength, '상품 길이 + 여유 100mm > 랙 베이 피치');
    storage=e.bays*e.levels*2*e.count;
    formula=e.type==='asrs'?'3600 ÷ (2 × max(수평 편도시간, 수직 편도시간) + 2 × 이재시간 + 대기)':'3600 ÷ (2 × 채널 길이 ÷ 속도 × 60 + 2 × 이재시간 + 대기)';
  } else if (c.family === 'vehicle') {
    add(L>e.length, '상품 길이 > 적재부 길이');
    cycle=2*e.route/e.speed*60+2*e.loadSeconds+e.dwell; nominal=3600/cycle; latency=cycle; slots=1;
    formula='3600 ÷ (2 × 편도 주행거리 ÷ 속도 × 60 + 2 × 이재시간 + 대기)';
  } else {
    add(Math.hypot(L,W)/2 > e.reach, '상품 대각 반경 > 로봇 도달 반경');
    cycle=e.robotCycle; nominal=3600/cycle*e.itemsPerPick; latency=cycle; slots=e.itemsPerPick;
    formula='3600 ÷ 1회 사이클(초) × 동시 핸들링 수';
  }
  const effective=issues.length?0:nominal*e.count*e.efficiency/100;
  return { id:e.id, name:e.name, type:e.type, compatible:!issues.length, issues, nominal, effective, cycle, latency, path, slots:slots*e.count, storage, formula, pitch, unit:p.unit };
}
export function analyzeWarehouse(input) {
  const config=validateWarehouse(input), product=warehouseProduct(config), equipment=config.equipment.map(e=>analyzeEquipment(e,product));
  const capacityEquipment=equipment.filter(e=>!e.layoutOnly),capacity=capacityEquipment.length?Math.min(...capacityEquipment.map(e=>e.effective)):0;
  const bottleneck=capacityEquipment.find(e=>e.effective===capacity);
  return { protocol:'forge.warehouse.v1', mode:'analytical-capacity', product, equipment, capacity, bottleneck:bottleneck?.id??null, projected:Math.floor(Math.min(capacity,config.demand)*config.hours), meetsDemand:capacity>=config.demand, valid:capacityEquipment.length>0&&capacityEquipment.every(e=>e.compatible), interference:checkInterference(config),tags:capacityEquipment.flatMap(e=>[{address:`${e.id}.Compatible`,type:'BOOL',value:e.compatible},{address:`${e.id}.CapacityPerHour`,type:'REAL',value:e.effective}]) };
}
