const BASE='https://raw.githubusercontent.com/gobot1983/centralbeltwindows-site/main/';
const CANON='centralbeltwindows.co.uk';
const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN','Strict-Transport-Security':'max-age=31536000'};
let DATA,AT=0;
async function data(){if(DATA&&Date.now()-AT<300000)return DATA;const r=await fetch(BASE+'site.json',{cf:{cacheTtl:300,cacheEverything:true}});if(r.ok){DATA=await r.json();AT=Date.now()}if(!DATA)throw new Error('site data unavailable');return DATA}
export default{async fetch(req){const u=new URL(req.url);
if(u.hostname!==CANON&&!u.hostname.endsWith('.workers.dev')){u.hostname=CANON;u.protocol='https:';u.port='';return Response.redirect(u.toString(),301)}
let p=u.pathname;
if(/^\/img\/[a-z0-9-]+\.(webp|jpg|png)$/.test(p)){const r=await fetch(BASE+p.slice(1),{cf:{cacheTtl:604800,cacheEverything:true}});if(!r.ok)return new Response('Not found',{status:404});const t=p.endsWith('.webp')?'image/webp':p.endsWith('.png')?'image/png':'image/jpeg';return new Response(r.body,{headers:{'Content-Type':t,'Cache-Control':'public, max-age=604800',...SEC}})}
if(p.length>1&&p.endsWith('/')){u.pathname=p.replace(/\/+$/,'');return Response.redirect(u.toString(),301)}
if(p.endsWith('.html')){u.pathname=p.slice(0,-5).replace(/\/index$/,'/')||'/';return Response.redirect(u.toString(),301)}
const {PAGES,NF,FILES}=await data();
const f=FILES[p];if(f)return new Response(f[0],{headers:{'Content-Type':f[1],'Cache-Control':'public, max-age=300',...SEC}});
const h=PAGES[p];return new Response(h||NF,{status:h?200:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=300',...SEC}})}};
