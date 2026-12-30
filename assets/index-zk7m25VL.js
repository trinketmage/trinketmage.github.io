const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Orrery-DmzUHDvw.js","assets/three-D2cCiUzB.js","assets/orrery-A_0LBeHM.js"])))=>i.map(i=>d[i]);
import{_ as g}from"./index-DL38wMSq.js";import{_ as u,a as d,b as h,c as v,d as b,e as f,f as y,g as $,h as w,i as k,j as S,k as x,C as j,l as i,S as C}from"./dates-kVcA1NOT.js";const r=Object.fromEntries(Object.entries(Object.assign({"/menu/images/agents.png":u,"/menu/images/aidlc.png":d,"/menu/images/evals.png":h,"/menu/images/gis.png":v,"/menu/images/predict.png":b,"/menu/images/prompt.png":f,"/menu/images/pwa.png":y,"/menu/images/shader.png":$,"/menu/images/sql.png":w,"/menu/images/telemetry.png":k,"/menu/images/twin.png":S,"/menu/images/web.png":x})).map(([e,t])=>[e.split("/").pop().replace(/\.\w+$/,""),t])),a=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function E(){return[...j].reverse().map(e=>`
        <li class="m-stop">
            <p class="m-stop__dates">${a(e.dates??`${i(e.from)} — ${i(e.to)}`)}</p>
            <h3 class="m-stop__role">${a(e.role)}</h3>
            <p class="m-stop__company">${a(e.company)}${e.place?` · ${a(e.place)}`:""}</p>
            <p class="m-stop__text">${a(e.text)}</p>
        </li>`).join("")}function T(){const e=new Map;for(const t of C)e.has(t.group)||e.set(t.group,[]),e.get(t.group).push(t);return[...e].map(([t,p])=>`
        <div class="m-group">
            <h3 class="m-group__name">${a(t)}</h3>
            <ul>${p.map(s=>`
                <li class="m-skill m-skill--${s.kind}">
                    <span class="m-skill__icon" aria-hidden="true">${r[s.id]?`<span style="--icon: url('${r[s.id]}')"></span>`:""}</span>
                    <div>
                        <h4 class="m-skill__title">${a(s.title)}</h4>
                        <p class="m-skill__text">${a(s.text)}</p>
                        <p class="m-skill__stack">${s.stack.map(a).join(" · ")}</p>
                    </div>
                </li>`).join("")}
            </ul>
        </div>`).join("")}function q(){return[...document.querySelectorAll(".content a")].map(t=>`<li><a href="${a(t.href)}"${t.protocol==="mailto:"?"":' target="_blank" rel="noopener"'}>${a(t.textContent)}</a></li>`).join("")}var l;const L=((l=document.querySelector("h1"))==null?void 0:l.textContent)??"Rémi Tran",O=q(),_=new URL(location.href);_.search="";document.body.className="mobile";const o=document.createElement("meta");o.name="theme-color";o.content="#2b150d";document.head.append(o);document.body.innerHTML=`
    <main class="m-page">
        <header class="m-hero">
            <div class="m-hero__orrery"><canvas aria-hidden="true"></canvas></div>
            <h1 class="m-hero__name">${a(L)}<span>Creative coder</span></h1>
            <p class="m-hero__motto" lang="la">Terras metior, mundos fingo</p>
            <p class="m-hero__title">I build websites, 3D experiences and data tools.</p>
            <p class="m-hero__intro">Software engineer at Deepki in Paris, and freelance creative coder. A geographer by training, coding since 2010.</p>
            <p class="m-hero__note">On a computer, this site is a game you walk through. Here is the short version.</p>
        </header>

        <section class="m-section">
            <h2 class="m-section__title">Journal</h2>
            <ol class="m-career">${E()}</ol>
        </section>

        <section class="m-section">
            <h2 class="m-section__title">Engineering</h2>
            ${T()}
        </section>

        <section class="m-section">
            <h2 class="m-section__title">Reach me</h2>
            <ul class="m-links">${O}</ul>
        </section>

        <footer class="m-footer">
            <p>The full site is an interactive 3D experience, best on a computer.</p>
            <button class="m-copy" type="button">Copy the link for later</button>
            <a class="m-play" href="?play">Try it here anyway</a>
        </footer>
    </main>`;const c=document.querySelector(".m-copy");c.addEventListener("click",async()=>{const e=_.href;try{navigator.share?await navigator.share({title:document.title,url:e}):await navigator.clipboard.writeText(e),navigator.share||(c.textContent="Copied")}catch{}});const n=document.querySelector(".m-hero__orrery"),R=window.requestIdleCallback??(e=>setTimeout(e,200));var m;(m=navigator.connection)!=null&&m.saveData?n.remove():R(()=>g(async()=>{const{default:e}=await import("./Orrery-DmzUHDvw.js");return{default:e}},__vite__mapDeps([0,1,2])).then(({default:e})=>e(n.querySelector("canvas"))).then(()=>n.classList.add("ready")).catch(e=>{console.warn("The orrery did not load",e),n.remove()}));
