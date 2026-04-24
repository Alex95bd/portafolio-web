/* ═══════════════════════════════════════════════════════
   POSTS — edita este array para agregar contenido
   ═══════════════════════════════════════════════════════

   Propiedades de cada post:
   id     → número único
   title  → título
   cat    → "JavaScript" | "PHP" | "CSS" | "React" | "IA" | "General"
   date   → "YYYY-MM-DD"
   emoji  → emoji de portada (si no usas cover)
   cover  → URL de imagen de portada (deja "" para usar emoji)
   type   → "article" | "video"
   content → Markdown

   Imágenes:  ![Alt](URL)
   YouTube:   :::youtube ID_DEL_VIDEO:::
   Código:    ```js ... ```
═══════════════════════════════════════════════════════ */

const POSTS = [
  {
    id:1, title:"Mis primeros pasos con React.js",
    cat:"React", date:"2025-01-10", emoji:"⚛️", cover:"", type:"article",
    content:`
## ¿Por qué empecé a aprender React?

Después de trabajar meses con JavaScript vanilla y PHP, decidí dar el salto a React.js para entender cómo funcionan las aplicaciones modernas de una sola página.

## El concepto que más me sorprendió

El concepto de **componentes** fue lo que más me llamó la atención. La idea de dividir la interfaz en piezas reutilizables tiene mucho sentido.

\`\`\`jsx
function Saludo({ nombre }) {
  return <h1>Hola, {nombre}!</h1>;
}
\`\`\`

## useState: mi primer hook

\`\`\`jsx
import { useState } from 'react';

function Contador() {
  const [cuenta, setCuenta] = useState(0);
  return (
    <button onClick={() => setCuenta(cuenta + 1)}>
      Clicks: {cuenta}
    </button>
  );
}
\`\`\`

> React cambia la forma en que piensas sobre la UI — ya no manipulas el DOM, sino que describes cómo debería verse.
    `
  },
  {
    id:2, title:"Cómo uso la IA para aprender a programar más rápido",
    cat:"IA", date:"2025-04-08", emoji:"🤖", cover:"", type:"article",
    content:`
## La IA como compañero de aprendizaje

Desde que empecé a usar herramientas de inteligencia artificial, mi velocidad para absorber conceptos nuevos se multiplicó.

## Las herramientas que uso a diario

- **Claude** — para entender conceptos difíciles y revisar código
- **Copilot** — para autocompletar mientras programo
- **ChatGPT** — para búsquedas rápidas y comparar enfoques

## Cómo estructuro mis preguntas

En lugar de preguntar vagamente, doy contexto:

\`\`\`
Explícame async/await en JavaScript como si yo supiera PHP
pero no JavaScript moderno. Dame un ejemplo con fetch().
\`\`\`

## La clave: no copiar, entender

El mayor error es copiar código sin entenderlo. Siempre pido que me expliquen línea por línea antes de usarlo.

> La IA no reemplaza el aprendizaje, lo acelera. El trabajo de entender sigue siendo tuyo.
    `
  },
  {
    id:3, title:"JavaScript Vanilla o Vanilla js",
    cat:"JavaScript", date:"2026-01-01", emoji:"💻⚡", cover:"", type:"",
    content:`
## ¿Que es JavaScript Vanilla?

Cuando hablamos de Vanilla JS, nos referimos al uso de JavaScript puro, sin librerías externas 
ni herramientas adicionales. Es el lenguaje en su estado más básico, tal como lo interpretan los navegadores.




En el mundo del desarrollo web, JavaScript es uno de los lenguajes de programación más fundamentales y ampliamente utilizados. Con la proliferación de frameworks y bibliotecas como React, Angular, y Vue.js, a menudo se pasa por alto la importancia de dominar “Vanilla JavaScript“.

\`\`\`
El término “vanilla” en programación suele referirse a algo que es estándar, 
sin adornos o personalizaciones. De la misma manera que el helado de vainilla es la base sobre la que se pueden añadir otros sabores o toppings, 
Vanilla JavaScript es la base sobre la que se construyen frameworks y librerías.
\`\`\`
    `
  }
  /*
  ════════════════════════════════════
  NUEVO POST — copia este bloque:
  ,{
    id: 4,
    title: "Título de tu post",
    cat: "JavaScript",
    date: "2025-05-01",
    emoji: "🚀",
    cover: "",
    type: "article",
    content: `
## Título de sección

Escribe aquí en Markdown.

![Descripción](https://url-de-imagen.jpg)

:::youtube ID_VIDEO:::

\`\`\`js
console.log('Hola mundo');
\`\`\`
    `
  }
  ════════════════════════════════════
  */
];

