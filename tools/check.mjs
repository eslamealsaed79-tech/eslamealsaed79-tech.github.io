import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist');
async function walk(dir){let a=[];for(const d of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,d.name);if(d.isDirectory())a.push(...await walk(p));else a.push(p)}return a;}
const files=await walk(root), errors=[];
const blocked=/(^|\/)(?:\.env[^/]*|AGENTS\.md|RUNBOOK[^/]*|STATUS\.md|records|reference_images|backups?|\.git|node_modules)(\/|$)/i;
for(const f of files){const rel=path.relative(root,f).replaceAll('\\','/');if(blocked.test(rel)||/\.map$/.test(rel))errors.push('Forbidden public path: '+rel);if(/\.(html|js|css|json|txt)$/.test(f)){
 const text=await readFile(f,'utf8');if(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|sb_secret_[A-Za-z0-9_-]+|AIza[0-9A-Za-z_-]{30,}|our-little-world-ae563|https:\/\/[a-z0-9]{15,}\.supabase\.co|C:\\\\Users/.test(text))errors.push('Sensitive marker: '+rel);
  if(rel.startsWith('demos/our-little-world/')&&/Afnan|afnan|أفنان|افنان|إسلام|اسلام|\bIslam\b/.test(text))errors.push('Original journal identity: '+rel);
  if(rel.startsWith('demos/our-little-world/')&&/https:\/\/[^\s"'`<>]+\.workers\.dev|VITE_[A-Z_]+/.test(text))errors.push('Production service reference: '+rel);
 if(f.endsWith('.html')&&!rel.startsWith('demos/'))for(const m of text.matchAll(/(?:src|href)="(\/[^"#]*)"/g)){const url=new URL(m[1],'https://local.test');let p=path.join(root,decodeURIComponent(url.pathname));try{if((await stat(p)).isDirectory())p=path.join(p,'index.html');await stat(p);}catch{errors.push(rel+' missing '+m[1])}}
}}
const demoHtml=await readFile(path.join(root,'demos/our-little-world/index.html'),'utf8');
if(!demoHtml.includes("connect-src 'self' blob:")||!demoHtml.includes("worker-src 'none'")||!demoHtml.includes('Fictional browser-only data. No production services.'))errors.push('Missing isolated-demo browser policy');
const summaries={at:new Date().toISOString(),result:errors.length?'FAIL':'PASS',files:files.length,errors};console.log(JSON.stringify(summaries,null,2));if(errors.length)process.exitCode=1;
