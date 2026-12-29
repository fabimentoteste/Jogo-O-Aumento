import {env} from 'cloudflare:workers';
import {validar,gravar} from '../../../lib/partidas.mjs';
export const dynamic='force-dynamic';
export async function POST(req:Request){
 const reject=(status:number)=>new Response(null,{status});
 const origin=req.headers.get('origin');
 if(origin&&new URL(req.url).origin!==origin)return reject(403);
 if(req.headers.get('content-type')?.split(';')[0]!=='application/json')return reject(415);
 if(Number(req.headers.get('content-length')||0)>1024)return reject(413);
 if(!env.DB)return reject(503);
 const raw=await req.text();
 if(raw.length>1024)return reject(413);
 let values;
 try{values=validar(JSON.parse(raw))}catch{return reject(400)}
 if(!values)return reject(400);
 try{await env.DB.prepare(gravar).bind(...values).run()}catch{return reject(503)}
 return reject(204);
}
