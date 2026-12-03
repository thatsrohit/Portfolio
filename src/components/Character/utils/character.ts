import * as THREE from 'three';
import { DRACOLoader, GLTFLoader } from 'three-stdlib';
import { decryptFile } from './decrypt';
export default function setCharacter(_renderer:THREE.WebGLRenderer,_scene:THREE.Scene,_camera:THREE.PerspectiveCamera) {
 const decoder = new DRACOLoader().setDecoderPath('/draco/');
 const loader = new GLTFLoader().setDRACOLoader(decoder);
 return { loadCharacter: async () => {
   try {
     const data = await decryptFile('/models/character.enc','Character3D#@');
     const gltf = await loader.parseAsync(data,'/models/');
     gltf.scene.traverse(child => { if ((child as THREE.Mesh).isMesh) { child.castShadow=true; child.receiveShadow=true; } });
     return gltf;
   } finally { decoder.dispose(); }
 } };
}
