'use strict';
// Somente escolhas fechadas desta partida. Nunca serializar o localStorage inteiro.
let ultimoEnvio='';
function registrar(s){
 if(!s.partida||typeof fetch!=='function')return;
 const {partida,done,limit,early,moves,stage,decision}=s;
 const body=JSON.stringify({partida,done,limit,early,moves,stage,decision,pediu:!!s.pediu});
 if(body===ultimoEnvio)return;
 ultimoEnvio=body;
 enviar(body,0);
}
async function enviar(body,n){
 try{
  const response=await fetch('/api/partida',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,referrerPolicy:'no-referrer',cache:'no-store'});
  if(response.ok||response.status===400)return;
 }catch{}
 if(n<2&&ultimoEnvio===body)setTimeout(()=>{if(ultimoEnvio===body)enviar(body,n+1)},1500*(n+1));
}
const roteiro=[
 ['Interesses','Defini meu salário-alvo.','Estabeleci o mínimo aceitável.','Ordenei minhas prioridades além do salário.','Identifiquei as preocupações do meu gestor.','Entendi as prioridades da empresa.'],
 ['Alternativas','Avaliei o que acontece se eu continuar como estou.','Investiguei oportunidades internas.','Consultei opções fora da empresa.','Escolhi a melhor alternativa que posso realmente executar.','Avaliei como a equipe reagiria à minha saída.'],
 ['Opções','Explorei bônus e remuneração variável.','Verifiquei as condições para uma promoção.','Considerei benefícios e flexibilidade.','Preparei três combinações de propostas.','Comparei os valores e os prazos de cada pacote.'],
 ['Legitimidade','Pesquisei salários de funções equivalentes.','Documentei minhas entregas.','Medi o impacto do meu trabalho.','Listei as responsabilidades que assumi.','Conheço os critérios de remuneração da empresa.'],
 ['Relacionamento','Avaliei o nível de confiança com meu gestor.','Identifiquei conflitos pendentes.','Considerei as pressões sobre meu gestor.','Pensei em como ele pode interpretar meu pedido.','Planejei como reagir se ouvir uma negativa.'],
 ['Comunicação','Preparei minha abertura.','Listei perguntas abertas.','Antecipei possíveis objeções.','Preparei respostas para essas objeções.','Ensaiei a conversa.'],
 ['Compromissos','Sei quem aprova uma mudança de salário.','Confirmei o prazo para apresentar o pedido.','Verifiquei quando o orçamento será definido.','Listei o que preciso registrar por escrito.','Defini o próximo passo se a conversa ficar em aberto.']
];
function abrirLista(){
 const chave='aumento.checklist.local';
 let itens=[];
 try{const raw=JSON.parse(localStorage.getItem(chave));if(Array.isArray(raw))itens=raw}catch{}
 const html=roteiro.map(([titulo,...grupo],i)=>`<fieldset><legend>${titulo}</legend>${grupo.map((txt,j)=>`<label><input type="checkbox" value="${5*i+j}" ${itens.includes(5*i+j)?'checked':''}><span>${txt}</span></label>`).join('')}</fieldset>`).join('');
 const filename='O-Aumento-Checklist.pdf';
 modal('Minha negociação',`<p class="fine">Suas marcações ficam apenas neste navegador, quando o armazenamento local está disponível. O total indica quantos itens você já verificou.</p><div id="roteiro"><div class="contador" aria-live="polite"></div>${html}</div>
 <div class="listaExport">
 <p class="fine">Baixe o checklist em branco ou com os itens que você já marcou.</p>
 <a id="baixarLista" class="exportLink primary wide" download="${filename}">${ic('file')}Baixar checklist em PDF</a>
 <p class="fine" role="status" id="avisoLista"></p>
 <a id="abrirPdfLista" class="exportLink secondary wide" target="_blank" rel="noopener">Abrir PDF</a>
 </div>`+btn('close','Voltar ao relatório','secondary wide'),'Checklist salarial');
 const el=$('roteiro');
 const baixar=$('baixarLista'),abrir=$('abrirPdfLista'),aviso=$('avisoLista');
 function prepararDownload(checks){
  releaseReport();
  aviso.textContent='';
  try{
   const {blob,file,ios}=arquivoPdf(checklistPdf(checks),filename);
   try{currentReportUrl=URL.createObjectURL(blob)}catch{}
   if(!currentReportUrl&&!file)throw Error('Sem opção de exportação');
   abrir.hidden=!currentReportUrl;
   baixar.hidden=false;
   abrir.href=baixar.href=currentReportUrl||'#';
   const compartilhar=file&&(ios||!currentReportUrl);
   baixar.onclick=async e=>{
    if(!compartilhar){
     aviso.textContent='Download solicitado. Se o arquivo não aparecer em Downloads, use “Abrir PDF”.';
     return;
    }
    e.preventDefault();
    aviso.textContent=ios?'Escolha Salvar em Arquivos e confirme em Salvar.':'Escolha onde salvar o PDF.';
    try{
     await navigator.share({files:[file]});
     aviso.textContent='PDF enviado ao menu de compartilhamento.';
    }catch(err){
     aviso.textContent=err.name==='AbortError'?'Compartilhamento cancelado.':'Não foi possível compartilhar.'+(currentReportUrl?' Tente “Abrir PDF”.':'');
    }
   };
   abrir.onclick=()=>{aviso.textContent=ios?'No PDF, toque em Compartilhar e escolha Salvar em Arquivos.':'Use o botão de download na nova aba.'};
  }catch{
   baixar.hidden=abrir.hidden=true;
   aviso.textContent='Não foi possível gerar o PDF. Tente abrir o jogo em outro navegador.';
  }
 }
 function contar(){
  const checks=[...el.querySelectorAll('input:checked')].map(ch=>Number(ch.value));
  el.querySelector('.contador').textContent=checks.length+' de 35 itens verificados';
  try{localStorage.setItem(chave,JSON.stringify(checks))}catch{}
  prepararDownload(checks);
 }
 el.onchange=contar;contar();
}
