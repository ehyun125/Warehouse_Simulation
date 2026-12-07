import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultWarehouse,validateWarehouse,analyzeWarehouse,createEquipment} from '../shared/warehouse.js';
import {assessSIProject,reviewFingerprint,siReviewMarkdown} from '../shared/si-project.js';

const model=()=>validateWarehouse(defaultWarehouse());
test('legacy files acquire the SI workbook without losing geometry or SKU selection',()=>{
  const old=defaultWarehouse();old.equipment[0].x=12;
  const c=validateWarehouse(old);assert.equal(c.si.sheet,1);assert.equal(c.si.project.revision,'R01');assert.equal(c.equipment[0].x,12);assert.equal(c.si.profiles['EQ-001'].status,'assumed');
  assert.deepEqual(validateWarehouse(JSON.parse(JSON.stringify(c))),c);
});
test('SI file validation rejects invalid fields, unknown requirement links and unbounded histories',()=>{
  for(const change of [c=>c.si.margin=NaN,c=>c.si.margin=101,c=>c.si.storageTarget=1.5,c=>c.si.project.name=23,c=>c.si.sheet=9,c=>c.si.requirements=[null],c=>c.si.profiles['EQ-001'].status='__proto__',c=>c.si.profiles['EQ-001'].requirementId='URS-nope',c=>c.si.reviews=Array(21).fill({}),c=>c.si.reviews=[{id:'RUN-a',at:'invalid',fingerprint:'si-12345678',warnings:0}]]){
    const c=model();change(c);assert.throws(()=>validateWarehouse(c),/SI 시트/);
  }
});
test('requirements and their equipment links survive roundtrip; removed equipment profiles are pruned',()=>{
  const c=model();c.si.requirements=[{id:'URS-001',category:'control',text:'Lift handshake',source:'ICD R02',owner:'Controls',status:'confirmed'}];c.si.profiles['EQ-001'].requirementId='URS-001';
  const restored=validateWarehouse(JSON.parse(JSON.stringify(c)));assert.equal(restored.si.profiles['EQ-001'].requirementId,'URS-001');
  c.equipment.shift();assert.equal(validateWarehouse(c).si.profiles['EQ-001'],undefined);
});
test('capacity selection includes design margin once and suggests independent parallel count only for compatible assets',()=>{
  const c=model();c.equipment=[createEquipment('roller','EQ-001')];c.demand=2000;c.si.margin=15;
  let a=assessSIProject(c,analyzeWarehouse(c));assert.equal(a.target,2300);assert.equal(a.suggestions[0].count,2);assert.equal(a.checks.find(c=>c.id==='CHK-05').state,'fail');
  c.equipment[0].count=2;a=assessSIProject(c,analyzeWarehouse(c));assert.equal(a.checks.find(c=>c.id==='CHK-05').state,'ok');
  c.products[0].weight=500;a=assessSIProject(c,analyzeWarehouse(c));assert.equal(a.suggestions[0].count,null);assert.equal(a.checks.find(c=>c.id==='CHK-04').state,'fail');
});
test('unconfirmed evidence stays pending and automatic checks never certify operations or actual storage',()=>{
  const c=model();c.equipment=[createEquipment('asrs','EQ-001')];c.unit='plt';c.si.storageTarget=60;
  const a=assessSIProject(c,analyzeWarehouse(c));assert.equal(a.storage,80);assert.equal(a.checks.find(c=>c.id==='CHK-06').state,'ok');assert.match(a.checks.find(c=>c.id==='CHK-06').detail,/未|미반영/);
  assert.equal(a.checks.find(c=>c.id==='CHK-02').state,'todo');assert.equal(a.checks.at(-1).state,'manual');
  c.products[1].height=6000;assert.equal(assessSIProject(c,analyzeWarehouse(c)).storage,0);
  c.equipment=[];assert.equal(assessSIProject(c,analyzeWarehouse(c)).checks.find(c=>c.id==='CHK-07').state,'todo');
});
test('review fingerprint invalidates for physical or business changes, but not sheet switching or log history',()=>{
  const c=model(),initial=reviewFingerprint(c);c.si.sheet=4;assert.equal(reviewFingerprint(c),initial);
  c.si.reviews.push({id:'RUN-test',at:new Date().toISOString(),fingerprint:initial,warnings:8});assert.equal(reviewFingerprint(c),initial);
  c.equipment[0].rotation=90;assert.notEqual(reviewFingerprint(c),initial);
  c.equipment[0].rotation=0;c.si.margin=16;assert.notEqual(reviewFingerprint(c),initial);
  c.si.margin=15;c.products[0].weight=16;assert.notEqual(reviewFingerprint(c),initial);
  c.products[0].weight=15;c.si.project.revision='R02';assert.notEqual(reviewFingerprint(c),initial);
});
test('review export records the current target, item evidence, geometry results and model limits',()=>{
  const c=model();c.si.project.name='Client | A';c.si.project.owner='SI team';c.si.project.objective='Peak design';
  const report=siReviewMarkdown(c,analyzeWarehouse(c),'2026-12-07T02:00:00.000Z');
  assert.match(report,/Client \/ A/);assert.match(report,/690.0/);assert.match(report,/CHK-09/);assert.match(report,/공유 리프트/);assert.match(report,/미확정|가정/);
});
