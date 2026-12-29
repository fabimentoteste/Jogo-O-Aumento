'use strict';
// PDF 1.4 com texto selecionável. O arquivo inteiro é montado no dispositivo.
function montarPdf(pageCount,draw){
 const navy='0.04 0.11 0.19',ink='0.10 0.18 0.25',muted='0.29 0.37 0.45',white='1 1 1',gold='1 0.75 0.27',teal='0.02 0.37 0.39',pale='0.94 0.96 0.97',line='0.82 0.86 0.89';
 const pages=[];
 const widths=[556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500];
 const win={'–':150,'—':151,'’':146,'“':147,'”':148,'…':133,'−':45};
 const bytes=str=>Array.from(String(str),c=>win[c]??(c.charCodeAt(0)<256?c.charCodeAt(0):63));
 const measure=(str,size)=>bytes(str).reduce((sum,b)=>sum+(widths[b]||556),0)*size/1000;
 const format=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
 let page;
 function rect(x,y,w,h,col){page.push(`${col} rg ${x} ${842-y-h} ${w} ${h} re f`)}
 function text(txt,x,y,size=12,bold=false,col=ink,right=false){
  const bin=bytes(txt).map(b=>b.toString(16).padStart(2,'0')).join('');
  const pos=right?x-measure(txt,size)*(bold?1.04:1):x;
  page.push(`BT /F${bold?2:1} ${size} Tf ${col} rg 1 0 0 1 ${pos.toFixed(2)} ${842-y} Tm <${bin}> Tj ET`);
 }
 function para(str,y,x=40,w=515,size=12,leading=16,col=ink){
  let row='';
  for(const word of str.split(/\s+/)){
   const candidate=row?row+' '+word:word;
   if(row&&measure(candidate,size)>w){text(row,x,y,size,false,col);y+=leading;row=word}
   else row=candidate;
  }
  if(row){text(row,x,y,size,false,col);y+=leading}
  return y;
 }
 function start(title,sub){
  page=[];pages.push(page);
  rect(0,0,595,105,navy);rect(40,26,25,3,gold);
  text('O JOGO DA NEGOCIAÇÃO     /     O AUMENTO',76,31,10,true,gold);
  text(title,40,76,26,true,white);
  rect(40,795,515,1,line);text('O Aumento    /    '+sub,40,817,10,true,muted);text(pages.length+'   /   '+pageCount,555,817,10,true,muted,true);
 }
 function pair(label,value,y){
  text(label,40,y,12,false,muted);text(value,555,y,12,true,navy,true);
  rect(40,y+9,515,.65,line);
 }
 function label(title,y){text(title,40,y,16,true,navy)}

 const campos=[];
 function caixa(x,y,titulo,marcado){
  campos.push({x,y:842-y-14,folha:pages.length-1,titulo,marcado});
 }
 draw({start,label,para,text,rect,pair,format,navy,ink,teal,muted,pale,line,gold,caixa});
 if(pages.length!==pageCount)throw Error('Quantidade de páginas inconsistente');
 // Cada página ocupa dois objetos. Os campos e as duas aparências ficam ao final.
 const kids=pages.map((_,i)=>(5+2*i)+' 0 R').join(' ');
 const objs=['<< /Type /Catalog /Pages 2 0 R >>',
 `<< /Type /Pages /Count ${pages.length} /Kids [${kids}] >>`,
 ...['Helvetica','Helvetica-Bold'].map(name=>`<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`)];
 const primeiro=5+2*pages.length;
 const refsCampos=campos.map((_,i)=>(primeiro+i)+' 0 R');
 for(const [i,commands] of pages.entries()){
  const stream=commands.join('\n')+'\n';
  const refsPagina=refsCampos.filter((_,n)=>campos[n].folha===i);
  const annots=refsPagina.length?' /Annots ['+refsPagina.join(' ')+']':'';
  objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${objs.length+2} 0 R${annots} >>`,
   `<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
 }
 if(campos.length){
  objs[0]=`<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [${refsCampos.join(' ')}] >> >>`;
  const off=primeiro+campos.length;
  campos.forEach(({x,y,folha,titulo,marcado},i)=>{
   const valor=marcado?'/Yes':'/Off';
   const dica=bytes(titulo).map(b=>b.toString(16).padStart(2,'0')).join('');
   objs.push(`<< /Type /Annot /Subtype /Widget /FT /Btn /T (item${i+1}) /TU <${dica}> /F 4 /P ${5+2*folha} 0 R /Rect [${x} ${y} ${x+14} ${y+14}] /V ${valor} /AS ${valor} /AP << /N << /Off ${off} 0 R /Yes ${off+1} 0 R >> >> >>`);
  });
  for(const path of [`${muted} RG 1 w 0.5 0.5 13 13 re S`,`${teal} rg 0 0 14 14 re f 1 1 1 RG 1.8 w 3 7 m 6 4 l 11 10 l S`]){
   objs.push(`<< /Type /XObject /Subtype /Form /BBox [0 0 14 14] /Resources << >> /Length ${path.length} >>\nstream\n${path}\nendstream`);
  }
 }
 let pdf='%PDF-1.4\n',refs='0000000000 65535 f \n';
 objs.forEach((obj,i)=>{refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=`${i+1} 0 obj\n${obj}\nendobj\n`});
 const offset=pdf.length;
 pdf+=`xref\n0 ${objs.length+1}\n${refs}trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF\n`;
 return new Uint8Array(Array.from(pdf,c=>c.charCodeAt(0)));
}

