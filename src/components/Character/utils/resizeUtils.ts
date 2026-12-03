import * as THREE from 'three';
export default function handleResize(renderer:THREE.WebGLRenderer,camera:THREE.PerspectiveCamera,canvasDiv:React.RefObject<HTMLDivElement>,_character:THREE.Object3D) {
 const rect=canvasDiv.current?.getBoundingClientRect(); if(!rect) return;
 renderer.setSize(Math.max(1,rect.width),Math.max(1,rect.height));
 camera.aspect=rect.width/Math.max(1,rect.height);camera.updateProjectionMatrix();
}
