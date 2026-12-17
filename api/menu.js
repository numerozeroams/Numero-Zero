import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const bundledMenu=require('../public/content/menu.json');
import {authenticated} from '../lib/auth.js';
const owner=process.env.GITHUB_REPO_OWNER||'numerozeroams';
const repo=process.env.GITHUB_REPO_NAME||'Numero-Zero';
const branch=process.env.GITHUB_REPO_BRANCH||'main';
const path='public/content/menu.json';
const endpoint='https://api.github.com/repos/'+owner+'/'+repo+'/contents/'+path;
const headers=()=>({'Accept':'application/vnd.github+json','Authorization':'Bearer '+process.env.GITHUB_MENU_TOKEN,'X-GitHub-Api-Version':'2022-11-28','User-Agent':'numero-zero-admin'});
function valid(entries){return Array.isArray(entries)&&entries.length<=500&&entries.every(x=>typeof x.id==='string'&&x.id.length<=100&&typeof x.name==='string'&&x.name.length<=250&&typeof x.category==='string'&&x.category.length<=40&&['price','priceGlass','priceBottle'].every(k=>x[k]==null||(typeof x[k]==='number'&&Number.isFinite(x[k])&&x[k]>=0&&x[k]<100000))&&((x.names==null)||((typeof x.names==='object')&&!Array.isArray(x.names)&&['en','nl','it'].every(l=>typeof x.names[l]==='string'&&x.names[l].length<=250))));}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store, max-age=0');
 if(req.method!=='GET'&&req.method!=='PUT')return res.status(405).json({error:'Method not allowed'});
 if(req.method==='PUT'&&!authenticated(req))return res.status(401).json({error:'Sign in to save'});
 if(req.method==='GET'&&!process.env.GITHUB_MENU_TOKEN)return res.status(200).json(bundledMenu);
 if(req.method==='PUT'&&!process.env.GITHUB_MENU_TOKEN)return res.status(503).json({error:'GITHUB_MENU_TOKEN missing. Set it in Vercel server environment.'});
 try{
  if(req.method==='PUT'&&!valid(req.body?.entries))return res.status(400).json({error:'Invalid menu entries'});
  const current=await fetch(endpoint+'?ref='+encodeURIComponent(branch),{headers:headers(),cache:'no-store'});
  if(!current.ok){
    if(req.method==='GET')return res.status(200).json(bundledMenu);
    return res.status(502).json({error:'Cannot access '+owner+'/'+repo+'/'+path+' on branch '+branch+' (GitHub HTTP '+current.status+'). Check GITHUB_REPO_OWNER, GITHUB_REPO_NAME, the file path, branch and token repository access.'});
  }
  const file=await current.json();
  if(req.method==='GET'){const raw=Buffer.from(file.content.replace(/\s/g,''),'base64').toString('utf8');return res.status(200).json(JSON.parse(raw))}
  const content=Buffer.from(JSON.stringify({entries:req.body.entries},null,2)+'\n').toString('base64');
  const updated=await fetch(endpoint,{method:'PUT',headers:{...headers(),'Content-Type':'application/json'},body:JSON.stringify({message:'Update restaurant menu via Numero Zero admin',content,sha:file.sha,branch})});
  if(!updated.ok)return res.status(502).json({error:'GitHub save failed ('+updated.status+'). Check token permissions and concurrent changes.'});
  return res.status(200).json({ok:true,commit:(await updated.json()).commit?.sha});
 }catch(e){if(req.method==='GET')return res.status(200).json(bundledMenu);return res.status(500).json({error:'Menu service error: '+e.message})}
}
