import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import * as regras from './lib/partidas.mjs';
const sql=new DatabaseSync(':memory:');
sql.exec(readFileSync('drizzle/0000_furry_imperial_guard.sql','utf8'));
const env={PAINEL_ADMIN:'admin@example.test',DB:{prepare(q){
 const stmt=sql.prepare(q);let args=[];
 return {bind(...params){args=params;return this},run:()=>stmt.run(...args),all:()=>({results:stmt.all(...args)}),first:()=>stmt.get(...args)};
}}};
const deps={'cloudflare:workers':{env},'../../../lib/partidas.mjs':regras};
function modulo(nome){
 const code=ts.transpileModule(readFileSync(nome,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 const exp={};
 Function('exports','require',code)(exp,k=>deps[k]);
 return exp;
}
deps['../../../lib/acesso']=modulo('lib/acesso.ts');
const api=modulo('app/api/painel/route.ts'),reg=modulo('app/api/partida/route.ts');
const headers={'oai-authenticated-user-id':'teste','oai-authenticated-user-email':env.PAINEL_ADMIN};
const base='https://example.test';
const req=(headers={},path='/api/painel')=>new Request(base+path,{headers});
assert.equal((await api.GET(req())).status,403);
assert.equal((await api.GET(req({...headers,'oai-authenticated-user-email':'outro@example.test'}))).status,403);
const partida={partida:crypto.randomUUID(),stage:'Relatório',done:['mercado','politica','processo'],early:true,limit:'',moves:['ouvir','faixa','dupla','entrega'],decision:'formal',pediu:true};
const post=p=>reg.POST(new Request(base+'/api/partida',{method:'POST',headers:{...headers,origin:base,'Content-Type':'application/json'},body:JSON.stringify(p)}));
assert.equal((await post({...partida,email:'contato@example.test'})).status,400);
assert.equal((await post(partida)).status,204);
assert.equal((await post(partida)).status,204);
const res=await api.GET(req(headers));
assert.equal(res.status,200);
const report=await res.json();
assert.equal(report.totais.partidas,1);
assert.equal(report.totais.listas,1);
assert.equal(report.itens[0].anual,205000);
assert.equal(report.itens[0].nota,81);
assert.equal(report.itens[0].falas.length,4);
assert(!JSON.stringify(report).includes(partida.partida));
assert(!JSON.stringify(sql.prepare('select * from partidas').all()).includes(env.PAINEL_ADMIN));
console.log('Painel, acesso, gravação, dados pessoais e duplicatas verificados com identidades de teste.');

