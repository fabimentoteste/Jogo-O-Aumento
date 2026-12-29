import {env} from 'cloudflare:workers';
export function autorizar(req:Request){
 const email=req.headers.get('oai-authenticated-user-email');
 const admin=env.PAINEL_ADMIN;
 return Boolean(admin&&email&&req.headers.get('oai-authenticated-user-id')&&email.trim().toLowerCase()===admin.trim().toLowerCase());
}
export const reservado={'cache-control':'private, no-store','x-robots-tag':'noindex, nofollow'};
