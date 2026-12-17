import {authenticated} from '../lib/auth.js';
const names=['exterior.jpg','exterior_logo.jpg','dish1.jpg','dish2.jpg','dish3.jpg','mark.jpg'];
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!authenticated(req))return res.status(401).json({error:'Sign in first'});
 if(!process.env.GITHUB_MENU_TOKEN)return res.status(503).json({error:'GitHub token not configured'});
 const {name,data}=req.body||{};
 if(!names.includes(name)||typeof data!=='string'||data.length>8000000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data))return res.status(400).json({error:'Use a JPEG under 5MB and an approved image filename'});
 const base64=data.split(',')[1];
 const bytes=Buffer.from(base64,'base64');
 if(bytes.length>5000000||bytes[0]!==0xff||bytes[1]!==0xd8||bytes[2]!==0xff)return res.status(400).json({error:'Invalid JPEG image'});
 const url='https://api.github.com/repos/numerozeroams/Numero-Zero/contents/public/images/'+name;
 const headers={'Authorization':'Bearer '+process.env.GITHUB_MENU_TOKEN,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'numero-zero-admin'};
 try{
  const prior=await fetch(url+'?ref=main',{headers});
  const sha=prior.ok?(await prior.json()).sha:undefined;
  const saved=await fetch(url,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({message:'Update Numero Zero restaurant photo: '+name,content:base64,sha,branch:'main'})});
  if(!saved.ok)return res.status(502).json({error:'Could not save image to GitHub ('+saved.status+')'});
  return res.status(200).json({ok:true});
 }catch(e){return res.status(500).json({error:'Image upload error: '+e.message})}
}
