import {autorizar,reservado} from '../../lib/acesso';
export const dynamic='force-dynamic';
export function GET(req:Request){
 if(!req.headers.get('oai-authenticated-user-id'))return new Response(null,{status:302,headers:{...reservado,Location:'/signin-with-chatgpt?return_to=%2Fpainel'}});
 if(!autorizar(req))return new Response('Acesso reservado ao responsável pelo jogo.',{status:403,headers:reservado});
 return new Response(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Partidas · O Aumento</title><link rel="stylesheet" href="/style.css?v=4"><style>
 .page{max-width:1000px} .toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;margin:1.7rem 0}
 #indicadores{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1rem 0}
 #indicadores section{padding:1.15rem} .stat{display:block;font-size:2rem;color:var(--gold)}
 summary{line-height:1.7;color:var(--ink)} details.panel{margin-top:.7rem;padding:1rem 1.35rem} summary span{color:var(--gold)}
 details strong{color:var(--mint)}a{color:var(--gold)}[hidden]{display:none!important}
 </style></head><body><main class="page"><div class="tag">O Aumento · Acesso restrito</div>
 <h1>Partidas registradas</h1><p>Cada nova tentativa conta uma vez. A mesma pessoa pode jogar mais de uma vez. O painel inclui apenas partidas enviadas com registro ativo.</p>
 <div class="toolbar"><button class="primary" id="csv" disabled>Exportar CSV</button><button class="secondary" id="atualizar">Atualizar</button><a href="/">Voltar ao jogo</a></div>
 <section id="indicadores"></section>
 <p class="fine">Prazos e média consideram partidas concluídas. O checklist conta quando alguém abre a lista, mesmo que faça isso várias vezes. As marcações são privadas.</p>
 <p role="status" id="status"></p><section id="partidas"></section><button id="mais" hidden class="secondary wide">Carregar mais</button></main><script src="/painel.js?v=4"></script></body></html>`,{headers:{...reservado,'content-type':'text/html; charset=utf-8'}});
}
