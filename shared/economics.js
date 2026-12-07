// All money is KRW 10,000 (만원). Incremental, pre-tax, unlevered cash flows.
import {outcomeLinkProblems} from './outcomes.js';
export const capexCategories={equipment:'기계·설비',dock:'도크·하역장',control:'제어·소프트웨어 구축',construction:'건축·유틸리티',electrical:'전기 공사',fire:'소방 공사',mechanical:'기계·공조 공사',installation:'설치·운송',engineering:'설계·SI',commissioning:'시운전·교육',other:'기타·예비비'};
export const opexCategories={labor:'인건비',maintenance:'유지보수',energy:'에너지',software:'구독·라이선스',space:'임차·공간',consumables:'소모품',other:'기타'};
export const benefitCategories={contribution:'추가 공헌이익',quality:'불량·파손 절감',outsourcing:'외주비 절감',other:'기타 편익'};
const states=['open','assumed','confirmed'];
const capexRow=(id,category,name)=>({id,category,name,equipmentId:'',quantity:1,unitCost:0,source:'',status:'assumed'});
const opexRow=(id,category,name)=>({id,category,name,baseline:0,proposed:0,source:'',status:'assumed'});
const benefitRow=(id,category,name)=>({id,category,name,amount:0,source:'',status:'assumed'});
export function defaultEconomics(){return {schema:'ehyun.economics.v1',years:10,discountRate:8,operatingDays:250,workingCapital:0,residualValue:0,decommissionCost:0,notes:'',annualDepreciation:0,depreciationSource:'',futureCosts:[],capex:[capexRow('CAP-001','equipment','설비 구매'),capexRow('CAP-002','control','제어·WES 구축'),capexRow('CAP-003','installation','설치·운송'),capexRow('CAP-004','engineering','설계·SI'),capexRow('CAP-005','commissioning','시운전·교육')],opex:[opexRow('OPX-001','labor','연간 인건비'),opexRow('OPX-002','maintenance','연간 유지보수'),opexRow('OPX-003','energy','연간 전력비'),opexRow('OPX-004','software','연간 구독·라이선스'),opexRow('OPX-005','space','연간 임차·공간비')],benefits:[benefitRow('BEN-001','contribution','추가 처리량의 연간 공헌이익'),benefitRow('BEN-002','quality','불량·파손 비용 절감')]};}
export function validateEconomics(input){
  const e=input===undefined?defaultEconomics():input,fail=m=>{throw Error('경제성 시트: '+m);};
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const number=(v,min,max,name)=>{if(!Number.isFinite(v)||v<min||v>max)fail(`${name}: ${min}~${max} 범위를 확인하세요.`);return v;};
  const string=(v,max,name)=>{if(typeof v!=='string'||v.length>max)fail(`${name}: ${max}자 이하의 문자를 입력하세요.`);return v;};
  if(!object(e)||e.schema!=='ehyun.economics.v1')fail('데이터 형식을 확인하세요.');
  const result={schema:e.schema};
  for(const [key,min,max]of [['years',1,50],['discountRate',0,100],['operatingDays',1,366],['workingCapital',0,1e10],['residualValue',0,1e10],['decommissionCost',0,1e10]])result[key]=number(e[key],min,max,key);
  if(!Number.isInteger(e.years)||!Number.isInteger(e.operatingDays))fail('분석 기간과 연간 운영일수는 정수여야 합니다.');
  result.notes=string(e.notes,2000,'경제성 가정');
  result.annualDepreciation=number(e.annualDepreciation??0,0,1e10,'연간 감가상각');
  result.depreciationSource=string(e.depreciationSource??'',250,'감가상각 근거');
  if(!Array.isArray(e.futureCosts??[])||(e.futureCosts??[]).length>100)fail('추가 지출은 최대 100개입니다.');
  const futureIds=new Set();result.futureCosts=(e.futureCosts??[]).map(r=>{
    if(!object(r)||typeof r.id!=='string'||!/^LCC-[A-Za-z0-9-]{1,40}$/.test(r.id)||futureIds.has(r.id)||!states.includes(r.status))fail('추가 지출 ID·상태를 확인하세요.');futureIds.add(r.id);
    const year=number(r.year,1,50,'추가 지출 연도');if(!Number.isInteger(year))fail('추가 지출 연도는 정수입니다.');
    return{id:r.id,year,name:string(r.name,120,'추가 지출명'),amount:number(r.amount,0,1e10,'추가 지출액'),source:string(r.source,250,'지출 근거'),status:r.status};
  });
  for(const [list,prefix,categories]of [['capex','CAP',capexCategories],['opex','OPX',opexCategories],['benefits','BEN',benefitCategories]]){
    if(!Array.isArray(e[list])||e[list].length>100)fail(`${list} 항목은 최대 100개입니다.`);
    const ids=new Set();result[list]=e[list].map(r=>{
      if(!object(r)||typeof r.id!=='string'||!new RegExp(`^${prefix}-[A-Za-z0-9-]{1,40}$`).test(r.id)||ids.has(r.id))fail('항목 ID를 확인하세요.');ids.add(r.id);
      if(!Object.hasOwn(categories,r.category)||!states.includes(r.status))fail('분류와 근거 상태를 확인하세요.');
      const row={id:r.id,category:r.category,name:string(r.name,120,'항목명'),source:string(r.source,250,'근거'),status:r.status};
      if(list==='capex'){
        if(typeof r.equipmentId!=='string'||(r.equipmentId!==''&&!/^EQ-[A-Za-z0-9-]{1,40}$/.test(r.equipmentId)))fail('연결 설비 ID를 확인하세요.');
        row.equipmentId=r.equipmentId;row.quantity=number(r.quantity,0,10000,'수량');row.unitCost=number(r.unitCost,0,1e8,'단가');
      }else if(list==='opex'){row.baseline=number(r.baseline,0,1e10,'기존 연간 OPEX');row.proposed=number(r.proposed,0,1e10,'도입 후 연간 OPEX');
        if(r.outcomeId!==undefined){if(typeof r.outcomeId!=='string'||!/^OBJ-[A-Za-z0-9-]{1,40}$/.test(r.outcomeId))fail('연결 정량 목표를 확인하세요.');row.outcomeId=r.outcomeId;row.outcomeSignature=string(r.outcomeSignature,8000,'정량 목표 입력 기준');}
      }
      else row.amount=number(r.amount,0,1e10,'추가 연간 편익');
      return row;
    });
  }
  return result;
}
export function newEconomicRow(list,id){if(list==='capex')return capexRow(id,'other','새 투자 항목');if(list==='opex')return opexRow(id,'other','새 운영비 항목');if(list==='futureCosts')return {id,year:1,name:'교체·전환·안정화 지출',amount:0,source:'',status:'assumed'};if(list==='benefits')return benefitRow(id,'other','새 편익 항목');throw Error('알 수 없는 경제성 항목');}

