import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultEconomics,validateEconomics,analyzeEconomics,economicsMarkdown} from '../shared/economics.js';
import {defaultWarehouse,validateWarehouse,analyzeWarehouse} from '../shared/warehouse.js';
import {reviewFingerprint,siReviewMarkdown} from '../shared/si-project.js';
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
function project(){const e=defaultEconomics();e.years=2;e.discountRate=10;e.capex=e.capex.slice(0,1);e.capex[0].unitCost=100;e.opex=e.opex.slice(0,1);e.opex[0].baseline=100;e.opex[0].proposed=40;e.benefits=[];return e;}

test('NPV includes year zero once; annual ROI and period ROI have distinct explicit denominators',()=>{
  const a=analyzeEconomics(project());assert.equal(a.initialOutlay,100);assert.equal(a.annualNet,60);assert.equal(a.annualRoi,60);assert.equal(a.periodRoi,20);near(a.npv,4.132231404958667);near(a.payback,1+2/3);near(a.discountedPayback,1+11/12);assert.equal(a.flows.length,3);assert.equal(a.totalNet,20);
});
test('working capital is paid at zero and recovered at the final year with residual value less decommissioning',()=>{
  const e=project();e.workingCapital=20;e.residualValue=30;e.decommissionCost=10;const a=analyzeEconomics(e);
  assert.equal(a.initialOutlay,120);assert.equal(a.flows[0].net,-120);assert.equal(a.flows[1].terminal,0);assert.equal(a.flows[2].terminal,40);near(a.npv,-120+60/1.1+100/1.21);assert.equal(a.totalNet,40);near(a.periodRoi,100/3);
});
test('terminal recovery cannot move payback earlier than final year, and first payback may be followed by final losses',()=>{
  const e=project();e.years=5;e.opex[0].baseline=e.opex[0].proposed;e.residualValue=100;let a=analyzeEconomics(e);assert.equal(a.payback,5);assert.equal(a.discountedPayback,null);
  e.years=2;e.opex[0].baseline=140;e.decommissionCost=1000;e.residualValue=0;a=analyzeEconomics(e);assert.equal(a.payback,1);assert.ok(a.totalNet<0);
});
test('zero discount, zero investment, negative benefits and no recovery stay finite and unambiguous',()=>{
  const e=project();e.discountRate=0;let a=analyzeEconomics(e);assert.equal(a.npv,a.totalNet);near(a.discountedPayback,a.payback);
  e.capex=[];a=analyzeEconomics(e);assert.equal(a.annualRoi,null);assert.equal(a.periodRoi,null);assert.equal(a.payback,null);assert.equal(a.npv,120);
  e.capex=project().capex;e.opex[0].proposed=150;a=analyzeEconomics(e);assert.equal(a.annualNet,-50);assert.equal(a.payback,null);assert.equal(a.discountedPayback,null);assert.equal(a.periodRoi,-200);
});
test('linked equipment uses live independent count; deleted links block investment metrics rather than becoming free',()=>{
  const e=project();e.capex[0].equipmentId='EQ-001';e.capex[0].quantity=99;let a=analyzeEconomics(e,[{id:'EQ-001',count:3}]);assert.equal(a.capexTotal,300);
  a=analyzeEconomics(e,[]);assert.equal(a.ready,false);assert.equal(a.initialOutlay,null);assert.equal(a.npv,null);assert.equal(a.periodRoi,null);assert.equal(a.flows.length,0);assert.match(a.missing[0],/EQ-001/);
});
test('all financial inputs reject malformed, duplicate or unbounded imported data',()=>{
  for(const change of [e=>e.years=0,e=>e.years=1.5,e=>e.years=51,e=>e.discountRate=-1,e=>e.workingCapital=Infinity,e=>e.operatingDays=367,e=>e.notes={},e=>e.capex[0].unitCost=-1,e=>e.opex[0].proposed=NaN,e=>e.benefits[0].amount=-1,e=>e.capex.push({...e.capex[0]}),e=>e.capex[0].category='__proto__',e=>e.capex[0].equipmentId='<script>',e=>e.capex=Array(101).fill({})]){const e=defaultEconomics();change(e);assert.throws(()=>validateEconomics(e),/경제성 시트/);}
});
test('legacy SI files gain cost worksheets, financial edits invalidate review currency, roundtrip preserves evidence',()=>{
  const c=validateWarehouse(defaultWarehouse()),before=reviewFingerprint(c);c.si.economics=project();c.si.economics.capex[0].source='Vendor R03';assert.notEqual(reviewFingerprint(c),before);c.si.sheet=8;const restored=validateWarehouse(JSON.parse(JSON.stringify(c)));assert.equal(restored.si.economics.capex[0].source,'Vendor R03');
  const old=structuredClone(c);delete old.si.economics;assert.equal(validateWarehouse(old).si.economics.years,10);
  const a=analyzeEconomics(c.si.economics,c.equipment,analyzeWarehouse(c),c.hours,c.demand);assert.ok(a.unitOpex>0);const report=siReviewMarkdown(c,analyzeWarehouse(c));assert.match(report,/Vendor R03/);assert.match(report,/EXT-03/);assert.ok(report.lastIndexOf('## 출처 및 근거')>report.indexOf('## 5. 경제성'));
});
test('economic report preserves year-end assumptions, formulas, item status and missing-link reasons',()=>{
  const e=project(),report=economicsMarkdown(e,[],null,8,100);assert.match(report,/할인율 10%/);assert.match(report,/NPV 4.13/);assert.match(report,/세금·VAT/);assert.match(report,/연간 단순 ROI/);assert.match(report,/가정/);
});
