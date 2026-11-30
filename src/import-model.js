import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
export const base64Bytes=data=>Uint8Array.from(atob(data),c=>c.charCodeAt(0));
export function bytesBase64(bytes){let text='';for(let i=0;i<bytes.length;i+=16384)text+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(text);}
export async function parseImported(model){
  const bytes=base64Bytes(model.data),text=()=>new TextDecoder().decode(bytes);
  let root;
  if(model.format==='stl')root=new T.Mesh(new STLLoader().parse(bytes.buffer),new T.MeshStandardMaterial({color:0x6c9c94,roughness:.6}));
  else if(model.format==='obj'){const source=text();if(/\bmtllib\s/i.test(source))console.info('OBJ material library is not loaded; geometry only.');root=new OBJLoader().parse(source);}
  else{
    let source=bytes.buffer;
    if(model.format==='gltf'){const json=JSON.parse(text());for(const object of [...(json.buffers??[]),...(json.images??[])])if(object.uri&&!object.uri.startsWith('data:'))throw Error('glTF의 외부 BIN/텍스처를 포함한 GLB로 변환해 주세요.');source=JSON.stringify(json);}
    const manager=new T.LoadingManager();manager.setURLModifier(url=>{if(!url.startsWith('data:')&&!url.startsWith('blob:'))throw Error('외부 파일을 참조하지 않는 자체 포함 GLB/glTF가 필요합니다.');return url;});
    root=(await new GLTFLoader(manager).parseAsync(source,'')).scene;
  }
  root.updateMatrixWorld(true);const box=new T.Box3().setFromObject(root),size=box.getSize(new T.Vector3());
  if(box.isEmpty()||![size.x,size.y,size.z].every(v=>Number.isFinite(v)&&v>0))throw Error('유효한 3D 입체 형상이 없습니다.');
  const center=box.getCenter(new T.Vector3()),wrapper=new T.Group();root.position.x-=center.x;root.position.z-=center.z;root.position.y-=box.min.y;wrapper.add(root);wrapper.userData.originalSize=[size.x,size.y,size.z];
  wrapper.traverse(o=>{delete o.userData.id;if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return wrapper;
}