/* ═══════════════════════════════════════════
   MOTOR — NO EDITAR
═══════════════════════════════════════════ */
const CAT_CLS = {JavaScript:'c-js',PHP:'c-php',CSS:'c-css',React:'c-react',IA:'c-ia',General:'c-gen'};
const CAT_BG = {
  JavaScript:'linear-gradient(135deg,rgba(247,223,30,.08),rgba(247,223,30,.02))',
  PHP:'linear-gradient(135deg,rgba(119,123,180,.1),rgba(119,123,180,.02))',
  CSS:'linear-gradient(135deg,rgba(21,114,182,.1),rgba(21,114,182,.02))',
  React:'linear-gradient(135deg,rgba(97,218,251,.08),rgba(97,218,251,.02))',
  IA:'linear-gradient(135deg,rgba(168,255,62,.08),rgba(168,255,62,.02))',
  General:'linear-gradient(135deg,rgba(55,138,221,.08),rgba(55,138,221,.02))'
};
let activeF='all';

function fmtDate(d){return new Date(d).toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'})}
function readT(t){return Math.max(1,Math.round(t.trim().split(/\s+/).length/200))+' min'}

function md2html(src){
  if(!src)return'';
  let s=src
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/:::youtube\s+([A-Za-z0-9_-]+):::/g,(_,id)=>`<div class="vid-wrap"><iframe src="${id}" allowfullscreen loading="lazy"></iframe></div>`)
    .replace(/:::figure\n!\[([^\]]*)\]\(([^)]+)\)\n([^\n]+)\n:::/g,(_,alt,url,cap)=>`<figure><img src="${url}" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`)
    .replace(/```[\w]*\n?([\s\S]*?)```/g,(_,c)=>`<pre><code>${c.trim()}</code></pre>`)
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/^### (.+)$/gm,'<h3>$1</h3>')
    .replace(/^## (.+)$/gm,'<h2>$1</h2>')
    .replace(/^> (.+)$/gm,'<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm,'<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g,m=>`<ul>${m}</ul>`)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1" loading="lazy">')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  s=s.split(/\n{2,}/).map(p=>p.startsWith('<')?p:`<p>${p.replace(/\n/g,'<br>')}</p>`).join('\n');
  return s;
}

