// Builds worker.js: a Cloudflare Worker that serves the Central Belt Windows site.
import { writeFileSync } from 'node:fs';

const SITE = 'https://centralbeltwindows.co.uk';
const NAME = 'Central Belt Windows';
const CO = 'Ecotrait (UK) Ltd';
const CONO = 'SC419746';
const VAT = '522148518';
const ADDR = '32 Deans South, Deans, Livingston, EH54 8DP';
const TEL = '01506 332319', TELH = '+441506332319';
const MOB = '07967 206605', MOBH = '+447967206605';
const EMAIL = 'ecotraituk@gmail.com';
const TOWNS = ['Bathgate','Livingston','Linlithgow','Armadale','Whitburn','Blackburn','Broxburn','Uphall','West Calder','Mid Calder','East Calder','Fauldhouse','Falkirk',"Bo'ness",'Grangemouth','South Queensferry','Kirkliston','Ratho','Balerno','Currie','Edinburgh West','Shotts','Harthill','Airdrie','Coatbridge','Cumbernauld','Motherwell','Wishaw','Glasgow East'];

const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const quote = (what='a quote') => `mailto:${EMAIL}?subject=${encodeURIComponent('Request for '+what)}&body=${encodeURIComponent('Hello,\n\nI would like '+what+'.\n\nName:\nPhone:\nPostcode:\nWhat I need:\n\n(You can attach photos.)')}`;

