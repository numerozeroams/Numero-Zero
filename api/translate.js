import {authenticated} from '../lib/auth.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!authenticated(req))return res.status(401).json({error:'Sign in first'});
 if(!process.env.DEEPSEEK_API_KEY)return res.status(503).json({error:'DEEPSEEK_API_KEY has not been configured'});
 const entries=req.body?.entries;
 if(!Array.isArray(entries)||entries.length>500)return res.status(400).json({error:'Invalid menu'});
 try{
  const originals=entries.map(x=>({id:x.id,description:x.description?.en||'',specs:x.specs?.en||''})).filter(x=>x.description||x.specs);
  if(!originals.length)return res.status(200).json({entries});
  const translated={};
  for(let offset=0;offset<originals.length;offset+=18){
   const batch=originals.slice(offset,offset+18);
   const response=await fetch('https://api.deepseek.com/chat/completions',{method:'POST',headers:{'Authorization':'Bearer '+process.env.DEEPSEEK_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:'deepseek-chat',response_format:{type:'json_object'},temperature:0.2,messages:[{role:'system',content:'Translate menu descriptions and wine specifications from English into Dutch (nl) and Italian (it) for a restaurant in Amsterdam. Keep original Italian dish names untranslated. Preserve meaning, grape varieties and wine producers. Respond with ONLY valid JSON object: {"items":[{"id":"...","description":{"nl":"...","it":"..."},"specs":{"nl":"...","it":"..."}}]}. Keep id unchanged and do not invent content.'},{role:'user',content:JSON.stringify(batch)}]})});
   if(!response.ok)throw Error('DeepSeek API error '+response.status);
   const data=await response.json();const parsed=JSON.parse(data.choices?.[0]?.message?.content||'{}');
   if(!Array.isArray(parsed.items))throw Error('DeepSeek returned unexpected structure');
   for(const x of parsed.items)translated[x.id]=x;
  }
  const result=entries.map(x=>{const tr=translated[x.id];if(!tr)return x;return {...x,description:{...(x.description||{}),nl:tr.description?.nl||x.description?.nl||'',it:tr.description?.it||x.description?.it||''},specs:{...(x.specs||{}),nl:tr.specs?.nl||x.specs?.nl||'',it:tr.specs?.it||x.specs?.it||''}}});
  return res.status(200).json({entries:result});
 }catch(e){return res.status(502).json({error:'Translation failed: '+e.message})}
}
