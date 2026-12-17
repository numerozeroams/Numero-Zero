import {authenticated,login,logout,ready} from '../lib/auth.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.status(authenticated(req)?200:401).json({authenticated:authenticated(req)});
 if(req.method==='DELETE'){logout(res);return res.status(200).json({ok:true})}
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!ready())return res.status(503).json({error:'Admin configuration missing'});
 if(!login(res,req.body?.password))return res.status(401).json({error:'Invalid password'});
 return res.status(200).json({ok:true});
}
