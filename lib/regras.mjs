// Gerado a partir de public/motor.js e public/relatorio.js
'use strict';
const money=n=>'R$ '+n.toLocaleString('pt-BR');
const tasks={
 mercado:['chart','Pesquisar salários de mercado',2,'Compare vagas com o seu escopo e nível de responsabilidade.','Pesquisa salarial','Três empresas de porte parecido pagam entre R$ 15.000 e R$ 17.000 a quem lidera projetos como o Atlas. Sua referência de R$ 16.000 está no meio da faixa.'],
 resultados:['file','Medir o impacto das suas entregas',3,'Cruze os dados do projeto Atlas com as contas do financeiro.','Relatório do financeiro','O Atlas reduziu o retrabalho em 30%. O financeiro validou uma economia anual de R$ 480 mil. Você coordenou a implantação em três áreas e treinou a equipe.'],
 colega:['users','Tomar um café com a Luísa',1,'Sua colega acabou de ser promovida. Pergunte como ela conseguiu.','Luísa · Operações','“Meu diretor mostrou que eu já fazia o trabalho do cargo seguinte. Foi assim que consegui a promoção. E estão procurando alguém pra liderar Operações. A vaga paga R$ 17 mil, mas tem seleção interna.”'],
 politica:['book','Ler a política de remuneração',2,'Consulte as regras do RH para ajustes e mudanças de cargo.','Manual de remuneração','O reajuste comum está congelado. Promoções seguem abertas. Para reter alguém, o diretor pode autorizar até 10% no fixo ou um bônus de até R$ 25 mil por 12 meses de permanência. Só o comitê pode combinar promoção e bônus.'],
 externa:['phone','Retomar um processo seletivo',3,'Uma recrutadora quer concluir a entrevista para uma vaga em outra empresa.','E-mail da recrutadora','Você recebeu uma oferta formal de R$ 15.000 por mês, com início imediato e benefícios equivalentes. O prazo vai até sexta, às 18h. A vaga é presencial, com duas horas a mais de deslocamento por dia.'],
 diretor:['target','Investigar as prioridades do diretor',2,'Reveja a última reunião de liderança e converse com a equipe de Rafael.','Reunião de liderança','Rafael prometeu entregar a próxima fase do Atlas em 90 dias. A saída de dois especialistas preocupa a diretoria. Ele precisa de alguém que forme um substituto e garanta a transição.'],
 ensaio:['mic','Ensaiar a conversa',1,'Pratique seu pedido e uma resposta para a primeira objeção.','Roteiro de abertura','Seu ensaio rendeu uma abertura curta. Explique o novo escopo, peça os R$ 16 mil e pergunte o que Rafael precisaria levar à diretoria. Você pode usar esse roteiro na reunião.'],
 opcoes:['layers','Desenhar pacotes de remuneração',2,'Monte combinações de salário, prazo e pagamento variável.','Planilha de propostas','Uma promoção a R$ 16 mil após três meses soma R$ 180 mil no ano. Com um bônus de transição de R$ 12 mil, chega aos R$ 192 mil do seu pedido original. Pergunte se a empresa pode combinar essas condições.'],
 caixa:['building','Examinar o orçamento da empresa',2,'Entenda o que mudou nas despesas com pessoal.','Boletim financeiro','Os salários estão congelados por seis meses. A verba de retenção, separada da folha, continua aberta. Ela permite um bônus único em troca de permanência. O risco de atrasar o Atlas é a maior preocupação do conselho.'],
 limite:['compass','Definir seu limite para fechar',1,'Escolha qual condição mínima justifica ficar no cargo atual. A análise final vai comparar sua decisão com esse critério.','Seu critério de decisão','Seu alvo continua em R$ 16 mil. Você definiu um mínimo para aceitar o acordo com Rafael.'],
 processo:['calendar','Mapear quem aprova o aumento',2,'Descubra por onde passa um pedido e consulte a agenda da diretoria.','Agenda do comitê','O comitê se reúne na quinta de manhã e só volta a avaliar promoções em seis meses. Rafael precisa enviar os nomes até quarta, às 18h. Há um horário livre na quarta, às 16h. Você pode mudar a reunião na sua agenda.']
};
const limits={fixo:'Salário fixo de pelo menos R$ 15 mil até o 4º mês',ano:'Pelo menos R$ 180 mil em 12 meses, incluindo bônus',agora:'Aumento imediato de pelo menos 10% no fixo'};
const fresh=()=>({stage:'inicio',done:[],early:false,limit:'',moves:[],decision:''});
const has=(s,k)=>s.done.includes(k), used=(s,k)=>s.moves.includes(k);
const left=s=>10-s.done.reduce((n,k)=>n+tasks[k][2],0);
const date=s=>s.early?'Quarta-feira':'Sexta-feira';
const route=s=>has(s,'politica')||has(s,'colega')||has(s,'opcoes')||used(s,'via')||used(s,'treino');
const knowsBonus=s=>['politica','opcoes','caixa'].some(k=>has(s,k))||used(s,'verba');
const knowsNeed=s=>has(s,'diretor')||used(s,'ouvir')||used(s,'prioridade')||used(s,'ponte');
const proof=s=>used(s,'impacto')||used(s,'numeros')||used(s,'faixa')||used(s,'salarios');
const engaged=s=>knowsNeed(s)||used(s,'treino')||used(s,'via')||used(s,'verba');
const leverage=s=>proof(s)||used(s,'oferta')||used(s,'interna');
const duo=s=>s.early&&route(s)&&knowsBonus(s)&&(has(s,'opcoes')||has(s,'politica'));
const base=()=>({now:12000,next:12000,bonus:0});
function offer(s){
 const o=base(), p=s.moves[2], c=s.moves[3];
 const promo=['cargo','dupla'].includes(p)||c==='reenquadrar';
 const bonus=['dupla','bonus'].includes(p)||c==='combinar';
 const trust=!used(s,'ameaca')||used(s,'reparar');
 const strong=leverage(s)&&engaged(s)&&trust;
 const exchange=used(s,'ponte')||used(s,'entrega')||used(s,'pacto');
 if(promo&&s.early&&trust&&(proof(s)||exchange||used(s,'treino')||used(s,'interna'))){
   o.next=strong||exchange&&proof(s)?16000:15000;
   if(bonus) o.bonus=strong&&exchange?25000:12000;
 }else if(bonus&&trust){
   o.bonus=strong||exchange&&leverage(s)?25000:12000;
 }else if((leverage(s)||exchange||engaged(s)||p==='ajuste')&&trust){
   o.now=o.next=strong||exchange&&engaged(s)||used(s,'oferta')?13200:12600;
 }
 if(c==='fixo'&&trust){o.now=o.next=strong||leverage(s)?13200:12600;o.bonus=0}
 if(c==='forcar'&&!strong) return base();
 return o;
}
const total=o=>3*o.now+9*o.next+o.bonus;
const promoted=o=>o.now!==o.next;
const meets=(s,o)=>!s.limit||(s.limit==='ano'?total(o)>=180000:s.limit==='agora'?o.now>=13200:o.next>=15000);
const outside=()=>({now:15000,next:15000,bonus:0});
const result=s=>s.decision==='sair'?outside():['aceitar','formal'].includes(s.decision)?offer(s):base();
function choices(s){
 let a=[];
 function add(id,title,pts,reply=''){a.push({id,title,pts,reply})}
 switch(s.moves.length){
 case 0:
 if(has(s,'ensaio'))add('treino','Passei a liderar o Atlas e quero discutir um salário de R$ 16 mil. O que você precisaria levar à diretoria?',6,'Para uma promoção, tenho que provar que seu trabalho já mudou de nível. O que você consegue documentar?');
 if(has(s,'resultados'))add('impacto','O financeiro confirmou R$ 480 mil de economia anual com o Atlas. Quero conversar sobre o papel que assumi.',6,'É um número que posso defender. Mas a diretoria vai perguntar o que acontece na próxima fase.');
 if(has(s,'diretor'))add('ponte','Sei que temos 90 dias para entregar o Atlas. Quero assumir a transição e rever minha remuneração.',6,'Você percebeu o que está me tirando o sono. Se a gente acertar sua permanência, posso planejar a equipe.');
 add('ouvir','Antes de falar de salário, como você vê meu papel nos próximos meses?',5,'Preciso que você entregue a próxima fase do Atlas em 90 dias e forme alguém para dividir a liderança. Já perdi duas pessoas.');
 add('direto','Assumi mais responsabilidades há 18 meses. Quero ajustar meu salário para R$ 16 mil.',4,'Entendo o pedido. Um salto de 33% vai exigir uma justificativa que eu possa defender.');
 add('ameaca','Se a empresa me valoriza, preciso sair daqui com R$ 16 mil. Do contrário, vou embora.',0,'Isso é um ultimato? Se a decisão já está tomada, vou precisar pensar na substituição.');
 break;
 case 1:
 if(used(s,'ameaca'))add('reparar','Fui precipitado. Quero entender o que é viável e construir uma saída juntos.',6,'Tudo bem, vamos recomeçar. Tenho algum espaço para retenção, mas preciso justificar cada real.');
 if(has(s,'resultados')&&!proof(s))add('numeros','Eu coordenei três áreas. O retrabalho caiu 30% e economizamos R$ 480 mil por ano.',7,'Com a validação do financeiro, tenho como defender seu impacto. Como você quer traduzir isso em remuneração?');
 if(has(s,'mercado'))add('faixa','Pesquisei três posições equivalentes. Elas pagam de R$ 15 a 17 mil. Como você avalia essa faixa?',7,'É a faixa de liderança aqui também. O desafio é enquadrar o cargo e justificar o custo.');
 if(has(s,'externa'))add('oferta','Recebi uma proposta de R$ 15 mil. Prefiro ficar se conseguirmos um caminho concreto até sexta.',6,'Obrigado pela transparência. Não quero perder mais ninguém no meio do Atlas. Vamos olhar o que cabe.');
 if(has(s,'colega'))add('interna','Há uma vaga em Operações por R$ 17 mil. Que perspectiva de crescimento eu teria aqui?',5,'É uma seleção em aberto. Aqui eu consigo defender a liderança do Atlas se você assumir a transição.');
 add('via','Quem precisa aprovar uma mudança de cargo e quando isso acontece?',6,s.early?'O comitê se reúne amanhã. Tenho até as 18h de hoje para indicar você a uma promoção.':'O comitê se reuniu ontem. A próxima janela de promoção é daqui a seis meses. Hoje só consigo tratar de retenção.');
 add('verba','Se o salário estiver congelado, há outra verba que possamos usar?',6,'Há um bônus de retenção de até R$ 25 mil. Em troca, você se compromete a ficar por doze meses.');
 if(!knowsNeed(s))add('prioridade','Qual é o maior risco para você se eu mudar de área?',5,'Atrasar o Atlas. Preciso de alguém para treinar outro líder e fazer a entrega em 90 dias.');
 add('tempo','Faz três anos que estou aqui. Quanto vale esse tempo de casa?',2,'Eu reconheço sua dedicação, mas preciso de um critério que eu consiga aplicar a outras pessoas também.');
 break;
 case 2:
 if(duo(s))add('dupla','Proponho promoção para R$ 16 mil no próximo trimestre e um bônus de transição. Posso ficar por 12 meses.',7,'Só o comitê pode aprovar os dois juntos. O que posso apresentar para justificar a exceção?');
 if(route(s))add('cargo','Formalizamos a liderança do Atlas com promoção para R$ 16 mil no próximo trimestre?',s.early?7:3,s.early?'Posso levar seu nome amanhã, mas preciso sustentar o novo escopo.':'O comitê encerrou a pauta ontem. Não consigo garantir a promoção neste semestre. Vamos discutir retenção?');
 if(knowsBonus(s))add('bonus','Proponho um bônus de R$ 25 mil por 12 meses de permanência. Assim preservamos a folha.',6,'Posso usar a verba de retenção. Para defender o valor máximo, preciso mostrar o que garantimos nesse período.');
 if(has(s,'mercado')&&!proof(s))add('salarios','Quero R$ 16 mil, o centro da faixa de R$ 15 a 17 mil que encontrei para funções equivalentes.',6,'A faixa faz sentido, mas o salário está congelado por seis meses. Minha exceção de retenção vai até 10%.');
 add('ajuste','Minha meta é R$ 16 mil. Qual é o melhor reajuste que você pode autorizar agora?',5,'O reajuste comum está congelado por seis meses. Para retenção, tenho autonomia de até 10% no fixo.');
 add('insistir','Quero R$ 16 mil no próximo pagamento. Podemos resolver isso hoje?',2,'Nesse prazo e nesse valor, não. Tenho autonomia para uma exceção de no máximo 10%.');
 break;
 case 3:{
 const p=s.moves[2];
 if(knowsNeed(s))add('entrega','Assumo a entrega do Atlas em 90 dias e treino um segundo líder. Podemos vincular o pacote a esse plano?',5);
 if(!knowsNeed(s)&&has(s,'caixa'))add('pacto','Vou apresentar um plano para reduzir o risco de atraso do Atlas. Isso justificaria a exceção?',5);
 if(duo(s)&&p==='cargo')add('combinar','Podemos incluir um bônus pela permanência de 12 meses junto com a promoção?',5);
 if(s.early&&route(s)&&!['dupla','cargo'].includes(p))add('reenquadrar','Então vamos levar uma promoção ao comitê de amanhã, a R$ 16 mil no próximo trimestre.',5);
 if(knowsBonus(s)&&!['bonus','dupla'].includes(p)&&!(s.early&&p==='cargo'))add('combinar','Que tal usar a verba de retenção? Posso me comprometer por um ano em troca do bônus.',5);
 add('registro','Vamos registrar a melhor proposta possível, com valores, responsáveis e datas?',5);
 if(p!=='ajuste')add('fixo','Prefiro fechar apenas um aumento imediato no fixo. Até onde você consegue ir?',s.limit==='agora'?5:3);
 add('forcar','Preciso que você chegue no máximo. Se não der, encerramos por aqui.',1);
 break;}
 }
 return a;
}
function rounds(s){return s.moves.map((k,i)=>choices({...s,moves:s.moves.slice(0,i)}).find(a=>a.id===k))}

