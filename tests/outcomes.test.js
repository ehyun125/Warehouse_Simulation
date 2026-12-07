import test from 'node:test';
import assert from 'node:assert/strict';
import {newOutcome,validateOutcomes,suggestOutcomes,analyzeOutcome,connectOutcomeCost,outcomeCostSignature} from '../shared/outcomes.js';
import {defaultWarehouse,validateWarehouse,analyzeWarehouse} from '../shared/warehouse.js';
import {analyzeEconomics} from '../shared/economics.js';
import {reviewFingerprint,siReviewMarkdown} from '../shared/si-project.js';

function example(kind='labor'){
  return Object.assign(newOutcome(kind,'OBJ-001'),{baseline:6,target:4,scale:120000,unitCost:20000,cashRate:25,comparable:true,costExclusive:true,scope:'같은 피킹 건·SKU·교대',baselinePeriod:'기준 1년',baselineSource:'실적 R01',targetSource:'설계 가정 R02',costSource:'인건비·회피 비율 검토',owner:'연구 담당'});
}
const economics=c=>analyzeEconomics(c.si.economics,c.equipment,analyzeWarehouse(c),c.hours,c.demand,c.si.consulting.outcomes);
test('qualitative text suggests metrics without inventing baseline, targets or effects',()=>{
  assert.deepEqual(suggestOutcomes('피킹 인력을 줄이고 오출고를 줄이자').map(r=>r.kind),['labor','quality']);
  assert.deepEqual(suggestOutcomes('분류 불가능한 문장'),[]);const r=newOutcome('labor','OBJ-001');assert.equal(r.baseline,null);assert.equal(analyzeOutcome(r).effect,null);
});
test('labor workload savings are hours, with cash realization explicit and applied once',()=>{
  const r=example(),a=analyzeOutcome(r);assert.equal(a.effect,4000);assert.ok(Math.abs(a.relative-100/3)<1e-10);assert.deepEqual(a.costs,{baseline:24000,proposed:22000,saving:2000});
  r.cashRate=0;assert.equal(analyzeOutcome(r).costs.saving,0);r.cashRate=null;assert.equal(analyzeOutcome(r).costs,null);
  r.cashRate=25;r.costExclusive=false;assert.equal(analyzeOutcome(r).costs,null);r.comparable=false;assert.equal(analyzeOutcome(r).effect,null);
});
test('rate metrics separate percentage points, relative change and annual opportunities; true zero remains valid',()=>{
  const q=example('quality');Object.assign(q,{baseline:2,target:0,scale:100000,unitCost:5000,cashRate:100});const a=analyzeOutcome(q);assert.equal(a.delta,2);assert.equal(a.relative,100);assert.equal(a.effect,2000);assert.equal(a.costs.saving,1000);
  const s=example('service');Object.assign(s,{baseline:95,target:98,scale:100000});assert.equal(analyzeOutcome(s).effect,3000);assert.equal(analyzeOutcome(s).delta,3);assert.equal(analyzeOutcome(s).costs,null);
});
test('space and throughput compare the same required stock or volume rather than assuming new revenue',()=>{
  const s=example('space');Object.assign(s,{baseline:2,target:4,scale:1000,unitCost:120000,cashRate:50});const a=analyzeOutcome(s);assert.equal(a.effect,250);assert.equal(a.costs.saving,1500);
  const p=example('capacity');Object.assign(p,{baseline:100,target:200,scale:100000});assert.equal(analyzeOutcome(p).effect,500);assert.equal(analyzeOutcome(p).costs,null);
});
test('safety and flexibility report exposure or changeover hours without accident or monetary claims',()=>{
  for(const kind of ['safety','flexibility']){const r=example(kind);Object.assign(r,{baseline:20,target:5,scale:40});assert.equal(analyzeOutcome(r).effect,10);assert.equal(analyzeOutcome(r).costs,null);}
});
test('observed metrics require provenance and compare independently of the expected cash snapshot',()=>{
  const r=example(),signature=outcomeCostSignature(r);r.observed=5;assert.equal(analyzeOutcome(r).actual,null);r.observedPeriod='도입 후 비교 기간';r.observedSource='실적 R03';let a=analyzeOutcome(r);assert.equal(a.actual.met,false);assert.equal(a.actual.effect,2000);assert.equal(a.actual.attainment,50);assert.equal(outcomeCostSignature(r),signature);
  r.observed=3;assert.equal(analyzeOutcome(r).actual.attainment,150);r.target=r.baseline;assert.equal(analyzeOutcome(r).actual.attainment,null);
});
test('deterioration is negative; missing and zero values are distinguished; invalid or hostile imports are rejected',()=>{
  const r=example();r.target=8;assert.equal(analyzeOutcome(r).effect,-4000);assert.equal(analyzeOutcome(r).costs.saving,-2000);r.baseline=0;assert.equal(analyzeOutcome(r).relative,null);r.target=0;r.scale=0;assert.equal(analyzeOutcome(r).effect,0);
  for(const mutate of [r=>r.kind='__proto__',r=>r.scale=NaN,r=>r.cashRate=101,r=>r.comparable='true',r=>r.baseline=undefined,r=>r.owner=5]){const bad=example();mutate(bad);assert.throws(()=>validateOutcomes([bad]));}
  const bad=example('space');bad.target=0;assert.throws(()=>validateOutcomes([bad]));const rate=example('quality');rate.target=101;assert.throws(()=>validateOutcomes([rate]));assert.throws(()=>validateOutcomes([example(),example()]));assert.throws(()=>validateOutcomes(Array(31).fill(example())));
});
test('OPEX linking updates one selected row, never adds the same saving to benefits, and invalidates stale or tampered costs',()=>{
  const c=validateWarehouse(defaultWarehouse());c.si.consulting.outcomes=[example()];const before=c.si.economics.opex.length,benefits=structuredClone(c.si.economics.benefits);
  assert.equal(connectOutcomeCost(c,'OBJ-001','OPX-001'),'OPX-001');assert.equal(c.si.economics.opex.length,before);assert.deepEqual(c.si.economics.benefits,benefits);assert.equal(economics(c).annualSavings,2000);assert.equal(economics(c).ready,true);
  connectOutcomeCost(c,'OBJ-001');assert.equal(c.si.economics.opex.length,before);c.si.consulting.outcomes[0].target=3;assert.equal(economics(c).npv,null);assert.equal(economics(c).ready,false);connectOutcomeCost(c,'OBJ-001');assert.equal(economics(c).ready,true);
  c.si.economics.opex[0].proposed=0;assert.equal(economics(c).ready,false);connectOutcomeCost(c,'OBJ-001');c.si.consulting.outcomes=[];assert.equal(economics(c).ready,false);
});
test('duplicate objective links cannot inflate ROI, and missing evidence blocks cash conversion',()=>{
  const c=validateWarehouse(defaultWarehouse());c.si.consulting.outcomes=[example()];connectOutcomeCost(c,'OBJ-001','OPX-001');c.si.economics.opex.push({...c.si.economics.opex[0],id:'OPX-099'});assert.equal(economics(c).ready,false);
  const r=example();r.baselineSource='';assert.equal(analyzeOutcome(r).costs,null);assert.ok(analyzeOutcome(r).moneyMissing.includes('현재값 근거'));
});
test('legacy migration, fingerprints, JSON and report preserve metric definitions and expected versus observed evidence',()=>{
  const c=validateWarehouse(defaultWarehouse());assert.deepEqual(c.si.consulting.outcomes,[]);const fingerprint=reviewFingerprint(c);c.si.consulting.outcomes=[example()];assert.notEqual(reviewFingerprint(c),fingerprint);connectOutcomeCost(c,'OBJ-001','OPX-001');
  const restored=validateWarehouse(JSON.parse(JSON.stringify(c)));assert.deepEqual(restored,c);assert.equal(economics(restored).ready,true);const report=siReviewMarkdown(c,analyzeWarehouse(c));assert.match(report,/정성 목표와 정량 효과/);assert.match(report,/4000/);assert.ok(report.lastIndexOf('## 출처 및 근거')>report.indexOf('정성 목표와 정량 효과'));
});
