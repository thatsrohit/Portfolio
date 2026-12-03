import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import setCharacter from './utils/character';
import setLighting from './utils/lighting';
import setAnimations from './utils/animationUtils';
import { setCharTimeline, setAllTimeline } from '../utils/GsapScroll';
import { useLoading } from '../../context/LoadingProvider';
import handleResize from './utils/resizeUtils';
import { handleMouseMove, handleHeadRotation } from './utils/mouseUtils';
export default function Scene() {
 const canvasDiv=useRef<HTMLDivElement>(null), hoverDiv=useRef<HTMLDivElement>(null);
 const {setLoading}=useLoading();
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
  const host=canvasDiv.current; if(!host) return;
  let renderer:THREE.WebGLRenderer;
  try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); } catch { setFailed(true); return; }
  let disposed=false, frame=0, intro=0;
  const scene=new THREE.Scene();
  const rect=host.getBoundingClientRect();
  renderer.setSize(Math.max(1,rect.width),Math.max(1,rect.height));
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);
  const camera=new THREE.PerspectiveCamera(14.5,rect.width/rect.height,.1,1000);
  camera.position.set(0,13.1,24.7); camera.zoom=1.1; camera.updateProjectionMatrix();
  const lights=setLighting(scene), clock=new THREE.Clock();
  let model:THREE.Object3D|null=null, head:THREE.Object3D|undefined, screen:THREE.Object3D|undefined, mixer:THREE.AnimationMixer|undefined;
  let animationContext:gsap.Context|undefined, stopHover:(()=>void)|undefined;
  let mouse={x:0,y:0};
  const move=(e:MouseEvent)=>handleMouseMove(e,(x,y)=>{mouse={x,y};});
  const resize=()=>{ if(model) handleResize(renderer,camera,canvasDiv,model); else {const r=host.getBoundingClientRect(); renderer.setSize(Math.max(1,r.width),Math.max(1,r.height));camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();} };
  document.addEventListener('mousemove',move); window.addEventListener('resize',resize);
  setLoading(20);
  setCharacter(renderer,scene,camera).loadCharacter().then(gltf=>{
   if(disposed) return;
   model=gltf.scene; scene.add(model); setLoading(80);
   head=model.getObjectByName('spine006'); screen=model.getObjectByName('screenlight');
   const footR=model.getObjectByName('footR'), footL=model.getObjectByName('footL');
   if(footR) footR.position.y=3.36; if(footL) footL.position.y=3.36;
   const animations=setAnimations(gltf); mixer=animations.mixer;
   if(hoverDiv.current) stopHover=animations.hover(gltf,hoverDiv.current);
   animationContext=gsap.context(()=>{setCharTimeline(model,camera);setAllTimeline();});
   lights.turnOnLights();
   intro=window.setTimeout(()=>{if(!disposed) animations.startIntro();},400);
   setLoading(100); ScrollTrigger.refresh();
  }).catch(()=>{if(!disposed){setFailed(true);setLoading(100);cancelAnimationFrame(frame);}});
  const animate=()=>{
   if(disposed) return;
   frame=requestAnimationFrame(animate);
   if(head) handleHeadRotation(head,mouse.x,mouse.y,.1,.2,THREE.MathUtils.lerp);
   if(screen) lights.setPointLight(screen);
   mixer?.update(Math.min(clock.getDelta(),.05)); renderer.render(scene,camera);
  }; animate();
  return ()=>{disposed=true;cancelAnimationFrame(frame);clearTimeout(intro);document.removeEventListener('mousemove',move);window.removeEventListener('resize',resize);stopHover?.();animationContext?.revert();mixer?.stopAllAction();scene.traverse(o=>{const m=o as THREE.Mesh;if(m.isMesh){m.geometry.dispose();const materials=Array.isArray(m.material)?m.material:[m.material];materials.forEach(x=>x.dispose());}});renderer.dispose();renderer.domElement.remove();};
 },[setLoading]);
 return <div className={failed?'character-container character-unavailable':'character-container'} aria-hidden="true"><div className="character-model" ref={canvasDiv}><div className="character-rim"/><div className="character-hover" ref={hoverDiv}/></div></div>;
}
