// Membuat halaman artikel/*.html, sitemap.xml, dan daftar artikel di index.html dari data artikel di index.html.
// Kategori suami-istri (pasutri) sengaja tidak dibuatkan halaman publik; tetap ada di dalam aplikasi.
// Jalankan dari akar repo setiap kali isi artikel berubah: node alat/buat_artikel.mjs
import fs from 'fs';import vm from 'vm';import {createHash} from 'crypto';
let H=fs.readFileSync('index.html','utf8');
const cut=(a,b)=>{const i=H.indexOf(a),j=H.indexOf(b,i);if(i<0||j<0)throw Error('tidak ketemu: '+a);return H.slice(i,j)};
const {A,CAT,cover}=vm.runInNewContext(cut("const NU='","/* ---------- state")+(H.indexOf('const CAT=')<H.indexOf("const NU='")?cut('const CAT=','\n')+'\n':'')+cut('const MOTIF=','const artCard=')+';({A,CAT,cover})',{});
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),U='https://temansuci.id',today=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
const slug=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
let R={};try{R=JSON.parse(fs.readFileSync('alat/artikel.json','utf8'))}catch{}
const rev=a=>a.c==='fikih'||a.c==='ibadah'?'ustadzah':a.c==='pasutri'?'ustadzah dan dokter':'bidan/dokter';
const desc=a=>{const t=a.b.replace(/<\/(p|li|h3)>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();if(t.length<=155)return t;const k=t.slice(0,152);return k.slice(0,k.lastIndexOf(' ')).replace(/[,:;.]$/,'')+'…'};
const root=H.match(/:root\{color-scheme:light dark;[^}]*\}/)[0];
fs.mkdirSync('artikel',{recursive:true});
fs.writeFileSync('artikel/gaya.css',fs.readFileSync('font/font.css','utf8')+root+`
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.7 "Plus Jakarta Sans",system-ui,sans-serif}
.w{max-width:680px;margin:0 auto;padding:18px 20px 56px}a{color:var(--rosed)}a:focus-visible{outline:3px solid var(--rose);outline-offset:3px;border-radius:6px}
.hd{display:flex;justify-content:space-between;align-items:center;gap:12px}.hd a{text-decoration:none;font-weight:700;padding:10px 0}.hd .m{font-size:20px;font-weight:800;letter-spacing:-.02em}
.cv{border-radius:24px;overflow:hidden;margin:14px 0 22px;aspect-ratio:168/72}.cv svg{display:block;width:100%;height:100%}
.k{font-weight:700;font-size:14px;margin:0;color:var(--mut)}h1{font-size:clamp(27px,7vw,38px);line-height:1.2;letter-spacing:-.025em;margin:8px 0 18px;text-wrap:balance}h2{font-size:21px;line-height:1.3;margin:36px 0 12px}h3{font-size:18px;margin:26px 0 8px}
li{margin:7px 0}ul,ol{padding-left:22px}.src{font-size:14px;color:var(--mut);border-top:1px solid var(--line);padding-top:14px}
.ket,.cta{background:var(--card);border-radius:22px;padding:18px 20px;margin:28px 0}.ket h2{margin-top:0}.cta p{margin:0 0 14px}
.btn{display:inline-block;background:var(--rosed);color:light-dark(#fff,#2a0f1a);text-decoration:none;font-weight:700;padding:13px 22px;border-radius:999px}
.dl{list-style:none;padding:0;margin:0}.dl li{margin:0;border-bottom:1px solid var(--line)}.dl li:last-child{border:0}.dl a{display:block;padding:13px 0;text-decoration:none;font-weight:600;color:var(--ink);line-height:1.4}.dl a:hover{color:var(--rosed)}
footer{font-size:14px;color:var(--mut)}
`);
const page=(url,t,d,body,ld)=>`<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)} | Teman Suci</title><meta name="description" content="${esc(d)}"><link rel="canonical" href="${U+url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Teman Suci"><meta property="og:locale" content="id_ID"><meta property="og:url" content="${U+url}"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:image" content="${U}/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="preload" href="/font/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/artikel/gaya.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script></head>
<body><div class="w"><header class="hd"><a class="m" href="/">Teman Suci</a><a href="/artikel/">Semua artikel</a></header>
${body}
<footer><p>Ketentuan fikih mengikuti mazhab Syafi'i. Artikel ini tidak menggantikan bimbingan guru maupun pemeriksaan tenaga kesehatan. <a href="/privasi.html">Kebijakan privasi</a></p></footer></div></body></html>
`;
const cta=`<aside class="cta"><p><b>Teman Suci</b> membantu mencatat haid, melihat kapan boleh sholat dan puasa, serta menghitung utang puasa. Gratis, tanpa iklan, tanpa wajib login.</p><a class="btn" href="/">Buka Teman Suci</a></aside>`;
const L=A.filter(a=>!a.pend&&a.c!=='pasutri').map(a=>{const h=createHash('sha1').update(a.t+a.b+(a.k||'')).digest('hex').slice(0,12),o=R[a.id]||{slug:slug(a.t),pub:today};if(o.h!==h){o.h=h;o.mod=today}R[a.id]=o;return {...a,...o,url:`/artikel/${o.slug}.html`}});
const li=x=>`<li><a href="${x.url}">${esc(x.t)}</a></li>`;
for(const a of L){const same=L.filter(x=>x.c===a.c&&x!==a),rel=[...same,...L.filter(x=>x.c!==a.c)].slice(0,4),d=desc(a);
 fs.writeFileSync('.'+a.url,page(a.url,a.t,d,`<main><div class="cv" aria-hidden="true">${cover(a).replace(/<text[\s\S]*?<\/text>/g,"")}</div><p class="k">${CAT[a.c][0].replace('&','&amp;')} · ${a.m} menit baca · Ditinjau ${rev(a)}</p><h1>${esc(a.t)}</h1>
${a.b}${a.k?`<section class="ket"><h2>Keterangan</h2>${a.k}</section>`:''}
${cta}<h2>Baca juga</h2><ul class="dl">${rel.map(li).join('')}</ul></main>`,
 {'@context':'https://schema.org','@graph':[{'@type':'Article',headline:a.t,description:d,inLanguage:'id',articleSection:CAT[a.c][0],datePublished:a.pub,dateModified:a.mod,image:U+'/og.png',mainEntityOfPage:U+a.url,author:{'@type':'Organization',name:'Teman Suci',url:U+'/'},publisher:{'@type':'Organization',name:'Teman Suci',logo:{'@type':'ImageObject',url:U+'/icon-512.png'}}},
 {'@type':'BreadcrumbList',itemListElement:[['Teman Suci','/'],['Artikel','/artikel/'],[a.t,a.url]].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:U+u}))}]}))}