function recovery(flows,discounted){
  if(flows[0].net>=0)return null;
  let cumulative=flows[0].net;
  for(const row of flows.slice(1)){
    const factor=discounted?row.discountFactor:1,operating=(row.operating-row.extraCost)*factor,terminal=row.terminal*factor;
    if(operating>0&&cumulative+operating>=-1e-8)return row.year-1+Math.max(0,-cumulative/operating);
    cumulative+=operating;
    // Working-capital recovery and sale/decommissioning happen at year end.
    if(cumulative<0&&cumulative+terminal>=-1e-8)return row.year;
    cumulative+=terminal;
  }
  return null;
}
export function analyzeEconomics(input,equipment=[],warehouseAnalysis=null,hours=8,demand=0,outcomes=[]){
  const e=validateEconomics(input),missing=outcomeLinkProblems(e,outcomes);
  const capex=e.capex.map(row=>{const asset=row.equipmentId?equipment.find(a=>a.id===row.equipmentId):null;const quantity=row.equipmentId?(asset?.count??null):row.quantity;if(quantity===null)missing.push(`${row.id}: 연결 설비 ${row.equipmentId} 없음`);return {...row,quantity,subtotal:quantity===null?null:quantity*row.unitCost};});
  for(const r of e.futureCosts)if(r.year>e.years)missing.push(`${r.id}: 지출 연도 ${r.year}가 분석 기간을 초과`);
  const ready=!missing.length,capexKnown=capex.reduce((n,r)=>n+(r.subtotal??0),0),capexTotal=ready?capexKnown:null;
  const baselineOpex=e.opex.reduce((n,r)=>n+r.baseline,0),proposedOpex=e.opex.reduce((n,r)=>n+r.proposed,0),additionalBenefit=e.benefits.reduce((n,r)=>n+r.amount,0);
  const annualSavings=baselineOpex-proposedOpex,annualNet=annualSavings+additionalBenefit,initialOutlay=ready?capexTotal+e.workingCapital:null;
  const terminal=e.residualValue+e.workingCapital-e.decommissionCost,flows=[];let cumulative=-(initialOutlay??0),discountedCumulative=cumulative;
  if(ready){flows.push({year:0,operating:0,extraCost:0,terminal:0,investment:-initialOutlay,net:-initialOutlay,discountFactor:1,presentValue:-initialOutlay,cumulative,discountedCumulative});
    for(let year=1;year<=e.years;year++){const last=year===e.years?terminal:0,extraCost=e.futureCosts.filter(r=>r.year===year).reduce((n,r)=>n+r.amount,0),net=annualNet-extraCost+last,discountFactor=1/(1+e.discountRate/100)**year,presentValue=net*discountFactor;cumulative+=net;discountedCumulative+=presentValue;flows.push({year,operating:annualNet,extraCost,terminal:last,investment:0,net,discountFactor,presentValue,cumulative,discountedCumulative});}
  }
  const evidencePending=[...e.capex,...e.opex,...e.benefits,...e.futureCosts].filter(r=>r.status!=='confirmed'||!r.source.trim()||!r.name.trim()).length;
  const annualUnits=warehouseAnalysis?.valid?Math.floor(Math.min(warehouseAnalysis.capacity,demand)*hours)*e.operatingDays:0;
  return {ready,missing,evidencePending,annualAccountingCost:proposedOpex+e.annualDepreciation,capex,capexTotal,capexKnown,baselineOpex,proposedOpex,additionalBenefit,annualSavings,annualNet,initialOutlay,terminal,flows,npv:ready?discountedCumulative:null,totalNet:ready?cumulative:null,annualRoi:initialOutlay>0?annualNet/initialOutlay*100:null,periodRoi:initialOutlay>0?cumulative/initialOutlay*100:null,payback:ready?recovery(flows,false):null,discountedPayback:ready?recovery(flows,true):null,annualUnits,unitOpex:annualUnits>0?proposedOpex*10000/annualUnits:null};
}