function reportPdf(s,prior){
 const a=assess(s),r=result(s),o=offer(s),grades=gradesOf(a.dims);
 return montarPdf(4,({start,label,para,text,rect,pair,format,navy,ink,teal,muted,pale,line,gold})=>{
 start(outcomes[s.decision],'Relatório da partida');
 for(const [i,title,val] of [[0,'NOTA GERAL',a.score+' / 100'],[1,'TOTAL EM 12 MESES',money(total(r))],[2,'GANHO NO ANO',money(a.earned)]]){
  const x=40+i*175;rect(x,128,165,66,pale);text(title,x+11,149,9.5,true,muted);text(val,x+11,178,18,true,teal);
 }
 text(`Preparação   ${a.prep}/60            Execução   ${a.exec}/25            Decisão   ${a.decision}/15`,40,220,12,true);
 text(`Pesquisa ${a.pesquisa}/25    ·    Prazo ${a.prazo}/20    ·    Uso das informações ${a.uso}/15`,40,241,11,false,teal);
 let y=para(a.why,268)+16;
 label('Sua remuneração',y);
 pair('Salário mensal imediato',money(r.now),y+=28);
 if(promoted(r))pair('Salário mensal a partir do 4º mês',money(r.next),y+=30);
 if(r.bonus)pair('Bônus pela permanência de 12 meses',money(r.bonus),y+=30);
 pair('Proposta de Rafael em 12 meses',money(total(o)),y+=30);
 pair('Meta em 12 meses',money(192000),y+=30);
 y=para('A projeção inclui 12 salários e o bônus aplicável, sem 13º, benefícios ou impostos. O ganho considera a remuneração anterior de R$ 144 mil por ano.',y+29,40,510,10.5,14,muted)+25;
 label(a.profile,y);
 y=para(a.note,y+24)+15;
 if(s.limit)y=para('Seu critério para ficar · '+limits[s.limit]+'.',y)+13;
 if(prior?.rubrica===2){label('Partida anterior',y+7);para(`${prior.name}   ·   ${prior.score}/100   ·   ${money(prior.total)} em 12 meses.`,y+31)}
 start('Os 7 elementos de Harvard','Preparação');
 para('Cada nota de 0 a 10 reflete as ações de preparação desta partida. Com 10 horas, você precisa escolher onde investir.',135);
 a.dims.forEach(([name,points,max,feedback],i)=>{
  const n=grades[name],old=prior?.grades?.[name],top=186+i*78;
  text(name,40,top,14,true,navy);
  if(Number.isFinite(old))text('Anterior   '+format(old)+'/10',380,top,10,false,muted);
  text(format(n)+' / 10',555,top,14,true,teal,true);
  rect(40,top+8,515,4,line);if(n)rect(40,top+8,51.5*n,4,teal);
  para(feedback,top+29,40,515,11.5,14);
 });
 para('A nota de cada elemento é a proporção de pontos obtidos, em escala de 0 a 10. Na preparação, a pesquisa vale 25, o prazo vale 20 e o uso das informações vale 15. Só a reunião de quarta preserva a promoção neste ciclo. A escala é didática e específica deste caso. Não é uma avaliação oficial de Harvard.',739,40,510,10,13,muted);
 start('O que fez diferença','Escolhas e oportunidades');
 label(`${10-left(s)} de 10 horas usadas   ·   ${date(s)}, 16h`,144);
 y=173;
 for(const k of s.done){
  text(tasks[k][1],40,y,11.5);text(tasks[k][2]+'h',555,y,11.5,true,teal,true);y+=20;
 }
 if(!s.done.length)y=para('Você foi direto para a reunião.',y);
 label('Oportunidades da partida',y+=20);y+=26;
 for(const step of a.steps){
  rect(40,y-9,4,12,gold);
  y=para(step,y,55,500,11.5,15)+11;
 }
 label('O melhor pacote do cenário',y+13);
 y=para('O comitê podia aprovar R$ 16 mil mensais a partir do quarto mês e um bônus de R$ 25 mil por um ano de permanência. O pacote totalizava R$ 205 mil no ano.',y+37);
 para('Uma rota possível era mapear a aprovação, antecipar a reunião, ler a política e medir o impacto do Atlas. Depois, ouvir Rafael, apresentar os números, combinar promoção e bônus e oferecer um plano de transição.',y+9);
 start('Sua conversa com Rafael','Reunião');
 y=147;
 rounds(s).forEach((move,i)=>{
  text(`${i+1}   /   Você`,40,y,14,true,teal);
  text(`${move.pts} de ${[6,7,7,5][i]} pontos`,555,y,11,true,muted,true);
  y=para(move.title,y+23);
  if(move.reply){text('Rafael',40,y+10,12,true,navy);y=para(move.reply,y+30)}
  rect(40,y+6,515,.8,line);y+=36;
 });
 para('As quatro falas somam até 25 pontos. A avaliação considera clareza, uso das informações e adequação ao contexto da conversa.',y,40,515,11,15,muted);
 });
}

