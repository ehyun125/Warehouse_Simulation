import * as T from 'three';
import {equipmentModel,disposeModel} from './warehouse-models.js';
import {equipmentCatalog,createEquipment} from '../shared/warehouse.js';
export {warehouseScene} from './layout-scene.js';

export async function catalogThumbnails(){
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(200,120);renderer.setPixelRatio(1);const result={};
  try{for(const entry of equipmentCatalog){const scene=new T.Scene();scene.background=new T.Color('#edf2ef');scene.add(new T.HemisphereLight(0xffffff,0x748d7c,3));const light=new T.DirectionalLight(0xffffff,3);light.position.set(4,10,8);scene.add(light);const model=equipmentModel(createEquipment(entry.type,'EQ-preview'));scene.add(model);const bbox=new T.Box3().setFromObject(model),size=bbox.getSize(new T.Vector3()),center=bbox.getCenter(new T.Vector3());const span=Math.max(size.y*1.2,size.x*.7,size.z,1)*1.25;const camera=new T.OrthographicCamera(-span*1.667,span*1.667,span,-span,.1,500);camera.position.copy(center).add(new T.Vector3(1,.8,1.3).normalize().multiplyScalar(150));camera.lookAt(center);renderer.render(scene,camera);result[entry.type]=renderer.domElement.toDataURL('image/png');disposeModel(model);}}finally{renderer.dispose();renderer.forceContextLoss();}
  return result;
}