function renderBlog(){
  const grid=document.getElementById('blogGrid');
  const list=activeF==='all'?POSTS:POSTS.filter(p=>p.cat===activeF);
  const sorted=[...list].sort((a,b)=>new Date(b.date)-new Date(a.date));
  if(!sorted.length){
    grid.innerHTML=`<div class="b-empty"><div class="b-empty-ico">✍️</div><p class="b-empty-t">No hay posts en esta categoría aún.</p><p class="b-empty-h">// próximamente</p></div>`;
    return;
  }
  grid.innerHTML=sorted.map(p=>`
    <div class="b-card" data-id="${p.id}">
      ${p.cover?`<img class="b-cover" src="${p.cover}" alt="${p.title}" loading="lazy">`:`<div class="b-emoji" style="background:${CAT_BG[p.cat]||CAT_BG.General}">${p.emoji||'📝'}</div>`}
      <div class="b-body">
        <div class="b-meta">
          <span class="b-cat ${CAT_CLS[p.cat]||'c-gen'}">${p.cat}</span>
          <span class="b-date">${fmtDate(p.date)}</span>
        </div>
        <div class="b-title">${p.title}</div>
        <div class="b-exc">${p.content.replace(/[#\`*>_\[\]:!|]/g,'').replace(/:::[\s\S]*?:::/g,'').trim()}</div>
        <div class="b-foot">
          <span class="b-rt">${readT(p.content)}</span>
          <span class="b-type ${p.type==='video'?'ty-vid':'ty-art'}">${p.type==='video'?'▶ video':'✦ artículo'}</span>
        </div>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.b-card').forEach(c=>c.addEventListener('click',()=>openPost(c.dataset.id)));
}

function openPost(id){
  const p=POSTS.find(x=>x.id==id);if(!p)return;
  document.getElementById('mHdr').innerHTML=p.cover
    ?`<img class="m-hdr-img" src="${p.cover}" alt="${p.title}">`
    :`<div class="m-hdr-emoji" style="background:${CAT_BG[p.cat]||CAT_BG.General}">${p.emoji||'📝'}</div>`;
  document.getElementById('mMeta').innerHTML=
    `<span class="b-cat ${CAT_CLS[p.cat]||'c-gen'}">${p.cat}</span>
     <span style="font-family:var(--f-mono);font-size:11px;color:var(--t3)">${fmtDate(p.date)}</span>
     <span style="font-family:var(--f-mono);font-size:11px;color:var(--t3)">${readT(p.content)} lectura</span>`;
  document.getElementById('mTitle').textContent=p.title;
  document.getElementById('mContent').innerHTML=md2html(p.content);
  const ov=document.getElementById('postModal');
  ov.classList.add('open');document.body.style.overflow='hidden';
  ov.scrollTop=0;
}
document.getElementById('mClose').addEventListener('click',()=>{document.getElementById('postModal').classList.remove('open');document.body.style.overflow='';});
document.getElementById('postModal').addEventListener('click',e=>{if(e.target===e.currentTarget){e.currentTarget.classList.remove('open');document.body.style.overflow='';}});

/* filters */
document.getElementById('blogFilters').addEventListener('click',e=>{
  const btn=e.target.closest('.f-btn');if(!btn)return;
  document.querySelectorAll('.f-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');activeF=btn.dataset.cat;renderBlog();
});

/* theme */
const hEl=document.documentElement;
hEl.setAttribute('data-theme',localStorage.getItem('dt-theme')||'dark');
document.getElementById('togBtn').addEventListener('click',()=>{
  const n=hEl.getAttribute('data-theme')==='dark'?'light':'dark';
  hEl.setAttribute('data-theme',n);localStorage.setItem('dt-theme',n);
});

/* scroll reveal */
const ro=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*70);ro.unobserve(e.target);}});
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

/* progress bars */
let pDone=false;
const pg=document.getElementById('progress-grid');
if(pg){new IntersectionObserver(e=>{if(e[0].isIntersecting&&!pDone){pDone=true;document.querySelectorAll('.pf').forEach(el=>{el.style.width=el.dataset.w+'%';});}},{threshold:.25}).observe(pg);}

/* nav highlight */
const allS=document.querySelectorAll('section[id]');
const allA=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';allS.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id;

  });
  allA.forEach(a=>{a.style.color=a.getAttribute('href')==='#'+cur?'var(--neon)':'';});
},{passive:true

});

/* hamburger */
const hamBtn=document.getElementById('hamBtn');
const mobileMenu=document.getElementById('mobileMenu');
function closeMobileMenu(){hamBtn.classList.remove('open');
    mobileMenu.classList.remove('open');document.body.style.overflow='';
}
hamBtn.addEventListener('click',()=>{
  const isOpen=mobileMenu.classList.toggle('open');
  hamBtn.classList.toggle('open');
  document.body.style.overflow=isOpen?'hidden':'';
});
document.querySelectorAll('.m-link').forEach(a=>a.addEventListener('click',closeMobileMenu));

renderBlog();