// Pontos originais para a nota geral. Cada explicação corresponde à ação que pontuou.
function elements(s){
 const h=k=>has(s,k);
 const side=h('diretor')||h('caixa');
 const reason=h('diretor')?'a prioridade de Rafael para o Atlas':'o risco de atraso que preocupa o conselho';
 const dims=[
 ['Interesses',(h('limite')?5:0)+(side?5:0),10,
  h('limite')?(side?`Você definiu seu mínimo e identificou ${reason}. Use os dois critérios ao comparar propostas.`:'Você definiu seu mínimo. Investigue também o que Rafael precisa entregar nos próximos meses.'):
  side?`Você identificou ${reason}. Defina também o mínimo que aceitaria para ficar.`:'Você entrou sem definir seu mínimo nem investigar as prioridades da empresa. Comece por esses dois pontos.'],
 ['Alternativas',h('externa')?10:h('colega')?5:0,10,
  h('externa')?'Você obteve uma oferta formal de R$ 15 mil. Compare o ganho com as duas horas a mais de deslocamento por dia.':
  h('colega')?'Luísa revelou uma vaga interna, mas a contratação depende de seleção. Retome o processo externo para ter uma oferta concreta.':'Você não investigou o que faria sem acordo. Converse com Luísa sobre vagas internas ou retome o processo externo.'],
 ['Opções',h('opcoes')?8:h('politica')||h('caixa')?5:0,8,
  h('opcoes')?'Você calculou pacotes com e sem bônus. Compare também o custo de assumir um compromisso de permanência.':
  h('politica')||h('caixa')?'Você descobriu a verba de retenção. Monte dois pacotes com salário, bônus e prazos para comparar seus efeitos.':'Você não preparou outras formas de chegar à meta. Simule uma promoção futura com e sem bônus.'],
 ['Legitimidade',h('resultados')?10:h('mercado')?8:0,10,
  h('resultados')?'Você confirmou com o financeiro uma economia de R$ 480 mil por ano. Explique qual foi a sua contribuição para esse resultado.':
  h('mercado')?'Você encontrou uma faixa salarial comparável. Valide com o financeiro quanto o Atlas economizou para a empresa.':'Seu pedido ficou sem uma referência verificável. Pesquise salários comparáveis ou meça o impacto do projeto.'],
 ['Relacionamento',h('diretor')?7:h('colega')?5:0,7,
  h('diretor')?'Você descobriu a preocupação de Rafael com a continuidade da equipe. Use essa informação para discutir a formação de um segundo líder.':
  h('colega')?'Você ouviu como Luísa conseguiu apoio para a promoção. Investigue também as pressões que Rafael enfrenta na equipe.':'Você não consultou colegas nem investigou as prioridades do diretor. Descubra o que Rafael teme perder com a sua saída.'],
 ['Comunicação',h('ensaio')?6:h('limite')?3:0,6,
  h('ensaio')?'Você ensaiou o pedido e uma pergunta sobre a aprovação. Na reunião, deixe espaço para ouvir a resposta.':
  h('limite')?'Você definiu seu limite, mas não ensaiou como conduzir a conversa. Pratique a abertura e uma resposta à primeira objeção.':'Você entrou sem um roteiro ou limite definido. Ensaie um pedido claro e uma pergunta para entender a primeira objeção.'],
 ['Compromissos',s.early?9:h('processo')?6:h('politica')?3:0,9,
  s.early?'Você identificou o prazo do comitê e antecipou a reunião. Confirme com Rafael quem enviará o pedido até as 18h de quarta.':
  h('processo')?'Você descobriu o prazo, mas manteve a reunião de sexta. Antecipe a conversa para quarta para entrar na pauta do comitê.':
  h('politica')?'Você descobriu o que Rafael pode aprovar. Consulte a agenda para saber até quando ele pode encaminhar uma promoção.':'Você não verificou quem decide e quando. Consulte a política e mapeie o prazo de envio ao comitê.']
 ];
 return dims;
}
function gradesOf(dims){
 return Object.fromEntries(dims.map(([name,points,max])=>[name,Math.round(points*100/max)/10]));
}
const outcomes={formal:'Acordo formalizado',aceitar:'Acordo verbal',sair:'Nova empresa',interno:'Candidatura interna',rever:'Revisão agendada',recusar:'Sem acordo'};
function assess(s){
 const h=k=>has(s,k),o=offer(s),r=result(s),signed=['formal','aceitar'].includes(s.decision);
 const earned=total(r)-144000,spent=10-left(s);
 const dims=elements(s);
 // A aprovação tem peso próprio. A remuneração não compra pontos.
 const raw=dims.slice(0,6).reduce((n,d)=>n+d[1],0);
 const pesquisa=Math.min(25,Math.round(raw*25/37));
 const prazo=s.early?20:h('processo')?5:0;
 const criterios=[
  [leverage(s),'Apresentar resultados, uma referência salarial ou uma alternativa concreta'],
  [used(s,'bonus')||used(s,'combinar')||used(s,'dupla')||used(s,'reenquadrar')||(s.early&&used(s,'cargo'))||((used(s,'ajuste')||used(s,'fixo'))&&h('politica')),'Propor um pacote viável ou usar a política para pedir um ajuste imediato'],
  [used(s,'ponte')||used(s,'entrega')||used(s,'pacto'),'Oferecer uma contrapartida para a entrega ou a transição do Atlas']
 ];
 const uso=criterios.filter(([ok])=>ok).length*5;
 const prep=pesquisa+prazo+uso;
 const exec=rounds(s).reduce((n,x)=>n+x.pts,0);
 const best=h('externa')?180000:144000;
 const below=!meets(s,o),d=s.decision;
 let decision=({formal:9,aceitar:3,rever:7,sair:9,interno:6,recusar:2})[d];
 let why={formal:'Você pediu um termo com valores, condições e datas. Isso reduz o risco de interpretações diferentes.',aceitar:'Você aceitou de boca. O cálculo pressupõe que Rafael cumpra o combinado. Faltou registrar prazos e condições.',rever:'Você marcou uma revisão com Rafael e o RH em 30 dias. Sem aprovação, nenhuma mudança entra no cálculo.',interno:'Operações vai avaliar a candidatura. Os R$ 17 mil ainda dependem de seleção, então você mantém a remuneração atual.',sair:'Você escolheu a oferta externa por escrito. Ela acrescenta duas horas de deslocamento por dia. Esse custo ficou fora do cálculo.',recusar:'Você encerrou a conversa sem combinar próximos passos. Seu salário atual continua valendo.'}[d];
 if(signed&&below)why+=' Você aceitou menos que o limite que tinha definido.';
 if(signed&&total(o)<best)why+=' A oferta externa pagava mais em 12 meses, com o custo do deslocamento diário.';
 if(!signed&&below)why+=' A proposta de Rafael ficou abaixo do seu limite para ficar no cargo.';
 if(!s.limit)why+=' Você chegou à mesa sem definir um mínimo aceitável.';
 decision+=s.limit?(signed&&below?0:3):1;
 decision+=(signed?total(o)>=best:d==='sair'?total(o)<=best:total(o)===144000||below)?3:0;
 let investment=['mercado','resultados','ensaio'].reduce((v,k)=>v+(h(k)?tasks[k][2]:0),0);
 let profile='Preparação seletiva',note='Você reuniu parte das informações disponíveis. Veja abaixo quais delas chegaram à conversa.';
 if(!spent){profile='Improviso';note='Você entrou na reunião sem investigar. O que descobriu dependeu das perguntas feitas na sala.'}
 else if(investment>=spent/2){profile='Foco na argumentação';note=`Você dedicou ${investment} das ${spent} horas usadas a referências, resultados e ensaio. ${s.early?'Também se antecipou ao prazo do comitê.':'Uma justificativa forte ainda depende de encontrar quem possa aprová-la a tempo.'}`}
 else if(h('externa')){profile='Foco nas alternativas';note='Você criou uma opção concreta fora da empresa. Ela mudou o custo de recusar a proposta de Rafael.'}
 else if(s.early){profile='Foco no processo';note='Você identificou o prazo de aprovação e mudou a agenda. Isso preservou uma possibilidade que desapareceria na sexta.'}
 else if(h('diretor')||h('caixa')){profile='Foco na contraparte';note='Você investigou as pressões da empresa antes de entrar na sala. Isso permitiu discutir o problema de Rafael junto com o seu.'}
 const steps=[];
 if(!s.early)steps.push(h('processo')?'Você descobriu a data do comitê e manteve a sexta. Na quarta, Rafael ainda poderia encaminhar sua promoção.':'O comitê se reuniu na quinta. Mapear a aprovação teria permitido antecipar a conversa para quarta e disputar uma promoção neste ciclo.');
 else if(!promoted(o))steps.push(!route(s)?'Você chegou antes do prazo, mas faltou explorar a promoção. Uma pergunta sobre quem aprova a mudança de cargo teria aberto essa conversa.':!['cargo','dupla'].includes(s.moves[2])&&!used(s,'reenquadrar')?'Havia tempo para pedir uma promoção. Você escolheu outro caminho e a mudança de cargo ficou fora da pauta.':'Chegar cedo abriu a janela. Para sustentar uma promoção, Rafael precisava de evidência do novo escopo ou de um compromisso concreto com o Atlas. Verifique também se a sua última fala preservou esse pedido.');
 else steps.push('A reunião de quarta permitiu que Rafael enviasse seu nome a tempo. Na sexta, a mesma conversa não teria gerado uma promoção neste semestre.');
 if(!proof(s))steps.push(h('mercado')||h('resultados')?'Você apurou evidências, mas não as usou na conversa. Ter a informação e apresentá-la são decisões diferentes.':'Faltou um critério verificável. O financeiro poderia confirmar R$ 480 mil de economia anual com o Atlas.');
 if(!o.bonus)steps.push(knowsBonus(s)?'O bônus ficou fora da proposta final. Ele exigia 12 meses de permanência. Compare esse custo com o valor de manter sua liberdade de saída.':'A área tinha até R$ 25 mil reservados para retenção. Consultar a política de remuneração ou perguntar sobre outras verbas revelaria essa opção.');
 if(!h('externa'))steps.push('A conversa com a recrutadora teria produzido uma oferta de R$ 15 mil mensais. O custo era passar mais duas horas por dia em trânsito.');
 if(used(s,'ameaca')&&!used(s,'reparar'))steps.unshift('O ultimato levou Rafael a planejar uma substituição. Você teve a chance de retomar a conversa na segunda fala.');
 return {profile,note,dims,prep,pesquisa,prazo,uso,criterios,exec,decision,score:prep+exec+decision,steps,why,earned};
}

export {tasks, limits, choices, rounds, total, offer, left, assess, result, outcomes};
