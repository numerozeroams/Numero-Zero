import {createHmac, timingSafeEqual} from 'node:crypto';
const secret=()=>process.env.ADMIN_SESSION_SECRET||'';
const sign=(value)=>createHmac('sha256',secret()).update(value).digest('hex');
export const ready=()=>Boolean(process.env.ADMIN_PASSWORD&&secret());
export function authenticated(req){
 if(!ready())return false;
 const raw=(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith('nz_session='))?.slice(11);
 if(!raw)return false;
 const [expiry,signature]=raw.split('.');
 if(!expiry||!signature||Number(expiry)<Date.now()||Number(expiry)>Date.now()+8*86400000)return false;
 const expected=sign(expiry);try{return timingSafeEqual(Buffer.from(signature,'hex'),Buffer.from(expected,'hex'))}catch{return false}
}
export function login(res,password){
 const configured=process.env.ADMIN_PASSWORD||'';
 const a=Buffer.from(String(password)),b=Buffer.from(configured);
 if(!ready()||a.length!==b.length||!timingSafeEqual(a,b))return false;
 const expiry=String(Date.now()+7*86400000);
 res.setHeader('Set-Cookie','nz_session='+expiry+'.'+sign(expiry)+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800');
 return true;
}
export const logout=(res)=>res.setHeader('Set-Cookie','nz_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0');
