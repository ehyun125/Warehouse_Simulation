import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultWarehouse,validateWarehouse,analyzeWarehouse} from '../shared/warehouse.js';
import {reviewFingerprint,siReviewMarkdown} from '../shared/si-project.js';
import {defaultConsulting,validateConsulting,demandBasis,requirementTrace} from '../shared/consulting.js';
import {defaultDocks,analyzeDocks,dockPositions,validateDocks} from '../shared/docks.js';
import {defaultBuilding} from '../shared/layout.js';
import {defaultEconomics,analyzeEconomics,validateEconomics} from '../shared/economics.js';

test('future demand adds a peak factor only for an average basis and never converts revenue automatically',()=>{
  const c=defaultConsulting();Object.assign(c.data,{outbound:100,basis:'average',peakFactor:2,growthRate:10,forecastYears:2});assert.ok(Math.abs(demandBasis(c).value-242)<1e-10);
  c.data.basis='observed-peak';assert.ok(Math.abs(demandBasis(c).value-121)<1e-10);c.context.revenuePlan='매출 4배';assert.ok(Math.abs(demandBasis(c).value-121)<1e-10);
  c.data.outbound=0;assert.equal(demandBasis(c).applicable,false);c.data.outbound=1e6;assert.equal(demandBasis(c).applicable,false);
});
test('traceability links URS, equipment, CAPEX and evidenced tests; deleted links remain visible as pending',()=>{
  const c=validateWarehouse(defaultWarehouse());c.si.requirements=[{id:'URS-001',text:'출고 마감',category:'acceptance',status:'confirmed',source:'회의록',owner:'고객'}];c.si.profiles['EQ-001'].requirementId='URS-001';c.si.economics.capex[0].equipmentId='EQ-001';
  c.si.consulting.tests=[{id:'TC-001',kind:'fat',status:'passed',requirementId:'URS-001',equipmentId:'EQ-001',target:'합의 처리량',method:'피크 시험',owner:'검수팀',evidence:'성적서 R01'}];let t=requirementTrace(c)[0];assert.equal(t.evidenced,true);assert.deepEqual(t.costs,['CAP-001']);
  c.equipment.shift();t=requirementTrace(c)[0];assert.equal(t.evidenced,false);assert.deepEqual(t.equipment,[]);
});
test('consulting fields migrate, validate ranges and do not accept evidence-free pass records',()=>{
  const c=validateWarehouse(defaultWarehouse());assert.equal(c.si.consulting.buildType,'greenfield');const restored=validateWarehouse(JSON.parse(JSON.stringify(c)));assert.deepEqual(restored.si.consulting,c.si.consulting);
  for(const change of [c=>c.data.minLength=7000,c=>{c.data.minWidth=500;c.data.maxWidth=400;},c=>c.data.availability=101,c=>c.tests=[{id:'TC-1',kind:'fat',status:'passed'}],c=>c.interfaces=Array(41).fill({}),c=>c.alternatives=Array(11).fill({})]){const c=defaultConsulting();change(c);assert.throws(()=>validateConsulting(c));}
});
test('a comparison snapshot does not invalidate its own review fingerprint while physical assumptions do',()=>{
  const c=validateWarehouse(defaultWarehouse()),initial=reviewFingerprint(c);c.si.consulting.alternatives.push({id:'ALT-a',name:'기준',at:new Date().toISOString(),fingerprint:initial,unit:'box',productName:'표준 Box',notes:'',demand:600,target:690,capacity:97,storage:50,conflicts:0,staffPlanned:0,assetCount:4,pending:0,investment:0,annualNet:0,npv:0});assert.equal(reviewFingerprint(c),initial);
  c.si.consulting.context.transitionPlan='야간 전환';assert.notEqual(reviewFingerprint(c),initial);
});
test('dock workload sizing rounds dedicated streams separately and common simultaneous load once',()=>{
  const d=defaultDocks();Object.assign(d,{inbound:1,outbound:1,inboundMinutes:30,outboundMinutes:30,targetOccupancy:100});let a=analyzeDocks(d,defaultBuilding());assert.equal(a.inbound,1);assert.equal(a.outbound,1);assert.equal(a.shared,1);assert.equal(a.required,2);
  Object.assign(d,{mode:'shared',reserve:1,existingShared:1});a=analyzeDocks(d);assert.equal(a.required,2);assert.equal(a.shortage,1);
  Object.assign(d,{mode:'dedicated',inbound:10,outbound:0,targetOccupancy:80,reserve:0});assert.equal(analyzeDocks(d).required,7);
});
test('dock daily arrivals apply peak factor once; unavailable or incomplete docks stay uncalculated',()=>{
  const d=defaultDocks();Object.assign(d,{basis:'daily',inbound:80,hours:8,peakFactor:2,inboundMinutes:30,availability:100,targetOccupancy:80});let a=analyzeDocks(d);assert.equal(a.rateIn,20);assert.equal(a.required,13);
  d.basis='peak';assert.equal(analyzeDocks(d).rateIn,80);d.availability=0;assert.equal(analyzeDocks(d).required,null);d.availability=100;d.inboundMinutes=0;assert.equal(analyzeDocks(d).ready,false);d.inboundMinutes=30;d.targetOccupancy=0;assert.equal(analyzeDocks(d).ready,false);
});
test('dock markers use the selected building face and reject pitch/height overflow',()=>{
  const d=defaultDocks(),b=defaultBuilding();Object.assign(d,{layoutCount:3,layoutSide:'south'});const p=dockPositions(d,b);assert.equal(p.length,3);assert.ok(p.every(p=>p.z===b.depth/2));assert.equal(p[1].x,0);
  d.layoutCount=100;assert.equal(analyzeDocks(d,b).layoutFits,false);assert.equal(dockPositions(d,b).length,0);d.layoutCount=1;d.doorHeight=15;assert.equal(dockPositions(d,b).length,0);assert.throws(()=>validateDocks({...d,pitch:1,doorWidth:2}));
});
test('depreciation stays outside cash NPV; a replacement cost is discounted once in its selected year',()=>{
  const e=defaultEconomics();e.years=2;e.discountRate=10;e.capex=e.capex.slice(0,1);e.capex[0].unitCost=100;e.opex=e.opex.slice(0,1);e.opex[0].baseline=100;e.opex[0].proposed=40;e.benefits=[];
  const original=analyzeEconomics(e);e.annualDepreciation=25;assert.equal(analyzeEconomics(e).npv,original.npv);assert.equal(analyzeEconomics(e).annualAccountingCost,65);
  e.futureCosts=[{id:'LCC-001',year:2,name:'배터리',amount:30,source:'견적',status:'confirmed'}];const a=analyzeEconomics(e);assert.ok(Math.abs(a.npv-(original.npv-30/1.21))<1e-8);assert.equal(a.totalNet,-10);assert.equal(a.payback,null);
  e.years=1;assert.equal(analyzeEconomics(e).ready,false);assert.throws(()=>validateEconomics({...e,futureCosts:[{...e.futureCosts[0],year:1.5}]}));
});
test('integrated report contains dock formula, project context and verification before final sources',()=>{
  const c=validateWarehouse(defaultWarehouse());c.si.consulting.context.storePlan='매장 10곳';const r=siReviewMarkdown(c,analyzeWarehouse(c));assert.match(r,/매장 10곳/);assert.match(r,/도크 수 산정/);assert.match(r,/FAT SAT/);assert.ok(r.lastIndexOf('## 출처 및 근거')>r.indexOf('도크 수 산정'));
});

test('dedicated dock shortages do not offset an outbound deficit with surplus inbound doors',()=>{
  const d=defaultDocks();Object.assign(d,{inbound:2,outbound:2,inboundMinutes:30,outboundMinutes:30,targetOccupancy:100,existingInbound:2,existingOutbound:0});
  assert.equal(analyzeDocks(d).required,2);assert.equal(analyzeDocks(d).existing,2);assert.equal(analyzeDocks(d).shortage,1);
  d.reserve=2;d.existingReserve=1;assert.equal(analyzeDocks(d).shortage,2);
  d.mode='shared';d.existingShared=2;assert.equal(analyzeDocks(d).required,4);assert.equal(analyzeDocks(d).shortage,2);
  const old=defaultDocks();delete old.existingReserve;assert.equal(validateDocks(old).existingReserve,0);
});
