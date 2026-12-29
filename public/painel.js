'use strict';
const el=k=>document.getElementById(k);
const valor=v=>v==null?'—':'R$ '+Number(v).toLocaleString('pt-BR');
const sim=v=>v?'Sim':'Não';
const painel=el('partidas'),painelStatus=el('status');
let cursor=0;
function node(parent,tag,value){
 const elem=document.createElement(tag);if(value!=null)elem.textContent=value;
 parent.append(elem);return elem;
}
function card(p){
 const d=node(painel,'details');d.className='panel';
 const head=node(d,'summary');
 node(head,'span','Partida '+p.numero+'  ·  ');
 head.append(p.decisao?`${p.decisao}  ·  ${valor(p.anual)}  ·  ${p.nota}/100`:p.etapa+' em andamento');
 const campo=(nome,txt)=>{const pp=node(d,'p');node(pp,'strong',nome+' · ');pp.append(txt)};
 campo('Preparação',p.preparacao.join(' • ')||'Sem ações registradas');
 campo('Verificou o prazo',sim(p.prazo));campo('Antecipou para quarta',sim(p.antecipou));
 if(p.limite)campo('Limite',p.limite);
 p.falas.forEach((f,i)=>campo('Fala '+(i+1),f));
 if(p.decisao)campo('Abriu o checklist',sim(p.checklist));
}
async function ler(antes){
 const res=await fetch('/api/painel'+(antes?'?antes='+antes:''),{cache:'no-store'});
 if(!res.ok)throw Error();
 return res.json();
}
function bloqueio(v){
 for(const id of ['atualizar','mais','csv'])el(id).disabled=v;
}
async function carregar(inicio){
 bloqueio(true);
 painelStatus.textContent='Consultando partidas…';
 try{
 const {totais:t,itens,mais}=await ler(inicio?0:cursor);
 if(inicio){
  painel.replaceChildren();
  const wrap=el('indicadores');wrap.replaceChildren();
  for(const [title,value] of [['Iniciadas',t.partidas],['Concluídas',t.concluidas],['Abriram o checklist',t.listas],['Não verificaram o prazo',t.ignorou],['Reunião de quarta',t.quarta],['Nota média',t.media==null?'—':t.media.toLocaleString('pt-BR')]]){
   const box=node(wrap,'section',title);box.className='panel';node(box,'strong',value).className='stat';
  }
 }
 itens.forEach(card);
 cursor=itens.at(-1)?.numero||0;el('mais').hidden=!mais;
 painelStatus.textContent=t.partidas?'Selecione uma partida para ver as escolhas.':'Ainda não há partidas registradas.';
 }catch{painelStatus.textContent='Não foi possível consultar as partidas. Confirme seu acesso e tente atualizar.'}
 finally{bloqueio(false);el('csv').disabled=!painel.children.length}
}
async function exportar(){
 bloqueio(true);
 try{
 const rows=[['Partida','Etapa','Preparação','Limite','Verificou prazo','Antecipou','Abertura','Fala 2','Fala 3','Fala 4','Decisão','Total em 12 meses (R$)','Nota','Abriu checklist']];
 let n=0;
 do{
  const {itens,mais}=await ler(n);
  for(const p of itens)rows.push([p.numero,p.etapa,p.preparacao.join(' | '),p.limite,sim(p.prazo),sim(p.antecipou),...Array.from({length:4},(_,i)=>p.falas[i]||''),p.decisao,p.anual,p.nota,p.decisao?sim(p.checklist):'']);
  n=mais?itens.at(-1).numero:0;
 }while(n);
 const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
 const link=node(document.body,'a');link.href=url;link.download='O-Aumento-Partidas.csv';link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch{painelStatus.textContent='A exportação falhou. Tente novamente.'}finally{bloqueio(false)}
}
el('atualizar').onclick=()=>carregar(true);el('mais').onclick=()=>carregar(false);el('csv').onclick=exportar;carregar(true);

