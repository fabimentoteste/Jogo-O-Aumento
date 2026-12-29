const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const scripts=[...fs.readFileSync('jogo.html','utf8').matchAll(/script src="(.*?)"/g)].map(m=>fs.readFileSync('public/'+m[1].split('?')[0],'utf8'));
let saved=null,run,sortear;
const enviados=[];
function abrir(){
 const el={};
 const document={getElementById:k=>el[k]??={showModal(){this.open=true},close(){this.open=false}},querySelector:()=>({focus(){},setAttribute(){}}),addEventListener(){}};
 const ctx=vm.createContext({window:{scrollTo(){}},document,localStorage:{getItem:()=>saved,setItem:(_,v)=>{saved=v}},
  crypto:require('node:crypto'),fetch:async(_,o)=>{enviados.push(JSON.parse(o.body));return {ok:true}},Math:Object.assign(Object.create(Math),{random:()=>sortear()})});
 run=code=>vm.runInContext(code,ctx);
 scripts.forEach(run);
}
const act=cmd=>run('act('+JSON.stringify(cmd)+')');
const botoes=()=>[...run('root.innerHTML').matchAll(/data-do="(say|choose)\.(\w+)"><b>([A-Z])<\/b><span>([^<]*)/g)].map(([,tipo,k,letra,t],i)=>{
 assert.equal(letra,'ABCDEFGHIJ'[i]);
 if(tipo==='say')assert.equal(t,run('choices(state).find(c=>c.id==="'+k+'").title'));
 return k;
});
function recarregar(){
 const antes=botoes(),rng=sortear;
 sortear=()=>{throw Error('Novo sorteio ao recarregar')};
 abrir();
 assert.deepEqual(botoes(),antes);
 sortear=rng;
}
const rota=['ponte','faixa','dupla','entrega','formal'];
function jogar(inicio,aleatorio){
 sortear=()=>aleatorio;
 act(inicio);
 for(const cmd of ['take.processo','date','take.diretor','take.mercado','take.opcoes','take.colega','take.limite.ano','meet'])act(cmd);
 const letras=[];
 for(const [i,k] of rota.entries()){
  const ids=botoes();
  const esperados=i===4?['formal','aceitar','interno','rever','recusar']:JSON.parse(run('JSON.stringify(choices(state).map(c=>c.id))'));
  assert.deepEqual([...ids].sort(),esperados.sort());
  assert.ok(ids.includes(k));
  letras.push('ABCDEFGHIJ'[ids.indexOf(k)]);
  recarregar();
  if(i<4)act('say.'+k);
  else{
   act('choose.formal');act('close');
   assert.deepEqual(botoes(),ids);
   act('choose.formal');act('end.formal');
  }
 }
 const {previous}=JSON.parse(saved);
 assert.equal(previous.score,100);assert.equal(previous.total,205000);
 assert.deepEqual(Object.values(previous.grades),[10,5,10,8,10,5,10]);
 return letras.join('');
}
abrir();
assert.equal(jogar('private',0.999),'AAAAA');
assert.equal(enviados.length,0);
act('again');
assert.ok(!jogar('start',0).includes('A'));
assert.deepEqual(enviados.at(-1).moves,rota.slice(0,4));
assert.equal(enviados.at(-1).decision,'formal');
assert.ok(enviados.every(s=>!('ordens' in s)));
act('again');act('private');act('meet');
const antiga=JSON.parse(saved);delete antiga.ordens;saved=JSON.stringify(antiga);
abrir();
assert.deepEqual(botoes(),['ouvir','direto','ameaca']);
recarregar();
console.log('Ordem por rodada, recarga, nova partida, versão anterior, registro e resultado de 100/100 e R$ 205 mil verificados.');
