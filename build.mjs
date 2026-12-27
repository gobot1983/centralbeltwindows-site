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
const ALT={'sash-before':'Before: worn original timber sash and case window with peeling paint and gaps','sash-after':'After: new sash and case window with astragal bars, new facings and window board','skylight-after-2':'After: the new flat glass skylight from the same spot on the roof','skylight-before-2':'Before: the same rooflight from the roof, cloudy glass and taped joints','skylight-before':'Before: old pyramid rooflight with wired glass, taped up to stop leaks','skylight-during':'During: old rooflight removed and a new insulated upstand built and sealed','skylight-after':'After: new flat glass skylight fitted on the upstand','flats-stairwell-01':'Rotten timber frame on the communal stairwell glazing','flats-stairwell-02':'Rotten transom exposed above the stairwell entrance','flats-stairwell-03':'Rotten timber posts removed from the stairwell','flats-stairwell-04':'Scaffold up around the stairwell glazing','flats-stairwell-05':'Scaffold and tower access to all three floors','flats-stairwell-06':'Our team working from the tower at the stairwell entrance','flats-stairwell-07':'Fitter on the tower replacing the lower glazing','flats-stairwell-08':'Old rotten timber cut out and new framing fixed','flats-stairwell-09':'New timber framing and boarding going in','flats-stairwell-10':'New timber frames built on the top floor','flats-stairwell-11':'Stairwell glazing with new framing across the lower floors','brick-casement-pair':'Two new white casement windows with Georgian bars on a brick extension','french-doors-brick':'New white uPVC French doors in a brick wall','top-hung-window':'Window with a top-hung opener and hillside view','bungalow-corner':'New windows on the corner of a stone bungalow','bay-living-room':'Bay window in a living room','bungalow-front':'Casement windows on a stone-fronted bungalow','tall-narrow-window':'Tall narrow window with top light','gable-window':'Georgian-bar window on a harled gable','narrow-georgian':'Narrow Georgian-bar window between downpipes','bathroom-georgian':'Bathroom window with obscure glass and Georgian bars','kitchen-sink-window':'Kitchen window above the sink','stair-window':'Sash-style window on a staircase','harled-flats':'New windows across a block of flats','bedroom-window':'Bedroom window replacement','kitchen-window-2':'Double kitchen window','bedroom-window-2':'Wide bedroom window','timber-clad-windows':'Windows on a timber-clad house','flats-front-door':'New front doors and windows on a block of flats','roof-lantern-2':'Roof lantern on a flat roof extension','bathroom-sash':'Bathroom sash-style window with obscure glass','sash-curtain':'Sash-style window in a bedroom','stone-cottage-sash':'Tall white sash-style window with Georgian bars in a traditional stone cottage','hero-bay':'New white bay windows looking out over a sandstone tenement street','tenement-sandstone':'Replacement windows in a red sandstone tenement','sash-sky':'Sash-style window fitted in a bedroom','sash-view':'Tall sash-style window with garden view','bungalow-casement':'Casement windows on a stone bungalow','georgian-casement':'White casement window with Georgian bars','sunroom-exterior':'Garden room with new windows and patio door','french-doors-inside':'White French doors opening onto a garden','front-doors':'Composite and uPVC front doors on a sandstone terrace','roof-lantern':'Roof lantern on a flat roof','bay-window':'Bay window replacement','georgian-sash':'Sash-style window with Georgian bars','kitchen-window':'Double casement window with Georgian bars','sash-desk':'Sash-style window above a desk','living-room-window':'Wide living room window','sunroom-inside':'Garden room windows from inside','cottage-exterior':'New windows on a harled cottage','french-doors-outside':'French doors in a brick wall','front-door-inside':'uPVC front door with top light','patio-garden-room':'Garden room with French doors','flat-roof-window':'Glass skylight fitted on a flat roof','roof-window-open':'Skylight upstand on a flat roof before glazing','roof-window-glass':'Glazed skylight on a flat roof','clear-window':'Large clear window in a bedroom','bathroom-window':'Obscure-glass bathroom window','dormer':'Dormer window on a sandstone house'};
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
<div class="topbar"><div class="wrap topbar-in"><span>Windows &amp; doors from Glasgow to Edinburgh</span><span class="tb-links"><a href="/areas">Areas we cover</a><a href="/double-glazing-unit-replacement">Repairs</a><a class="tb-tel" href="tel:${TELH}">${TEL}</a></span></div></div>
<header class="wrap hdr"><a class="logo" href="/" aria-label="${NAME} home"><svg width="46" height="45" viewBox="0 0 66 64" aria-hidden="true"><path d="M4 30L33 6l29 24" fill="none" stroke="#262A2E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="28" width="34" height="30" rx="2" fill="#0F6E6E"/><path d="M33 28v30M16 43h34" stroke="#fff" stroke-width="3.5"/></svg><span class="lt"><span class="l1">Central Belt</span><span class="l2">Windows</span></span></a>
<nav aria-label="Main" class="nav">${[['/windows','Windows'],['/sash-and-case-windows','Sash & case'],['/doors','Doors'],['/roof-windows','Roof &amp; skylights'],['/double-glazing-unit-replacement','Repairs'],['/our-work','Our work'],['/areas','Areas'],['/contact','Contact']].map(([h,t])=>`<a href="${h}"${active===h?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
<a class="btn btn-p hdr-cta" href="/contact">Request a quote</a></header>`;

const footer = `<section class="cta-band"><div class="wrap cta-in"><h2>Get your windows and doors sorted</h2><p>Call, text or email. Tell us what you need and your postcode.</p><div class="row"><a class="btn btn-w" href="tel:${TELH}">Call ${TEL}</a><a class="btn btn-o" href="sms:${MOBH}">Text ${MOB}</a></div></div></section>
<footer class="ftr"><div class="wrap ftr-grid">
<div><strong>Windows</strong><a href="/windows">Replacement windows</a><a href="/sash-and-case-windows">Sash and case windows</a><a href="/double-glazing-unit-replacement">Misted glass repair</a></div>
<div><strong>Doors &amp; roofs</strong><a href="/doors">Front &amp; back doors</a><a href="/roof-windows">Velux, roof &amp; skylight windows</a></div>
<div><strong>Help</strong><a href="/our-work">Our work</a><a href="/double-glazing-west-lothian">Double glazing West Lothian</a><a href="/areas">Areas we cover</a><a href="/contact">Contact us</a><a href="/privacy">Privacy</a></div>
<div><strong>Contact</strong><a href="tel:${TELH}">${TEL}</a><a href="tel:${MOBH}">${MOB}</a><a href="mailto:${EMAIL}">${EMAIL}</a></div>
</div><div class="wrap legal">${NAME} is a trading name of ${CO}, registered in Scotland, company no. ${CONO}. Registered office: ${ADDR}. VAT no. ${VAT}.</div></footer>`;

const css = `:root{--teal:#0F6E6E;--teal-d:#0B5454;--lime:#B9DC1E;--lime-d:#A5C614;--ink:#262A2E;--ink2:#33393D;--mute:#5B6366;--line:#C9D1D0;--mist:#F1F5F4;--bg:#fff}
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
.btn-p{background:var(--lime);color:var(--ink)}.btn-p:hover{background:var(--lime-d);color:var(--ink)}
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
.logo .lt{display:flex;flex-direction:column}.logo .l1{font-weight:800;font-size:22px;letter-spacing:-.02em}.logo .l2{font-weight:800;font-size:22px;letter-spacing:-.02em}
.nav{display:flex;flex-wrap:wrap;gap:6px 24px;font-weight:600;font-size:15px}
.nav a{color:var(--ink);text-decoration:none;padding:6px 0;border-bottom:2px solid transparent}
.nav a:hover,.nav a[aria-current]{color:var(--teal);border-bottom-color:var(--lime)}
@media(min-width:761px) and (max-width:1279px){.hdr{gap:12px 14px}.nav{gap:4px 15px;font-size:14px}.hdr-cta{padding:0 16px;font-size:14px}}@media(min-width:761px) and (max-width:1099px){.nav{order:3;width:100%;gap:4px 20px}}@media(max-width:760px){.hdr-cta{display:none}.nav{order:3;width:100%;gap:4px 16px;font-size:14px}.topbar-in>span:first-child{display:none}}
.hero{position:relative;background:var(--ink);color:#fff;overflow:hidden}
.hero-art{position:absolute;inset:0;width:100%;height:100%}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(38,42,46,.96) 0%,rgba(38,42,46,.82) 42%,rgba(38,42,46,.1) 75%)}
.hero-in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,460px);gap:40px;align-items:center;padding-top:72px;padding-bottom:72px}
.hero h1{font-size:clamp(38px,5.4vw,60px);font-weight:800;line-height:1.02}
.hero-copy{display:flex;flex-direction:column;gap:18px}
.hero-copy p{font-size:18px;color:#DDE5E4;max-width:34em}
.ticks{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px;font-weight:600;font-size:15px;color:#fff}
.ticks li{display:flex;gap:8px;align-items:center}.ticks svg{color:var(--lime);flex:none}
@media(max-width:900px){.hero-in{grid-template-columns:1fr;padding-top:44px;padding-bottom:44px}.hero::after{background:linear-gradient(180deg,rgba(38,42,46,.94) 0%,rgba(38,42,46,.86) 60%,rgba(38,42,46,.7) 100%)}}
.finder{background:#fff;color:var(--ink);border-radius:18px;padding:26px;display:flex;flex-direction:column;gap:16px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.finder strong{font-size:19px}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:var(--mist);border-radius:999px;padding:4px}
.tabs button{min-height:44px;border:0;border-radius:999px;background:transparent;color:var(--ink);font:inherit;font-weight:600;font-size:14px;cursor:pointer;padding:0 6px}
.tabs button[aria-selected=true]{background:var(--lime);color:var(--ink);font-weight:700}
.tabs button:focus-visible{outline:3px solid var(--teal)}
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
.num{display:flex;align-items:center;gap:12px}.num span{width:44px;height:44px;flex:none;border-radius:999px;background:var(--lime);color:var(--ink);display:flex;align-items:center;justify-content:center;font-weight:800}.num i{flex:1;height:2px;background:var(--line)}
.steps h3{font-size:21px}.steps p{color:var(--mute)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink)}
a.card:hover{border-color:var(--lime-d);color:var(--ink);box-shadow:0 4px 18px rgba(15,110,110,.12)}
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
.path h3{font-size:23px;color:var(--lime)}.path p{color:#C9D1D0}.path a{color:#fff;font-weight:700;margin-top:auto}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:18px}
.fact{border:1px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:8px}
.fact b{font-size:30px;font-weight:800;color:var(--teal);line-height:1.1}.fact h3{font-size:18px}.fact p{color:var(--mute);font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips span,.chips a{padding:10px 16px;border-radius:999px;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
.cta-band{background:var(--lime);color:var(--ink);padding:64px 0}.cta-band .cta-in p{color:var(--ink)}.cta-band .btn-w{background:var(--ink);color:#fff}.cta-band .btn-w:hover{background:#000;color:#fff}.cta-band .btn-o{color:var(--ink);border-color:var(--ink)}.cta-band .btn-o:hover{background:var(--ink);color:#fff}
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
.ba{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.ba2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:calc(66.67% - 5px)}.ba-h{font-size:19px;margin:24px 0 12px}.ba-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:40px;align-items:center}.ba-row .ba2{max-width:none}@media(max-width:900px){.ba-row{grid-template-columns:1fr;gap:12px}}.ba figure{margin:0}.ba-img{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--mist)}.ba-img img{width:100%;height:100%;object-fit:cover;display:block}.ba-tag{position:absolute;left:12px;top:12px;background:var(--ink);color:#fff;font-weight:700;font-size:14px;padding:6px 12px;border-radius:999px}.ba-tag.ba-after{background:var(--lime);color:var(--ink)}.ba figcaption{font-size:14px;color:var(--mute);margin-top:8px}
@media(max-width:700px){.ba{grid-template-columns:repeat(2,minmax(0,1fr))}.ba2{max-width:none}.ba>figure:nth-child(3):last-child{grid-column:1/-1}.ba>figure:nth-child(3):last-child .ba-img{aspect-ratio:4/3}}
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
.prose-sec{padding-top:clamp(36px,5vw,56px);padding-bottom:0}.prose ul{padding-left:1.2em}.prose h3{font-size:19px;margin:22px 0 6px}.prose a{font-weight:600}.src{font-size:14px;color:var(--mute)!important}
@media(max-width:600px){.sticky-call{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:5;gap:8px;padding:10px max(16px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line)}.sticky-call .btn{flex:1;min-height:46px;padding:0 10px}body{padding-bottom:70px}}`;

const tick0=1;
const tick = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

const ld = {
  '@context':'https://schema.org','@type':'HomeAndConstructionBusiness',name:NAME,legalName:CO,url:SITE+'/',telephone:TELH,email:EMAIL,
  address:{'@type':'PostalAddress',streetAddress:'32 Deans South, Deans',addressLocality:'Livingston',postalCode:'EH54 8DP',addressRegion:'West Lothian',addressCountry:'GB'},
  areaServed:['West Lothian','Falkirk','North Lanarkshire','Edinburgh','Glasgow'].map(n=>({'@type':'AdministrativeArea',name:n})),
  vatID:'GB'+VAT,identifier:CONO,image:SITE+'/img/stone-cottage-sash.webp',logo:SITE+'/img/logo-central-belt-windows.png',foundingDate:'2012-03-19',knowsAbout:['Replacement windows','Sash and case windows','Composite doors','Velux roof windows','Skylights','Double glazing unit replacement']
};

const CSSV = (await import('node:crypto')).createHash('md5').update(css).digest('hex').slice(0,8);
function page({path,title,desc,body,active,extraHead='',image='stone-cottage-sash',crumb=null,preload=null}){
  const bc = crumb ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:SITE+'/'},{'@type':'ListItem',position:2,name:crumb,item:SITE+path}]})}</script>` : '';
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/img/${image}.webp"><meta property="og:image:alt" content="${esc(ALT[image]||NAME)}"><meta property="og:site_name" content="${NAME}"><meta property="og:locale" content="en_GB"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0F6E6E">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">${preload?`<link rel="preload" as="image" href="/img/${preload}.webp" fetchpriority="high">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/site.css?v=${CSSV}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>${bc}${extraHead}</head><body>
${header(active)}<main id="main">${body}</main>${footer}
<div class="sticky-call"><a class="btn btn-p" href="tel:${TELH}">Call</a><a class="btn btn-d" href="sms:${MOBH}">Text</a><a class="btn btn-d" href="/contact">Quote</a></div>
</body></html>`;
}

const pagehead = (crumb, k, h1, intro, art, ctas) => `<section class="pagehead"><div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${crumb}</nav>
<div class="ph-grid"><div><span class="k">${k}</span><h1>${h1}</h1><p class="intro">${intro}</p><div class="row">${ctas}</div></div><div class="ph-art">${ALT[art]!==undefined?img(art,'',true):icon(art,300)}</div></div></div></section>`;
const ctaPair = (what) => `<a class="btn btn-p" href="${quote(what)}">Email for a quote</a><a class="btn btn-d" href="tel:${TELH}">Call ${TEL}</a>`;
const faq = (items) => `<section class="wrap sec"><div class="two"><div><h2>Common questions</h2><p class="lead">Can't find the answer? Call <a href="tel:${TELH}">${TEL}</a>.</p></div><div>${items.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (items) => `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})}</script>`;

