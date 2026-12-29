import {env} from 'cloudflare:workers';
import {autorizar,reservado} from '../../../lib/acesso';
import {exibir} from '../../../lib/partidas.mjs';
export const dynamic='force-dynamic';
export async function GET(req:Request){
 if(!autorizar(req))return new Response(null,{status:403,headers:reservado});
 const db=env.DB;
 if(!db)return new Response(null,{status:503,headers:reservado});
 const query=new URL(req.url).searchParams;
 const cursor=Number(query.get('antes')||Number.MAX_SAFE_INTEGER);
 if(!Number.isSafeInteger(cursor)||cursor<1)return new Response(null,{status:400});
 const linhas=await db.prepare('SELECT numero, etapa, preparacao, limite, prazo, antecipou, falas, decisao, anual, nota, checklist FROM partidas WHERE numero < ? ORDER BY numero DESC LIMIT 51').bind(cursor).all();
 const totais=await db.prepare(`SELECT COUNT(*) AS partidas, COUNT(nota) AS concluidas, COALESCE(SUM(checklist),0) AS listas,
 COUNT(CASE WHEN nota IS NOT NULL AND prazo=0 THEN 1 END) AS ignorou,
 COUNT(CASE WHEN nota IS NOT NULL AND antecipou=1 THEN 1 END) AS quarta,
 ROUND(AVG(nota),1) AS media FROM partidas`).first();
 return Response.json({totais,mais:linhas.results.length>50,itens:linhas.results.slice(0,50).map(exibir)},{headers:reservado});
}
