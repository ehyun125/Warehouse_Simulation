import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultWarehouse,createEquipment,equipmentCatalog,analyzeWarehouse,validateWarehouse} from '../shared/warehouse.js';
import {equipmentModel,disposeModel} from '../src/warehouse-models.js';
import {Box3,Vector3} from 'three';
function model(type='roller',unit='box'){const c=defaultWarehouse();c.unit=unit;c.equipment=[createEquipment(type,'EQ-001')];return c;}
test('all 15 equipment defaults produce finite capacity with a supported unit',()=>{
  assert.equal(equipmentCatalog.length,15);
  for(const e of equipmentCatalog){const a=analyzeWarehouse(model(e.type,e.units[0]));assert.ok(a.capacity>0,e.type);assert.ok(Number.isFinite(a.capacity));}
});
test('box size changes pitch capacity, conveyor speed scales capacity, length changes occupancy and residence',()=>{
  const c=model();c.equipment[0].efficiency=100;const a=analyzeWarehouse(c).equipment[0];assert.equal(a.effective,2250);
  c.products[0].length=1000;const b=analyzeWarehouse(c).equipment[0];assert.equal(b.effective,1500);
  c.equipment[0].speed*=2;assert.equal(analyzeWarehouse(c).capacity,3000);
  c.equipment[0].length*=2;const d=analyzeWarehouse(c).equipment[0];assert.ok(d.slots>b.slots);assert.equal(d.latency,b.latency); // twice length, twice speed
});
test('weight, width, height, and distributed load reject impossible product/equipment pairs',()=>{
  for(const [change,lineLoad] of [[p=>p.weight=51,100],[p=>p.width=900,100],[p=>p.height=1100,100],[p=>p.weight=49,30]]){const c=model();c.equipment[0].lineLoad=lineLoad;change(c.products[0]);const a=analyzeWarehouse(c);assert.equal(a.capacity,0);assert.ok(a.equipment[0].issues.length);}
});
test('PLT and Tote profiles have independent dimensions and supported equipment',()=>{
  const c=model('plt-lift','plt');assert.ok(analyzeWarehouse(c).capacity>0);c.unit='box';assert.equal(analyzeWarehouse(c).capacity,0);
  c.equipment=[createEquipment('belt','EQ-001')];c.unit='tote';assert.ok(analyzeWarehouse(c).capacity>0);
});
test('curved conveyor derives residence from centreline arc, not unused straight length',()=>{
  const c=model('curve');const a=analyzeWarehouse(c).equipment[0];assert.ok(Math.abs(a.path-Math.PI)<1e-9);c.equipment[0].angle=180;assert.equal(analyzeWarehouse(c).equipment[0].latency,a.latency*2);
});
test('lift speed and travel stroke change round-trip capacity',()=>{
  const c=model('box-lift');const a=analyzeWarehouse(c).capacity;c.equipment[0].height=6;assert.ok(analyzeWarehouse(c).capacity<a);c.equipment[0].verticalSpeed=60;assert.equal(analyzeWarehouse(c).capacity,a);
});
test('AGF fleet counts and travel distances affect capacity',()=>{
  const c=model('agf','plt');const a=analyzeWarehouse(c).capacity;c.equipment[0].count=3;assert.ok(Math.abs(analyzeWarehouse(c).capacity-a*3)<1e-8);c.equipment[0].route=100;assert.ok(analyzeWarehouse(c).capacity<a*3);
});
test('robot multi-pick respects total payload, not per-item payload',()=>{
  const c=model('palletizer');const a=analyzeWarehouse(c).capacity;c.equipment[0].itemsPerPick=2;assert.equal(analyzeWarehouse(c).capacity,a*2);c.equipment[0].itemsPerPick=3;assert.equal(analyzeWarehouse(c).capacity,0);
});
test('storage validates bay pitch, clear rack depth and level clearance',()=>{
  const c=model('asrs','plt');const a=analyzeWarehouse(c);assert.equal(a.equipment[0].storage,80);c.equipment[0].levels=10;assert.equal(analyzeWarehouse(c).capacity,0);c.equipment[0].levels=5;c.equipment[0].width=3;assert.equal(analyzeWarehouse(c).capacity,0);
});
test('line capacity is minimum valid equipment capacity and demand caps projection',()=>{
  const c=defaultWarehouse(),a=analyzeWarehouse(c);assert.equal(a.capacity,Math.min(...a.equipment.map(e=>e.effective)));assert.equal(a.projected,Math.floor(a.capacity*8));c.demand=10;assert.equal(analyzeWarehouse(c).projected,80);c.equipment=[];assert.equal(analyzeWarehouse(c).valid,false);
});
test('multiple SKUs per handling unit retain independent mass/dimensions and selected SKU controls analysis',()=>{
  const c=model();c.products.push({...c.products[0],id:'sku-heavy',name:'중량 Box',weight:100});
  assert.ok(analyzeWarehouse(c).capacity>0);c.selectedProducts.box='sku-heavy';assert.equal(analyzeWarehouse(c).capacity,0);
  assert.equal(c.products[0].weight,15);c.products.push({...c.products[0]});assert.throws(()=>validateWarehouse(c));
});
test('invalid JSON models cannot inject unknown IDs, units, NaNs or impossible geometry',()=>{
  const cases=[c=>c.products.pop(),c=>c.equipment[0].speed=NaN,c=>c.equipment[0].count=1.5,c=>c.equipment.push({...c.equipment[0]}),c=>{c.equipment=[createEquipment('incline','EQ-a')];c.equipment[0].rise=7;},c=>{c.equipment=[createEquipment('curve','EQ-a')];c.equipment[0].radius=.3;}];
  for(const modify of cases){const c=defaultWarehouse();modify(c);assert.throws(()=>validateWarehouse(c));}
});
test('every catalog entry builds an actual finite 3D model and supports animated poses',()=>{
  for(const e of equipmentCatalog){const c=createEquipment(e.type,'EQ-render'),m=equipmentModel(c);try{m.userData.animate(3);const size=new Box3().setFromObject(m).getSize(new Vector3());assert.ok(size.x>0&&size.y>0&&size.z>0,e.type);assert.ok([size.x,size.y,size.z].every(Number.isFinite));}finally{disposeModel(m);}}
});
test('conveyor length and width edits resize the geometry in metres',()=>{
  const c=createEquipment('roller','EQ-shape');const a=equipmentModel(c),b=equipmentModel({...c,length:10,width:1.6});try{const sa=new Box3().setFromObject(a).getSize(new Vector3()),sb=new Box3().setFromObject(b).getSize(new Vector3());assert.ok(Math.abs(sb.x-sa.x-5)<.001);assert.ok(Math.abs(sb.z-sa.z-.8)<.001);}finally{disposeModel(a);disposeModel(b);}
});