// ---------- SEO CONTENT ----------
const prose = (h, body, id='') => `<section class="wrap sec prose-sec"${id?` id="${id}"`:''}><div class="prose"><h2>${h}</h2>${body}</div></section>`;
const twoCol = (h, lead, items) => `<section class="mist sec"><div class="wrap two"><div><h2>${h}</h2>${lead?`<p class="lead">${lead}</p>`:''}</div><ul class="checklist">${items.map(t=>`<li>${tick}<span>${t}</span></li>`).join('')}</ul></div></section>`;
const cardsSec = (h, lead, items, cls='') => `<section class="wrap sec ${cls}"><h2>${h}</h2>${lead?`<p class="lead">${lead}</p>`:''}<div class="cards">${items.map(([i,t,d])=>`<div class="card">${icon(i,44)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>`;
const related = (here) => {
  const all=[['/windows','casement','Replacement windows','uPVC and aluminium windows made to measure.'],['/sash-and-case-windows','sash','Sash and case windows','New sash windows for tenements and older homes.'],['/doors','door','Composite doors','Front, back, French, patio and bifold doors.'],['/roof-windows','roof','Velux and roof windows','Replacement and new roof windows.'],['/double-glazing-unit-replacement','drop','Double glazing unit replacement','Misted or broken glass, frame kept.']];
  return `<section class="mist sec"><div class="wrap"><h2>Related services</h2><p class="lead">Everything we do on windows and doors.</p><div class="cards">${all.filter(a=>a[0]!==here).map(([h,i,t,d])=>`<a class="card" href="${h}">${icon(i,40)}<h3>${t}</h3><p>${d}</p><span class="more">More →</span></a>`).join('')}</div></div></section>`;
};
const rules = `<p>In Scotland, replacing a window or door like for like in an existing house does not normally need a building warrant, but the new window must still meet the building standards. In practice that means:</p>
<ul><li><b>Energy:</b> replacement windows, doors and rooflights should reach a U-value of 1.6 W/m²K or better.</li><li><b>Safety glass:</b> glazing less than 800 mm above the floor must be toughened or laminated.</li><li><b>Escape windows:</b> where a room needs one, the new window must keep a clear opening of at least 0.33 m², at least 450 mm high and 450 mm wide, with the bottom no more than 1100 mm above the floor.</li><li><b>Ventilation:</b> trickle vents and opening areas should be no worse than before.</li></ul>
<p>Making an opening wider or taller, or work on flats and on homes with a floor more than 4.5 m above the ground, can need a warrant. Listed buildings and conservation areas can also need planning or listed building consent before windows change. We check this with you before we quote.</p>`;
const rulesLinks = `<p class="src">Source: <a href="https://www.gov.scot/publications/building-standards-technical-handbook-2022-domestic/6-energy/6-2-building-insulation-envelope/" rel="noopener">Scottish building standards, domestic handbook, section 6.2</a>; local authority guidance on replacement windows.</p>`;

// ----- HOME extra content
const homeIntro = `<section class="wrap sec"><div class="two"><div><h2>Windows and doors in West Lothian</h2><p class="lead">A local fitting company based in Livingston.</p></div><div class="prose">
<p>Central Belt Windows fits replacement windows and doors across West Lothian and the Central Belt, from Bathgate, Livingston and Linlithgow out to Falkirk, west Edinburgh and the towns along the M8 towards Glasgow. We are a registered Scottish company (${CO}, since 2012) and the same small team surveys, measures and fits every job.</p>
<p>Most of our work is double glazing: new uPVC and aluminium windows, sash and case windows for tenements and older homes, composite and uPVC doors, French, patio and bifold doors, and Velux roof windows. We also replace single misted or broken glass units, so you don't have to replace a whole window because the glass has failed.</p>
<p>Not sure what you need? Send us a photo and your postcode and we will tell you honestly whether it is a repair or a replacement.</p></div></div></section>`;

// ----- WINDOWS
const winFaq2 = [
 ['How much do replacement windows cost?','It depends on the size, style, colour, glass and how easy the openings are to reach. We give a written price after measuring, and you can text us photos first for a rough idea.'],
 ['Do I need a building warrant to replace my windows in Scotland?','Not for like-for-like replacements in a house. The windows must still meet the building standards for energy, safety glass, escape and ventilation. Changing the size of an opening, or work on some flats, can need a warrant.'],
 ['What U-value should new windows have?','Scottish building standards ask for 1.6 W/m²K or better for replacement windows. Modern A-rated double glazing usually does better than that.'],
 ['uPVC or aluminium?','uPVC is the most popular choice: warm, low maintenance and good value. Aluminium has slimmer frames and more glass, and costs more. We can show you both.'],
 ['Is triple glazing worth it?','Triple glazing keeps a little more heat in and can cut noise, but it is heavier and costs more. For most homes in the Central Belt good double glazing is the better value; we will tell you if your house is an exception.'],
 ['How long does fitting take?','Most windows are fitted in a few hours each, so a typical house takes one to three days. Windows are made to measure, so there is a wait between measuring and fitting.'],
 ['Do you take the old windows away?','Yes. We remove and dispose of the old frames and glass and leave the house tidy.']
];
const windows2 = pagehead('Windows','Replacement windows','Replacement windows in West Lothian','New uPVC and aluminium windows, made to measure and fitted by our own team in Bathgate, Livingston and across the Central Belt.','stone-cottage-sash',ctaPair('a window quote'))+
prose('Replacement windows made for Scottish homes',`<p>We replace windows in every kind of house you find in West Lothian and the Central Belt: sandstone tenements and terraces, harled ex-council homes, 1960s to 1990s houses in Livingston, bungalows, cottages and new-build estates. Every window is made to measure for its opening, so it fits properly and seals properly.</p>
<p>Most people replace windows for one of four reasons: the house is cold or draughty, the glass keeps misting, the frames are rotten or failing, or the windows simply look tired. New A-rated double glazing helps with all four. If only one part has failed, we will say so; sometimes a <a href="/double-glazing-unit-replacement">new glass unit</a> is all you need.</p>`)+
cardsSec('Window styles we fit','Pick a style, or ask us and we will suggest what suits the house.',[['casement','Casement windows','The most common style in Scotland. Side or top-hung openers, easy to use and good value.'],['tilt','Tilt and turn windows','Tilt in for air or swing fully in for cleaning. Handy upstairs and in flats.'],['sash','Sash and case windows','Sliding sashes that keep the look of a traditional window. <a href="/sash-and-case-windows">More on sash windows</a>.'],['bay','Bay and bow windows','New frames for bay windows, keeping the shape of the room.'],['casement','Georgian bar windows','Astragal-style bars for cottages and period houses.'],['casement','Obscure glass','Patterned or frosted glass for bathrooms, toilets and hallways.']])+
prose('Frames and glass',`<h3>uPVC windows</h3><p>uPVC is warm, needs very little upkeep and is the best value for most homes. Frames come in white and in colours and woodgrain finishes such as anthracite grey, black, cream and oak.</p>
<h3>Aluminium windows</h3><p>Aluminium frames are slimmer and stronger, so you get more glass and a more modern look. They cost more than uPVC and suit contemporary homes and extensions.</p>
<h3>Double or triple glazing</h3><p>All our windows are double glazed with sealed units as standard. Triple glazing is available; it saves a little more heat and noise but adds weight and cost, so we only recommend it where it pays off.</p>`)+
prose('Building standards for replacement windows in Scotland',rules+rulesLinks)+
twoCol('How a replacement works','From first call to finished job.',['You call, text or email with photos and your postcode','We visit, measure every opening and go through styles, colours and glass','You get a written quote with no pressure to sign on the day','Windows are made to measure for your openings','Our team removes the old windows and fits the new ones','We finish inside and out, take the waste away and leave it tidy'])+
`<section class="wrap sec" style="padding-bottom:0"><h2>Windows we have fitted</h2><p class="lead">Recent jobs by our team. <a href="/our-work">See all our work</a>.</p>${gallery(['sash-sky','brick-casement-pair','bay-window','georgian-sash','kitchen-window','sash-desk','living-room-window','bathroom-window'])}</section>`+
faq(winFaq2)+related('/windows');

// ----- SASH AND CASE
const sashFaq = [
 ['What is a sash and case window?','It is the traditional Scottish window with two sashes that slide up and down inside a box frame, the case. You see them on most tenements, Victorian villas and older cottages.'],
 ['Can new sash windows look like the originals?','Yes. Modern sash and case windows keep the sliding sashes, the proportions and options such as astragal bars and horns, with sealed double glazing and modern draught seals.'],
 ['Do I need permission to replace sash windows?','In a listed building or a conservation area you may need planning or listed building consent, and the council may want the windows to match the originals closely. In flats, check with your factor too. We help you find out before we quote.'],
 ['Are sash windows draughty?','Old ones often are, because the timber and seals have worn. New sash and case windows have brush seals all round and sealed glass units, so they are much warmer.'],
 ['Can you repair my existing sash windows instead?','Tell us what is wrong and send photos. Some faults can be fixed; if the frames are rotten or the house is losing a lot of heat, replacement is usually better value.']
];
const sash = pagehead('Sash and case windows','Sash and case windows','Sash and case windows in West Lothian and the Central Belt','New sash and case windows for tenements, villas and cottages, with the traditional look and modern double glazing.','sash-sky',ctaPair('a sash and case window quote'))+
`<section class="wrap sec ba-row" id="before-after" style="padding-bottom:0"><div><span class="k">Before and after</span><h2 style="margin-top:6px">A worn sash and case window, replaced</h2><p class="lead">The original timber sash window had worn paint, gaps round the sashes and a failing cill. We fitted a new sash and case window with astragal bars to keep the period look, then finished the inside with new facings and a new window board.</p></div><div class="ba ba2">${[['sash-before','Before'],['sash-after','After']].map((([n,t])=>`<figure><div class="ba-img">${img(n)}<span class="ba-tag${t==='After'?' ba-after':''}">${t}</span></div><figcaption>${esc((x=>x[0].toUpperCase()+x.slice(1))(ALT[n].split(': ')[1]))}</figcaption></figure>`)).join('')}</div></section>`+prose('The Scottish sash window, made warm',`<p>The sash and case window is the classic Scottish window: two sashes sliding up and down in a box case. Most tenements in Glasgow and Edinburgh, and many older homes in Linlithgow, Bathgate, Falkirk and the West Lothian villages, still have them. Original timber sashes are often draughty, rattle in the wind, stick or are rotting at the cills.</p>
<p>We fit new sash and case windows that keep the proportions and the sliding action of the originals, with sealed double glazing, draught seals all round and modern locks. Options include astragal (Georgian) bars, horns on the sashes, and white, cream or coloured finishes, so the new windows suit the building.</p>`)+
cardsSec('Signs your sash windows need replacing','If you see several of these, it is time to look at new windows.',[['wind','Draughts and rattles','Cold air round the sashes and rattling in the wind.'],['sash','Sashes that stick','Sashes that will not open, or drop when you open them.'],['drop','Rot at the cills','Soft or flaking timber at the bottom rails and cills.'],['casement','Single glazing','Cold glass, condensation and high heating bills.']])+
prose('Tenements, flats and conservation areas',`<p>Sash windows on tenements and in conservation areas often need more than a quote. In a listed building or a conservation area, the council can require planning or listed building consent and may ask for windows that closely match the originals. In flats, the title deeds or the factor may also have rules about windows on the front of the building. We help you check before we price the job, and we have worked from scaffold and towers on multi-storey buildings, so access on upper floors is not a problem.</p>`)+
prose('Building standards for replacement windows in Scotland',rules+rulesLinks)+
`<section class="wrap sec" style="padding-bottom:0"><h2>Sash windows we have fitted</h2><p class="lead">Recent sash and case work. <a href="/our-work">See all our work</a>.</p>${gallery(['sash-after','sash-sky','sash-view','stone-cottage-sash'])}</section>`+
faq(sashFaq)+related('/sash-and-case-windows');

// ----- DOORS
const doorFaq2 = [
 ['Composite or uPVC door?','Composite doors have a solid core and a tougher skin, so they feel heavier, look more like timber and are more secure. uPVC doors cost less and suit back doors and porches.'],
 ['How long does a new door take to fit?','Most front or back doors are fitted in a day. Doors are made to measure, so there is a wait between measuring and fitting.'],
 ['Do new doors need a building warrant?','A like-for-like replacement door in a house does not normally need one, but it should meet the energy standard of 1.6 W/m²K, and glass low down must be safety glass. Widening the opening, for example for bifold doors, can need a warrant.'],
 ['Can you fit French or bifold doors where I have a window now?','Often, yes, but it means making the opening bigger, which is building work and may need a warrant. We do general building as well, so we can look at the whole job.']
];
const doors2 = pagehead('Doors','Composite doors','Composite doors in West Lothian','Composite and uPVC front and back doors, plus French, patio and bifold doors, made to measure and fitted by our team across the Central Belt.','french-doors-brick',ctaPair('a door quote'))+
prose('Front and back doors that keep the weather out',`<p>A good front door keeps the house warm, keeps it secure and is the first thing people see. We fit composite doors and uPVC doors made to measure for your opening, with multi-point locks, a choice of colours, glass designs and furniture, and side panels or top lights where the opening has them.</p>
<p>Composite doors have a solid insulated core inside a tough outer skin, so they are heavy, quiet and very hard to force. uPVC doors are lighter and cost less, which makes them a good choice for back doors, porches and utility rooms.</p>`)+
cardsSec('Doors we fit','',[['door','Composite front doors','Solid, secure and available in many colours and glass designs.'],['door','uPVC front and back doors','Practical doors that need little upkeep.'],['casement','French doors','A pair of doors opening fully onto the garden or patio.'],['bifold','Bifold doors','Panels that fold back to open up most of the opening.'],['bifold','Sliding patio doors','Large glass panels that slide, so they need no room to swing.'],['lock','Locks and furniture','Multi-point locks, handles, letterplates and spyholes.']])+
prose('Choosing the right door',`<h3>Security</h3><p>All our doors come with multi-point locking. Ask about anti-snap cylinders, which resist the most common way burglars attack uPVC and composite doors.</p>
<h3>Warmth</h3><p>A replacement door in Scotland should reach a U-value of 1.6 W/m²K or better. Composite doors usually beat this comfortably.</p>
<h3>Glass</h3><p>Glass in doors and glass less than 800 mm above the floor must be safety glass. Obscure patterns give light without people seeing in.</p>`)+
`<section class="wrap sec" style="padding-bottom:0" id="patio"><h2>Doors we have fitted</h2><p class="lead">Recent jobs by our team. <a href="/our-work#doors">See all our doors</a>.</p>${gallery(['french-doors-brick','french-doors-inside','front-doors','front-door-inside'])}</section>`+
faq(doorFaq2)+related('/doors');

// ----- ROOF
const roofFaq2 = [
 ['What is the difference between a Velux, a roof window and a skylight?','Velux is a brand of roof window, and many people use the name for any window set into a sloping roof. A skylight usually means a window in a flat roof, though the words are often used for both. We fit and replace all of them.'],
 ['Can you replace a Velux window in the same opening?','Usually, yes. Most Velux roof windows can be replaced with a new window of the same size without disturbing the roof much, using new flashing.'],
 ['Can you replace an old plastic dome rooflight?','Yes. Old domed plastic rooflights go cloudy, crack and lose heat. We replace them with modern flat glass skylights, which are warmer, quieter in the rain and let in clearer light.'],
 ['Do you fit opening and electric skylights?','Yes. We fit fixed skylights, opening skylights that you open by hand, and electric opening skylights, on flat and pitched roofs.'],
 ['My roof window leaks. Does it need replacing?','Not always. Leaks often come from worn flashing, seals or a blocked drain channel. We check it and tell you whether a repair or a new window is the better fix.'],
 ['Can you add a new roof window or skylight?','Often. It depends on the rafters or joists, the roof covering and the space inside. A new opening in the roof can need a building warrant; we will tell you before you commit.'],
 ['Can you fit blinds?','Yes, blinds can be supplied and fitted with a new roof window, or added to an existing one.']
];
const roof2 = pagehead('Velux, roof and skylight windows','Velux · Roof windows · Skylights','Velux, roof and skylight windows in West Lothian','Velux and roof window replacement, new loft windows and skylights for flat roofs and extensions, fitted by window specialists rather than general roofers.','flat-roof-window',ctaPair('a roof window or skylight quote'))+
`<section class="wrap sec" id="before-after" style="padding-bottom:0"><span class="k">Before and after</span><h2 style="margin-top:6px">Old pyramid rooflight replaced with a flat glass skylight</h2><p class="lead">The old rooflight on this flat roof had wired glass and leaking joints taped over. We took it out, built a new insulated upstand, sealed it into the roof and fitted a modern flat glass skylight.</p>
<h3 class="ba-h">From the roof</h3><div class="ba ba2">${[['skylight-before-2','Before'],['skylight-after-2','After']].map((([n,t])=>`<figure><div class="ba-img">${img(n)}<span class="ba-tag${t==='After'?' ba-after':''}">${t}</span></div><figcaption>${esc((x=>x[0].toUpperCase()+x.slice(1))(ALT[n].split(': ')[1]))}</figcaption></figure>`)).join('')}</div><h3 class="ba-h">Close up</h3><div class="ba">${[['skylight-before','Before'],['skylight-during','During'],['skylight-after','After']].map((([n,t])=>`<figure><div class="ba-img">${img(n)}<span class="ba-tag${t==='After'?' ba-after':''}">${t}</span></div><figcaption>${esc((x=>x[0].toUpperCase()+x.slice(1))(ALT[n].split(': ')[1]))}</figcaption></figure>`)).join('')}</div></div></section>`+prose('Roof windows and skylights fitted by window specialists',`<p>Most roof windows in Scottish homes are 20 or 30 years old by now. Typical problems are leaks round the frame, misted or cracked glass, handles and hinges that no longer work, and draughts. We replace old Velux and other roof windows with new ones, usually in the same opening, with new flashing so the roof stays watertight.</p>
<p>We also fit new roof windows and skylights to bring light into lofts, attic rooms, kitchens, hallways and extensions, on both pitched and flat roofs.</p>`)+
cardsSec('Roof window and skylight jobs','Tell us what you have and what you want.',[['roof','Velux replacement','A new roof window in the existing opening, with new flashing.'],['roof','New loft window','Daylight and air for a loft or attic room.'],['roof','Flat roof skylights','Fixed, opening or electric skylights for flat roofs and extensions.'],['roof','Dome rooflight replacement','Old plastic domes swapped for modern flat glass skylights.'],['drop','Leaks and condensation','We find the cause and tell you whether to repair or replace.'],['casement','Blinds','Blackout and other blinds fitted to new or existing windows.']])+
prose('Skylights for flat and pitched roofs',`<p>A skylight brings daylight straight down into rooms that get little or none: extensions, kitchens, landings, hallways and bathrooms. On flat roofs we fit glass skylights on an upstand (kerb) so rainwater runs off and the roof covering can be sealed properly round them. On pitched roofs we fit roof windows with flashing made for the tiles or slates.</p>
<h3>Fixed, opening or electric</h3><p><b>Fixed skylights</b> are the simplest and best sealed, ideal where you only need light. <b>Opening skylights</b> add fresh air and can be opened by hand where you can reach them. <b>Electric skylights</b> open at the touch of a button, which suits high ceilings and rooms where a skylight is the only window.</p>
<h3>Replacing old dome rooflights</h3><p>Many extensions and flat roofs still have domed plastic rooflights from the 1980s and 1990s. They go yellow and cloudy, crack, drip with condensation and are noisy in rain. We take them out and fit modern flat double-glazed skylights, which are warmer, clearer and much quieter.</p>`)+
prose('What to send us',`<p>For a quick price, send a photo of the window or skylight from inside, a photo of the roof outside if you can, and the rough size. On Velux windows the data plate is at the top of the window when it is open, and the code (for example MK04 or CK02) gives the size. Tell us your postcode and whether the window is easy to reach.</p>`)+
`<section class="wrap sec" style="padding-bottom:0"><h2>Roof windows and skylights we have fitted</h2><p class="lead">Skylights on flat roofs and dormer windows. <a href="/our-work#roof-windows">See all</a>.</p>${gallery(['roof-window-open','roof-window-glass','flat-roof-window','dormer'])}</section>`+
faq(roofFaq2)+related('/roof-windows');

// ----- DG UNIT REPLACEMENT
const dguFaq = [
 ['Why is there condensation between my window panes?','The seal round the sealed glass unit has failed, so damp air gets into the gap between the panes. You cannot wipe it off, and it will not go away by itself.'],
 ['Do I need a new window or just new glass?','If the frame is sound and the window opens and closes properly, you only need a new sealed unit. That costs a fraction of a new window.'],
 ['How do I get a price?','Text a photo of the window and your postcode to '+MOB+', or email it to us. We reply with a price, then measure each unit exactly before ordering.'],
 ['How long does it take?','Sealed units are made to measure, so there is a short wait after measuring. Fitting usually takes well under an hour per window.'],
 ['Can you fit toughened or obscure glass?','Yes. Units can be made with toughened or laminated safety glass, obscure patterns for bathrooms, and low-E glass that keeps more heat in.'],
 ['Is the old unit taken away?','Yes, we take away the old glass.']
];
const dgu = pagehead('Double glazing unit replacement','Repairs · misted and broken glass','Double glazing unit replacement in West Lothian','Misted windows, blown double glazing or a cracked pane? We replace just the sealed glass unit and keep your frame, across Bathgate, Livingston and the Central Belt.','clear-window',`<a class="btn btn-p" href="sms:${MOBH}">Text a photo for a price</a><a class="btn btn-d" href="tel:${TELH}">Call ${TEL}</a>`)+
prose('Replacement double glazing units',`<p>A double glazing unit is two panes of glass sealed together with a spacer, and it is replaceable on its own. When the seal fails the window mists up between the panes, loses heat and looks dirty however often you clean it. When a pane cracks, the unit loses its seal too. In both cases the answer is usually a new sealed unit, not a new window.</p>
<p>We measure the existing unit, order a new one made to size, then take out the old glass and fit the new unit in your existing frame.</p>`)+
cardsSec('Signs your sealed unit has failed','If you see any of these, the glass unit needs replacing.',[['drop','Fog between the panes','Mist you can\'t wipe off from either side.'],['drop','Droplets inside','Moisture trapped in the gap between the glass.'],['drop','White marks','Cloudy streaks left when trapped moisture dries.'],['casement','Cracked or broken glass','A crack lets air in and the unit stops insulating.']])+
prose('Glass options',`<ul><li><b>Low-E double glazing:</b> modern energy-saving glass, warmer than the units in most older windows.</li><li><b>Toughened or laminated glass:</b> needed in doors and anywhere less than 800 mm above the floor.</li><li><b>Obscure glass:</b> patterned glass for bathrooms, toilets and front doors.</li><li><b>Georgian bars:</b> units with bars inside, to match existing windows.</li></ul>`)+
twoCol('How it works','Quick and simple.',['Text or email a photo and your postcode','We reply with a price','A short visit to measure each unit exactly','Units are made to measure','We fit the new units in your existing frames','Old glass taken away'])+
`<section class="wrap sec"><h2>Other repairs</h2><p class="lead">Small faults we fix all the time.</p><div class="cards">


<a class="card" href="/roof-windows">${icon('roof',44)}<h3>Roof window and skylight repairs</h3><p>Leaks and misted glass in roof windows and skylights.</p><span class="more">More →</span></a></div></section>`+
faq(dguFaq);





// ----- WEST LOTHIAN HUB
const wl = pagehead('Double glazing West Lothian','West Lothian','Double glazing in West Lothian','Windows, doors and double glazing repairs across West Lothian, from our base in Livingston.','tenement-sandstone',ctaPair('a quote'))+
prose('Local double glazing fitters',`<p>We are based in Deans, Livingston, and most of our work is within a short drive: Bathgate, Linlithgow, Armadale, Whitburn, Blackburn, Broxburn, Uphall, the Calders, Fauldhouse and the villages in between. Being local means we can measure up quickly, come back if anything needs adjusting, and fit repair jobs that larger firms from Edinburgh or Glasgow will not travel for.</p>
<p>West Lothian has almost every kind of house: stone terraces and villas in Linlithgow and Bathgate, miners’ rows and harled council homes in the old pit villages, and the planned estates of Livingston new town. We fit windows and doors to suit all of them.</p>`)+
prose('Bathgate',`<p>Bathgate has a mix of older stone houses in the town centre and Boghall, ex-council homes, and newer estates on the edges of town. We fit replacement windows and doors, sash and case windows for older properties, and repair misted glass and failing locks across the town.</p>`,'bathgate')+
prose('Livingston',`<p>Our home base. Many Livingston houses were built from the 1960s to the 1990s, and the original double glazing in a lot of them is now past its best, with misted units, worn hinges and draughty frames. We replace windows and doors, and repair single faults, across Livingston’s districts from Deans and Knightsridge to Dedridge, Ladywell, Craigshill, Eliburn and Murieston.</p>`,'livingston')+
prose('Linlithgow',`<p>Linlithgow has many older stone houses and a conservation area round the town centre and the palace. Sash and case windows are common, and changes to windows in the conservation area may need planning consent. See our <a href="/sash-and-case-windows">sash and case windows</a> page.</p>`,'linlithgow')+
prose('Broxburn, Uphall, Armadale, Whitburn and Blackburn',`<p>We work in all of these towns regularly, on replacement windows and doors, roof windows and repairs. If you are in a West Lothian village that is not named here, we almost certainly cover it too.</p>`,'towns')+
`<section class="wrap sec" style="padding-bottom:0"><h2>Our work</h2><p class="lead">Recent jobs by our team. <a href="/our-work">See all</a>.</p>${gallery(['stone-cottage-sash','bungalow-casement','georgian-casement','french-doors-brick'])}</section>`+
related('');

// ----- EXTRA CSS
const css2 = `.prose-sec{padding-top:clamp(36px,5vw,56px);padding-bottom:0}.prose ul{padding-left:1.2em}.prose h3{font-size:19px;margin:22px 0 6px}.prose a{font-weight:600}.src{font-size:14px;color:var(--mute)!important}`;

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
<script>{const Q=[{l:'Type of window',o:['Casement','Tilt and turn','Sash-style','Bay or bow','Not sure yet'],go:'/windows',t:'See windows'},{l:'Type of door',o:['Front door','Back door','Patio door','Bifold door','French doors'],go:'/doors',t:'See doors'},{l:'Roof window job',o:['Replace a Velux','New roof window','Blinds or flashing','Not sure yet'],go:'/roof-windows',t:'See roof windows'},{l:"What's wrong?",o:['Misted glass','Cracked glass','Leaking roof window','Something else'],go:'/double-glazing-unit-replacement',t:'See repairs'}];
const f=document.getElementById('finder'),tabs=[...f.querySelectorAll('[role=tab]')],sel=document.getElementById('f-q'),town=document.getElementById('f-town'),msg=document.getElementById('f-msg'),go=document.getElementById('f-go'),mail=document.getElementById('f-mail'),ql=document.getElementById('f-ql');let cur=0;
function upd(){const q=Q[cur];ql.textContent=q.l;if(sel.dataset.c!=cur){sel.innerHTML='';q.o.forEach(o=>{const e=document.createElement('option');e.textContent=o;sel.appendChild(e)});sel.dataset.c=cur}go.href=q.go;go.textContent=q.t;const t=town.value;msg.textContent=t==='Somewhere else'?'Tell us your postcode and we will let you know if we can help.':'Good news: we cover '+t+'.';const what=q.l.replace("What's wrong?",'Repair')+': '+sel.value;mail.href='mailto:${EMAIL}?subject='+encodeURIComponent('Quote request – '+sel.value+' – '+t)+'&body='+encodeURIComponent('Hello,\\n\\nI would like a quote.\\n\\n'+what+'\\nArea: '+t+'\\n\\nName:\\nPhone:\\nPostcode:\\n\\n(You can attach photos.)')}
tabs.forEach(b=>b.addEventListener('click',()=>{cur=+b.dataset.i;tabs.forEach(x=>x.setAttribute('aria-selected',x===b));upd()}));sel.addEventListener('change',upd);town.addEventListener('change',upd);upd()}</script>

${homeIntro}<section class="wrap sec" style="padding-top:0"><h2>How it works</h2><p class="lead">Three simple steps from first call to finished job.</p>
<ol class="steps">${[['Tell us what you need','Call, text or email with the job and your postcode. Photos help.'],['We measure up','We visit, measure every opening and talk through styles, colours and glass.'],['Written quote, then we fit','You get a clear written price. Once you are happy, our team fits it.']].map(([t,d],i)=>`<li><div class="num"><span>${i+1}</span><i></i></div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>

<section class="mist sec"><div class="wrap"><h2>What we do</h2><p class="lead">Windows are our main work. We also fit doors and roof windows, and take on general building jobs.</p>
<div class="big">
<a class="card" href="/windows"><div class="art">${img('sash-view')}</div><div><span class="k">Main service</span><h3>Replacement windows</h3><p>uPVC and aluminium windows made to measure for your home.</p><span class="more">Windows →</span></div></a>
<a class="card" href="/doors"><div class="art">${img('french-doors-inside')}</div><div><span class="k">Doors</span><h3>Front, back &amp; patio doors</h3><p>Composite, uPVC, French and bifold doors.</p><span class="more">Doors →</span></div></a>
<a class="card" href="/roof-windows"><div class="art">${img('flat-roof-window')}</div><div><span class="k">Roof windows</span><h3>Velux, roof &amp; skylights</h3><p>Roof windows for lofts and skylights for flat roofs and extensions.</p><span class="more">Roof windows →</span></div></a>
</div></div></section>

<section class="wrap sec"><h2>Our recent work</h2><p class="lead">Windows, doors and roof windows we have fitted.</p>${gallery(['stone-cottage-sash','brick-casement-pair','tenement-sandstone','sash-sky','bungalow-casement','french-doors-brick','front-doors','sunroom-exterior'])}<p style="margin-top:20px"><a href="/our-work" style="font-weight:700">See all our work →</a></p></section>
<section class="wrap sec" id="styles" style="padding-top:0"><h2>Window and door styles</h2><p class="lead">Not sure what you have or what you need? These are the styles we fit most.</p>
<div class="cards">${[['casement','Casement','Side-hinged. Suits most homes.','/windows'],['tilt','Tilt and turn','Opens inward. Handy upstairs and for cleaning.','/windows'],['sash','Sash-style','The look of a traditional sash, in modern frames.','/windows'],['bay','Bay and bow','Angled out to bring in more light.','/windows'],['door','Front doors','Composite or uPVC, with secure locks.','/doors'],['bifold','Bifold and patio','Wide glass doors for extensions and gardens.','/doors#patio']].map(([i,t,d,h])=>`<a class="card" href="${h}">${icon(i,48)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div></section>

<section class="dark sec"><div class="wrap"><h2>Repair, replace or build</h2><p class="lead">Not every job needs a new window.</p>
<div class="paths">
<div class="path"><h3>Repair</h3><p>Misted or cracked double glazing. Often just the glass unit needs changing, not the whole window.</p><a href="/double-glazing-unit-replacement">Repairs →</a></div>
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
<div class="chips">${TOWNS.slice(0,18).map(t=>`<span>${esc(t)}</span>`).join('')}<a href="/areas" style="background:var(--lime);color:var(--ink);border-color:var(--lime)">All areas →</a></div></div></section>`;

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
<div class="cards">${[['roof','Replace an old roof window','Swap a tired, draughty or leaking roof window for a new one.'],['roof','New roof window','Bring daylight into a loft, attic room or extension.'],['drop','Leaks and condensation','We find out why and tell you whether it needs a repair or a new unit.']].map(([i,t,d])=>`<div class="card">${icon(i,48)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>`+`<section class="wrap sec" style="padding-bottom:0"><h2>Roof windows we have fitted</h2><p class="lead">Flat roof windows and dormers.</p>${gallery(['roof-window-open','roof-window-glass','flat-roof-window','dormer'])}</section>`+faq(roofFaq);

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
const WORK=[['Windows','windows',['sash-before','sash-after','stone-cottage-sash','brick-casement-pair','hero-bay','tenement-sandstone','sash-sky','sash-view','sash-curtain','bay-window','bay-living-room','bungalow-casement','bungalow-corner','georgian-casement','georgian-sash','narrow-georgian','gable-window','kitchen-window','kitchen-sink-window','kitchen-window-2','sash-desk','stair-window','top-hung-window','tall-narrow-window','living-room-window','bedroom-window','bedroom-window-2','clear-window','bathroom-window','bathroom-georgian','bathroom-sash','cottage-exterior','harled-flats','timber-clad-windows']],['Doors','doors',['french-doors-brick','french-doors-inside','french-doors-outside','front-doors','front-door-inside','flats-front-door']],['Garden rooms','garden-rooms',['sunroom-exterior','patio-garden-room','sunroom-inside']],['Roof windows &amp; skylights','roof-windows',['flat-roof-window','roof-window-open','roof-window-glass','skylight-before-2','skylight-after-2','skylight-before','skylight-during','skylight-after','dormer']]];
const PROJECT=['flats-stairwell-01','flats-stairwell-02','flats-stairwell-03','flats-stairwell-04','flats-stairwell-05','flats-stairwell-06','flats-stairwell-07','flats-stairwell-08','flats-stairwell-09','flats-stairwell-10','flats-stairwell-11'];
const workTotal=WORK.reduce((n,w)=>n+w[2].length,0)+PROJECT.length;
const ourWork = `<section class="pagehead" style="padding-bottom:40px"><div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Our work</nav><span class="k">Our work</span><h1>Windows and doors we have fitted</h1><p class="intro">${workTotal} photos of recent jobs by our own team. Tap a photo to see it larger.</p>
<nav class="chips" aria-label="Jump to"><a href="#project-flats" style="background:var(--lime);color:var(--ink);border-color:var(--lime)">Featured project</a>${WORK.map(([t,id,l])=>`<a href="#${id}">${t} (${l.length})</a>`).join('')}</nav></div></section>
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
const areas = pagehead('Areas','Areas we cover','Windows and doors across the Central Belt','We are based in Livingston, West Lothian, and work between Glasgow and Edinburgh. If your town is not listed, ask us. See also <a href="/double-glazing-west-lothian">double glazing in West Lothian</a>.','tenement-sandstone',ctaPair('a quote'))+
`<section class="wrap sec" style="padding-bottom:0"><div class="prose"><p>Our base is in Livingston, so most of our jobs are in West Lothian: see <a href="/double-glazing-west-lothian">double glazing in West Lothian</a> for Bathgate, Livingston, Linlithgow and the towns around them. We also travel east to South Queensferry, Kirkliston, Ratho, Balerno, Currie and the west side of Edinburgh; north to Falkirk, Bo'ness, Grangemouth, Polmont and Larbert; and west along the M8 to Shotts, Harthill, Airdrie, Coatbridge, Cumbernauld, Motherwell and Wishaw.</p><p>For bigger jobs, such as several windows, a full house or a block of flats, we cover the whole Central Belt. For single repairs we mainly work within West Lothian and the towns next to it; if you are further away, send a photo and we will tell you straight whether we can help.</p></div></section><section class="wrap sec">${[['West Lothian',['Bathgate','Livingston','Linlithgow','Armadale','Whitburn','Blackburn','Broxburn','Uphall','West Calder','Mid Calder','East Calder','Fauldhouse']],['Falkirk area',['Falkirk',"Bo'ness",'Grangemouth','Polmont','Larbert']],['Edinburgh west',['South Queensferry','Kirkliston','Ratho','Balerno','Currie','Edinburgh West']],['North Lanarkshire & Glasgow east',['Shotts','Harthill','Airdrie','Coatbridge','Cumbernauld','Motherwell','Wishaw','Glasgow East']]].map(([r,ts])=>`<h2 style="font-size:24px;margin:28px 0 14px">${r}</h2><div class="chips">${ts.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`).join('')}</section>`;

// ---------- CONTACT ----------
const contact = pagehead('Contact','Contact','Get a quote or ask a question','Call, text or email. Tell us what you need and your postcode, and send photos if you can.','cottage-exterior','')+
`<section class="wrap sec"><div class="contact-grid">
<a class="card" href="tel:${TELH}"><span class="k">Office</span><b>${TEL}</b><p>Call us about any job.</p><span class="more">Call →</span></a>
<a class="card" href="tel:${MOBH}"><span class="k">Mobile – call or text</span><b>${MOB}</b><p>Text a photo of the window or door with your postcode.</p><span class="more">Call or text →</span></a>
<a class="card" href="${quote('a quote')}"><span class="k">Email</span><b>${EMAIL}</b><p>Email us with details and photos.</p><span class="more">Email →</span></a>
</div>
<p style="margin-top:24px"><a class="btn btn-d" href="/central-belt-windows.vcf" download>Save our contact to your phone</a></p>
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
  '/': page({path:'/',title:'Windows & Doors West Lothian | Central Belt Windows, Livingston',desc:'Local window and door fitters in Livingston covering West Lothian and the Central Belt: replacement windows, sash and case, composite doors, Velux and glass repairs.',body:home,active:'/',preload:'hero-bay'}),
  '/windows': page({path:'/windows',title:'Replacement Windows West Lothian | uPVC & Aluminium | Central Belt Windows',desc:'Replacement windows made to measure and fitted by our own team in Bathgate, Livingston and the Central Belt. uPVC and aluminium, double or triple glazed.',body:windows2,active:'/windows',extraHead:faqLd(winFaq2),crumb:'Replacement windows'}),
  '/sash-and-case-windows': page({path:'/sash-and-case-windows',title:'Sash and Case Windows West Lothian & Central Belt | Central Belt Windows',desc:'New sash and case windows for tenements, villas and cottages, with the traditional look and modern double glazing. Fitted across West Lothian and the Central Belt.',body:sash,active:'/sash-and-case-windows',extraHead:faqLd(sashFaq),crumb:'Sash and case windows',image:'sash-sky'}),
  '/doors': page({path:'/doors',title:'Composite Doors West Lothian | Front, French & Bifold | Central Belt Windows',desc:'Composite and uPVC front and back doors, French, patio and bifold doors, made to measure and fitted across West Lothian and the Central Belt.',body:doors2,active:'/doors',extraHead:faqLd(doorFaq2),crumb:'Composite doors',image:'french-doors-brick'}),
  '/roof-windows': page({path:'/roof-windows',title:'Velux, Roof & Skylight Windows West Lothian | Central Belt Windows',desc:'Velux and roof window replacement, new loft windows and skylights (fixed, opening or electric) for flat and pitched roofs. Old dome rooflights replaced. West Lothian.',body:roof2,active:'/roof-windows',extraHead:faqLd(roofFaq2),crumb:'Velux, roof and skylight windows',image:'flat-roof-window'}),
  '/double-glazing-unit-replacement': page({path:'/double-glazing-unit-replacement',title:'Double Glazing Unit Replacement West Lothian | Misted Windows | Central Belt Windows',desc:'Misted or broken double glazing? We replace just the sealed glass unit and keep your frame. Bathgate, Livingston and the Central Belt. Text a photo for a price.',body:dgu,active:'/double-glazing-unit-replacement',extraHead:faqLd(dguFaq),crumb:'Double glazing unit replacement',image:'clear-window'}),
  '/double-glazing-west-lothian': page({path:'/double-glazing-west-lothian',title:'Double Glazing West Lothian | Bathgate, Livingston, Linlithgow | Central Belt Windows',desc:'Local double glazing fitters in Livingston covering Bathgate, Linlithgow, Broxburn, Armadale, Whitburn and all of West Lothian. Windows, doors and repairs.',body:wl,active:'/areas',crumb:'Double glazing West Lothian',image:'tenement-sandstone'}),
  '/our-work': page({path:'/our-work',title:'Our Work – Windows & Doors We Have Fitted | Central Belt Windows',desc:'Photos of replacement windows, doors, garden rooms, roof windows and a stairwell glazing project by our team across West Lothian and the Central Belt.',body:ourWork,active:'/our-work',crumb:'Our work'}),
  '/areas': page({path:'/areas',title:'Areas We Cover – West Lothian to Glasgow & Edinburgh | Central Belt Windows',desc:'Windows and doors fitted across West Lothian, Falkirk, west Edinburgh and North Lanarkshire.',body:areas,active:'/areas',crumb:'Areas we cover'}),
  '/contact': page({path:'/contact',title:'Contact & Quotes | Central Belt Windows',desc:'Call 01506 332319, text 07967 206605 or email for a window, door or repair quote.',body:contact,active:'/contact',crumb:'Contact'}),
  '/privacy': page({path:'/privacy',title:'Privacy | Central Belt Windows',desc:'How Central Belt Windows (Ecotrait (UK) Ltd) handles your details.',body:privacy,active:'',crumb:'Privacy'})
};
const notFound = page({path:'/',title:'Page not found | Central Belt Windows',desc:'Page not found.',body:`<section class="wrap sec"><h1 style="font-size:40px;margin-bottom:14px">Page not found</h1><p class="lead">That page doesn't exist. Try the home page or call ${TEL}.</p><a class="btn btn-p" href="/">Home page</a></section>`,active:''});

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0F6E6E"/><path d="M10 32L32 14l22 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="21" y="31" width="22" height="20" fill="#fff"/><path d="M32 31v20M21 41h22" stroke="#0F6E6E" stroke-width="3"/></svg>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(P).map(p=>`<url><loc>${SITE}${p}</loc><lastmod>${new Date().toISOString().slice(0,10)}</lastmod></url>`).join('')}</urlset>`;
const llms = `# Central Belt Windows\n\n> Window and door fitters based in Livingston, West Lothian, Scotland. Trading name of ${CO} (company ${CONO}). Covers West Lothian and the Central Belt between Glasgow and Edinburgh.\n\nContact: ${TEL}, ${MOB}, ${EMAIL}. Registered office: ${ADDR}.\n\n## Services\n\n${Object.entries({'/windows':'Replacement windows (uPVC, aluminium, double/triple glazing)','/sash-and-case-windows':'Sash and case windows','/doors':'Composite, uPVC, French, patio and bifold doors','/roof-windows':'Velux and roof window replacement, skylights (fixed, opening, electric), dome rooflight replacement','/double-glazing-unit-replacement':'Double glazing unit replacement (misted or broken glass)','/double-glazing-west-lothian':'Double glazing in West Lothian (Bathgate, Livingston, Linlithgow and towns)','/our-work':'Photos of recent jobs','/contact':'Contact and quotes'}).map(([p,t])=>`- [${t}](${SITE}${p})`).join('\n')}\n`;
const VCF = "BEGIN:VCARD\nVERSION:3.0\nN:;;;;\nFN:Central Belt Windows\nORG:Central Belt Windows (Ecotrait (UK) Ltd)\nTEL;TYPE=WORK,VOICE:+441506332319\nTEL;TYPE=CELL:+447967206605\nEMAIL;TYPE=WORK:ecotraituk@gmail.com\nURL:https://centralbeltwindows.co.uk\nADR;TYPE=WORK:;;32 Deans South;Livingston;West Lothian;EH54 8DP;United Kingdom\nNOTE:Windows\\, doors and roof windows supplied and fitted across West Lothian and the Central Belt.\nEND:VCARD\n";
const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;

const worker = `const PAGES=${JSON.stringify(P)};
const NF=${JSON.stringify(notFound)};
const FILES={'/central-belt-windows.vcf':[${JSON.stringify(VCF)},'text/vcard; charset=utf-8'],'/site.css':[${JSON.stringify(css)},'text/css; charset=utf-8'],'/favicon.svg':[${JSON.stringify(favicon)},'image/svg+xml'],'/sitemap.xml':[${JSON.stringify(sitemap)},'application/xml'],'/robots.txt':[${JSON.stringify(robots)},'text/plain'],'/llms.txt':[${JSON.stringify(llms)},'text/plain; charset=utf-8']};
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