export function economicsMarkdown(input,equipment,warehouseAnalysis,hours,demand,outcomes=[]){
  const e=validateEconomics(input),a=analyzeEconomics(e,equipment,warehouseAnalysis,hours,demand,outcomes),f=n=>n===null?'산정 불가':n.toFixed(2),clean=s=>String(s).replace(/[\r\n|]+/g,' '),status={open:'미확정',assumed:'가정',confirmed:'확정'};
  return ['## 5. 경제성 분석 (세전 · 무차입 · 만원)',`분석 ${e.years}년 / 연말 현금흐름 / 할인율 ${e.discountRate}% / 연간 운영 ${e.operatingDays}일`,`초기 CAPEX ${f(a.capexTotal)} + 운전자본 ${f(e.workingCapital)} = 초기 투자 ${f(a.initialOutlay)}`,`기존 연간 OPEX ${f(a.baselineOpex)} - 도입 후 OPEX ${f(a.proposedOpex)} + 추가 편익 ${f(a.additionalBenefit)} = 연간 순편익 ${f(a.annualNet)}`,`연간 단순 ROI ${f(a.annualRoi)}% / ${e.years}년 누적 ROI ${f(a.periodRoi)}% / NPV ${f(a.npv)}`,`단순 회수 ${a.payback===null?'기간 내 회수 없음/산정 불가':f(a.payback)+'년'} / 할인 회수 ${a.discountedPayback===null?'기간 내 회수 없음/산정 불가':f(a.discountedPayback)+'년'}`,`말기: 잔존가치 ${e.residualValue} + 운전자본 회수 ${e.workingCapital} - 철거비 ${e.decommissionCost}`,`개략 연간 처리량 ${a.annualUnits} / 도입 후 처리당 OPEX ${f(a.unitOpex)}원 (독립 CAPA 가정)`,`가정·근거 추가 확인 ${a.evidencePending}항목`,...a.missing.map(m=>'연결 확인 필요: '+m),`가정: ${clean(e.notes)}`,'','### CAPEX','| ID | 분류 | 항목 | 연결 설비 | 수량 | 단가 만원 | 합계 만원 | 상태 | 근거 |','|---|---|---|---|---|---|---|---|---|',...a.capex.map(r=>`| ${r.id} | ${capexCategories[r.category]} | ${clean(r.name)} | ${r.equipmentId||'직접 입력'} | ${r.quantity??'연결 확인'} | ${r.unitCost} | ${f(r.subtotal)} | ${status[r.status]} | ${clean(r.source)} |`),'','### 연간 OPEX','| ID | 분류 | 항목 | 기존 만원/년 | 도입 후 만원/년 | 상태 | 근거 |','|---|---|---|---|---|---|---|',...e.opex.map(r=>`| ${r.id} | ${opexCategories[r.category]} | ${clean(r.name)} | ${r.baseline} | ${r.proposed} | ${r.outcomeId||'직접 입력'} / ${status[r.status]} | ${clean(r.source)} |`),'','### 추가 연간 편익','| ID | 분류 | 항목 | 만원/년 | 상태 | 근거 |','|---|---|---|---|---|---|',...e.benefits.map(r=>`| ${r.id} | ${benefitCategories[r.category]} | ${clean(r.name)} | ${r.amount} | ${status[r.status]} | ${clean(r.source)} |`),`회계 참고: 연간 감가상각 ${e.annualDepreciation}만원 / 근거 ${clean(e.depreciationSource)}. 현금 OPEX·NPV에는 차감하지 않음.`,...e.futureCosts.map(r=>`추가 지출 ${r.id}: ${r.year}년 ${clean(r.name)} ${r.amount}만원 / ${status[r.status]} / ${clean(r.source)}`),'','### 현금흐름','| 연도 | 영업 순편익 | 말기 회수·지출 | 초기 투자 | 순현금흐름 | 현재가치 | 누적 현금흐름 | 할인 누적 | 추가 지출 |','|---|---|---|---|---|---|---|---|---|',...a.flows.map(r=>`| ${r.year} | ${f(r.operating)} | ${f(r.terminal)} | ${f(r.investment)} | ${f(r.net)} | ${f(r.presentValue)} | ${f(r.cumulative)} | ${f(r.discountedCumulative)} | ${f(r.extraCost)} |`),'','연간 단순 ROI = 연간 순편익 / 초기 투자. 기간 ROI = 분석기간 총 순현금흐름(초기 투자 포함) / 초기 투자. NPV = CF0 + Σ CFt/(1+r)^t.','회수기간은 최초 회수 시점입니다. 영업 순편익에서 해당 연도 추가 지출을 뺀 금액의 연중 균등 발생을 근사하며 말기 회수는 마지막 연말에만 반영합니다. 이후 말기 지출로 누적 금액이 다시 음수가 될 수 있습니다.','세금·VAT·감가상각 세금효과·차입·물가상승은 미반영하며 경상 연간액은 일정합니다. 추가 지출은 지정 연도에 반영합니다. 추가 편익은 매출 대신 공헌이익으로 입력하고 OPEX 절감과 중복 반영하지 않습니다.','설비 가격과 추가 수익은 CAPA에서 추정하지 않습니다. 연결 설비는 대표 모델의 독립 대수만 연동하므로 견적의 범위를 확인하세요.',''].join('\n');
}
