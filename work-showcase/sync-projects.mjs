import {copyFile,cp,mkdir} from 'node:fs/promises';
await mkdir(new URL('./src/data/',import.meta.url),{recursive:true});
await copyFile(new URL('../src/data/projects.ts',import.meta.url),new URL('./src/data/projects.ts',import.meta.url));
await cp(new URL('../public/projects/',import.meta.url),new URL('./public/projects/',import.meta.url),{recursive:true});
