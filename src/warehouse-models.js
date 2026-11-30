import * as T from 'three';
// Parametric concept geometry: all equipment dimensions use metres, never a stretched image.
export function equipmentModel(e, product) {
  const group=new T.Group(), anim=[];
  const colors={frame:0x6b8b86,dark:0x263f40,steel:0xb3c3c5,belt:0x385054,orange:0xe3a24b,blue:0x4e929d,green:0x9ccdc2,box:0xbe9c70,red:0xcd765d};
  const mats=Object.fromEntries(Object.entries(colors).map(([k,color])=>[k,new T.MeshStandardMaterial({color,roughness:.65,metalness:k==='steel'?.55:.12})]));
  const cube=(w,h,d,x,y,z,mat='frame',parent=group)=>{const m=new T.Mesh(new T.BoxGeometry(Math.max(.015,w),Math.max(.015,h),Math.max(.015,d)),mats[mat]);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
  const cyl=(r,len,x,y,z,axis='z',mat='steel',parent=group)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,len,10),mats[mat]);if(axis==='z')m.rotation.x=Math.PI/2;if(axis==='x')m.rotation.z=Math.PI/2;m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;};
  const L=e.length,W=e.width,H=e.height;
  const rack=(length,width,height,bays,levels,z=0)=>{
    // Cap visible details, while dimensions and capacity use the full configured counts.
    bays=Math.min(bays,12);levels=Math.min(levels,10);
    for(let i=0;i<=bays;i++)for(const side of [-1,1])cube(.07,height,.07,-length/2+length*i/bays,height/2,z+side*width/2,'blue');
    for(let j=1;j<=levels;j++){cube(length,.09,width,0,height*j/levels,z,'orange');for(let i=0;i<bays;i++)cube(length/bays*.72,Math.min(height/levels*.65,.8),width*.75,-length/2+length*(i+.5)/bays,height*(j-.5)/levels,z,'box');}
  };
  const unit=(x,y,z,parent=group)=>{
    const p=product??{unit:'box',length:600,width:400,height:350};const a=p.length/1000,b=p.width/1000,c=p.height/1000;
    if(p.unit==='plt'){for(const dz of [-b*.4,0,b*.4])cube(a,.11,b*.18,x,y+.055,z+dz,'box',parent);cube(a*.95,Math.max(.05,c-.12),b*.95,x,y+.12+(c-.12)/2,z,'green',parent);}
    else if(p.unit==='tote'){cube(a,.05,b,x,y+.025,z,'blue',parent);for(const dx of [-1,1])cube(.025,c,b,x+dx*(a/2-.012),y+c/2,z,'blue',parent);for(const dz of [-1,1])cube(a,c,.025,x,y+c/2,z+dz*(b/2-.012),'blue',parent);}
    else {cube(a,c,b,x,y+c/2,z,'box',parent);cube(.04,.008,b,x,y+c+.006,z,'orange',parent);}
  };
  if(['roller','belt','incline','decline'].includes(e.type)){
    const slope=['incline','decline'].includes(e.type), rise=slope?e.rise:0, sign=e.type==='decline'?-1:1;
    const deck=new T.Group(); deck.position.y=H+rise/2;deck.rotation.z=sign*Math.asin(rise/L);group.add(deck);
    for(const z of [-W/2,W/2])cube(L,.16,.08,0,0,z,'frame',deck);
    if(e.type==='roller')for(let i=0,n=Math.min(70,Math.ceil(L/.18));i<n;i++)cyl(.055,W,-L/2+L*(i+.5)/n,0,0,'z','steel',deck);
    else {cube(L,.07,W,0,0,0,'belt',deck);for(let i=0,n=Math.min(25,Math.ceil(L/.6));i<n;i++)cube(.025,.02,W,-L/2+L*(i+.5)/n,.05,0,'steel',deck);}
    const projected=Math.sqrt(L*L-rise*rise);
    for(let i=0,n=Math.min(12,Math.max(2,Math.ceil(L/2)));i<n;i++){const f=i/(n-1),h=H+(sign>0?f:1-f)*rise;for(const z of [-W*.4,W*.4])cube(.08,h,.08,(f-.5)*projected,h/2,z,'dark');}
    const load=new T.Group();deck.add(load);unit(0,.1,0,load);anim.push(t=>{load.position.x=(t*e.speed/60%L)-L/2;});
  }else if(e.type==='curve'){
    const radius=e.radius,theta=e.angle*Math.PI/180;
    const deck=new T.Mesh(new T.RingGeometry(radius-W/2,radius+W/2,48,1,-theta/2,theta),mats.belt);deck.rotation.x=-Math.PI/2;deck.position.set(-radius,H,0);group.add(deck);
    for(let i=0;i<=24;i++){const a=-theta/2+theta*i/24;const x=radius*Math.cos(a)-radius,z=-radius*Math.sin(a);const r=cyl(.045,W,x,H,z,'z');r.rotation.y=a;}
    for(const a of [-theta/2,0,theta/2])for(const r of [radius-W*.4,radius+W*.4])cube(.08,H,.08,r*Math.cos(a)-radius,H/2,-r*Math.sin(a),'dark');
    const load=new T.Group();group.add(load);unit(0,.1,0,load);anim.push(t=>{const a=-theta/2+(t*e.speed/60%(radius*theta))/radius;load.position.set(radius*Math.cos(a)-radius,H,-radius*Math.sin(a));load.rotation.y=a+Math.PI/2;});
  }else if(e.type.endsWith('lift')){
    for(const x of [-L/2,L/2])for(const z of [-W/2,W/2])cube(.1,H+.4,.1,x,(H+.4)/2,z,'blue');cube(L+.2,.15,W+.2,0,H+.35,0,'frame');cube(L+.2,.12,W+.2,0,.06,0,'dark');
    const platform=new T.Group();group.add(platform);cube(L,.12,W,0,0,0,'steel',platform);unit(0,.1,0,platform);anim.push(t=>{platform.position.y=.15+(H-.2)*(.5+.5*Math.sin(t*e.verticalSpeed/60/Math.max(H,.1)));});
    for(const x of [-L/2,L/2])cube(.08,H,.08,x,H/2,W/2+.15,'orange');
  }else if(['asrs','plt-shuttle','box-shuttle'].includes(e.type)){
    const aisle=W*.36,rackWidth=W*.3;for(const z of [-1,1])rack(L,rackWidth,H,e.bays,e.levels,z*(aisle/2+rackWidth/2));
    cube(L,.08,.12,0,.06,0,'steel');
    const mover=new T.Group();group.add(mover);
    if(e.type==='asrs'){cube(.2,H,.2,0,H/2,0,'orange',mover);cube(1.2,.18,aisle,0,.15,0,'dark',mover);const carriage=new T.Group();mover.add(carriage);cube(1.5,.14,aisle*.8,0,0,0,'steel',carriage);unit(0,.1,0,carriage);anim.push(t=>{carriage.position.y=.3+(H-.8)*(.5+.5*Math.sin(t*.3));});}
    else{cube(Math.min(1.4,L*.3),.3,aisle*.8,0,.5,0,'blue',mover);unit(0,.7,0,mover);}
    anim.push(t=>{mover.position.x=Math.sin(t*e.speed/60/Math.max(L,1))*L*.4;});
  }else if(['amr','agf','rgv'].includes(e.type)){
    if(e.type==='rgv')for(const z of [-W*.4,W*.4])cube(Math.min(e.route,60),.06,.05,0,.03,z,'steel');
    cube(L,Math.min(H,.5),W,0,Math.min(H,.5)/2+.12,0,e.type==='amr'?'blue':'orange');
    for(const x of [-L*.32,L*.32])for(const z of [-W*.5,W*.5])cyl(.16,.12,x,.17,z,'z','dark');
    if(e.type==='agf'){for(const z of [-W*.32,W*.32]){cube(.1,H,.1,L*.32,H/2,z,'dark');cube(L*.6,.07,.12,L*.55,.25,z,'steel');}cube(.08,.08,W,L*.32,H,0,'orange');unit(L*.4,.35,0);}
    else {cube(L*.9,.1,W*.9,0,H+.15,0,'steel');unit(0,H+.23,0);cyl(.08,.1,L*.35,H+.3,W*.35,'y','green');}
  }else{
    cube(L,.08,W,0,.04,0,'dark');
    for(const x of [-L/2,L/2])for(const z of [-W/2,W/2])cube(.06,1.5,.06,x,.75,z,'orange');
    for(const z of [-W/2,W/2])cube(L,.04,.04,0,1.4,z,'orange');
    cyl(.35,.5,0,.3,0,'y','steel');const arm=new T.Group();arm.position.y=.6;group.add(arm);
    const reach=e.reach, upper=H*.55;
    cube(.32,upper,.32,0,upper/2,0,'orange',arm);cyl(.24,.45,0,upper,0,'z','dark',arm);cube(reach,.22,.22,reach/2,upper,0,'orange',arm);cyl(.15,.4,reach,upper-.2,0,'y','steel',arm);cube(.45,.1,.4,reach,upper-.45,0,'dark',arm);
    unit(-L*.3,.15,W*.15);unit(L*.3,.15,-W*.15);anim.push(t=>{arm.rotation.y=Math.sin(t*.6)*(e.type==='palletizer'?1:-1);});
  }
  group.userData={id:e.id,animate:t=>anim.forEach(f=>f(t))};return group;
}

export function disposeModel(group){const geometries=new Set(),materials=new Set();group.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>materials.add(m));}});geometries.forEach(g=>g.dispose());materials.forEach(m=>{m.map?.dispose();m.dispose();});}
