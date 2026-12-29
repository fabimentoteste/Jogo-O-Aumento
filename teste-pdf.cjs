const fs=require('fs'),vm=require('vm'),assert=require('assert');
const tags=[...fs.readFileSync('jogo.html','utf8').matchAll(/script src="(.*?)"/g)];
const data={},doc={getElementById:n=>data[n]??={showModal(){},close(){}},querySelector:()=>({focus(){},setAttribute(){}}),addEventListener(){}};
let shared;
const ctx=vm.createContext({document:doc,window:{scrollTo(){}},localStorage:{setItem(){},getItem(){}},navigator:{canShare:()=>true,share:({files})=>{shared=files[0]}},Blob,File,URL});
const run=code=>vm.runInContext(code,ctx);
for(const [,file] of tags)run(fs.readFileSync('public/'+file.split('?')[0],'utf8'));
const samples=[
 {done:['processo','diretor','limite','politica','resultados'],early:true,limit:'ano',moves:['ponte','numeros','dupla','entrega'],decision:'formal'},
 {done:[],moves:['ameaca','tempo','insistir','forcar'],decision:'rever'},
 {done:['processo','colega','externa','limite','politica','ensaio'],early:true,limit:'ano',moves:['direto','tempo','insistir','fixo'],decision:'aceitar'}
];
for(let i=0;i<samples.length;i++){
 const s=samples[i];
 run(`state={...fresh(),...${JSON.stringify(s)},stage:'Relatório'};prior={grades:gradesOf(elements(fresh())),score:70,name:'Revisão agendada',total:144000};render();act('pdf')`);
 const bytes=run('reportPdf(state,prior)');
 assert.equal(Buffer.from(bytes.slice(0,8)).toString(),'%PDF-1.4');
 assert(data.pop.innerHTML.includes('Baixar PDF')&&data.pop.innerHTML.includes('Abrir PDF'));
 if(!i){
  assert(data.pop.innerHTML.includes('Compartilhar PDF'));data.fileShare.onclick();
  assert(shared.name.endsWith('.pdf')&&shared.type==='application/pdf'&&shared.size===bytes.length);
  ctx.navigator={};
 }else assert(!data.pop.innerHTML.includes('id="fileShare"'));
 if(process.argv[2])fs.writeFileSync(process.argv[2]+'/partida'+i+'.pdf',bytes);
}
async function testarExportacao(){
 const abrir=()=>run("act('pdf')");
 const mensagem=()=>data.pdfStatus.textContent;
 assert(!data.pop.innerHTML.includes('id="pdfSaveAs"'));
 assert(data.pop.innerHTML.includes('download="O-Aumento-Relatorio.pdf"'));
 assert.strictEqual(data.pdfDownload.onclick(),undefined);
 assert.match(mensagem(),/Downloads.*Abrir PDF/);
 const arquivo=await (await fetch(run('currentReportUrl'))).arrayBuffer();
 assert.deepStrictEqual(Buffer.from(arquivo),Buffer.from(run('reportPdf(state,prior)')));
 let saved,closed=false;
 ctx.window.showSaveFilePicker=async options=>({name:options.suggestedName,createWritable:async()=>({
  write:async blob=>{saved=Buffer.from(await blob.arrayBuffer())},close:async()=>{closed=true}
 })});
 abrir();
 assert(data.pop.innerHTML.includes('id="pdfSaveAs"'));
 await data.pdfSaveAs.onclick();
 assert(closed&&!data.pdfSaveAs.disabled);
 assert.deepStrictEqual(saved,Buffer.from(arquivo));
 assert.match(mensagem(),/Arquivo salvo como O-Aumento-Relatorio.pdf/);
 for(const name of ['AbortError','NotAllowedError']){
  ctx.window.showSaveFilePicker=async()=>{throw {name}};
  await data.pdfSaveAs.onclick();
  assert.match(mensagem(),name==='AbortError'?/cancelado/:/Não foi possível/);
  assert(!data.pdfSaveAs.disabled);
 }
 delete ctx.window.showSaveFilePicker;
 for(const userAgent of ['iPhone','iPad','Macintosh']){
  shared=null;
  ctx.navigator={userAgent,maxTouchPoints:5,canShare:()=>true,share:async({files})=>{shared=files[0]}};
  abrir();
  assert.match(data.pop.innerHTML,/id="fileShare"[^>]*>Baixar PDF/);
  assert.match(data.pop.innerHTML,/Usar download direto/);
  await data.fileShare.onclick();
  assert.deepStrictEqual(Buffer.from(await shared.arrayBuffer()),Buffer.from(arquivo));
  ctx.navigator.share=async()=>{throw {name:'AbortError'}};
  await data.fileShare.onclick();
  assert.match(mensagem(),/cancelado/);
  data.pdfOpen.onclick();
  assert.match(mensagem(),/Salvar em Arquivos/);
 }
 ctx.URL={revokeObjectURL(){},createObjectURL(){throw Error('blob unsupported')}};
 abrir();
 assert(data.pop.innerHTML.includes('id="fileShare"')&&!data.pop.innerHTML.includes('href="null"'));
 ctx.navigator={};
 abrir();
 assert.match(data.pop.innerHTML,/Imprimir relatório/);
 console.log('PDF verificado: download, gravação local, compartilhamento, cancelamento e impressão alternativa.');
}
testarExportacao().catch(e=>{console.error(e);process.exitCode=1});
