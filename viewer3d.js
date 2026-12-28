// Loaded only when a project has an actual GLB model.
import * as THREE from 'https://esm.sh/three@0.169.0';
import {OrbitControls} from 'https://esm.sh/three@0.169.0/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'https://esm.sh/three@0.169.0/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'https://esm.sh/three@0.169.0/examples/jsm/environments/RoomEnvironment.js';
import {DRACOLoader} from 'https://esm.sh/three@0.169.0/examples/jsm/loaders/DRACOLoader.js';
import {MeshoptDecoder} from 'https://esm.sh/three@0.169.0/examples/jsm/libs/meshopt_decoder.module.js';

function releaseModel(root){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 root.traverse(o=>{
  if(o.geometry)geometries.add(o.geometry);
  for(const m of (Array.isArray(o.material)?o.material:[o.material])){
   if(!m)continue;
   materials.add(m);
   for(const v of Object.values(m))if(v?.isTexture)textures.add(v);
  }
  if(o.skeleton?.boneTexture)textures.add(o.skeleton.boneTexture);
 });
 textures.forEach(t=>t.dispose());
 materials.forEach(m=>m.dispose());
 geometries.forEach(g=>g.dispose());
}

export async function mountViewer({stage,url,signal,onReady}){
 if(signal.aborted)return null;
 let renderer,scene,camera,controls,pmrem,environment,room,observer,draco;
 let root,clay,wire,frame=0,dead=false,radius=1;
 const original=new Map();
 function dispose(){
  if(dead)return;
  dead=true;
  signal.removeEventListener('abort',dispose);
  cancelAnimationFrame(frame);
  observer?.disconnect();
  controls?.dispose();
  draco?.dispose();
  if(root){
   original.forEach((material,mesh)=>{mesh.material=material});
   releaseModel(root);
  }
  original.clear();
  clay?.dispose();
  wire?.dispose();
  room?.dispose();
  environment?.dispose();
  pmrem?.dispose();
  renderer?.dispose();
  renderer?.forceContextLoss();
  renderer?.domElement.remove();
 }
 signal.addEventListener('abort',dispose,{once:true});
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'default'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1;
  renderer.domElement.setAttribute('aria-label','Interactive 3D model. Drag to rotate, scroll to zoom, right-drag to pan.');
  stage.prepend(renderer.domElement);
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0x15161e);
  camera=new THREE.PerspectiveCamera(38,1,.01,100);
  camera.position.set(3,2,4);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;
  controls.dampingFactor=.085;
  controls.autoRotate=false;
  controls.enablePan=true;
  controls.enableZoom=true;
  controls.minPolarAngle=.02;
  controls.maxPolarAngle=Math.PI-.02;
  function paint(){
   frame=0;
   if(dead)return;
   controls.update();
   renderer.render(scene,camera);
  }
  function invalidate(){
   if(!dead&&!frame)frame=requestAnimationFrame(paint);
  }
  controls.addEventListener('change',invalidate);
  function resize(){
   if(dead)return;
   const width=Math.max(1,stage.clientWidth);
   const height=Math.max(1,stage.clientHeight);
   renderer.setSize(width,height,false);
   camera.aspect=width/height;
   camera.updateProjectionMatrix();
   invalidate();
  }
  observer=new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  pmrem=new THREE.PMREMGenerator(renderer);
  room=new RoomEnvironment();
  environment=pmrem.fromScene(room,.04);
  scene.environment=environment.texture;
  room.dispose();
  room=null;
  pmrem.dispose();
  pmrem=null;
  const hemi=new THREE.HemisphereLight(0xe5eaff,0x48424a,1.1);
  scene.add(hemi);
  const key=new THREE.DirectionalLight(0xfff0de,2.1);
  key.position.set(4,5,3);
  scene.add(key);
  const fill=new THREE.DirectionalLight(0xc8d7ff,1.15);
  fill.position.set(-4,2,-3);
  scene.add(fill);
  clay=new THREE.MeshStandardMaterial({color:0xb8b8bd,roughness:.83,metalness:0});
  wire=new THREE.MeshBasicMaterial({color:0xd3c5fc,wireframe:true});
  const loader=new GLTFLoader();
  draco=new DRACOLoader();
  draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/libs/draco/gltf/');
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);
  const absolute=new URL(url,document.baseURI);
  const response=await fetch(absolute,{signal});
  if(!response.ok)throw new Error('Model HTTP '+response.status);
  const buffer=await response.arrayBuffer();
  const result=await loader.parseAsync(buffer,new URL('.',absolute).href);
  if(dead||signal.aborted){releaseModel(result.scene);return null;}
  root=result.scene;
  root.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(root);
  if(bounds.isEmpty())throw new Error('Empty model');
  const sphere=bounds.getBoundingSphere(new THREE.Sphere());
  const scale=1.15/Math.max(sphere.radius,.00001);
  const model=new THREE.Group();
  model.scale.setScalar(scale);
  model.position.copy(sphere.center).multiplyScalar(-scale);
  model.add(root);
  scene.add(model);
  radius=sphere.radius*scale||1.15;
  let triangles=0;
  root.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.geometry)return;
   original.set(mesh,mesh.material);
   const g=mesh.geometry;
   const count=g.index?.count||g.attributes.position?.count||0;
   triangles+=Math.floor(count/3)*(mesh.isInstancedMesh?mesh.count:1);
  });
  function reset(){
   const halfVertical=THREE.MathUtils.degToRad(camera.fov/2);
   const halfHorizontal=Math.atan(Math.tan(halfVertical)*camera.aspect);
   const distance=radius/Math.sin(Math.min(halfVertical,halfHorizontal))*1.13;
   controls.target.set(0,0,0);
   camera.position.copy(new THREE.Vector3(1,.70,1.35).normalize().multiplyScalar(distance));
   controls.minDistance=radius*.25;
   controls.maxDistance=distance*5;
   controls.update();
   invalidate();
  }
  function setMode(mode){
   if(dead)return;
   original.forEach((material,mesh)=>{mesh.material=mode==='clay'?clay:mode==='wireframe'?wire:material});
   invalidate();
  }
  function setLight(value){
   if(dead)return;
   renderer.toneMappingExposure=Number(value)||1;
   invalidate();
  }
  reset();
  onReady?.({triangles});
  return {setMode,setLight,reset,dispose};
 }catch(error){
  if(!dead)dispose();
  if(signal.aborted)return null;
  throw error;
 }
}
