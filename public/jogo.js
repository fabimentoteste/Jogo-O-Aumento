'use strict';
const $=id=>document.getElementById(id),root=$('screen'),pop=$('pop');
const icons={
 play:'<path d="M5 4 Q5 2 7 3 L21 11 Q23 12 21 13 L7 21 Q5 22 5 20Z" fill="currentColor" stroke="none"/>',
 help:'<circle cx="12" cy="12" r="9.6"/><path d="M9 9a3 3 0 1 1 4.6 2.6Q12 12.5 12 14m0 3v.1"/>',
 time:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 chart:'<path d="M3 3v18h18M7 16v-4m6 4V5m6 11V9"/>',
 file:'<path d="M5 2h10l4 4v16H5zM9 11h6m-6 5h6M14 2v5h5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0m0-16a3.5 3.5 0 0 1 0 7m2 3q4 1 4 6"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
 phone:'<path d="M7 3H3C1 15 11 23 21 21v-5l-5-2-2 2q-4-2-6-6l2-2z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-4 0h8"/>',
 building:'<path d="M4 21V3h11v18m0-12h5v12M2 21h20M8 7h3m-3 4h3m-3 4h3"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m17 7-3 7-7 3 3-7z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 15h3v2H8z"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5 11-11"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
 print:'<path d="M6 9V3h12v6M6 18H3V9h18v9h-3M6 15h12v7H6z"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
const logo=`<svg class="logo" viewBox="0 0 40 44" fill="currentColor" aria-hidden="true"><path d="M5 41v-4h30v4zm3-6v-3c2-7 13-10 14-17l-8 6-4-1-5 3-3-5L13 6l-1-5 8 4c12 1 16 13 13 26H13c4-4 14-9 12-20 0 9-15 14-18 22z" fill-rule="evenodd"/><circle cx="14" cy="12" r="1.65" fill="#101925"/></svg>`;
const btn=(action,label,cl='',ico='')=>`<button class="${cl}" data-do="${action}">${ico?ic(ico):''}${label}</button>`;
const key='aumento.v1.3';
let state=fresh(),previous=null, prior=null, ordens=[];
try{const data=JSON.parse(localStorage.getItem(key));if(data){state=data.state;previous=data.previous;prior=data.prior;
 // Preserve a pergunta já aberta em partidas da versão anterior.
 if(Array.isArray(data.ordens))ordens=data.ordens;
 else if(['Reunião','Decisão'].includes(state.stage))ordens[state.moves.length]='original';
}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({state,previous,prior,ordens}))}catch{}}
const tag=t=>`<div class="tag">${t}</div>`;
const header=(home=false)=>`<header><div class="brand">${logo}<span>O Jogo da Negociação</span></div><nav>${home?btn('help','Como jogar','pill','help'):btn('notes','Anotações','pill','book')+btn('menu','<span class="sr">Menu da partida</span>','round','reset')}</nav></header>`;
const brand=()=>`<div class="heroArt"></div>${header(true)}<main class="home">
<section>${tag('Simulador de negociação')}<h1>O Aumento<span>.</span></h1>
<p>Há três anos na empresa, você assumiu novas responsabilidades. Seu salário continua o mesmo. A reunião com o diretor está marcada para sexta.</p>
<div class="salaries"><div><small>Salário atual</small><b>R$ 12.000</b></div><div><small>Seu objetivo</small><b>R$ 16.000</b></div></div>
<div class="notice">As escolhas desta partida são registradas de forma anônima para estudar como as pessoas negociam. <button data-do="privacy">Saiba mais</button></div>
 <div class="entry">${btn('start','Iniciar simulação','primary begin','play')}${btn('private','Jogar sem registrar','optout')}</div>
<div class="meta"><span>${ic('time')}10–15 min</span><span>${ic('user')}1 jogador</span><span>${ic('layers')}3 atos</span></div></section></main>`;
const acts=['Preparação','Reunião','Decisão','Relatório'];
const stage=()=>acts.indexOf(state.stage);
function head(i){return header()+`<div class="steps">${acts.map((t,n)=>`<span class="${n===i?'active':n<i?'past':''}">${n<i?ic('check'):''}${t}</span>`).join('')}</div>`}
const timeBar=()=>`<div class="clock"><span>Tempo disponível</span><b>${left(state)}h <small>/ 10h</small></b></div><div class="bar" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<left(state)?'lit':''}"></i>`).join('')}</div>`;
const plan=()=>`<div class="schedule">${ic('calendar')}<div><small>Reunião com Rafael</small><strong>${date(state)}, 16h</strong></div></div>${has(state,'processo')?btn('date',state.early?'Voltar para sexta':'Antecipar para quarta','link'):''}`;
const taskList=()=>Object.entries(tasks).map(([k,[icon,name,cost]])=>{
 const done=has(state,k),off=!done&&cost>left(state);
 return `<button class="task ${done?'done':''}" data-do="task.${k}" ${off?'disabled':''}>${ic(icon)}<span>${name}</span><b>${done?ic('check')+'<span class="sr">Concluída</span>':cost+'h'}</b></button>`}).join('');
function prep(){
 return head(0)+`<main class="page prep"><div class="intro">${tag('Ato I · Segunda-feira')}<h1>A preparação</h1><p>Você lidera o projeto Atlas há 18 meses. Tem 10 horas livres até a conversa sobre seu salário. Como vai usá-las?</p></div>
 <aside class="panel budget">${timeBar()}${plan()}${btn('before','Ir para a reunião','primary wide','play')}<small>${left(state)?'Você pode entrar antes de usar todo o tempo.':'Seu tempo de preparação acabou.'}</small></aside>
 <div class="tasks"><div class="mini"> <strong>${left(state)}h disponíveis</strong>${btn("before","Ir para a reunião","link")}</div>${taskList()}</div></main>`;
}
function option(action,t,i,sub=''){return `<button class="option" data-do="${action}"><b>${'ABCDEFGHIJ'[i]}</b><span>${t}${sub?`<small>${sub}</small>`:''}</span></button>`}
// Só a apresentação muda. O motor e o registro continuam usando o código da escolha.
function embaralhar(itens,id){
 const rodada=state.moves.length; // 0 a 3 para as falas, 4 para a decisão
 const porId=new Map(itens.map(item=>[id(item),item]));
 let ordem=ordens[rodada];
 if(ordem==='original')ordem=[...porId.keys()];
 if(!Array.isArray(ordem)||ordem.length!==itens.length||new Set(ordem).size!==itens.length||!ordem.every(k=>porId.has(k))){
  ordem=[...porId.keys()];
  for(let i=ordem.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [ordem[i],ordem[j]]=[ordem[j],ordem[i]];
  }
 }
 ordens[rodada]=ordem;
 return ordem.map(k=>porId.get(k));
}
const feedback=()=>state.moves.length?rounds(state).at(-1).reply:'Tenho uns minutos antes da próxima reunião. Você queria conversar sobre seu salário, certo?';
function talk(){
 let n=state.moves.length;
 return head(1)+`<main class="page talk"><div class="intro">${tag('Ato II · '+date(state)+' · 16h')}<h1>${['A abertura','A conversa','Sua proposta','A última troca'][n]}</h1></div>
 <section class="portrait panel"><div class="scene"></div><div class="word"><strong>Rafael Mendes</strong><small>Diretor de projetos</small><blockquote>“${feedback()}”</blockquote></div></section>
 <div class="answers">${n?`<details class="last"><summary>Sua última fala</summary><p>${rounds(state).at(-1).title}</p></details>`:''}<div class="ask">${n===0?'Como você começa?':n===2?'O que você propõe?':'O que você diz?'} <small>${n+1} de 4</small></div>${embaralhar(choices(state),c=>c.id).map((c,i)=>option('say.'+c.id,c.title,i)).join('')}</div></main>`;
}
function terms(o){
 return `<div class="terms"><div>Salário mensal agora<b>${money(o.now)}</b></div>${promoted(o)?`<div>A partir do 4º mês<b>${money(o.next)}</b></div>`:''}${o.bonus?`<div>Bônus único no 12º mês<b>${money(o.bonus)}</b></div>`:''}<div>Total em 12 meses<b>${money(total(o))}</b></div></div>${o.bonus?'<p class="fine">O bônus exige 12 meses de permanência. Se sair antes, perde o bônus.</p>':''}`;
}
function decide(){
 const s=state,o=offer(s),any=total(o)>144000;
 let opts=[];
 if(any)opts.push(['formal','Pedir o termo e assinar','Conferir com o RH os valores, as condições e as datas antes de aceitar.'],['aceitar','Aceitar de boca','Começar o novo combinado hoje e deixar o registro para depois.']);
 if(has(s,'externa'))opts.push(['sair','Aceitar a oferta externa','R$ 15 mil por mês. O deslocamento diário aumenta em duas horas.']);
 if(has(s,'colega'))opts.push(['interno','Disputar a vaga em Operações','Manter o salário atual e entrar na seleção para a vaga de R$ 17 mil.']);
 opts.push(['rever','Marcar nova conversa em 30 dias','Manter as condições atuais e agendar uma revisão com Rafael e o RH.'],['recusar','Encerrar sem compromisso','Permanecer no cargo atual, sem nova data.']);
 const speech=promoted(o)?'Rafael enviou seu nome na quarta. Na quinta, o comitê aprovou sua promoção à liderança do Atlas para o próximo trimestre.':any?'Rafael consultou o RH e conseguiu uma exceção de retenção. Esta é a proposta final para você ficar.':'Rafael encerrou a reunião sem oferecer uma mudança na remuneração. Você ainda pode definir o próximo passo.';
 return head(2)+`<main class="page decision"><div class="intro">${tag('Ato III · '+(promoted(o)?'Quinta-feira':date(s)))}<h1>A decisão</h1><p>${speech}</p></div>
 <aside class="panel deal"><h2>${any?'Proposta de Rafael':'Condições atuais'}</h2>${terms(o)}<p class="fine">Seu pedido de R$ 16 mil por mês equivale a R$ 192 mil em um ano.</p>${s.limit?`<p class="criteria">Seu mínimo para ficar<br><strong>${limits[s.limit]}</strong></p>`:''}${has(s,'externa')?'<p class="criteria">Oferta externa até sexta às 18h<br><strong>R$ 180 mil em 12 meses</strong></p>':''}</aside>
 <div class="answers"><div class="ask">Qual é sua decisão?</div>${embaralhar(opts,item=>item[0]).map(([k,t,sub],i)=>option('choose.'+k,t,i,sub)).join('')}</div></main>`;
}
const formatGrade=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
function elementReport(a){
 const grades=gradesOf(a.dims);
 return `<section class="panel harvard"><div class="eyebrow">Preparação · Ato I</div><h2>Os 7 elementos de Harvard</h2>
 <p>As notas de 0 a 10 mostram o que você investigou antes da reunião. Com 10 horas, você precisa escolher onde investir. É possível fazer uma ótima preparação sem tirar 10 em tudo.</p>
 ${a.dims.map(([name,points,max,feedback])=>{
 const n=grades[name],old=prior?.grades?.[name];
 return `<div class="dimension">
 <div class="gradeHead"><h3>${name}</h3><strong>${formatGrade(n)}<small> / 10</small></strong></div>
 <div class="meter" aria-hidden="true"><i style="width:${n*10}%"></i></div>
 ${Number.isFinite(old)?`<small class="oldGrade">Partida anterior · ${formatGrade(old)}/10</small>`:''}
 <p>${feedback}</p></div>`
 }).join('')}
 <details><summary>Como as notas são calculadas?</summary>
 <p>Cada nota corresponde aos pontos obtidos no elemento divididos pelo máximo dele e multiplicados por 10. O jogo arredonda a exibição para uma casa decimal. Zero indica que você não realizou uma ação pontuada nesse elemento. Dez indica que você cumpriu o critério máximo do caso.</p>
 <p>${a.dims.map(([name,v,m])=>name+' '+v+'/'+m).join(' · ')}.</p>
 <p>A pesquisa soma os pontos originais dos seis primeiros elementos e multiplica por 25 ÷ 37, com arredondamento e teto de 25. Compromissos entra separadamente pelo prazo. Antecipar a reunião vale 20, verificar a data e manter a sexta vale 5, e não verificar vale 0. O uso das informações vale até 15. As falas valem até 25 pela forma de conduzir a conversa e a decisão final vale até 15.</p>
 <p>A escala foi criada para este simulador. Ela descreve suas escolhas nesta partida e não é uma avaliação oficial de Harvard nem um teste de aptidão.</p></details></section>`;
}
let currentReportUrl=null;
function releaseReport(){
 if(currentReportUrl)URL.revokeObjectURL(currentReportUrl);
 currentReportUrl=null;
}
function arquivoPdf(bytes,filename){
 const blob=new Blob([bytes],{type:'application/pdf'});
 let file=null;
 try{
  const candidate=new File([blob],filename,{type:blob.type});
  if(navigator.share&&navigator.canShare?.({files:[candidate]}))file=candidate;
 }catch{}
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 return {blob,file,ios};
}
function exportReport(){
 try{
  releaseReport();
  const filename='O-Aumento-Relatorio.pdf';
  const {blob,file,ios}=arquivoPdf(reportPdf(state,prior),filename);
  const saveAs=typeof window.showSaveFilePicker==='function'&&window.self===window.top;
  // O compartilhamento e a gravação direta não dependem de links blob:.
  try{currentReportUrl=URL.createObjectURL(blob)}catch{}
  if(!currentReportUrl&&!file&&!saveAs)throw Error('Sem opção de exportação');
  const nativeIOS=ios&&file;
  modal('Salvar PDF',`<p>O relatório de quatro páginas inclui suas notas, a análise das escolhas e a conversa com Rafael.</p>
  ${nativeIOS?'<button type="button" id="fileShare" class="primary wide">Baixar PDF</button>':''}
  ${currentReportUrl?`<a id="pdfDownload" class="exportLink wide ${nativeIOS?'secondary':'primary'}" href="${currentReportUrl}" download="${filename}">${nativeIOS?'Usar download direto':'Baixar PDF'}</a>`:''}
  <p class="fine" role="status" id="pdfStatus">${nativeIOS?'No menu de compartilhamento, escolha Salvar em Arquivos.':''}</p>
  ${saveAs?'<button type="button" id="pdfSaveAs" class="secondary wide">Salvar como…</button>':''}
  ${file&&!nativeIOS?'<button type="button" id="fileShare" class="secondary wide">Compartilhar PDF</button>':''}
  ${currentReportUrl?`<a id="pdfOpen" class="exportLink wide secondary" href="${currentReportUrl}" target="_blank" rel="noopener">Abrir PDF</a>`:''}
  ${btn('print','Imprimir relatório','secondary wide','print')}`,'Relatório da partida');
  const status=$('pdfStatus');
  const alternative=saveAs?'Salvar como…':file&&!nativeIOS?'Compartilhar PDF':'Abrir PDF';
  if(currentReportUrl){
   $('pdfDownload').onclick=()=>{
    status.textContent=`Download solicitado. Procure ${filename} em Downloads. Se o arquivo não aparecer, use “${alternative}”.`;
   };
   $('pdfOpen').onclick=()=>{
    status.textContent=ios?'No PDF, toque em Compartilhar e escolha Salvar em Arquivos.':'Use o botão de download na nova aba. Se ela não abrir, tente Imprimir relatório e selecione Salvar como PDF.';
   };
  }
  if(file)$('fileShare').onclick=async()=>{
   status.textContent=ios?'Escolha Salvar em Arquivos e confirme em Salvar.':'Escolha onde enviar ou salvar o PDF.';
   try{
    await navigator.share({files:[file]});
    status.textContent='PDF enviado ao menu de compartilhamento.';
   }catch(err){
    status.textContent=err.name==='AbortError'?'Compartilhamento cancelado.':'Não foi possível compartilhar. Tente '+(currentReportUrl?'o download direto.':'Imprimir relatório.');
   }
  };
  if(saveAs)$('pdfSaveAs').onclick=async()=>{
   const button=$('pdfSaveAs');
   button.disabled=true;
   status.textContent='Escolha onde salvar o PDF.';
   try{
    const handle=await window.showSaveFilePicker({suggestedName:filename,types:[{description:'Relatório em PDF',accept:{'application/pdf':['.pdf']}}]});
    const stream=await handle.createWritable();
    await stream.write(blob);
    await stream.close();
    status.textContent='Arquivo salvo como '+handle.name+'.';
   }catch(err){
    status.textContent=err.name==='AbortError'?'Salvamento cancelado.':'Não foi possível salvar nesse local. Tente '+(currentReportUrl?'Abrir PDF.':'Imprimir relatório.');
   }finally{button.disabled=false}
  };
 }catch{
  modal('PDF indisponível','<p>Não foi possível gerar o arquivo neste navegador. Você pode tentar salvar pela impressão.</p>'+btn('print','Imprimir relatório','secondary wide','print'));
 }
}

function report(){
 const s=state,r=result(s),a=assess(s),o=offer(s);
 const metric=(t,n,d)=>`<div><small>${t}</small><b>${n}<small> / ${d}</small></b><div class="meter"><i style="width:${n*100/d}%"></i></div></div>`;
 const gap=total(r)-192000;
 return head(3)+`<main class="report page"><div class="intro">${tag('Relatório da partida')}<h1>${outcomes[s.decision]}</h1><p>${a.why}</p><div class="actions">${btn('pdf','Salvar PDF','primary','file')}</div></div>
 <div class="grid2"><section class="panel"><h2>Qualidade das decisões</h2><div class="big">${a.score}<span> / 100</span></div><div class="scores">${metric('Preparação',a.prep,60)}${metric('Execução',a.exec,25)}${metric('Decisão',a.decision,15)}</div><div class="prepdetail"><strong>Como você se preparou</strong><div>Pesquisa <b>${a.pesquisa}/25</b></div><div>Prazo do comitê <b>${a.prazo}/20</b></div><div>Uso das informações <b>${a.uso}/15</b></div></div>
 <p class="fine">${s.early?'Você deu a Rafael tempo para encaminhar o pedido.':has(s,'processo')?'Você viu a data e manteve a sexta. A janela de promoção fechou na quinta.':'O comitê se reuniu antes da conversa. Você não verificou o prazo na preparação.'} O valor em reais é avaliado à parte.</p>
 <details><summary>Onde usei as informações?</summary>${a.criterios.map(([ok,t])=>`<p class="fine"><strong>${ok?'5/5':'0/5'}</strong> · ${t}</p>`).join('')}</details></section>
 <section class="panel"><h2>Resultado em 12 meses</h2><div class="big">${a.earned?'+ '+money(a.earned):'Sem ganho extra'}</div>${terms(r)}<p class="fine">${gap?money(Math.abs(gap))+(gap>0?' acima':' abaixo')+' da sua meta anual.':'Você alcançou a meta anual.'} Projeção bruta de 12 salários e bônus, sem 13º, benefícios ou impostos. Base anterior de R$ 144 mil.</p></section></div>
 ${prior?`<section class="panel previous"><h2>Na partida anterior</h2><p>${prior.name} · ${prior.rubrica===2?prior.score+"/100":"escala anterior"} · ${money(prior.total)} em 12 meses. ${prior.early!==s.early?'Desta vez, você mudou o dia da reunião.':''}</p></section>`:''}
 <section class="panel"><div class="eyebrow">Seu perfil nesta partida</div><h2>${a.profile}</h2><p>${a.note}</p><div class="chips">${s.done.map(k=>`<span>${tasks[k][1]} · ${tasks[k][2]}h</span>`).join('')}</div></section>
 ${elementReport(a)}
 <section class="panel"><h2>O que fez diferença</h2>${a.steps.map(x=>`<p class="insight">${x}</p>`).join('')}
 ${total(o)!==total(r)?`<p>Na mesa, Rafael ofereceu ${money(total(o))} em 12 meses. Sua escolha final resultou em ${money(total(r))}.</p>`:''}
 <details><summary>Qual era o melhor pacote possível?</summary><p>Neste cenário, o comitê podia aprovar R$ 16 mil a partir do quarto mês e R$ 25 mil por um ano de permanência. Total de R$ 205 mil. ${total(r)<205000?`A diferença de ${money(205000-total(r))} depende de aceitar essas condições.`:'Você atingiu esse valor.'}</p><p>Uma rota possível era mapear a aprovação, antecipar a reunião, ler a política e medir o impacto do Atlas. Depois, ouvir Rafael, apresentar os números, combinar promoção e bônus e oferecer um plano de transição.</p></details></section>
 <section class="panel"><details><summary>Rever a conversa com Rafael</summary>${transcript()}</details></section>
 <section class="panel real"><div class="eyebrow">Seu caso específico</div><h2>Vai pedir um aumento, e quer ajuda para se preparar?</h2><p>Chegue mais preparado para a sua negociação com nosso checklist.</p>${btn('lista','Abrir checklist','primary','book')}</section>
 <div class="actions">${btn('again','Jogar novamente','primary','reset')}${btn('pdf','Salvar PDF','secondary','file')}${btn('print','Imprimir','secondary','print')}</div></main>`;
}
function transcript(){return rounds(state).map((a,i)=>`<p><strong>Você · ${a.pts} de ${[6,7,7,5][i]} pontos</strong><br>${a.title}</p>${a.reply?`<p><strong>Rafael</strong><br>${a.reply}</p>`:''}`).join('')}
function modal(title,body,kicker=''){
 pop.innerHTML=`<div class="close">${btn('close','<span class="sr">Fechar</span>','round','close')}</div>${kicker?tag(kicker):''}<h2 id="popTitle">${title}</h2>${body}`;
 if(!pop.open)pop.showModal();
 pop.scrollTop=0;
}
function note(k){
 const [icon,name,cost,desc,source,info]=tasks[k];
 return `<p>${info}</p>${k==='limite'?`<strong>${limits[state.limit]}</strong>`:''}`;
}
function showTask(k){
 const [ico,t,c,d,src,info]=tasks[k];
 if(has(state,k))return modal(src,note(k)+(k==='processo'?plan():'')+btn('close','Continuar','primary wide'),'Anotação · '+c+'h');
 if(c>left(state))return;
 modal(t,`<p>${d}</p><p class="fine">Ao confirmar, você usa ${c}h das ${left(state)}h disponíveis. Essa escolha não pode ser desfeita.</p>`+(k==='limite'?`<p>Qual é o mínimo para ficar no cargo atual?</p>`+Object.entries(limits).map(([code,txt],i)=>option('take.limite.'+code,txt,i)).join(''):btn('take.'+k,'Investir '+c+'h','primary wide','time')),'Preparação');
}
function render(top=true){
 root.className=stage()<0?'cover':'inner';
 root.innerHTML=stage()<0?brand():[prep,talk,decide,report][stage()]();
 save();registrar(state);
 if(top){window.scrollTo(0,0);const h=document.querySelector('h1');h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
}
function reset(){
 releaseReport();
 if(stage()===3&&previous&&!previous.grades)previous.grades=gradesOf(elements(state));
 state=fresh();ordens=[];render()
}
function act(cmd){
 const [action,k,l]=cmd.split('.'),s=state;
 if(pop.open)pop.close();
 switch(action){
 case 'close':return;
 case 'start':case 'private':if(stage()!==-1)return;
 if(action==='start'&&globalThis.crypto?.randomUUID)s.partida=crypto.randomUUID();
 s.stage=acts[0];render();return;
 case 'privacy':return modal('Como funciona o registro','<p>Cada partida ganha um código aleatório novo. O estudo conta partidas, inclusive as incompletas, e registra as ações do jogo, o prazo, as falas, a decisão, o valor, a nota e se você abriu o checklist.</p><p>O registro não inclui nome, e-mail, IP, identificador de conta ou respostas do checklist. O acesso ao site pode exigir login. O painel mostra as partidas ao responsável pelo jogo.</p><p>Você pode jogar sem registrar. Seu progresso ainda fica neste navegador quando disponível.</p>'+btn('close','Entendi','primary wide'));
 case 'lista':if(stage()===3){s.pediu=true;save();registrar(s);abrirLista()}return;
 case 'help':return modal('Como jogar',`<p>Você tem três anos de casa e lidera o Atlas há 18 meses. Seu objetivo é passar de R$ 12 mil para R$ 16 mil por mês.</p><p><strong>1 · Preparação</strong><br>Escolha como gastar 10 horas. Toque em uma ação para ver o custo antes de confirmar. O relógio só anda pelas suas escolhas.</p><p><strong>2 · Reunião</strong><br>Converse com Rafael em quatro falas. Suas descobertas abrem opções e ficam em Anotações.</p><p><strong>3 · Decisão</strong><br>Compare o que está em jogo, escolha como encerrar e consulte seu relatório.</p><p class="fine">Caso fictício. O progresso é salvo neste navegador quando o armazenamento local está disponível.</p>`+btn('close','Entendi','primary wide'));
 case 'menu':return modal('Sua partida',btn('close','Continuar jogando','primary wide')+btn('help','Como jogar','secondary wide')+btn('again','Recomeçar','secondary wide'));
 case 'again':if(stage()===3)return reset();return modal('Recomeçar?', '<p>Suas escolhas nesta partida serão descartadas.</p>'+btn('reset','Sim, recomeçar','primary wide')+btn('close','Continuar partida','secondary wide'));
 case 'reset':return reset();
 case 'notes':return modal('Anotações',`<p>Salário atual de R$ 12 mil. Meta de R$ 16 mil. Reunião com Rafael na ${date(s).toLowerCase()}, às 16h.</p>${s.done.length?s.done.map(t=>`<article><strong>${tasks[t][4]} · ${tasks[t][2]}h</strong>${note(t)}</article>`).join(''):'<p>Suas descobertas vão aparecer aqui.</p>'}${s.moves.length?'<h2>Conversa</h2>'+transcript():''}`+btn('close','Voltar','primary wide'));
 case 'task':return showTask(k);
 case 'take':
 if(stage()!==0||has(s,k)||left(s)<tasks[k][2])return;
 if(k==='limite')s.limit=l;
 s.done.push(k);render(false);return showTask(k);
 case 'date':
 if(stage()!==0||!has(s,'processo'))return;
 s.early=!s.early;render(false);return modal('Reunião confirmada',`<p>Rafael aceitou o horário de ${date(s).toLowerCase()}, às 16h. ${s.early?'Você ainda pode usar as horas disponíveis antes da reunião.':'O comitê já terá se reunido quando vocês conversarem.'}</p>`+btn('close','Continuar','primary wide'),'Agenda');
 case 'before':return modal('Entrar na reunião?',plan()+`<p>${left(s)?`Você ainda tem ${left(s)}h. Ao entrar, a preparação termina.`:'Suas anotações estarão disponíveis durante a conversa.'}</p>`+btn('meet','Entrar na reunião','primary wide','play')+btn('close','Voltar à preparação','secondary wide'));
 case 'meet':s.stage=acts[1];render();return;
 case 'say':if(stage()!==1||!choices(s).some(a=>a.id===k))return;
 s.moves.push(k);if(s.moves.length===4)s.stage=acts[2];render();return;
 case 'choose':return modal(outcomes[k],`<p>${({formal:'O RH vai enviar o termo com os valores e prazos da proposta. Você assina após a conferência.',aceitar:'Você confia na palavra de Rafael e aceita sem assinar um termo.',rever:'A proposta atual sai da mesa. Você e Rafael agendam a conversa com o RH para daqui a 30 dias.',recusar:'A conversa termina sem aumento nem data para revisão.',interno:'Você abre mão de um acordo agora e se candidata à vaga. Não há garantia de aprovação.',sair:'Você aceita a oferta formal e deixa a empresa. A nova vaga exige trabalho presencial.'})[k]}</p><p class="fine">Essa decisão encerra a partida.</p>`+btn('end.'+k,'Confirmar e ver relatório','primary wide')+btn('close','Rever opções','secondary wide'),'Decisão final');
 case 'end':if(stage()!==2)return;s.decision=k;s.stage=acts[3];prior=previous;previous={rubrica:2,name:outcomes[k],score:assess(s).score,grades:gradesOf(elements(s)),total:total(result(s)),early:s.early};render();return;
 case 'pdf':if(stage()===3)exportReport();return;
 case 'print':{
 const ds=[...document.querySelectorAll('details:not([open])')];ds.forEach(d=>d.open=true);window.addEventListener('afterprint',()=>ds.forEach(d=>d.open=false),{once:true});window.print();return;}
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)act(b.dataset.do)});
render();
