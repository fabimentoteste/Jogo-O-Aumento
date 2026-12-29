import capa from '../lib/capa';
export const dynamic = 'force-dynamic';
export function GET(){
 return new Response(capa,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
}