function checklistPdf(marcacoes){
 const feitos=new Set(marcacoes);
 return montarPdf(2,({start,text,rect,caixa,navy,teal,muted,line,pale})=>{
  let item=0;
  for(let folha=0;folha<2;folha++){
   start('Checklist de negociação salarial','Seu caso específico');
   text(folha?'Como vou conduzir a conversa?':'O que preciso saber antes de pedir um aumento?',40,136,14,true,teal);
   const grupos=folha?roteiro.slice(4):roteiro.slice(0,4);
   grupos.forEach(([titulo,...frases],grupo)=>{
    const y=154+grupo*160;
    rect(40,y,515,27,pale);
    text(String(grupo+1+4*folha).padStart(2,'0'),49,y+18,11,true,teal);
    text(titulo,77,y+19,14,true,navy);
    frases.forEach((frase,j)=>{
     const row=y+47+j*22;
     caixa(49,row-11,frase,feitos.has(item++));
     text(frase,77,row,12);
    });
   });
   if(folha){
    rect(40,634,515,27,pale);
    text('Minhas anotações',49,653,14,true,navy);
    text('O que ainda preciso confirmar e com quem?',49,682,11,false,muted);
    for(const y of [709,739,769])rect(49,y,497,0.7,line);
   }
  }
 });
}
