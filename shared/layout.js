export const defaultBuilding=()=>({enabled:true,width:60,depth:40,clearHeight:12,spacingX:12,spacingZ:10,columnWidth:.5,columnDepth:.5,beamDepth:.6,clearance:0,showBeams:false});
const finite=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
export function validateLayout(config){
  const b=config.building??defaultBuilding();
  for(const [k,a,z]of [['width',2,300],['depth',2,300],['clearHeight',1,40],['spacingX',1,100],['spacingZ',1,100],['columnWidth',.1,3],['columnDepth',.1,3],['beamDepth',.1,3],['clearance',0,3]])if(!finite(b[k],a,z))throw Error(`건축 ${k}: ${a}~${z} 범위를 확인하세요.`);
  if(typeof b.enabled!=='boolean'||typeof b.showBeams!=='boolean')throw Error('건축 표시 설정을 확인하세요.');
  if((Math.ceil(b.width/b.spacingX)+1)*(Math.ceil(b.depth/b.spacingZ)+1)>625)throw Error('기둥 수는 625개 이하로 설정하세요.');
  const p=config.floorPlan;
  if(p){for(const [k,a,z]of [['width',.1,500],['aspect',.05,20],['x',-300,300],['z',-300,300],['rotation',-360,360],['opacity',0,1]])if(!finite(p[k],a,z))throw Error(`도면 ${k} 설정을 확인하세요.`);if(p.image&&(!/^data:image\/(png|jpeg|webp);base64,/.test(p.image)||p.image.length>8000000))throw Error('도면 이미지 형식 또는 크기를 확인하세요.');if(p.labels&&(!Array.isArray(p.labels)||p.labels.length>50||p.labels.some(s=>typeof s!=='string'||s.length>64)))throw Error('도면 치수 문자 형식을 확인하세요.');if(p.name&&(typeof p.name!=='string'||p.name.length>200))throw Error('도면 파일명은 200자 이하여야 합니다.');}
  return structuredClone(b);
}
export function columnPositions(b){const axis=(length,spacing)=>{const a=[];for(let t=0;t<length-1e-6;t+=spacing)a.push(-length/2+t);a.push(length/2);return a;};return axis(b.width,b.spacingX).flatMap((x,i)=>axis(b.depth,b.spacingZ).map((z,j)=>({id:`C${i+1}-${j+1}`,x,z})));}
// Yaw-oriented rectangles with a vertical interval, not triangle/solid collision.
export function envelope(e){
  let length=e.length,width=e.width,height=e.height,ox=0;
  if(e.type==='curve'){const theta=e.angle*Math.PI/360,min=(e.radius-e.width/2)*Math.cos(theta)-e.radius,max=e.width/2;length=max-min;width=2*(e.radius+e.width/2)*Math.sin(theta);ox=(max+min)/2;}
  if(['incline','decline'].includes(e.type))height+=e.rise;
  if(['roller','belt','incline','decline','curve'].includes(e.type))height+=.12;
  if(e.type.endsWith('lift')){length+=.2;width+=.4;height+=.5;}
  if(['palletizer','depalletizer'].includes(e.type)){const reach=e.reach+.3;length=Math.max(length,2*reach);width=Math.max(width,2*reach);height=Math.max(height,e.height*.55+1);}
  if(e.type==='agf'){ox=e.length*.175;length=e.length*1.35;}
  if(e.type==='rgv')length=Math.max(length,Math.min(e.route,60));
  const angle=e.rotation*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
  return{id:e.id,x:e.x+c*ox,z:e.z-s*ox,y:e.y??0,top:(e.y??0)+height,hx:length/2,hz:width/2,angle};
}
export function corners(r){const c=Math.cos(r.angle),s=Math.sin(r.angle);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>({x:r.x+c*a*r.hx+s*b*r.hz,z:r.z-s*a*r.hx+c*b*r.hz}));}
export function rectanglesOverlap(a,b,clearance=0){
  const ca=corners(a),cb=corners(b);for(const angle of [a.angle,b.angle])for(const v of [[Math.cos(angle),-Math.sin(angle)],[Math.sin(angle),Math.cos(angle)]]){const pa=ca.map(p=>p.x*v[0]+p.z*v[1]),pb=cb.map(p=>p.x*v[0]+p.z*v[1]);if(Math.max(...pa)+clearance<=Math.min(...pb)+1e-7||Math.max(...pb)+clearance<=Math.min(...pa)+1e-7)return false;}return true;
}
export function checkInterference(config){
  const b=config.building??defaultBuilding(),shapes=config.equipment.map(envelope),issues=[];
  const add=(type,ids,message)=>issues.push({type,ids,message});
  for(let i=0;i<shapes.length;i++){const a=shapes[i];
    if(b.enabled){if(corners(a).some(p=>Math.abs(p.x)+b.clearance>b.width/2+1e-6||Math.abs(p.z)+b.clearance>b.depth/2+1e-6))add('boundary',[a.id],`${a.id}: 건물 경계/벽면 여유 초과`);
      if(a.top+b.clearance>b.clearHeight+1e-6)add('ceiling',[a.id],`${a.id}: 유효 천장고 초과 (${a.top.toFixed(2)}m)`);
      for(const col of columnPositions(b))if(a.y<b.clearHeight+b.beamDepth&&a.top>0&&rectanglesOverlap(a,{...col,hx:b.columnWidth/2,hz:b.columnDepth/2,angle:0},b.clearance))add('column',[a.id,col.id],`${a.id} ↔ 기둥 ${col.id}`);
    }
    for(let j=i+1;j<shapes.length;j++){const c=shapes[j];if(a.top+b.clearance>c.y+1e-6&&c.top+b.clearance>a.y+1e-6&&rectanglesOverlap(a,c,b.clearance))add('equipment',[a.id,c.id],`${a.id} ↔ ${c.id}: 설비 외곽/여유 중첩`);}
  }
  return{issues,affected:[...new Set(issues.flatMap(i=>i.ids).filter(id=>id.startsWith('EQ-')))],method:'yaw-envelope-sat'};
}
export function planToWorld(plan,u,v){const x=(u-.5)*plan.width,z=(v-.5)*plan.width/plan.aspect,c=Math.cos(plan.rotation*Math.PI/180),s=Math.sin(plan.rotation*Math.PI/180);return{x:plan.x+c*x+s*z,z:plan.z-s*x+c*z};}
export function worldToPlan(plan,x,z){const c=Math.cos(plan.rotation*Math.PI/180),s=Math.sin(plan.rotation*Math.PI/180),dx=x-plan.x,dz=z-plan.z;return{u:(c*dx-s*dz)/plan.width+.5,v:(s*dx+c*dz)/(plan.width/plan.aspect)+.5};}
export function calibratedWidth(plan,a,b,distance){const normalized=Math.hypot(b.u-a.u,(b.v-a.v)/plan.aspect);if(normalized<.0001||!finite(distance,.01,1000))throw Error('서로 다른 두 점과 실제 거리(m)를 지정하세요.');const width=distance/normalized;if(!finite(width,.1,500))throw Error('보정 결과 도면 폭은 0.1~500m여야 합니다.');return width;}
// Recognize closed dark outlines in a mostly-white drawing, as suggestions only.
export function detectRectangles({data,width,height}){
  const mask=new Uint8Array(width*height),seen=new Uint8Array(mask.length),queue=new Int32Array(mask.length),result=[];
  for(let i=0;i<mask.length;i++)mask[i]=data[i*4+3]>100&&(data[i*4]+data[i*4+1]+data[i*4+2])/3<125?1:0;
  for(let k=0;k<mask.length;k++){if(!mask[k]||seen[k])continue;let start=0,end=1;queue[0]=k;seen[k]=1;let minX=width,minY=height,maxX=0,maxY=0,count=0;
    while(start<end){const n=queue[start++],x=n%width,y=Math.floor(n/width);count++;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]]){const nx=x+dx,ny=y+dy;if(nx<0||nx>=width||ny<0||ny>=height)continue;const id=ny*width+nx;if(mask[id]&&!seen[id]){seen[id]=1;queue[end++]=id;}}}
    const w=maxX-minX+1,h=maxY-minY+1;if(w<12||h<12||w>width*.75||h>height*.75||w/h>10||h/w>10||count<2*(w+h)*.4)continue;
    let edge=0,total=0;for(let x=minX;x<=maxX;x++){edge+=mask[minY*width+x]+mask[maxY*width+x];total+=2;}for(let y=minY;y<=maxY;y++){edge+=mask[y*width+minX]+mask[y*width+maxX];total+=2;}if(edge/total<.65)continue;
    result.push({u:(minX+maxX)/2/width,v:(minY+maxY)/2/height,width:w/width,height:h/height});
  }return result.sort((a,b)=>a.v-b.v||a.u-b.u).slice(0,40);
}
