import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import {WorkerMessageHandler} from 'pdfjs-dist/legacy/build/pdf.worker.mjs';
// Same-bundle worker handler keeps offline HTML independent of worker URLs/CDNs.
globalThis.pdfjsWorker={WorkerMessageHandler};
const canvasOf=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c;};
export function dimensionLabels(items){return [...new Set(items.map(i=>(i.str??i).trim()).filter(t=>/^\d[\d,.\s]*\s*(mm|cm|m|㎜|미터)?$/i.test(t)&&t.length<25))].slice(0,50);}
export async function rasterPDF(bytes,pageNumber=1){
  const doc=await getDocument({data:bytes.slice(),isEvalSupported:false,useSystemFonts:true}).promise;
  try{if(pageNumber<1||pageNumber>doc.numPages)throw Error('PDF 페이지 번호를 확인하세요.');const page=await doc.getPage(pageNumber),v=page.getViewport({scale:1}),scale=Math.min(2,2048/Math.max(v.width,v.height)),vp=page.getViewport({scale}),canvas=canvasOf(vp.width,vp.height),ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);await page.render({canvasContext:ctx,viewport:vp}).promise;const labels=dimensionLabels((await page.getTextContent()).items);return{image:canvas.toDataURL('image/png'),aspect:canvas.width/canvas.height,pages:doc.numPages,labels};}finally{await doc.destroy();}
}
export async function rasterImage(file){
  const bitmap=await createImageBitmap(file);try{const scale=Math.min(1,2048/Math.max(bitmap.width,bitmap.height)),canvas=canvasOf(bitmap.width*scale,bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);return{image:canvas.toDataURL('image/png'),aspect:canvas.width/canvas.height,labels:[]};}finally{bitmap.close();}
}
export function rasterDXF(text){
  const lines=text.replace(/\r/g,'').split('\n'),entities=[];let current=null,unit=0;
  for(let i=0;i+1<lines.length;i+=2){const code=Number(lines[i].trim()),v=lines[i+1].trim();if(v==='$INSUNITS'&&i+3<lines.length)unit=Number(lines[i+3].trim());if(code===0){current={type:v,groups:[]};entities.push(current);}else current?.groups.push([code,v]);}
  const paths=[],labels=[];let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  const include=p=>{minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);};
  for(const e of entities.slice(0,100000)){const g=code=>Number(e.groups.find(p=>p[0]===code)?.[1]??0);let path=[];
    if(e.type==='LINE')path=[[g(10),g(20)],[g(11),g(21)]];
    if(e.type==='LWPOLYLINE'){for(const [code,value]of e.groups){if(code===10)path.push([Number(value),0]);if(code===20&&path.length)path.at(-1)[1]=Number(value);}if(g(70)&1&&path.length)path.push(path[0]);}
    if(e.type==='CIRCLE'||e.type==='ARC'){const start=e.type==='CIRCLE'?0:g(50)*Math.PI/180;let end=e.type==='CIRCLE'?Math.PI*2:g(51)*Math.PI/180;if(end<=start)end+=Math.PI*2;for(let i=0;i<=64;i++){const a=start+(end-start)*i/64;path.push([g(10)+g(40)*Math.cos(a),g(20)+g(40)*Math.sin(a)]);}}
    if(['TEXT','MTEXT','DIMENSION'].includes(e.type))labels.push(...e.groups.filter(p=>p[0]===1).map(p=>p[1]));
    if(path.length&&path.every(p=>p.every(Number.isFinite))){path.forEach(include);paths.push(path);}
  }
  if(!paths.length||maxX-minX<=0||maxY-minY<=0)throw Error('지원하는 DXF 2D 선/호/폴리선이 없습니다. PDF로 내보내 주세요.');
  const width=maxX-minX,height=maxY-minY,scale=1800/Math.max(width,height),canvas=canvasOf(width*scale+40,height*scale+40),ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#273a34';ctx.lineWidth=1.4;
  for(const path of paths){ctx.beginPath();path.forEach(([x,y],i)=>{const p=[20+(x-minX)*scale,20+(maxY-y)*scale];if(i)ctx.lineTo(...p);else ctx.moveTo(...p);});ctx.stroke();}
  return{image:canvas.toDataURL('image/png'),aspect:canvas.width/canvas.height,labels:dimensionLabels(labels),recommendedWidth:unit===4?canvas.width/scale/1000:unit===6?canvas.width/scale:undefined};
}
