const fs=require('fs'),assert=require('assert');
const files=Array.from(fs.readFileSync('jogo.html','utf8').matchAll(/script src="(.*?)"/g),m=>m[1].split('?')[0]);
const scripts=files.filter(f=>f!='jogo.js').map(f=>fs.readFileSync('public/'+f,'utf8')).join('\n');
eval(scripts+'\n('+validate.toString()+')()');
function validate(){
 let all=Object.keys(tasks),count=0,plans=0,peak=0,min=Infinity,top=0,pre=0;
 const sample={...fresh(),done:['mercado','colega','politica','limite','processo']};
 assert.deepStrictEqual(Object.values(gradesOf(elements(sample))),[5,5,6.3,8,7.1,5,6.7]);
 assert.equal(gradesOf(elements({...sample,early:true})).Compromissos,10);
 assert.deepStrictEqual(Object.values(gradesOf(elements(fresh()))),Array(7).fill(0));
 function run(s){
  if(!s.moves.length){
   const dims=elements(s),marks=Object.values(gradesOf(dims));
   assert.equal(marks.length,7);
   dims.forEach(([,points,max,why],i)=>{
    assert(why.length>20);
    assert(marks[i]>=0&&marks[i]<=10&&Math.abs(marks[i]-points*10/max)<.051);
   });
  }
  if(s.moves.length<4){const c=choices(s);assert(c.length&&c.length<=10&&new Set(c.map(o=>o.id)).size===c.length);for(let opt of c)run({...s,moves:s.moves.concat(opt.id)});return}
  const o=offer(s);count++;
  assert(!promoted(o)||s.early);assert(total(o)<=205000&&total(o)>=144000);peak=Math.max(peak,total(o));min=Math.min(min,total(o));
  if(count%43===0||total(o)===205000){
    for(let d of [total(o)>144000?'formal':'rever','recusar']){
    const a=assess({...s,decision:d});assert(a.score>=0&&a.score<=100);top=Math.max(top,a.score);pre=Math.max(pre,a.dims.reduce((v,x)=>v+x[1],0))}
  }
 }
 for(let i=0;i<2**all.length;i++){
 const s={...fresh(),done:all.filter((k,j)=>i&(1<<j))};if(left(s)<0)continue;
 if(has(s,'limite'))s.limit='ano';plans++;run(s);if(has(s,'processo'))run({...s,early:true})
 }
 assert.equal(peak,205000);assert.equal(min,144000);
 console.log({plans,count,peak,min,top,pre});
}
