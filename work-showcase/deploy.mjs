// Build first: pnpm --dir work-showcase build. Supply VERCEL_TOKEN in the environment.
import {readdir,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const token=process.env.VERCEL_TOKEN;if(!token)throw Error('VERCEL_TOKEN is required');
const base=new URL('./dist/',import.meta.url);
const list=await readdir(base,{recursive:true,withFileTypes:true});
const files=await Promise.all(list.filter(f=>f.isFile()).map(async f=>{const path=(f.parentPath||f.path)+'/'+f.name;return {file:path.replaceAll('\\','/').split('/dist/')[1],data:(await readFile(path)).toString('base64'),encoding:'base64'}}));
files.push({file:'vercel.json',data:JSON.stringify({...JSON.parse(await readFile(new URL('./vercel.json',import.meta.url),'utf8')),framework:null,buildCommand:'',installCommand:'',outputDirectory:'.'})});
const response=await fetch('https://api.vercel.com/v13/deployments?teamId=team_lenG4YXQluvhvjs9yZZ4zUng&skipFrameworkCheck=1',{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify({name:'rohit-singh-portfolio',project:'prj_oGAzAgbJXfKB5p9mzPMJREuDYfKH',target:'production',files,projectSettings:{framework:null,buildCommand:'',installCommand:'',outputDirectory:'.'}})});
const result=await response.json();if(!response.ok)throw Error(JSON.stringify(result.error));console.log({id:result.id,url:result.url,state:result.readyState});
