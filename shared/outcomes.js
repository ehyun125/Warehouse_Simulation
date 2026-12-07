// Explicit operational definitions. Text suggests a metric, never a number.
export const outcomeKinds={
  labor:{label:'인력 부담 감소',metric:'건당 작업시간',metricUnit:'분/건',scale:'연간 동일 작업 건수',scaleUnit:'건/년',effectUnit:'시간/년',direction:-1,mode:'minutes',category:'labor',cost:'시간당 실제 인건비 원/h',formula:'(현재 분/건 − 목표 분/건) × 연간 작업 건수 ÷ 60',limit:'절감 시간은 감원 인원과 다릅니다. 재배치·예외·보충·정비 업무를 포함해 현금 실현 비율을 확인합니다.',keywords:['인력','인건비','노동','인원','부담']},
  capacity:{label:'처리 생산성 향상',metric:'시간당 처리량',metricUnit:'단위/h',scale:'동일 조건의 연간 처리 물량',scaleUnit:'단위/년',effectUnit:'시간/년',direction:1,mode:'inverse',formula:'연간 처리 물량 × (1/현재 처리량 − 1/목표 처리량)',limit:'처리량 증가는 추가 매출을 뜻하지 않습니다. 공유 자원·대기·교통을 포함한 시스템 성능은 별도 검증합니다.',keywords:['생산성','처리량','처리능력','capa','물동량']},
  quality:{label:'출고 정확도 향상',metric:'오류 발생률',metricUnit:'%',scale:'연간 검사·출고 기회 수',scaleUnit:'건/년',effectUnit:'오류 건/년',direction:-1,mode:'rate',category:'other',cost:'오류 1건당 실제 손실 원/건',formula:'(현재 오류율 − 목표 오류율) ÷ 100 × 연간 기회 수',limit:'오류의 정의와 분모를 고정합니다. 재작업 인건비·배상·파손 비용을 다른 OPEX나 편익과 중복 반영하지 않습니다.',keywords:['정확','오류','오출고','파손','불량','품질']},
  service:{label:'납기 준수 향상',metric:'정시 완료율',metricUnit:'%',scale:'연간 마감 대상 주문 수',scaleUnit:'주문/년',effectUnit:'추가 정시 주문/년',direction:1,mode:'rate',formula:'(목표 정시 완료율 − 현재 정시 완료율) ÷ 100 × 연간 주문 수',limit:'마감과 완료 이벤트를 정의합니다. 서비스율 개선을 매출·위약금 절감으로 자동 환산하지 않습니다.',keywords:['납기','정시','마감','서비스','지연']},
  space:{label:'공간 효율 향상',metric:'유효 면적당 보관량',metricUnit:'단위/㎡',scale:'동일 조건의 필요 보관 수량',scaleUnit:'단위',effectUnit:'㎡',direction:1,mode:'inverse',category:'space',cost:'실제 회피 가능한 임차비 원/㎡·년',formula:'필요 보관 수량 × (1/현재 보관 밀도 − 1/목표 보관 밀도)',limit:'통로·소방·정비 공간을 같은 면적 기준으로 비교합니다. 여유 면적이 생겨도 실제 임차비 감소가 없으면 현금 실현 비율은 0%입니다.',keywords:['공간','면적','보관','밀도','임차']},
  flexibility:{label:'전환 유연성 향상',metric:'1회 전환 소요시간',metricUnit:'분/회',scale:'연간 상품·레이아웃 전환 횟수',scaleUnit:'회/년',effectUnit:'시간/년',direction:-1,mode:'minutes',formula:'(현재 전환시간 − 목표 전환시간) × 연간 전환 횟수 ÷ 60',limit:'전환 시작·종료와 안정화 범위를 고정합니다. 가동시간·인건비 절감과 별도 합산하지 않습니다.',keywords:['유연','전환','다품종','변경']},
  safety:{label:'위험 작업 노출 감소',metric:'건당 위험 작업 노출시간',metricUnit:'분/건',scale:'연간 해당 작업 건수',scaleUnit:'건/년',effectUnit:'시간/년',direction:-1,mode:'minutes',formula:'(현재 노출시간 − 목표 노출시간) × 연간 작업 건수 ÷ 60',limit:'노출시간 감소 지표입니다. 사고 확률·사고 건수 감소나 안전 인증을 추정하지 않으며 금액으로 자동 환산하지 않습니다.',keywords:['안전','위험','사고','중량물','노출']}
};
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function newOutcome(kind,id,unit='box'){
  if(!Object.hasOwn(outcomeKinds,kind))throw Error('평가 지표를 선택하세요.');
  return{id,kind,unit,name:outcomeKinds[kind].label,requirementId:'',baseline:null,target:null,observed:null,scale:null,unitCost:null,cashRate:null,comparable:false,costExclusive:false,scope:'',baselinePeriod:'',observedPeriod:'',baselineSource:'',targetSource:'',observedSource:'',costSource:'',owner:''};
}
export function validateOutcomes(value=[]){
  const fail=m=>{throw Error('정량 효과: '+m);};
  if(!Array.isArray(value)||value.length>30)fail('목표는 최대 30개입니다.');
  const ids=new Set();return value.map(r=>{
    if(!object(r)||typeof r.id!=='string'||!/^OBJ-[A-Za-z0-9-]{1,40}$/.test(r.id)||ids.has(r.id)||!Object.hasOwn(outcomeKinds,r.kind))fail('목표 ID·지표를 확인하세요.');ids.add(r.id);
    if(!['box','plt','tote'].includes(r.unit)||typeof r.comparable!=='boolean'||typeof r.costExclusive!=='boolean')fail('단위·비교 조건을 확인하세요.');
    const out={id:r.id,kind:r.kind,unit:r.unit,comparable:r.comparable,costExclusive:r.costExclusive},spec=outcomeKinds[r.kind];
    for(const k of ['baseline','target','observed','scale','unitCost','cashRate']){
      const v=r[k],max=['baseline','target','observed'].includes(k)&&spec.mode==='rate'?100:k==='cashRate'?100:1e9;
      if(v!==null&&(!Number.isFinite(v)||v<0||v>max||(['baseline','target','observed'].includes(k)&&spec.mode==='inverse'&&v===0)))fail(`${k}: 비율은 0~100, 처리량·밀도는 양수, 다른 수치는 0~10억 또는 빈칸입니다.`);
      out[k]=v;
    }
    for(const[k,max]of [['name',120],['requirementId',50],['scope',1000],['baselinePeriod',200],['observedPeriod',200],['baselineSource',500],['targetSource',500],['observedSource',500],['costSource',500],['owner',80]]){
      if(typeof r[k]!=='string'||r[k].length>max)fail('설명·근거 길이를 확인하세요.');out[k]=r[k];
    }
    if(out.requirementId&&!/^URS-[A-Za-z0-9-]{1,40}$/.test(out.requirementId))fail('관련 요구 ID를 확인하세요.');return out;
  });
}
export function suggestOutcomes(text){const s=String(text).toLowerCase();return Object.entries(outcomeKinds).flatMap(([kind,spec])=>{const matches=spec.keywords.filter(k=>s.includes(k));return matches.length?[{kind,matches}]:[];});}
export function analyzeOutcome(input){
  const r=validateOutcomes([input])[0],spec=outcomeKinds[r.kind],missing=[];
  for(const[k,label]of [['baseline','현재값'],['target','목표값'],['scale',spec.scale]])if(r[k]===null)missing.push(label);
  if(!r.comparable)missing.push('동일 비교 조건 확인');
  const ready=!missing.length,delta=r.baseline===null||r.target===null?null:(r.target-r.baseline)*spec.direction;
  const effect=v=>spec.mode==='inverse'?r.scale*(1/r.baseline-1/v):spec.mode==='rate'?r.scale*(v-r.baseline)*spec.direction/100:r.scale*(r.baseline-v)/60;
  const evidenceMissing=[['scope','작업·분모·통제 조건'],['baselinePeriod','기준 관측 기간'],['baselineSource','현재값 근거'],['targetSource','목표 가정 근거'],['owner','평가 담당']].filter(([k])=>!r[k].trim()).map(([,label])=>label);
  const monetary=Boolean(spec.category),moneyMissing=[...missing,...evidenceMissing];
  if(monetary){if(r.unitCost===null)moneyMissing.push('단가');if(r.cashRate===null)moneyMissing.push('현금 실현 비율');if(!r.costSource.trim())moneyMissing.push('단가·실현 비율 근거');if(!r.costExclusive)moneyMissing.push('기존 비용·편익과 중복 확인');}
  const cashReady=monetary&&!moneyMissing.length;
  let costs=null;
  if(cashReady){const cost=v=>(spec.mode==='inverse'?r.scale/v:spec.mode==='rate'?r.scale*v/100:r.scale*v/60)*r.unitCost/10000,baseline=cost(r.baseline),fullTarget=cost(r.target),proposed=baseline+(fullTarget-baseline)*r.cashRate/100;
    costs={baseline,proposed,saving:baseline-proposed};
    if(Math.max(baseline,proposed)>1e10){costs=null;moneyMissing.push('경제성 입력 상한 초과');}
  }
  const actualReady=ready&&r.observed!==null&&Boolean(r.scope.trim()&&r.baselinePeriod.trim()&&r.observedPeriod.trim()&&r.baselineSource.trim()&&r.observedSource.trim());
  return {ready,missing,evidenceMissing,delta,relative:delta===null||r.baseline===0?null:delta/r.baseline*100,effect:ready?effect(r.target):null,effectUnit:spec.effectUnit,costs,moneyMissing,actual:actualReady?{effect:effect(r.observed),met:spec.direction*(r.observed-r.target)>=-1e-9,attainment:r.target===r.baseline?null:(r.observed-r.baseline)/(r.target-r.baseline)*100}:null};
}
export function outcomeCostSignature(row){
  const r=validateOutcomes([row])[0],{observed,observedSource,observedPeriod,...plan}=r;
  return JSON.stringify(plan);
}
export function outcomeLinkProblems(economics,outcomes=[]){
  const counts=new Map();for(const row of economics.opex)if(row.outcomeId)counts.set(row.outcomeId,(counts.get(row.outcomeId)||0)+1);
  return economics.opex.flatMap(row=>{
    if(!row.outcomeId)return[];const objective=outcomes.find(r=>r.id===row.outcomeId);if(!objective)return[`${row.id}: 정량 목표 ${row.outcomeId} 없음`];
    const a=analyzeOutcome(objective);if(counts.get(row.outcomeId)>1)return[`${row.id}: 목표 ${row.outcomeId} 비용 중복 연결`];
    if(!a.costs||row.outcomeSignature!==outcomeCostSignature(objective)||Math.abs(row.baseline-a.costs.baseline)>1e-6||Math.abs(row.proposed-a.costs.proposed)>1e-6)return[`${row.id}: 목표 ${row.outcomeId} 변경·근거 누락, 01에서 경제성 재연결 필요`];return[];
  });
}
export function connectOutcomeCost(config,id,targetId=''){
  const rows=config.si.consulting.outcomes,r=rows.find(r=>r.id===id);if(!r)throw Error('정량 목표가 없습니다.');const a=analyzeOutcome(r);if(!a.costs)throw Error('경제성 연결 조건: '+a.moneyMissing.join(' · '));
  const e=config.si.economics,linked=e.opex.find(row=>row.outcomeId===id);let row=linked||e.opex.find(row=>row.id===targetId);
  if(targetId&&!row)throw Error('연결할 OPEX 행이 없습니다.');if(row?.outcomeId&&row.outcomeId!==id)throw Error('다른 정량 목표가 연결된 비용입니다.');
  if(!row){if(e.opex.length>=100)throw Error('OPEX는 최대 100개입니다.');let i=1;while(e.opex.some(row=>row.id==='OPX-'+String(i).padStart(3,'0')))i++;row={id:'OPX-'+String(i).padStart(3,'0')};e.opex.push(row);}
  Object.assign(row,{category:outcomeKinds[r.kind].category,name:(r.id+' · '+r.name).slice(0,120),baseline:a.costs.baseline,proposed:a.costs.proposed,status:'assumed',source:(r.id+' 기대효과 / '+r.baselineSource+' / '+r.targetSource+' / '+r.costSource).slice(0,250),outcomeId:id,outcomeSignature:outcomeCostSignature(r)});return row.id;
}
export function outcomesMarkdown(config){
  const clean=s=>String(s).replace(/[\r\n|]+/g,' '),f=n=>n===null?'미정':Number(n.toFixed(4));
  return ['## 정성 목표와 정량 효과',...config.si.consulting.outcomes.flatMap(r=>{const a=analyzeOutcome(r),k=outcomeKinds[r.kind];return [`### ${r.id} ${clean(r.name)}`,`관련 요구 ${clean(r.requirementId)||'미연결'} / 측정 지표 ${k.metric} (${k.metricUnit}) / 취급 단위 ${r.unit}`,`현재 ${f(r.baseline)} → 목표 ${f(r.target)} / 기준 규모 ${f(r.scale)} ${k.scaleUnit} / 동일 조건 확인 ${r.comparable}`,`예상 효과 ${f(a.effect)} ${a.effectUnit} / 개선 차이 ${f(a.delta)}${k.mode==='rate'?'%p':''} / 상대 개선 ${f(a.relative)}%`,`산식: ${k.formula}`,`현금 단가 ${f(r.unitCost)}원 / 실현 비율 ${f(r.cashRate)}% / 중복 확인 ${r.costExclusive} / 연간 현금 효과 ${f(a.costs?.saving??null)}만원`,`실적 ${f(r.observed)} / ${a.actual?'사용자 실적 입력 기준 '+(a.actual.met?'목표 충족':'목표 미달')+' / 효과 '+f(a.actual.effect)+' / 지표 개선 목표 달성률 '+f(a.actual.attainment)+'%':'실적·동일 기준·기간·근거 추가 필요'}`,`비교 범위 ${clean(r.scope)} / 기준 기간 ${clean(r.baselinePeriod)} / 실측 기간 ${clean(r.observedPeriod)} / 담당 ${clean(r.owner)}`,`현재값 근거 ${clean(r.baselineSource)} / 목표 근거 ${clean(r.targetSource)} / 실측 근거 ${clean(r.observedSource)} / 비용 근거 ${clean(r.costSource)}`,`추가 확인: ${[...a.missing,...a.evidenceMissing].join(', ')||'수치·근거 입력 있음 (외부 검증 아님)'}`,k.limit,''];}),'숫자가 없는 문장은 지표 후보를 찾는 데만 사용합니다. 전후 비교는 동일 물량·SKU·운영 범위라는 사용자 확인에 의존합니다. 자동 인과 검정·통계적 유의성·실설비 시험은 수행하지 않습니다. 기대효과는 OPEX에 명시적으로 연결하며, 같은 효과를 추가 편익에 재합산하지 않습니다. 근거 APP-03·PROP-01.',''].join('\n');
}
