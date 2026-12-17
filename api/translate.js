import {authenticated} from '../lib/auth.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!authenticated(req))return res.status(401).json({error:'Sign in first'});
 if(!process.env.DEEPSEEK_API_KEY)return res.status(503).json({error:'DEEPSEEK_API_KEY has not been configured'});
 const entries=req.body?.entries;
 if(!Array.isArray(entries)||entries.length>500)return res.status(400).json({error:'Invalid menu'});
 try{
  const originals=entries.map(x=>({id:x.id,name:x.names?.en||x.name||''})).filter(x=>x.name.trim());
  if(!originals.length)return res.status(200).json({entries});
  const translated={};
  for(let offset=0;offset<originals.length;offset+=18){
   const batch=originals.slice(offset,offset+18);
   const response=await fetch('https://api.deepseek.com/chat/completions',{method:'POST',headers:{'Authorization':'Bearer '+process.env.DEEPSEEK_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:'deepseek-chat',response_format:{type:'json_object'},temperature:0.2,messages:[{role:'system',content:'Translate restaurant menu item TITLES from the English reference to Dutch (nl) and Italian (it). Keep established Italian food names, wine producers, grape varieties, branded drinks and proper nouns unchanged. Preserve ingredients, punctuation and concise menu naming. Do not invent details or add descriptions. Some source titles may already be Dutch or Italian; translate their meaning naturally into the requested language. Respond ONLY with JSON object: {"items":[{"id":"...","names":{"nl":"...","it":"..."}}]}. Keep ids unchanged.'},{role:'user',content:JSON.stringify(batch)}]})});
   if(!response.ok)throw Error('DeepSeek API error '+response.status);
   const data=await response.json();const parsed=JSON.parse(data.choices?.[0]?.message?.content||'{}');
   if(!Array.isArray(parsed.items))throw Error('DeepSeek returned unexpected structure');
   for(const x of parsed.items)if(typeof x.id==='string'&&x.names&&typeof x.names.nl==='string'&&typeof x.names.it==='string')translated[x.id]=x.names;
  }
  const result=entries.map(x=>{const tr=translated[x.id];if(!tr)return x;return {...x,names:{en:x.names?.en??x.name,nl:tr.nl,it:tr.it}}});
  return res.status(200).json({entries:result});
 }catch(e){return res.status(502).json({error:'Translation failed: '+e.message})}
}
