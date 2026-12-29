const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els={},salvos={},contador={};
let marcados=[],compartilhado;
const document={getElementById:k=>els[k]??={showModal(){this.open=true},close(){this.open=false}},
 querySelector:()=>({focus(){},setAttribute(){}}),addEventListener(){}};
els.roteiro={querySelector:()=>contador,querySelectorAll:()=>marcados.map(value=>({value}))};
const ctx=vm.createContext({document,window:{scrollTo(){}},localStorage:{getItem:k=>salvos[k],setItem:(k,v)=>{salvos[k]=v}},
 navigator:{userAgent:'Chrome'},Blob,File,URL});
const run=code=>vm.runInContext(code,ctx);
for(const [,name] of fs.readFileSync('jogo.html','utf8').matchAll(/script src="([^?]+)\?/g))run(fs.readFileSync('public/'+name,'utf8'));
function verificar(pdf){
 const raw=Buffer.from(pdf).toString('ascii');
 assert(raw.startsWith('%PDF-1.4'));
 assert.equal((raw.match(/\/Type \/Page /g)||[]).length,2);
 const campos=[...raw.matchAll(/\/T \(item(\d+)\).*?\/V \/(Off|Yes)/g)];
 assert.equal(campos.length,35);
 assert.deepEqual(campos.filter(c=>c[2]==='Yes').map(c=>Number(c[1])-1),marcados);
 assert.equal(contador.textContent,marcados.length+' de 35 itens verificados');
 assert.deepEqual(JSON.parse(salvos['aumento.checklist.local']),marcados);
}
async function testar(){
 run('abrirLista()');
 assert(els.pop.innerHTML.includes('download="O-Aumento-Checklist.pdf"'));
 for(const itens of [[],[0,2,9,34],Array.from({length:35},(_,i)=>i),[12]]){
  marcados=itens;
  els.roteiro.onchange();
  assert.equal(els.baixarLista.href,els.abrirPdfLista.href);
  verificar(await (await fetch(els.baixarLista.href)).arrayBuffer());
 }
 ctx.navigator={userAgent:'iPhone',canShare:()=>true,share:async({files})=>{compartilhado=files[0]}};
 run('abrirLista()');
 let cancelou=false;
 await els.baixarLista.onclick({preventDefault:()=>{cancelou=true}});
 assert(cancelou);
 assert.equal(compartilhado.name,'O-Aumento-Checklist.pdf');
 verificar(await compartilhado.arrayBuffer());
 ctx.navigator.share=async()=>{throw {name:'AbortError'}};
 await els.baixarLista.onclick({preventDefault(){}});
 assert.match(els.avisoLista.textContent,/cancelado/);
 console.log('Checklist em PDF verificado com 0, 1, 4 e 35 marcações e compartilhamento simulado no iPhone.');
}
testar().catch(err=>{console.error(err);process.exitCode=1});
