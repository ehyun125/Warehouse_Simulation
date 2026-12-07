import {validateEconomics,economicsMarkdown} from './economics.js';
import {validateConsulting,consultingMarkdown} from './consulting.js';
import {analyzeOutcome} from './outcomes.js';
import {evidenceMarkdown} from './evidence.js';
// SI worksheets extend the warehouse file without changing its existing schema.
export const conditionStates={open:'미확정',assumed:'가정',confirmed:'확정'};
export const equipmentRoles={transport:'이송',inbound:'입고',storage:'보관',outbound:'출고',handling:'핸들링'};
export const defaultProfile=()=>({role:'transport',vendor:'',reference:'',owner:'',status:'assumed',notes:'',requirementId:''});
export function defaultSIProject(){return {schema:'ehyun.si.v1',sheet:1,project:{name:'새 창고 SI 프로젝트',site:'',owner:'',revision:'R01',objective:'',scope:'warehouse'},margin:15,storageTarget:0,requirements:[],profiles:{},reviews:[]};}
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function validateSIProject(value,equipment){
  const s=value===undefined?defaultSIProject():value;
  const fail=message=>{throw Error('SI 시트: '+message);};
  const str=(v,max,label)=>{if(typeof v!=='string'||v.length>max)fail(`${label}은 ${max}자 이하의 문자여야 합니다.`);return v;};
  if(!object(s)||s.schema!=='ehyun.si.v1'||!object(s.project))fail('프로젝트 형식을 확인하세요.');
  if(!Number.isInteger(s.sheet)||s.sheet<1||s.sheet>8)fail('시트 번호를 확인하세요.');
  if(!Number.isFinite(s.margin)||s.margin<0||s.margin>100)fail('설계 여유율은 0~100%입니다.');
  if(!Number.isInteger(s.storageTarget)||s.storageTarget<0||s.storageTarget>10000000)fail('필요 보관량은 0~10000000 정수입니다.');
  if(!['warehouse','factory'].includes(s.project.scope))fail('사업 범위를 확인하세요.');
  const project={scope:s.project.scope};
  for(const [key,max] of [['name',100],['site',120],['owner',80],['revision',40],['objective',1500]])project[key]=str(s.project[key],max,key);
  if(!Array.isArray(s.requirements)||s.requirements.length>100)fail('요구사항은 최대 100개입니다.');
  const ids=new Set();
  const requirements=s.requirements.map(r=>{
    if(!object(r)||!/^URS-[A-Za-z0-9-]{1,40}$/.test(r.id)||ids.has(r.id))fail('요구사항 ID를 확인하세요.');ids.add(r.id);
    if(!Object.hasOwn(conditionStates,r.status)||!['operation','building','product','control','acceptance'].includes(r.category))fail('요구사항 분류와 상태를 확인하세요.');
    return {id:r.id,category:r.category,status:r.status,text:str(r.text,1000,'요구내용'),source:str(r.source,200,'근거'),owner:str(r.owner,80,'확인 담당')};
  });
  if(!object(s.profiles))fail('설비 특성 형식을 확인하세요.');
  const profiles={};
  for(const e of equipment){const p=Object.hasOwn(s.profiles,e.id)?s.profiles[e.id]:defaultProfile();
    if(!object(p)||!Object.hasOwn(conditionStates,p.status)||!Object.hasOwn(equipmentRoles,p.role))fail('설비 역할과 사양 상태를 확인하세요.');
    const requirementId=p.requirementId??'';if(requirementId!==''&&!ids.has(requirementId))fail('설비의 관련 요구사항이 존재하지 않습니다.');
    profiles[e.id]={role:p.role,status:p.status,vendor:str(p.vendor,120,'제조사'),reference:str(p.reference,200,'사양 근거'),owner:str(p.owner,80,'설비 담당'),notes:str(p.notes,1000,'특성 및 제약'),requirementId};
  }
  if(!Array.isArray(s.reviews)||s.reviews.length>20)fail('검토 기록은 최대 20개입니다.');
  const reviews=s.reviews.map(r=>{if(!object(r)||!/^RUN-[A-Za-z0-9-]{1,50}$/.test(r.id)||!Number.isFinite(Date.parse(r.at))||!/^si-[a-f0-9]{8}$/.test(r.fingerprint)||!Number.isInteger(r.warnings)||r.warnings<0||r.warnings>1000)fail('검토 기록 형식을 확인하세요.');return{id:r.id,at:r.at,fingerprint:r.fingerprint,warnings:r.warnings};});
  return {schema:s.schema,sheet:s.sheet,project,margin:s.margin,storageTarget:s.storageTarget,requirements,profiles,reviews,economics:validateEconomics(s.economics),consulting:validateConsulting(s.consulting)};
}
// Geometry and business inputs determine review currency. View/tab and previous
// review records do not. Imported mesh contents are excluded: this review uses
// the already measured envelope, not triangle-level geometry.
export function reviewFingerprint(config){
  const si=validateSIProject(config.si,config.equipment),{sheet,reviews,...business}=si;
  const {alternatives,...consulting}=si.consulting;business.consulting=consulting;
  const model={unit:config.unit,hours:config.hours,demand:config.demand,products:config.products,selectedProducts:config.selectedProducts,building:config.building,floorPlan:config.floorPlan?{...config.floorPlan,image:undefined}:null,equipment:config.equipment.map(({model,...e})=>({...e,model:model?{name:model.name,format:model.format}:null})),si:business};
  const stable=v=>Array.isArray(v)?v.map(stable):object(v)?Object.fromEntries(Object.keys(v).sort().filter(k=>v[k]!==undefined).map(k=>[k,stable(v[k])])):v;
  const text=JSON.stringify(stable(model));let hash=2166136261;for(let i=0;i<text.length;i++){hash^=text.charCodeAt(i);hash=Math.imul(hash,16777619);}return 'si-'+(hash>>>0).toString(16).padStart(8,'0');
}
export function assessSIProject(config,analysis){
  const si=validateSIProject(config.si,config.equipment),target=config.demand*(1+si.margin/100),rows=analysis.equipment.filter(e=>!e.layoutOnly);
  const unresolved=si.requirements.filter(r=>r.status!=='confirmed'||!r.text.trim()||!r.source.trim()||!r.owner.trim());
  const specUnresolved=config.equipment.filter(e=>{const p=si.profiles[e.id];return p.status!=='confirmed'||!p.reference.trim()||!p.owner.trim();});
  const storage=rows.reduce((n,r)=>n+(r.compatible?(r.storage??0):0),0);
  const checks=[
    {id:'CHK-01',label:'프로젝트 정의',state:si.project.name.trim()&&si.project.owner.trim()&&si.project.objective.trim()?'ok':'todo',detail:'프로젝트명 · 담당 · 검토 목적 입력'},
    {id:'CHK-02',label:'요구조건 근거',state:si.requirements.length&&!unresolved.length?'ok':'todo',detail:si.requirements.length?`${si.requirements.length}건 중 추가 확인 ${unresolved.length}건`:'고객 요구사항과 근거를 등록하세요.'},
    {id:'CHK-03',label:'설비 사양 근거',state:config.equipment.length&&!specUnresolved.length?'ok':'todo',detail:config.equipment.length?`사양 근거·담당·확정 상태 추가 확인 ${specUnresolved.length}건`:'프로젝트 설비를 추가하세요.'},
    {id:'CHK-04',label:'상품 규격 적합',state:!rows.length?'todo':analysis.valid?'ok':'fail',detail:rows.length?`${analysis.product.name} · 부적합 ${rows.filter(e=>!e.compatible).length}개 설비`:'CAPA 대상 설비를 추가하세요.'},
    {id:'CHK-05',label:'설계 CAPA',state:!rows.length?'todo':analysis.capacity>=target?'ok':'fail',detail:`여유 포함 목표 ${target.toFixed(1)} ${config.unit.toUpperCase()}/h · 독립 설비 최솟값 ${analysis.capacity.toFixed(1)}/h`},
    {id:'CHK-06',label:'보관량 1차 검토',state:si.storageTarget===0?'todo':storage>=si.storageTarget?'ok':'fail',detail:`요구 ${si.storageTarget} ${config.unit.toUpperCase()} · 적합 설비 명목 셀 합계 ${storage} (중복 랙·제외 셀 미반영)`},
    {id:'CHK-07',label:'건축 외곽 간섭',state:!config.building?.enabled||!config.equipment.length?'todo':analysis.interference.issues.length?'fail':'ok',detail:config.building?.enabled?`회전 외곽 기준 경고 ${analysis.interference.issues.length}건`:'건축 검사가 꺼져 있습니다.'},
    {id:'CHK-08',label:'도면 축척',state:config.floorPlan?.calibrated?'ok':'todo',detail:config.floorPlan?`${config.floorPlan.name??'도면'} · ${config.floorPlan.calibrated?'축척 확인 표시 있음':'축척 보정 필요'}`:'도면 미등록 · 건축 조건만으로 검토 중'},
    {id:'CHK-10',label:'목적·기대효과 정량화',state:si.consulting.outcomes.length&&si.consulting.outcomes.every(r=>{const a=analyzeOutcome(r);return a.ready&&!a.evidenceMissing.length&&(!r.requirementId||si.requirements.some(q=>q.id===r.requirementId));})?'ok':'todo',detail:`${si.consulting.outcomes.length}개 측정 목표 · 수치·동일 기준·가정 근거 확인 (효과 달성 판정 아님)`},
    {id:'CHK-09',label:'운영·제어 검증',state:'manual',detail:'공유 자원·시간대별 재고·FIFO·실제 포트 연결·PLC 인수인계·FAT/SAT는 별도 검증 필요'}
  ];
  return {target,storage,checks,unresolved,specUnresolved,warnings:checks.filter(c=>c.state!=='ok').length,fingerprint:reviewFingerprint(config),suggestions:analysis.equipment.map(r=>{const e=config.equipment.find(e=>e.id===r.id);return{id:r.id,count:r.layoutOnly||!r.compatible||r.nominal<=0?null:Math.ceil(target/(r.nominal*e.efficiency/100))};})};
}
export function siReviewMarkdown(config,analysis,at=new Date().toISOString()){
  const si=validateSIProject(config.si,config.equipment),a=assessSIProject(config,analysis),clean=s=>String(s).replace(/[\r\n]+/g,' ').replace(/\|/g,'/'),states={ok:'1차 조건 충족',todo:'추가 확인',fail:'미충족',manual:'별도 검증'};
  return [`# ${clean(si.project.name)} — SI 설계 검토`,`검토 시각: ${at}`,`리비전: ${clean(si.project.revision)} / 입력 지문: ${a.fingerprint}`,`담당: ${clean(si.project.owner)} / 현장: ${clean(si.project.site)}`,`목적: ${clean(si.project.objective)}`,`범위: ${si.project.scope==='factory'?'팩토리 연계 (생산공정 검증 별도)':'창고 물류'}`,'','## 1. 요구조건',`상품: ${clean(analysis.product.name)} / ${config.unit.toUpperCase()} / ${analysis.product.length}×${analysis.product.width}×${analysis.product.height} mm / 총중량 ${analysis.product.weight} kg`,`피크 요구량: ${config.demand}/h / 운영 ${config.hours}h / 설계 여유 ${si.margin}% / 목표 ${a.target.toFixed(1)}/h`,`필요 보관량: ${si.storageTarget} ${config.unit.toUpperCase()} (0은 미정)`,'','| ID | 분류 | 요구내용 | 상태 | 근거 | 담당 |','|---|---|---|---|---|---|',...si.requirements.map(r=>`| ${r.id} | ${r.category} | ${clean(r.text)} | ${conditionStates[r.status]} | ${clean(r.source)} | ${clean(r.owner)} |`),'','## 2. 설비 사양과 CAPA','| ID | 설비 | 규격 m (L/W/H) | 대수 | 유효 CAPA /h | 사양 상태 | 관련 요구 | 사양 근거 | 담당 | 특성·제약 |','|---|---|---|---|---|---|---|---|---|---|',...analysis.equipment.map(r=>{const e=config.equipment.find(e=>e.id===r.id),p=si.profiles[r.id];return `| ${r.id} | ${clean(r.name)} | ${e.length}/${e.width}/${e.height} | ${e.count} | ${r.layoutOnly?'배치 전용':r.effective.toFixed(1)} | ${conditionStates[p.status]} | ${p.requirementId||'미연결'} | ${clean(p.reference)} | ${clean(p.owner)} | ${clean(p.notes)} |`;}),'','## 3. 시나리오 검토','| 검토 ID | 항목 | 상태 | 근거 |','|---|---|---|---|',...a.checks.map(c=>`| ${c.id} | ${c.label} | ${states[c.state]} | ${clean(c.detail)} |`),'','## 4. 범위와 후속 검증','현재 검토는 선택 상품 1종의 독립 설비 CAPA와 정적 외곽 간섭을 기준으로 합니다. 설비 목록은 개념 직렬 경로이며 실제 입출구 연결을 보증하지 않습니다.','대수 제안은 독립 병렬 가정의 계산값입니다. 공유 리프트, 교통, 버퍼, 제외 셀 및 실제 제어는 반영하지 않습니다. 명목 셀 합계가 실제 운용 보관량을 의미하지 않습니다.','가정·미확정 항목과 근거를 고객 및 공급사와 확인하고, 별도 동적 모델과 FAT/SAT 시험으로 검증하세요.','',consultingMarkdown({...config,si}),'',economicsMarkdown(si.economics,config.equipment,analysis,config.hours,config.demand,si.consulting.outcomes),evidenceMarkdown()].join('\n');
}
