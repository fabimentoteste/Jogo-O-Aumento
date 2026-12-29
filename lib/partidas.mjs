import {tasks,limits,choices,rounds,total,offer,left,assess,result,outcomes} from './regras.mjs';
const stages=['Preparação','Reunião','Decisão','Relatório'];
export function validar(s){
 if(!s||Object.keys(s).sort().join(',')!=='decision,done,early,limit,moves,partida,pediu,stage')return null;
 const {partida,done,limit,early,moves,stage,decision,pediu}=s;
 if(typeof partida!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(partida))return null;
 if(typeof early!=='boolean'||typeof pediu!=='boolean'||!stages.includes(stage)||typeof limit!=='string'||typeof decision!=='string')return null;
 if(!Array.isArray(done)||done.length>10||!done.every(k=>typeof k==='string'&&Object.hasOwn(tasks,k))||new Set(done).size!==done.length||left(s)<0)return null;
 if((done.includes('limite')?!Object.hasOwn(limits,limit):!!limit)||(early&&!done.includes('processo')))return null;
 if(!Array.isArray(moves)||moves.length>4||!moves.every((m,i)=>choices({...s,moves:moves.slice(0,i)}).some(c=>c.id===m)))return null;
 const fim=stage==='Relatório';
 if((stage==='Preparação'&&moves.length)||(stage==='Reunião'&&moves.length>=4)||((stage==='Decisão'||fim)&&moves.length!==4))return null;
 if(fim){
  const valid=['rever','recusar'];
  if(total(offer(s))>144000)valid.push('formal','aceitar');
  if(done.includes('externa'))valid.push('sair');
  if(done.includes('colega'))valid.push('interno');
  if(!valid.includes(decision))return null;
 }else if(decision||pediu)return null;
 const ordem=stages.indexOf(stage)*100+done.length*6+moves.length+Number(pediu);
 return [partida,ordem,stage,JSON.stringify(done),limit,Number(done.includes('processo')),Number(early),JSON.stringify(moves),decision,fim?total(result(s)):null,fim?assess(s).score:null,Number(pediu)];
}
// Uma linha por partida. Um evento atrasado não pode apagar o encerramento.
export const gravar=`INSERT INTO partidas
(chave,versao,etapa,preparacao,limite,prazo,antecipou,falas,decisao,anual,nota,checklist)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
ON CONFLICT(chave) DO UPDATE SET
versao=excluded.versao, etapa=excluded.etapa, preparacao=excluded.preparacao,
limite=excluded.limite,prazo=excluded.prazo,antecipou=excluded.antecipou,
falas=excluded.falas,decisao=excluded.decisao,anual=excluded.anual,nota=excluded.nota,checklist=excluded.checklist
WHERE excluded.versao>partidas.versao OR (partidas.etapa='Preparação' AND excluded.versao=partidas.versao)`;
export function exibir(row){
 const done=JSON.parse(row.preparacao),moves=JSON.parse(row.falas);
 const falas=rounds({done,moves,early:!!row.antecipou,limit:row.limite}).map(m=>m.title);
 return {numero:row.numero,etapa:row.etapa,preparacao:done.map(k=>tasks[k][1]),limite:limits[row.limite]||'',prazo:!!row.prazo,antecipou:!!row.antecipou,falas,decisao:outcomes[row.decisao]||'',anual:row.anual,nota:row.nota,checklist:!!row.checklist};
}