const groups=Object.keys(CAT).filter(c=>L.some(a=>a.c===c)).map(c=>`<h2>${CAT[c][0].replace('&','&amp;')}</h2><ul class="dl">${L.filter(a=>a.c===c).map(li).join('')}</ul>`).join('\n');
fs.writeFileSync('artikel/index.html',page('/artikel/','Artikel fikih haid dan kesehatan muslimah','Kumpulan artikel singkat tentang fikih haid mazhab Syafi\'i, siklus haid, dan kesehatan perempuan. Ditinjau ustadzah, bidan, dan dokter.',`<main><h1>Artikel fikih haid dan kesehatan muslimah</h1><p>Bacaan singkat 2–4 menit. Isi fikih ditinjau ustadzah, isi kesehatan ditinjau bidan dan dokter.</p>
${groups}
${cta}</main>`,{'@context':'https://schema.org','@type':'CollectionPage',name:'Artikel Teman Suci',url:U+'/artikel/',inLanguage:'id'}));
const last=L.map(a=>a.mod).sort().pop();
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[['/',today],['/artikel/',last],...L.map(a=>[a.url,a.mod]),['/privasi.html','2026-12-31']].map(([u,m])=>`  <url><loc>${U+u}</loc><lastmod>${m}</lastmod></url>`).join('\n')}\n</urlset>\n`);
H=H.replace(/<!--daftar-artikel-->[\s\S]*?<!--\/daftar-artikel-->/,()=>`<!--daftar-artikel--><ul>${L.map(li).join('')}</ul><p><a href="/artikel/">Semua artikel</a></p><!--/daftar-artikel-->`);
fs.writeFileSync('index.html',H);fs.writeFileSync('alat/artikel.json',JSON.stringify(R,null,1)+'\n');
console.log(L.length,'artikel;',A.length-L.length,'dilewati');
