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
