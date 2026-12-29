import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
import {validar,exibir,gravar} from './lib/partidas.mjs';
import {assess,offer,total,choices,tasks,left} from './lib/regras.mjs';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_furry_imperial_guard.sql','utf8'));
const write=db.prepare(gravar);
const registro=()=>db.prepare('SELECT * FROM partidas ORDER BY numero').all();
const base={partida:randomUUID(),done:[],limit:'',early:false,moves:[],stage:'Preparação',decision:'',pediu:false};
const uma={...base,stage:'Relatório',done:['mercado','politica','processo'],early:true,moves:['ouvir','faixa','dupla','entrega'],decision:'formal'};
const duas={...base,partida:randomUUID(),stage:'Relatório',done:['mercado','politica','externa','diretor','limite'],limit:'agora',moves:['ponte','faixa','bonus','fixo'],decision:'formal'};
const gravarTeste=s=>write.run(...validar(s));
for(const s of [base,base,{...base,done:['mercado']},uma,{...uma,pediu:true},uma,base,duas])gravarTeste(s);
const itens=registro().map(exibir);
assert.equal(itens.length,2);
assert.equal(itens[0].checklist,true);
assert.equal(itens[0].anual,205000);
assert.equal(itens[0].nota,81);
assert.equal(itens[1].anual,158400);
assert.equal(itens[1].nota,76);
assert.equal(itens[1].prazo,false);
assert.equal(itens[1].falas.length,4);
assert(!JSON.stringify(itens).includes(base.partida));
for(const patch of [{email:'qualquer'},{partida:'teste'},{done:['qualquer']},{pediu:true},{early:true},{moves:['oferta']},{nota:99},{done:['limite']},{limit:'ano'},{done:['colega','colega']},{done:['__proto__']}])assert.equal(validar({...base,...patch}),null);
const keys=Object.keys(tasks);
let caminhos=0,top=0,late=0,low205=101,perfeito=0;
function visita(s){
 if(s.moves.length<4){for(const m of choices(s))visita({...s,moves:[...s.moves,m.id]});return}
 caminhos++;
 const anual=total(offer(s));
 if(!s.early)assert(anual<205000);
 const a=assess({...s,decision:anual>144000?'formal':'rever'});
 assert(a.score>=0&&a.score<=100);
 if(!s.early){assert(a.prep<=45);late=Math.max(late,a.score)}
 if(anual===205000){low205=Math.min(low205,a.score);if(a.score===100)perfeito++}
 top=Math.max(top,a.score)
}
for(let i=0;i<2048;i++){
 const s={...base,done:keys.filter((_,k)=>i&(1<<k))};if(left(s)<0)continue;
 if(s.done.includes('limite'))s.limit='ano';
 visita(s);if(s.done.includes('processo'))visita({...s,early:true})
}
assert.equal(top,100);assert(perfeito>0);console.log({caminhos,top,late,low205,perfeito});