const ico = {
  casement:'<rect x="8" y="6" width="40" height="44"/><path d="M28 6v44M8 28h20"/>',
  tilt:'<rect x="10" y="6" width="36" height="44"/><path d="M10 6l36 22M10 50l36-22" stroke-dasharray="3 3"/>',
  sash:'<rect x="12" y="4" width="32" height="48"/><path d="M12 28h32"/><path d="M16 8h24v16H16zM16 32h24v16H16z" stroke-width="1.5"/>',
  bay:'<path d="M4 18l12-8h24l12 8v30H4z"/><path d="M16 10v38M40 10v38"/>',
  door:'<rect x="14" y="4" width="28" height="48" rx="2"/><circle cx="36" cy="30" r="2"/><rect x="20" y="10" width="16" height="12"/>',
  bifold:'<rect x="4" y="8" width="48" height="42"/><path d="M16 8v42M28 8v42M40 8v42"/>',
  roof:'<path d="M4 44L28 10l24 34z"/><path d="M20 30h16v12H20z"/><path d="M28 30v12"/>',
  drop:'<path d="M28 8c7 9 13 16 13 24a13 13 0 0 1-26 0c0-8 6-15 13-24z"/>',
  lock:'<rect x="14" y="24" width="28" height="22" rx="3"/><path d="M20 24v-6a8 8 0 0 1 16 0v6"/><circle cx="28" cy="35" r="3"/>',
  wind:'<path d="M6 20h30a6 6 0 1 0-6-6M6 30h40a6 6 0 1 1-6 6M6 40h22"/>',
  build:'<path d="M6 48h44M10 48V26l18-14 18 14v22"/><path d="M22 48V34h12v14"/>',
  pin:'<path d="M28 50s16-14 16-26a16 16 0 0 0-32 0c0 12 16 26 16 26z"/><circle cx="28" cy="24" r="5"/>'
};
const ALT={'flats-stairwell-01':'Rotten timber frame on the communal stairwell glazing','flats-stairwell-02':'Rotten transom exposed above the stairwell entrance','flats-stairwell-03':'Rotten timber posts removed from the stairwell','flats-stairwell-04':'Scaffold up around the stairwell glazing','flats-stairwell-05':'Scaffold and tower access to all three floors','flats-stairwell-06':'Our team working from the tower at the stairwell entrance','flats-stairwell-07':'Fitter on the tower replacing the lower glazing','flats-stairwell-08':'Old rotten timber cut out and new framing fixed','flats-stairwell-09':'New timber framing and boarding going in','flats-stairwell-10':'New timber frames built on the top floor','flats-stairwell-11':'Stairwell glazing with new framing across the lower floors','brick-casement-pair':'Two new white casement windows with Georgian bars on a brick extension','french-doors-brick':'New white uPVC French doors in a brick wall','top-hung-window':'Window with a top-hung opener and hillside view','bungalow-corner':'New windows on the corner of a stone bungalow','bay-living-room':'Bay window in a living room','bungalow-front':'Casement windows on a stone-fronted bungalow','tall-narrow-window':'Tall narrow window with top light','gable-window':'Georgian-bar window on a harled gable','narrow-georgian':'Narrow Georgian-bar window between downpipes','bathroom-georgian':'Bathroom window with obscure glass and Georgian bars','kitchen-sink-window':'Kitchen window above the sink','stair-window':'Sash-style window on a staircase','harled-flats':'New windows across a block of flats','bedroom-window':'Bedroom window replacement','kitchen-window-2':'Double kitchen window','bedroom-window-2':'Wide bedroom window','timber-clad-windows':'Windows on a timber-clad house','flats-front-door':'New front doors and windows on a block of flats','roof-lantern-2':'Roof lantern on a flat roof extension','bathroom-sash':'Bathroom sash-style window with obscure glass','sash-curtain':'Sash-style window in a bedroom','stone-cottage-sash':'Tall white sash-style window with Georgian bars in a traditional stone cottage','hero-bay':'New white bay windows looking out over a sandstone tenement street','tenement-sandstone':'Replacement windows in a red sandstone tenement','sash-sky':'Sash-style window fitted in a bedroom','sash-view':'Tall sash-style window with garden view','bungalow-casement':'Casement windows on a stone bungalow','georgian-casement':'White casement window with Georgian bars','sunroom-exterior':'Garden room with new windows and patio door','french-doors-inside':'White French doors opening onto a garden','front-doors':'Composite and uPVC front doors on a sandstone terrace','roof-lantern':'Roof lantern on a flat roof','bay-window':'Bay window replacement','georgian-sash':'Sash-style window with Georgian bars','kitchen-window':'Double casement window with Georgian bars','sash-desk':'Sash-style window above a desk','living-room-window':'Wide living room window','sunroom-inside':'Garden room windows from inside','cottage-exterior':'New windows on a harled cottage','french-doors-outside':'French doors in a brick wall','front-door-inside':'uPVC front door with top light','patio-garden-room':'Garden room with French doors','flat-roof-window':'Flat roof window fitted on a flat roof','roof-window-open':'Flat roof window kerb before glazing','roof-window-glass':'Glazed flat roof window','clear-window':'Large clear window in a bedroom','bathroom-window':'Obscure-glass bathroom window','dormer':'Dormer window on a sandstone house'};
const img = (n, cls='', eager=false) => `<img src="/img/${n}.webp" alt="${esc(ALT[n]||'')}"${cls?` class="${cls}"`:''} loading="${eager?'eager':'lazy'}" decoding="async">`;
const gallery = (names) => `<div class="gal">${names.map(n=>`<figure>${img(n)}</figure>`).join('')}</div>`;
const icon = (k, size=56) => `<svg width="${size}" height="${size}" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;

// Hero picture: a house front with big windows, drawn in SVG (no stock photos).
const heroArt = `<svg class="hero-art" viewBox="0 0 640 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C4A4B"/><stop offset="1" stop-color="#7E9794"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BFE3DE"/><stop offset=".55" stop-color="#6FB3AB"/><stop offset="1" stop-color="#2D7C78"/></linearGradient>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E4DC"/><stop offset="1" stop-color="#D3CCC1"/></linearGradient></defs>
<rect width="640" height="460" fill="url(#sky)"/>
<path d="M0 360 Q160 320 320 350 T640 330 V460 H0z" fill="#566B6A" opacity=".6"/>
<path d="M120 200 L330 70 L540 200 Z" fill="#33393D"/><path d="M330 70 L540 200 L520 200 L330 84z" fill="#262A2E"/>
<rect x="140" y="196" width="380" height="240" fill="url(#wall)"/><rect x="140" y="196" width="380" height="10" fill="#C4BCB0"/>
<g stroke="#F7F7F5" stroke-width="7"><rect x="170" y="236" width="120" height="96" fill="url(#gl)"/><path d="M230 236v96"/>
<rect x="370" y="236" width="120" height="96" fill="url(#gl)"/><path d="M430 236v96M370 284h60"/>
<rect x="290" y="128" width="80" height="54" fill="url(#gl)"/><path d="M330 128v54"/>
<rect x="296" y="346" width="68" height="90" fill="#0F6E6E"/></g>
<rect x="306" y="358" width="48" height="26" fill="url(#gl)"/><circle cx="352" cy="398" r="3.5" fill="#E8D7A8"/>
<path d="M176 244 l40 0 l-40 40z M376 244 l40 0 l-40 40z M296 134 l26 0 l-26 26z" fill="#fff" opacity=".35"/>
<rect x="0" y="436" width="640" height="24" fill="#262A2E"/><rect x="40" y="380" width="70" height="56" rx="28" fill="#2F5D55"/><rect x="548" y="370" width="80" height="66" rx="33" fill="#2F5D55"/>
</svg>`;

const header = (active) => `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar-in"><span>Windows &amp; doors from Glasgow to Edinburgh</span><span class="tb-links"><a href="/areas">Areas we cover</a><a href="/misted-window-repair">Repairs</a><a class="tb-tel" href="tel:${TELH}">${TEL}</a></span></div></div>
<header class="wrap hdr"><a class="logo" href="/" aria-label="${NAME} home"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect x="2" y="2" width="30" height="30" rx="7" fill="#0F6E6E"/><path d="M9 9h16v16H9zM17 9v16M9 17h8" stroke="#fff" stroke-width="2.4" fill="none"/></svg><span>Central Belt<b>Windows</b></span></a>
<nav aria-label="Main" class="nav">${[['/windows','Windows'],['/doors','Doors'],['/roof-windows','Roof windows'],['/misted-window-repair','Repairs'],['/our-work','Our work'],['/areas','Areas'],['/contact','Contact']].map(([h,t])=>`<a href="${h}"${active===h?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
<a class="btn btn-p hdr-cta" href="/contact">Request a quote</a></header>`;

const footer = `<section class="cta-band"><div class="wrap cta-in"><h2>Get your windows and doors sorted</h2><p>Call, text or email. Tell us what you need and your postcode.</p><div class="row"><a class="btn btn-w" href="tel:${TELH}">Call ${TEL}</a><a class="btn btn-o" href="sms:${MOBH}">Text ${MOB}</a></div></div></section>
<footer class="ftr"><div class="wrap ftr-grid">
<div><strong>Windows</strong><a href="/windows">Replacement windows</a><a href="/windows#styles">Casement &amp; tilt and turn</a><a href="/misted-window-repair">Misted glass repair</a></div>
<div><strong>Doors &amp; roofs</strong><a href="/doors">Front &amp; back doors</a><a href="/doors#patio">Patio &amp; bifold doors</a><a href="/roof-windows">Velux &amp; roof windows</a></div>
<div><strong>Help</strong><a href="/our-work">Our work</a><a href="/areas">Areas we cover</a><a href="/contact">Contact us</a><a href="/privacy">Privacy</a></div>
<div><strong>Contact</strong><a href="tel:${TELH}">${TEL}</a><a href="tel:${MOBH}">${MOB}</a><a href="mailto:${EMAIL}">${EMAIL}</a></div>
</div><div class="wrap legal">${NAME} is a trading name of ${CO}, registered in Scotland, company no. ${CONO}. Registered office: ${ADDR}. VAT no. ${VAT}.</div></footer>`;

const css = `:root{--teal:#0F6E6E;--teal-d:#0B5454;--teal-l:#7FD1C7;--ink:#262A2E;--ink2:#33393D;--mute:#5B6366;--line:#C9D1D0;--mist:#F1F5F4;--bg:#fff}
*{box-sizing:border-box;min-width:0}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Plus Jakarta Sans',system-ui,-apple-system,Segoe UI,sans-serif;overflow-x:clip}
h1,h2,h3{margin:0;font-weight:700;letter-spacing:-.02em;line-height:1.1}
p{margin:0}
a{color:var(--teal)}a:hover{color:var(--teal-d)}
img,svg{max-width:100%}
.wrap{max-width:1280px;margin:0 auto;padding-left:max(5vw,16px);padding-right:max(5vw,16px)}
@media(min-width:1100px){.wrap{padding-left:32px;padding-right:32px}}
.skip{position:absolute;left:-999px}.skip:focus{left:16px;top:8px;background:#fff;padding:8px 12px;z-index:9}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;font-weight:700;text-decoration:none;font-size:15px;border-radius:999px;white-space:nowrap;border:2px solid transparent}
.btn-p{background:var(--teal);color:#fff}.btn-p:hover{background:var(--teal-d);color:#fff}
.btn-w{background:#fff;color:var(--teal)}.btn-w:hover{background:var(--mist);color:var(--teal-d)}
.btn-o{border-color:currentColor;color:#fff}.btn-o:hover{color:#fff;background:rgba(255,255,255,.12)}
.btn-d{border-color:var(--ink);color:var(--ink)}.btn-d:hover{background:var(--ink);color:#fff}
.row{display:flex;flex-wrap:wrap;gap:12px}
.k{font-size:13px;font-weight:700;color:var(--teal)}
.topbar{background:var(--ink);color:#C9D1D0;font-size:13px}
.topbar-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:8px;padding-bottom:8px}
.topbar a{color:#C9D1D0;text-decoration:none}.topbar a:hover{color:#fff}
.tb-links{display:flex;flex-wrap:wrap;gap:20px}.tb-tel{color:#fff!important;font-weight:700}
.hdr{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;padding-top:16px;padding-bottom:16px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font-weight:600;font-size:19px;line-height:1}
.logo b{font-weight:800;margin-left:5px}
.nav{display:flex;flex-wrap:wrap;gap:6px 24px;font-weight:600;font-size:15px}
.nav a{color:var(--ink);text-decoration:none;padding:6px 0;border-bottom:2px solid transparent}
.nav a:hover,.nav a[aria-current]{color:var(--teal);border-bottom-color:var(--teal)}
@media(max-width:760px){.hdr-cta{display:none}.nav{order:3;width:100%;gap:4px 16px;font-size:14px}.topbar-in>span:first-child{display:none}}
.hero{position:relative;background:var(--ink);color:#fff;overflow:hidden}
.hero-art{position:absolute;inset:0;width:100%;height:100%}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(38,42,46,.96) 0%,rgba(38,42,46,.82) 42%,rgba(38,42,46,.1) 75%)}
.hero-in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,460px);gap:40px;align-items:center;padding-top:72px;padding-bottom:72px}
.hero h1{font-size:clamp(38px,5.4vw,60px);font-weight:800;line-height:1.02}
.hero-copy{display:flex;flex-direction:column;gap:18px}
.hero-copy p{font-size:18px;color:#DDE5E4;max-width:34em}
.ticks{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px;font-weight:600;font-size:15px;color:#fff}
.ticks li{display:flex;gap:8px;align-items:center}.ticks svg{color:var(--teal-l);flex:none}
@media(max-width:900px){.hero-in{grid-template-columns:1fr;padding-top:44px;padding-bottom:44px}.hero::after{background:linear-gradient(180deg,rgba(38,42,46,.94) 0%,rgba(38,42,46,.86) 60%,rgba(38,42,46,.7) 100%)}}
.finder{background:#fff;color:var(--ink);border-radius:18px;padding:26px;display:flex;flex-direction:column;gap:16px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.finder strong{font-size:19px}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:var(--mist);border-radius:999px;padding:4px}
.tabs button{min-height:44px;border:0;border-radius:999px;background:transparent;color:var(--ink);font:inherit;font-weight:600;font-size:14px;cursor:pointer;padding:0 6px}
.tabs button[aria-selected=true]{background:var(--teal);color:#fff;font-weight:700}
.tabs button:focus-visible{outline:3px solid var(--teal-l)}
.finder label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600}
.finder select{height:48px;border:1px solid var(--line);border-radius:10px;padding:0 12px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
.good{display:flex;gap:8px;align-items:flex-start;font-size:14px;font-weight:600;color:var(--teal);line-height:1.45}
.finder .row .btn{flex:1}
@media(max-width:420px){.tabs{grid-template-columns:repeat(2,1fr);border-radius:16px}.tabs button{border-radius:12px}}
.sec{padding-top:clamp(56px,7vw,88px);padding-bottom:clamp(56px,7vw,88px)}
.sec h2{font-size:clamp(28px,3.4vw,36px);margin-bottom:12px}
.lead{color:var(--mute);font-size:17px;max-width:40em;margin-bottom:32px}
.mist{background:var(--mist)}
.dark{background:var(--ink);color:#fff}.dark .lead{color:#C9D1D0}
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px}
.steps li{display:flex;flex-direction:column;gap:10px}
.num{display:flex;align-items:center;gap:12px}.num span{width:44px;height:44px;flex:none;border-radius:999px;background:var(--teal);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}.num i{flex:1;height:2px;background:var(--line)}
.steps h3{font-size:21px}.steps p{color:var(--mute)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink)}
a.card:hover{border-color:var(--teal);color:var(--ink);box-shadow:0 4px 18px rgba(15,110,110,.12)}
.card svg{color:var(--teal)}
.card h3{font-size:20px}.card p{color:var(--mute);font-size:15px}
.card .more{margin-top:auto;font-weight:700;color:var(--teal)}
.big{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:18px}
@media(max-width:900px){.big{grid-template-columns:1fr}}
.big .card{padding:0;overflow:hidden;border:0}
.big .art svg{color:#fff;opacity:.92}.big .art{height:260px;display:flex;align-items:center;justify-content:center;color:#fff}
.big .card>div:last-child{padding:22px;display:flex;flex-direction:column;gap:8px}
.paths{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}
.path{background:var(--ink2);border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:12px}
.path h3{font-size:23px;color:var(--teal-l)}.path p{color:#C9D1D0}.path a{color:#fff;font-weight:700;margin-top:auto}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:18px}
.fact{border:1px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:8px}
.fact b{font-size:30px;font-weight:800;color:var(--teal);line-height:1.1}.fact h3{font-size:18px}.fact p{color:var(--mute);font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips span,.chips a{padding:10px 16px;border-radius:999px;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
.cta-band{background:var(--teal);color:#fff;padding:64px 0}
.cta-in{display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between}
.cta-in h2{font-size:clamp(26px,3.4vw,38px);font-weight:800;flex-basis:100%}
.cta-in p{color:#CFE9E6;font-size:17px;flex:1 1 300px}
.ftr{background:var(--ink);color:#C9D1D0;padding:52px 0 28px;font-size:14px}
.ftr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:28px}
.ftr-grid div{display:flex;flex-direction:column;gap:8px}.ftr strong{color:#fff;margin-bottom:4px}
.ftr a{color:#C9D1D0;text-decoration:none;overflow-wrap:anywhere}.ftr a:hover{color:#fff}
.legal{margin-top:36px;padding-top:20px;border-top:1px solid #3C4448;font-size:13px;color:#9AA4A6}
.pagehead{background:var(--mist);padding:32px 0 64px}
.crumb{font-size:14px;color:var(--mute);margin-bottom:26px}.crumb a{color:var(--mute)}
.ph-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:48px;align-items:center}
@media(max-width:900px){.ph-grid{grid-template-columns:1fr;gap:28px}}
.pagehead h1{font-size:clamp(34px,4.6vw,52px);font-weight:800;line-height:1.05;margin:10px 0 16px}
.pagehead p.intro{font-size:18px;color:#4A5257;margin-bottom:22px}
.ph-art{background:linear-gradient(160deg,#3C4A4B,#0F6E6E);border-radius:20px;min-height:320px;display:flex;align-items:center;justify-content:center;color:#fff;overflow:hidden}
.ph-art svg{width:min(72%,300px);height:auto}
.ph-art img{width:100%;height:100%;min-height:340px;max-height:460px;object-fit:cover;display:block}
.hero-art{object-fit:cover;object-position:center 40%}
.big .art img{width:100%;height:100%;object-fit:cover;display:block}
.gal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.gal figure{margin:0;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--mist)}
.gal img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.gal figure:hover img{transform:scale(1.03)}
.ph-btn{display:block;padding:0;border:0;margin:0;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--mist);cursor:zoom-in}
.ph-btn img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.ph-btn:hover img{transform:scale(1.03)}.ph-btn:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
#lb{border:0;padding:0;background:transparent;max-width:100vw;max-height:100vh;width:100vw;height:100vh;margin:0}
#lb::backdrop{background:rgba(20,24,26,.92)}
#lb figure{margin:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:56px 16px 24px}
#lb img{max-width:min(100%,1100px);max-height:calc(100vh - 140px);object-fit:contain;border-radius:8px}
#lb figcaption{color:#DDE5E4;font-size:15px;text-align:center}
#lb button{position:absolute;border:0;background:rgba(255,255,255,.14);color:#fff;width:48px;height:48px;border-radius:999px;font-size:30px;line-height:1;cursor:pointer}
#lb button:hover{background:rgba(255,255,255,.28)}
.lb-x{top:12px;right:12px}.lb-prev{left:12px;top:50%;transform:translateY(-50%)}.lb-next{right:12px;top:50%;transform:translateY(-50%)}
@media(max-width:760px){.gal{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.gal img{transition:none}}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:56px}
@media(max-width:860px){.two{grid-template-columns:1fr;gap:24px}}
details{border:1px solid var(--line);border-radius:14px;padding:16px 20px;background:#fff}
details+details{margin-top:12px}
summary{font-weight:700;cursor:pointer;font-size:17px}
details p{color:var(--mute);margin-top:10px}
.prose{max-width:46em}.prose h2{font-size:26px;margin:32px 0 10px}.prose p,.prose li{color:#3E4549;margin-bottom:12px}
.contact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px}
.contact-grid .card b{font-size:22px;overflow-wrap:anywhere}
.checklist{list-style:none;padding:0;margin:0;display:grid;gap:10px}
.checklist li{display:flex;gap:10px;align-items:flex-start}.checklist svg{color:var(--teal);flex:none;margin-top:3px}
.sticky-call{display:none}
@media(max-width:600px){.sticky-call{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:5;gap:8px;padding:10px max(16px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line)}.sticky-call .btn{flex:1;min-height:46px;padding:0 10px}body{padding-bottom:70px}}`;

const tick = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

const ld = {
  '@context':'https://schema.org','@type':'HomeAndConstructionBusiness',name:NAME,legalName:CO,url:SITE+'/',telephone:TELH,email:EMAIL,
  address:{'@type':'PostalAddress',streetAddress:'32 Deans South, Deans',addressLocality:'Livingston',postalCode:'EH54 8DP',addressRegion:'West Lothian',addressCountry:'GB'},
  areaServed:['West Lothian','Falkirk','North Lanarkshire','Edinburgh','Glasgow'].map(n=>({'@type':'AdministrativeArea',name:n})),
  vatID:'GB'+VAT,identifier:CONO
};

const CSSV = (await import('node:crypto')).createHash('md5').update(css).digest('hex').slice(0,8);
function page({path,title,desc,body,active,extraHead=''}){
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:type" content="website"><meta name="theme-color" content="#0F6E6E">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/site.css?v=${CSSV}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>${extraHead}</head><body>
${header(active)}<main id="main">${body}</main>${footer}
<div class="sticky-call"><a class="btn btn-p" href="tel:${TELH}">Call</a><a class="btn btn-d" href="sms:${MOBH}">Text</a><a class="btn btn-d" href="/contact">Quote</a></div>
</body></html>`;
}

const pagehead = (crumb, k, h1, intro, art, ctas) => `<section class="pagehead"><div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${crumb}</nav>
<div class="ph-grid"><div><span class="k">${k}</span><h1>${h1}</h1><p class="intro">${intro}</p><div class="row">${ctas}</div></div><div class="ph-art">${ALT[art]!==undefined?img(art,'',true):icon(art,300)}</div></div></div></section>`;
const ctaPair = (what) => `<a class="btn btn-p" href="${quote(what)}">Email for a quote</a><a class="btn btn-d" href="tel:${TELH}">Call ${TEL}</a>`;
const faq = (items) => `<section class="wrap sec"><div class="two"><div><h2>Common questions</h2><p class="lead">Can't find the answer? Call <a href="tel:${TELH}">${TEL}</a>.</p></div><div>${items.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (items) => `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})}</script>`;

// ---------- HOME ----------
const home = `<section class="hero">${img('hero-bay','hero-art',true)}<div class="wrap hero-in">
<div class="hero-copy"><h1>Windows and doors fitted across the Central Belt</h1><p>Replacement windows, doors, Velux roof windows and glass repairs, from Bathgate to Edinburgh and Glasgow. Measured and fitted by our own team.</p>
<ul class="ticks"><li>${tick}Based in West Lothian</li><li>${tick}Written quotes</li><li>${tick}Repairs as well as new fits</li></ul></div>
<form class="finder" id="finder" onsubmit="return false"><strong>What are you looking for?</strong>
<div class="tabs" role="tablist" aria-label="Product"><button type="button" role="tab" aria-selected="true" data-i="0">Windows</button><button type="button" role="tab" aria-selected="false" data-i="1">Doors</button><button type="button" role="tab" aria-selected="false" data-i="2">Roof</button><button type="button" role="tab" aria-selected="false" data-i="3">Repairs</button></div>
<label for="f-q"><span id="f-ql">Type of window</span><select id="f-q"></select></label>
<label for="f-town">Your area<select id="f-town">${TOWNS.map(t=>`<option>${esc(t)}</option>`).join('')}<option>Somewhere else</option></select></label>
<p class="good">${tick}<span id="f-msg">Good news: we cover Bathgate.</span></p>
<div class="row"><a class="btn btn-p" id="f-go" href="/windows">See windows</a><a class="btn btn-d" id="f-mail" href="${quote('a quote')}">Get a quote</a></div>
</form></div></section>
<script>{const Q=[{l:'Type of window',o:['Casement','Tilt and turn','Sash-style','Bay or bow','Not sure yet'],go:'/windows',t:'See windows'},{l:'Type of door',o:['Front door','Back door','Patio door','Bifold door','French doors'],go:'/doors',t:'See doors'},{l:'Roof window job',o:['Replace a Velux','New roof window','Blinds or flashing','Not sure yet'],go:'/roof-windows',t:'See roof windows'},{l:"What's wrong?",o:['Misted glass','Lock or handle','Draughts','Something else'],go:'/misted-window-repair',t:'See repairs'}];
const f=document.getElementById('finder'),tabs=[...f.querySelectorAll('[role=tab]')],sel=document.getElementById('f-q'),town=document.getElementById('f-town'),msg=document.getElementById('f-msg'),go=document.getElementById('f-go'),mail=document.getElementById('f-mail'),ql=document.getElementById('f-ql');let cur=0;
function upd(){const q=Q[cur];ql.textContent=q.l;if(sel.dataset.c!=cur){sel.innerHTML='';q.o.forEach(o=>{const e=document.createElement('option');e.textContent=o;sel.appendChild(e)});sel.dataset.c=cur}go.href=q.go;go.textContent=q.t;const t=town.value;msg.textContent=t==='Somewhere else'?'Tell us your postcode and we will let you know if we can help.':'Good news: we cover '+t+'.';const what=q.l.replace("What's wrong?",'Repair')+': '+sel.value;mail.href='mailto:${EMAIL}?subject='+encodeURIComponent('Quote request – '+sel.value+' – '+t)+'&body='+encodeURIComponent('Hello,\\n\\nI would like a quote.\\n\\n'+what+'\\nArea: '+t+'\\n\\nName:\\nPhone:\\nPostcode:\\n\\n(You can attach photos.)')}
tabs.forEach(b=>b.addEventListener('click',()=>{cur=+b.dataset.i;tabs.forEach(x=>x.setAttribute('aria-selected',x===b));upd()}));sel.addEventListener('change',upd);town.addEventListener('change',upd);upd()}</script>

<section class="wrap sec"><h2>How it works</h2><p class="lead">Three simple steps from first call to finished job.</p>
<ol class="steps">${[['Tell us what you need','Call, text or email with the job and your postcode. Photos help.'],['We measure up','We visit, measure every opening and talk through styles, colours and glass.'],['Written quote, then we fit','You get a clear written price. Once you are happy, our team fits it.']].map(([t,d],i)=>`<li><div class="num"><span>${i+1}</span><i></i></div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>

<section class="mist sec"><div class="wrap"><h2>What we do</h2><p class="lead">Windows are our main work. We also fit doors and roof windows, and take on general building jobs.</p>
<div class="big">
<a class="card" href="/windows"><div class="art">${img('sash-view')}</div><div><span class="k">Main service</span><h3>Replacement windows</h3><p>uPVC and aluminium windows made to measure for your home.</p><span class="more">Windows →</span></div></a>
<a class="card" href="/doors"><div class="art">${img('french-doors-inside')}</div><div><span class="k">Doors</span><h3>Front, back &amp; patio doors</h3><p>Composite, uPVC, French and bifold doors.</p><span class="more">Doors →</span></div></a>
<a class="card" href="/roof-windows"><div class="art">${img('flat-roof-window')}</div><div><span class="k">Roof windows</span><h3>Velux &amp; roof windows</h3><p>Replacements and new roof windows for lofts and extensions.</p><span class="more">Roof windows →</span></div></a>
</div></div></section>

<section class="wrap sec"><h2>Our recent work</h2><p class="lead">Windows, doors and roof windows we have fitted.</p>${gallery(['stone-cottage-sash','brick-casement-pair','tenement-sandstone','sash-sky','bungalow-casement','french-doors-brick','front-doors','sunroom-exterior'])}<p style="margin-top:20px"><a href="/our-work" style="font-weight:700">See all our work →</a></p></section>
<section class="wrap sec" id="styles" style="padding-top:0"><h2>Window and door styles</h2><p class="lead">Not sure what you have or what you need? These are the styles we fit most.</p>
<div class="cards">${[['casement','Casement','Side-hinged. Suits most homes.','/windows'],['tilt','Tilt and turn','Opens inward. Handy upstairs and for cleaning.','/windows'],['sash','Sash-style','The look of a traditional sash, in modern frames.','/windows'],['bay','Bay and bow','Angled out to bring in more light.','/windows'],['door','Front doors','Composite or uPVC, with secure locks.','/doors'],['bifold','Bifold and patio','Wide glass doors for extensions and gardens.','/doors#patio']].map(([i,t,d,h])=>`<a class="card" href="${h}">${icon(i,48)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div></section>

<section class="dark sec"><div class="wrap"><h2>Repair, replace or build</h2><p class="lead">Not every job needs a new window.</p>
<div class="paths">
<div class="path"><h3>Repair</h3><p>Misted double glazing, broken locks and handles, and draughty windows. Often just the glass or the part needs changing.</p><a href="/misted-window-repair">Repairs →</a></div>
<div class="path"><h3>Replace</h3><p>New windows and doors measured for your openings and fitted by our team.</p><a href="/windows">Replacement windows →</a></div>
<div class="path"><h3>Build</h3><p>General building work, including openings and jobs around new windows and doors. Ask us about your project.</p><a href="/contact">Talk to us →</a></div>
</div></div></section>

<section class="wrap sec"><h2>Why choose us</h2><p class="lead">A local company, not a call centre.</p>
<div class="facts">
<div class="fact"><b>Own team</b><h3>We measure and we fit</h3><p>The people who survey your home are the people who fit it.</p></div>
<div class="fact"><b>Since 2012</b><h3>Registered in Scotland</h3><p>${CO}, company no. ${CONO}, based in Livingston.</p></div>
<div class="fact"><b>In writing</b><h3>Clear quotes</h3><p>A written price for the job before any work starts.</p></div>
<div class="fact"><b>One call</b><h3>Windows, doors, roofs</h3><p>One company for windows, doors, roof windows and repairs.</p></div>
</div></section>

<section class="mist sec"><div class="wrap"><h2>Areas we cover</h2><p class="lead">From our base in West Lothian we work across the Central Belt, between Glasgow and Edinburgh.</p>
<div class="chips">${TOWNS.slice(0,18).map(t=>`<span>${esc(t)}</span>`).join('')}<a href="/areas" style="background:var(--teal);color:#fff;border-color:var(--teal)">All areas →</a></div></div></section>`;

// ---------- WINDOWS ----------
const winFaq = [
 ['Which windows are best for my house?','It depends on the age and style of the house, which rooms the windows are in and your budget. We look at this with you when we measure up.'],
 ['Do you only fit uPVC?','We fit uPVC and aluminium windows. Ask us about the finish and colour you have in mind.'],
 ['Can I just replace the glass?','Yes, if the frame is in good condition. Misted or cracked glass can often be changed without a new window. See our repairs page.'],
 ['Do you give a written quote?','Yes. After measuring we give you a written price for the job.']
];
const windows = pagehead('Windows','Replacement windows','Replacement windows in West Lothian and the Central Belt','Windows made to measure for your openings and fitted by our own team, from Bathgate and Livingston to Edinburgh, Falkirk and Glasgow.','stone-cottage-sash',ctaPair('a window quote'))+
`<section class="wrap sec" id="styles"><h2>Window styles we fit</h2><p class="lead">Pick a style, or ask us and we'll suggest what suits your house.</p>
<div class="cards">${[['casement','Casement windows','The most common style in Scottish homes. Side- or top-hung, easy to use.'],['tilt','Tilt and turn windows','Tilt in for air or swing fully in for cleaning. Good for upstairs and flats.'],['sash','Sash-style windows','Keeps the look of traditional sash windows with modern double glazing.'],['bay','Bay and bow windows','Replacement frames for bay windows, keeping the shape of the room.']].map(([i,t,d])=>`<div class="card">${icon(i,48)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="mist sec"><div class="wrap two"><div><h2>What's included</h2><p class="lead">Every fit follows the same steps.</p></div>
<ul class="checklist">${['A visit to measure each opening','Help choosing style, colour, glass and handles','A written quote before any work starts','Removal of the old windows','Fitting and finishing by our own team','Tidy-up when we leave'].map(t=>`<li>${tick}<span>${t}</span></li>`).join('')}</ul></div></section>`+`<section class="wrap sec" style="padding-bottom:0"><h2>Windows we have fitted</h2><p class="lead">A few recent jobs.</p>${gallery(['sash-sky','bay-window','georgian-sash','kitchen-window','sash-desk','living-room-window','sunroom-inside','bathroom-window'])}</section>`+faq(winFaq);

// ---------- DOORS ----------
const doorFaq = [
 ['What doors do you fit?','Front and back doors, composite and uPVC doors, French doors, patio doors and bifold doors.'],
 ['Can you fix my door lock?','Yes. Sticking locks, broken handles and worn mechanisms can usually be repaired or replaced without a new door.'],
 ['Can you widen an opening for bifold doors?','Opening up a wall is building work. We do general building as well, so ask us and we will look at it.']
];
const doors = pagehead('Doors','Doors','Front, back, patio and bifold doors','Composite and uPVC doors made to measure for your home, fitted by our team across West Lothian and the Central Belt.','front-doors',ctaPair('a door quote'))+
`<section class="wrap sec"><h2>Doors we fit</h2><p class="lead">From a new front door to a wall of glass onto the garden.</p>
<div class="cards">${[['door','Composite front doors','Solid, secure and available in many colours and glass designs.'],['door','uPVC doors','Practical front and back doors that need little upkeep.'],['casement','French doors','A pair of doors that open fully onto a garden or patio.']].map(([i,t,d])=>`<div class="card">${icon(i,48)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="mist sec" id="patio"><div class="wrap"><h2>Patio and bifold doors</h2><p class="lead">More light and easy access to the garden.</p>
<div class="cards">${[['bifold','Bifold doors','Panels fold back to open up most of the opening.'],['bifold','Sliding patio doors','Large glass panels that slide, so they need no room to swing.'],['lock','Locks and handles','Repairs and upgrades to door locks and handles.']].map(([i,t,d])=>`<div class="card">${icon(i,48)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`+`<section class="wrap sec" style="padding-bottom:0"><h2>Doors we have fitted</h2><p class="lead">A few recent jobs.</p>${gallery(['french-doors-brick','french-doors-inside','french-doors-outside','front-door-inside'])}</section>`+faq(doorFaq);

// ---------- ROOF ----------
const roofFaq = [
 ['Do you replace Velux windows?','Yes. We replace old or leaking roof windows, including Velux, and fit new ones in lofts and extensions.'],
 ['Can a roof window go in my loft?','Often, yes. It depends on the roof structure and the space. We will look and tell you what is possible.'],
 ['Do you fit blinds and flashing?','Ask us. Flashing is part of fitting a roof window properly, and blinds can be added.']
];
const roof = pagehead('Roof windows','Roof windows','Velux and roof window fitting and replacement','Replacement and new roof windows for lofts, extensions and attic rooms across West Lothian and the Central Belt.','flat-roof-window',ctaPair('a roof window quote'))+
`<section class="wrap sec"><h2>Roof window jobs</h2><p class="lead">Tell us what you have and what you want, and we will advise.</p>
<div class="cards">${[['roof','Replace an old roof window','Swap a tired, draughty or leaking roof window for a new one.'],['roof','New roof window','Bring daylight into a loft, attic room or extension.'],['drop','Leaks and condensation','We find out why and tell you whether it needs a repair or a new unit.']].map(([i,t,d])=>`<div class="card">${icon(i,48)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>`+`<section class="wrap sec" style="padding-bottom:0"><h2>Roof windows we have fitted</h2><p class="lead">Flat roof windows, roof lanterns and dormers.</p>${gallery(['roof-window-open','roof-window-glass','roof-lantern','dormer'])}</section>`+faq(roofFaq);

// ---------- MISTED ----------
const mistFaq = [
 ['Can I just wipe the condensation off?','Not if it is between the panes. That means the seal has failed and the sealed unit needs replacing.'],
 ['Do I need a whole new window?','Usually not. If the frame is sound, we replace only the glass unit and keep your frame.'],
 ['How do I get a price?','Text a photo of the window and your postcode to '+MOB+', or email it to us. We will come back to you with a price.'],
 ['Do you repair locks and handles too?','Yes. Broken handles, sticking locks and worn hinges can usually be fixed.']
];
const misted = pagehead('Repairs','Repairs · misted double glazing','Misted window repair in Bathgate and West Lothian','Fog between the panes means the seal has failed. You usually don\'t need a new window. We replace just the glass unit and keep your frame.','clear-window',`<a class="btn btn-p" href="sms:${MOBH}">Text a photo for a price</a><a class="btn btn-d" href="tel:${TELH}">Call ${TEL}</a>`)+
`<section class="wrap sec"><h2>Signs your sealed unit has failed</h2><p class="lead">If you see any of these, the glass unit needs replacing.</p>
<div class="cards">${[['Fog between the panes','Mist you can\'t wipe off from either side.'],['Droplets inside','Moisture trapped in the gap between the glass.'],['White marks','Cloudy streaks left when trapped moisture dries.'],['A colder room','A failed seal lets more heat escape.']].map(([t,d])=>`<div class="card">${icon('drop',40)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="dark sec"><div class="wrap"><h2>How it works</h2><p class="lead">Quick and simple.</p>
<ol class="steps">${[['Send a photo','Text or email a photo and your postcode. We reply with a price.'],['We measure','A short visit to measure each glass unit exactly.'],['We fit','Old unit out, new unit in. Your frame stays.']].map(([t,d],i)=>`<li><div class="num"><span>${i+1}</span><i style="background:#4A5257"></i></div><h3>${t}</h3><p style="color:#C9D1D0">${d}</p></li>`).join('')}</ol></div></section>
<section class="mist sec"><div class="wrap"><h2>Other repairs</h2><p class="lead">Small faults we fix all the time.</p>
<div class="cards">${[['lock','Locks and handles','Sticking, loose or broken window and door mechanisms.'],['wind','Draughts','New seals and adjustments for windows that let the cold in.'],['casement','Broken or cracked glass','Replacement glass units for windows and doors.']].map(([i,t,d])=>`<div class="card">${icon(i,44)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`+faq(mistFaq);

// ---------- OUR WORK ----------
const WORK=[['Windows','windows',['stone-cottage-sash','brick-casement-pair','hero-bay','tenement-sandstone','sash-sky','sash-view','sash-curtain','bay-window','bay-living-room','bungalow-casement','bungalow-corner','georgian-casement','georgian-sash','narrow-georgian','gable-window','kitchen-window','kitchen-sink-window','kitchen-window-2','sash-desk','stair-window','top-hung-window','tall-narrow-window','living-room-window','bedroom-window','bedroom-window-2','clear-window','bathroom-window','bathroom-georgian','bathroom-sash','cottage-exterior','harled-flats','timber-clad-windows']],['Doors','doors',['french-doors-brick','french-doors-inside','french-doors-outside','front-doors','front-door-inside','flats-front-door']],['Garden rooms','garden-rooms',['sunroom-exterior','patio-garden-room','sunroom-inside']],['Roof windows','roof-windows',['flat-roof-window','roof-window-open','roof-window-glass','roof-lantern','roof-lantern-2','dormer']]];
const PROJECT=['flats-stairwell-01','flats-stairwell-02','flats-stairwell-03','flats-stairwell-04','flats-stairwell-05','flats-stairwell-06','flats-stairwell-07','flats-stairwell-08','flats-stairwell-09','flats-stairwell-10','flats-stairwell-11'];
const workTotal=WORK.reduce((n,w)=>n+w[2].length,0)+PROJECT.length;
const ourWork = `<section class="pagehead" style="padding-bottom:40px"><div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Our work</nav><span class="k">Our work</span><h1>Windows and doors we have fitted</h1><p class="intro">${workTotal} photos of recent jobs by our own team. Tap a photo to see it larger.</p>
<nav class="chips" aria-label="Jump to"><a href="#project-flats" style="background:var(--teal);color:#fff;border-color:var(--teal)">Featured project</a>${WORK.map(([t,id,l])=>`<a href="#${id}">${t} (${l.length})</a>`).join('')}</nav></div></section>
<section class="wrap sec" id="project-flats" style="padding-bottom:0"><span class="k">Featured project</span><h2 style="margin-top:6px">Stairwell glazing on a block of flats</h2>
<div class="two" style="margin-bottom:24px"><p class="lead" style="margin:0">The timber frames around the glazed communal stairwell of a three-storey block had rotted through. We put up scaffold and a tower, cut out the rotten timber and built new frames floor by floor, with residents still using the building.</p>
<ul class="checklist">${['Scaffold and tower access to all three floors','Rotten posts, transoms and sills removed','New timber framing built and fixed','Glazing refitted and boarded where needed','Site kept safe for residents throughout'].map(t=>`<li>${tick}<span>${t}</span></li>`).join('')}</ul></div>
<div class="gal gal-btn">${PROJECT.map(n=>`<button type="button" class="ph-btn" data-src="/img/${n}.webp" data-alt="${esc(ALT[n]||'')}" aria-label="View larger: ${esc(ALT[n]||'')}">${img(n)}</button>`).join('')}</div></section>
${WORK.map(([t,id,l])=>`<section class="wrap sec" id="${id}" style="padding-bottom:0"><h2>${t}</h2><div class="gal gal-btn">${l.map(n=>`<button type="button" class="ph-btn" data-src="/img/${n}.webp" data-alt="${esc(ALT[n]||'')}" aria-label="View larger: ${esc(ALT[n]||'')}">${img(n)}</button>`).join('')}</div></section>`).join('')}
<div style="height:72px"></div>
<dialog id="lb" aria-label="Photo viewer"><figure><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure>
<button type="button" class="lb-x" aria-label="Close">×</button><button type="button" class="lb-prev" aria-label="Previous photo">‹</button><button type="button" class="lb-next" aria-label="Next photo">›</button></dialog>
<script>{const d=document.getElementById('lb'),im=document.getElementById('lb-img'),cap=document.getElementById('lb-cap'),bs=[...document.querySelectorAll('.ph-btn')];let i=0;
function show(n){i=(n+bs.length)%bs.length;im.src=bs[i].dataset.src;im.alt=bs[i].dataset.alt;cap.textContent=bs[i].dataset.alt+' · '+(i+1)+' of '+bs.length}
bs.forEach((b,n)=>b.addEventListener('click',()=>{show(n);d.showModal()}));
d.querySelector('.lb-x').onclick=()=>d.close();d.querySelector('.lb-prev').onclick=()=>show(i-1);d.querySelector('.lb-next').onclick=()=>show(i+1);
d.addEventListener('click',e=>{if(e.target===d)d.close()});
document.addEventListener('keydown',e=>{if(!d.open)return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
let x0=null;d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null})}</script>`;

// ---------- AREAS ----------
const areas = pagehead('Areas','Areas we cover','Windows and doors across the Central Belt','We are based in Livingston, West Lothian, and work between Glasgow and Edinburgh. If your town is not listed, ask us.','tenement-sandstone',ctaPair('a quote'))+
`<section class="wrap sec">${[['West Lothian',['Bathgate','Livingston','Linlithgow','Armadale','Whitburn','Blackburn','Broxburn','Uphall','West Calder','Mid Calder','East Calder','Fauldhouse']],['Falkirk area',['Falkirk',"Bo'ness",'Grangemouth','Polmont','Larbert']],['Edinburgh west',['South Queensferry','Kirkliston','Ratho','Balerno','Currie','Edinburgh West']],['North Lanarkshire & Glasgow east',['Shotts','Harthill','Airdrie','Coatbridge','Cumbernauld','Motherwell','Wishaw','Glasgow East']]].map(([r,ts])=>`<h2 style="font-size:24px;margin:28px 0 14px">${r}</h2><div class="chips">${ts.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`).join('')}</section>`;

// ---------- CONTACT ----------
const contact = pagehead('Contact','Contact','Get a quote or ask a question','Call, text or email. Tell us what you need and your postcode, and send photos if you can.','cottage-exterior','')+
`<section class="wrap sec"><div class="contact-grid">
<a class="card" href="tel:${TELH}"><span class="k">Office</span><b>${TEL}</b><p>Call us about any job.</p><span class="more">Call →</span></a>
<a class="card" href="tel:${MOBH}"><span class="k">Mobile – call or text</span><b>${MOB}</b><p>Text a photo of the window or door with your postcode.</p><span class="more">Call or text →</span></a>
<a class="card" href="${quote('a quote')}"><span class="k">Email</span><b>${EMAIL}</b><p>Email us with details and photos.</p><span class="more">Email →</span></a>
</div>
<div class="two" style="margin-top:56px"><div><h2>What to send us</h2><p class="lead">This helps us price your job faster.</p></div>
<ul class="checklist">${['What you need: windows, doors, roof windows or a repair','How many windows or doors','Photos from inside and outside','Your postcode','The best time to call you'].map(t=>`<li>${tick}<span>${t}</span></li>`).join('')}</ul></div>
<div class="prose" style="margin-top:40px"><h2>Company details</h2><p>${NAME} is a trading name of ${CO}.<br>Registered office: ${ADDR}.<br>Registered in Scotland, company no. ${CONO}. VAT no. ${VAT}.</p></div></section>`;

// ---------- PRIVACY ----------
const privacy = `<section class="wrap sec"><div class="prose"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Privacy</nav><h1 style="font-size:40px;margin-bottom:20px">Privacy notice</h1>
<p>This website is run by ${CO} (trading as ${NAME}), ${ADDR}. Company no. ${CONO}.</p>
<h2>What we collect</h2><p>This website does not use forms, accounts or advertising cookies. If you phone, text or email us, we receive the details you send, such as your name, phone number, address, photos and a description of the job.</p>
<h2>How we use it</h2><p>We use your details only to reply to you, to visit and measure up, to quote and to carry out the work. We do not sell your details or pass them on for marketing.</p>
<h2>How long we keep it</h2><p>We keep enquiry details for as long as we need them to deal with your enquiry or job, and records of work for as long as the law requires for tax and accounts.</p>
<h2>Your rights</h2><p>You can ask to see, correct or delete the details we hold about you. Email <a href="mailto:${EMAIL}">${EMAIL}</a>. You can also complain to the Information Commissioner's Office at ico.org.uk.</p>
<h2>Fonts</h2><p>This site loads its typeface from Google Fonts, which means your browser connects to Google's servers when you view it.</p></div></section>`;

const P = {
  '/': page({path:'/',title:'Windows & Doors in West Lothian & the Central Belt | Central Belt Windows',desc:'Replacement windows, doors, Velux roof windows and misted glass repairs from Bathgate and Livingston to Edinburgh and Glasgow. Call 01506 332319.',body:home,active:'/'}),
  '/windows': page({path:'/windows',title:'Replacement Windows West Lothian | Central Belt Windows',desc:'Casement, tilt and turn, sash-style and bay windows, measured and fitted by our own team across West Lothian and the Central Belt.',body:windows,active:'/windows',extraHead:faqLd(winFaq)}),
  '/doors': page({path:'/doors',title:'Front, Patio & Bifold Doors West Lothian | Central Belt Windows',desc:'Composite and uPVC front and back doors, French, patio and bifold doors fitted across West Lothian and the Central Belt.',body:doors,active:'/doors',extraHead:faqLd(doorFaq)}),
  '/roof-windows': page({path:'/roof-windows',title:'Velux & Roof Window Replacement West Lothian | Central Belt Windows',desc:'Velux and roof window replacement and new roof windows for lofts and extensions across West Lothian and the Central Belt.',body:roof,active:'/roof-windows',extraHead:faqLd(roofFaq)}),
  '/misted-window-repair': page({path:'/misted-window-repair',title:'Misted Window Repair Bathgate & West Lothian | Central Belt Windows',desc:'Misted or blown double glazing? We replace just the sealed glass unit and keep your frame. Text a photo for a price.',body:misted,active:'/misted-window-repair',extraHead:faqLd(mistFaq)}),
  '/our-work': page({path:'/our-work',title:'Our Work – Windows & Doors We Have Fitted | Central Belt Windows',desc:'Photos of replacement windows, doors, garden rooms and roof windows fitted by our team across West Lothian and the Central Belt.',body:ourWork,active:'/our-work'}),
  '/areas': page({path:'/areas',title:'Areas We Cover – West Lothian to Glasgow & Edinburgh | Central Belt Windows',desc:'Windows and doors fitted across West Lothian, Falkirk, west Edinburgh and North Lanarkshire.',body:areas,active:'/areas'}),
  '/contact': page({path:'/contact',title:'Contact & Quotes | Central Belt Windows',desc:'Call 01506 332319, text 07967 206605 or email for a window, door or repair quote.',body:contact,active:'/contact'}),
  '/privacy': page({path:'/privacy',title:'Privacy | Central Belt Windows',desc:'How Central Belt Windows (Ecotrait (UK) Ltd) handles your details.',body:privacy,active:''})
};
const notFound = page({path:'/',title:'Page not found | Central Belt Windows',desc:'Page not found.',body:`<section class="wrap sec"><h1 style="font-size:40px;margin-bottom:14px">Page not found</h1><p class="lead">That page doesn't exist. Try the home page or call ${TEL}.</p><a class="btn btn-p" href="/">Home page</a></section>`,active:''});

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><rect x="2" y="2" width="30" height="30" rx="7" fill="#0F6E6E"/><path d="M9 9h16v16H9zM17 9v16M9 17h8" stroke="#fff" stroke-width="2.4" fill="none"/></svg>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(P).map(p=>`<url><loc>${SITE}${p}</loc></url>`).join('')}</urlset>`;
const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;

const worker = `const PAGES=${JSON.stringify(P)};
const NF=${JSON.stringify(notFound)};
const FILES={'/site.css':[${JSON.stringify(css)},'text/css; charset=utf-8'],'/favicon.svg':[${JSON.stringify(favicon)},'image/svg+xml'],'/sitemap.xml':[${JSON.stringify(sitemap)},'application/xml'],'/robots.txt':[${JSON.stringify(robots)},'text/plain']};
const CANON='centralbeltwindows.co.uk';
const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN','Strict-Transport-Security':'max-age=31536000'};
export default{async fetch(req){const u=new URL(req.url);
if(u.hostname!==CANON&&!u.hostname.endsWith('.workers.dev')){u.hostname=CANON;u.protocol='https:';u.port='';return Response.redirect(u.toString(),301)}
let p=u.pathname;if(p.length>1&&p.endsWith('/')){u.pathname=p.replace(/\\/+$/,'');return Response.redirect(u.toString(),301)}
if(p.endsWith('.html')){u.pathname=p.slice(0,-5).replace(/\\/index$/,'/')||'/';return Response.redirect(u.toString(),301)}
const f=FILES[p];if(f)return new Response(f[0],{headers:{'Content-Type':f[1],'Cache-Control':'public, max-age=3600',...SEC}});
const h=PAGES[p];return new Response(h||NF,{status:h?200:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=300',...SEC}})}};`;
writeFileSync(new URL('./worker.js', import.meta.url), worker);
// also write static copies for local preview
import { mkdirSync } from 'node:fs';
mkdirSync(new URL('./out/', import.meta.url), {recursive:true});
for (const [p,h] of Object.entries(P)) writeFileSync(new URL('./out/'+(p==='/'?'index':p.slice(1))+'.html', import.meta.url), h);
writeFileSync(new URL('./out/site.css', import.meta.url), css);
console.log('ok', worker.length);
