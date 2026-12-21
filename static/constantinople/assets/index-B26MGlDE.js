const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./progress-BRW3Xp2w.js","./shell-efzpSKsi.js","./studio-Dlmt6gSw.js"])))=>i.map(i=>d[i]);
import"./style-CL9RSveQ.js";import{c as e,d as t,f as n,i as r,l as i,n as a,p as o,r as s,t as c,u as l}from"./shell-efzpSKsi.js";import{a as u,c as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./studio-Dlmt6gSw.js";import{t as v}from"./plates-UitXK18e.js";var y=t(`Unreal Engine capture`),b=t(`Film from the running game`),x=e=>String(e).replace(/"/g,`&quot;`),S=e=>e?t(`Limits: {text}`,{text:e}):``,C=e=>(e||[]).map(e=>`<a href="${x(e.url)}">${r(e.title)}</a>`).join(` · `),w=g.map(e=>({...e,name:t(e.name),area:t(e.area),desc:t(e.desc),images:e.images.map(([e,n])=>[e,t(n)]),notes:e.notes.map(e=>({...e,topic:t(e.topic),title:t(e.title),basis:t(e.basis),decision:t(e.decision)}))})),T=h.map(e=>({...e,tab:t(e.tab),label:t(e.label),desc:t(e.desc),credit:t(e.credit),rightLabel:e.rightLabel&&t(e.rightLabel),sourceAlt:e.sourceAlt&&t(e.sourceAlt),right:e.right.map(([e,n])=>[e,t(n)])})),E=_.images.map(e=>({...e,title:i(e,`title`),caption:i(e,`caption`),comparison:i(e,`comparison`),limits:i(e,`limits`),alt:i(e,`alt`)})),D=_.videos.map(e=>({...e,title:i(e,`title`),caption:i(e,`caption`),limits:i(e,`limits`)})),O=!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,k=D.filter(e=>e.opening).sort((e,t)=>e.opening-t.opening),A=[...k.map(e=>({film:e,title:t(p[e.id]||e.title)})),...E.filter(e=>e.opening).map(e=>({src:e.src,title:t(p[e.id]||e.title)})),...m.map(([e,n])=>({src:l(e),title:t(n)}))],j=e=>String(e).padStart(2,`0`),M=c(`#scene-film`),N=0;function P(e){N=(N+e+A.length)%A.length;let t=A[N],n=c(`#scene`);n.hidden=!!t.film,M.hidden=!t.film,t.film?(M.src.endsWith(t.film.src.slice(1))||(M.poster=t.film.poster,M.src=t.film.src),M.loop=k.length<2,M.controls=!O,O&&M.play().catch(()=>{M.controls=!0})):(M.pause(),n.src=t.src,n.alt=t.title),c(`#scene-cap`).textContent=t.title,c(`#scene-kind`).textContent=t.film?b:y,c(`#scene-no`).textContent=`${j(N+1)} / ${j(A.length)}`}M.addEventListener(`ended`,()=>{A[N].film&&P((N+1)%k.length-N)}),c(`#scene-prev`).onclick=()=>P(-1),c(`#scene-next`).onclick=()=>P(1),P(0),c(`#update`).innerHTML=`<b>${t(d.date)}.</b> ${t(d.text)}`;function F([e,n],r=!1){if(!e&&!n)return t(r?`The fixed point of the model`:`Fixed point`);let i={x:Math.abs(e),ew:t(e<0?`west`:`east`),y:Math.abs(n),ns:t(n<0?`north`:`south`)};return t(r?`{x} m {ew}, {y} m {ns} of Hagia Sophia`:`{x} m {ew}, {y} m {ns}`,i)}var I=`<aside class="stonesbox">
  <div>
    <p class="label">${t(`Reading the city · Sixth-century Greek poetry`)}</p>
    <h4>${t(`What colour were the columns?`)}</h4>
    <blockquote>${t(`“Now above the porphyry columns stand others from Thessaly, splendid flowers of fresh green.”`)}</blockquote>
    <p>${t(`Paul the Silentiary describes the curved recesses of Hagia Sophia in his Greek poem. Read here in <a href="https://www.gutenberg.org/files/66302/66302-h/66302-h.htm#CHAPTER_III">Lethaby and Swainson’s English translation</a>, his verse gives me both a colour and a position.`)}</p>
    <p>${t(`So eight lower shafts in the curved bays are red porphyry, and the piers are pale Proconnesian marble. The study identifies the eight great nave columns as Verde Antico. The mottling I built into the stone myself. No poem can tell me where each vein ran in 1150.`)}</p>
    <div class="actions"><button class="btn gold" type="button" data-3d="in">${t(`Look inside in 3D`)}</button><button class="btn line" type="button" data-3d="out">${t(`See the exterior in 3D`)}</button><a class="btn line" href="./research.html#stones">${t(`Stone library`)}</a></div>
  </div>
  <div class="samples">
    <figure><img loading="lazy" src="./Porphyry.webp" alt="${x(t(`Red stone flecked with pale crystals`))}"><figcaption>${t(`Porphyry`)}</figcaption></figure>
    <figure><img loading="lazy" src="./Verde.webp" alt="${x(t(`Dark green stone with pale veins`))}"><figcaption>${t(`Verde Antico`)}</figcaption></figure>
    <figure><img loading="lazy" src="./Proconnesian.webp" alt="${x(t(`Pale marble with grey veining`))}"><figcaption>${t(`Proconnesian`)}</figcaption></figure>
  </div>
</aside>`;function L(e,n,r){let i=(e.figs||[]).map(e=>{let n=R[r-1].findIndex(t=>t.id===e);return n<0?``:`<button type="button" data-fig="${n}">${t(`See fig. {n}`,{n:`${r}.${n+1}`})}</button>`}).join(``);return`<section class="note">
    <p class="label">${t(`Research note`)} · ${e.topic}</p>
    <h4>${e.title}</h4>
    <dl class="split">
      <div><dt><i class="sw a"></i>${t(`What the sources give`)}</dt><dd>${e.basis}</dd></div>
      <div><dt><i class="sw c"></i>${t(`What I decided`)}</dt><dd>${e.decision}</dd></div>
    </dl>
    <p class="note-foot">${i}<span class="cites">${t(`Sources`)} ${s(e.refs)}</span></p>
  </section>`}var R=w.map(e=>[...e.images.map(([e,t])=>({id:e,src:l(e),full:l(e),cap:t})),...E.filter(t=>t.site===e.id&&!t.pair&&!t.landmark).map(e=>({id:e.id,alt:e.alt,src:e.src,full:e.full,cap:e.caption||e.title,compare:e.comparison,limits:e.limits,sources:e.sources})),...D.filter(t=>t.site===e.id).map(e=>({film:e.src,src:e.poster,cap:e.caption||e.title,title:e.title,seconds:e.duration,limits:e.limits,sources:e.sources}))]);c(`#dossiers`).innerHTML=w.map((e,n)=>{let r=n+1,i=R[n],a=i.map((e,n)=>e.film?`<button class="btn dark" type="button" data-fig="${n}">▶ ${e.seconds?t(`Watch “{title}”, {n} seconds`,{title:e.title,n:Math.round(e.seconds)}):t(`Watch “{title}”`,{title:e.title})}</button>`:``).join(``);return`<article class="dossier" id="site-${e.id}">
    <header class="d-head">
      <span class="d-no" aria-hidden="true">${r}</span>
      <div><p class="label">${t(`Site {n}`,{n:r})} · ${e.area}</p><h3>${e.name}</h3></div>
      <dl class="d-meta">
        <div><dt>${t(`Position`)}</dt><dd>${F(e.point,!0)}</dd></div>
        <div><dt>${t(`Sources`)}</dt><dd class="cites">${s(e.refs)}</dd></div>
      </dl>
    </header>
    <div class="d-body">
      <figure class="gallery">
        <div class="g-stage"></div>
        <figcaption><span class="g-fig"></span><span class="g-cap" aria-live="polite"></span><span class="g-src"></span></figcaption>
        <div class="g-thumbs">${i.map((e,n)=>`<button type="button"${e.film?` class="is-film"`:``} aria-label="${x(t(`Fig. {n}`,{n:`${r}.${n+1}`})+`, `+e.cap)}"><img loading="lazy" src="${e.src}" alt=""></button>`).join(``)}</div>
        <dl class="g-notes"></dl>
      </figure>
      <div class="d-text">
        <p class="d-desc">${e.desc}</p>
        ${a?`<p class="d-films">${a}</p>`:``}
        ${e.notes.map(t=>L(t,e,r)).join(``)}
      </div>
    </div>
    ${e.stones?I:``}
  </article>`}).join(``),a(`.dossier`).forEach((r,i)=>{let o=w[i],s=i+1,l=R[i],u=a(`.g-thumbs button`,r),d=c(`.g-stage`,r);function f(e,i=!1){let a=l[e],f=t(`Fig. {n}`,{n:`${s}.${e+1}`});a.film?(d.innerHTML=`<video controls muted loop playsinline preload="none" poster="${a.src}" src="${a.film}"></video>`,i&&c(`video`,d).play().catch(()=>{})):(d.innerHTML=`<button class="g-main" type="button" aria-label="${x(t(`Enlarge this picture`))}"><img src="${a.src}" alt="${x(a.alt||o.name+`, `+a.cap)}" width="1920" height="1080"></button>`,c(`.g-main`,d).onclick=()=>n(a.full,`<b>${f}</b> · ${o.name} · ${a.cap}`,S(a.limits)||y)),c(`.g-fig`,r).textContent=f,c(`.g-cap`,r).textContent=a.cap,c(`.g-src`,r).textContent=a.film?b:y,c(`.g-notes`,r).innerHTML=[[t(`Compare`),a.compare],[t(`Limits`),a.limits],[t(`Sources`),C(a.sources)]].filter(([,e])=>e).map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``),u.forEach((t,n)=>t.setAttribute(`aria-pressed`,n===e))}u.forEach((e,t)=>e.onclick=()=>f(t,!0)),a(`[data-fig]`,r).forEach(e=>e.onclick=()=>{f(+e.dataset.fig,!0),c(`.gallery`,r).scrollIntoView({block:`nearest`})}),a(`[data-3d]`,r).forEach(t=>t.onclick=()=>e(t.dataset[`3d`]===`in`)),f(0)});var z=new Set(w.map(e=>e.id)),B=E.filter(e=>!z.has(e.site)&&!e.pair&&!e.opening&&(!e.landmark||e.around)).sort((e,t)=>(e.around??99)-(t.around??99)),V=D.filter(e=>!z.has(e.site)&&!e.opening);(B.length||V.length)&&(c(`#around`).hidden=!1,c(`#around-grid`).innerHTML=V.map(e=>`<figure class="is-wide"><video controls muted loop playsinline preload="none" poster="${e.poster}" src="${e.src}"></video><figcaption><b>${e.title}</b>${e.caption}</figcaption></figure>`).join(``)+B.map((e,t)=>`<figure><button type="button" data-k="${t}"><img loading="lazy" src="${e.src}" alt="${x(e.alt||e.title)}"></button><figcaption><b>${e.title}</b>${e.caption}${e.limits?`<small>${S(e.limits)}</small>`:``}</figcaption></figure>`).join(``),a(`#around-grid [data-k]`).forEach(e=>e.onclick=()=>{let t=B[+e.dataset.k];n(t.full,`<b>${t.title}</b> · ${t.caption}`,S(t.limits)||y)}));var H=e=>(v.find(([t])=>t===e)||[,``])[1].match(/^Figs?\. [\d and]+/)?.[0]||``;for(let e of E.filter(e=>e.pair))T.push({tab:e.title,source:`plates/${e.pair}`,label:`${H(e.pair)} · ${e.pairLabel}`,credit:`W. R. Lethaby & H. Swainson, 1894`,right:[[e.src,e.title]],desc:e.caption,compare:e.comparison,limits:e.limits,sources:e.sources,proposal:e.proposal});var U=e=>e.startsWith(`./`)?e:l(e);function W(e){let r=T[e],i=r.source.startsWith(`plates/`);c(`#tabs`).innerHTML=T.map((t,n)=>`<button type="button" aria-pressed="${e===n}">${t.tab}</button>`).join(``),a(`#tabs button`).forEach((e,t)=>e.onclick=()=>W(t));let o=r.right.map(([e,t])=>`<button type="button" data-file="${e}" data-name="${x(t)}"><img loading="lazy" src="${U(e)}" alt="${x(t)}"></button>`).join(``);c(`#pair`).innerHTML=`<div class="duo">
    <figure><button type="button" id="pair-src"><img loading="lazy" class="${i?`paper`:``}" src="${l(r.source)}" alt="${x(r.sourceAlt||r.label)}"></button><figcaption><b>${r.proposal?t(`1894 proposal`):t(`Source`)}</b>${r.label}</figcaption></figure>
    <figure>${r.right.length>1?`<div class="fathers">${o}</div>`:o}<figcaption><b>${r.proposal?t(`My reconstruction`):t(`Reconstruction`)}</b>${r.rightLabel||r.tab} · ${y}</figcaption></figure>
  </div>
  ${r.compare||r.limits?`<dl class="pair-notes">
    <div><dt>${t(`How to compare`)}</dt><dd>${r.compare||``}</dd></div>
    <div class="limits"><dt>${t(`Limits`)}</dt><dd>${r.limits||``}</dd></div>
  </dl>`:``}
  <div class="pair-text"><p>${r.desc}</p><p class="fine">${t(`Source`)}: ${[r.credit,C(r.sources)].filter(Boolean).join(` · `)}</p></div>`,c(`#pair-src`).onclick=()=>n(l(r.source),r.label,r.credit,i),a(`#pair [data-file]`).forEach(e=>e.onclick=()=>n(U(e.dataset.file),e.dataset.name,y))}var G={doing:`c`,later:`e`};c(`#roadmap-list`).innerHTML=u.groups.map(e=>`<section class="road ${e.state}">
  <h3><i class="sw ${G[e.state]}"></i>${t(e.title)}</h3>
  <ul>${e.items.map(e=>`<li>${t(e)}</li>`).join(``)}</ul>
</section>`).join(``),c(`#roadmap-date`).textContent=t(u.asOf);var K=e=>e.split(/\s+/).map(e=>e[0]).join(``).slice(0,2).toUpperCase();c(`#people`).innerHTML=f.map(e=>`<div class="person">
  <span class="face" data-initials="${K(e.name)}"><img src="${e.photo}" alt="${x(e.name)}" width="96" height="96"></span>
  <div><p class="label">${t(e.role)}</p><h3>${e.name}</h3><p class="p-links">${e.links.map(([e,t])=>`<a href="${x(t)}" rel="me noopener">${e}</a>`).join(` · `)}</p></div>
</div>`).join(``),a(`#people img`).forEach(e=>e.addEventListener(`error`,()=>{e.hidden=!0})),o(()=>import(`./progress-BRW3Xp2w.js`),__vite__mapDeps([0,1,2]),import.meta.url);var q=new URLSearchParams(location.search).get(`view`);W(Math.max(0,T.findIndex(e=>e.key===q)));