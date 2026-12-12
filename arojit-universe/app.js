const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const link=(u,t)=>!u||u.startsWith('ADD_')?`<span class="btn off">${t}: coming soon</span>`:`<a class="btn" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const chips=a=>a.map(x=>`<span class="chip">${x}</span>`).join('');
$('#list').innerHTML=PROJECTS.map((p,i)=>`<article class="dos ${i?'':'flag'}" tabindex="0" data-repo="${p.repo}">
<img src="${p.image}" alt="${p.title} screenshot" loading="lazy"><div class="body"><h3>${p.title}</h3><p style="color:var(--m)">${p.sub}</p><p>${p.desc}</p>
${p.metrics.map(m=>{const[n,l]=m.split('|');return`<span class="num">${n}<small>${l}</small></span>`}).join('')}
<ul>${p.points.map(x=>`<li>${x}</li>`).join('')}</ul>${chips(p.tech.split(', '))}
${i?'':'<div class="flow">'+['Frontend','API Gateway','Authentication','5 Microservices','PostgreSQL / Redis','Judge0','AI Tutor'].map(x=>`<b>${x}</b>`).join('→')+'</div>'}
<div>${link(p.repo,'OPEN REPOSITORY')}${link(p.demo,'LIVE DEMO')}</div></div>
<div class="door t" aria-hidden="true"><h3>${p.title}</h3></div><div class="door b" aria-hidden="true">Classified file. Scroll or tap to open.</div></article>`).join('');
const cards=[...document.querySelectorAll('.dos')];
const open=c=>cards.forEach(x=>x.classList.toggle('open',x===c));
// the card crossing the middle of the screen is the open one
function pick(){const y=innerHeight/2;open(cards.find(c=>{const r=c.getBoundingClientRect();return r.top<y&&r.bottom>y})||null)}
addEventListener('scroll',pick,{passive:true});
cards.forEach(c=>{c.onfocus=()=>open(c);c.onclick=e=>{if(e.target.closest('a'))return;if(!c.classList.contains('open'))return open(c);const u=c.dataset.repo;if(!u.startsWith('ADD_'))window.open(u,'_blank','noopener')}});
$('#side').innerHTML=SIDE.map(([n,r,i])=>`<a class="panel" href="${PROFILE.github}/${r}" target="_blank" rel="noopener"><img src="public/images/projects/${i}.png" alt="" loading="lazy"><h3>${n}</h3></a>`).join('');
$('#time').innerHTML=TIMELINE.map(([d,t,x])=>`<div class="panel" style="margin-bottom:12px;border-left:4px solid var(--m)"><small>${d}</small><h3>${t}</h3><p>${x}</p></div>`).join('')+'<img src="public/images/projects/yozex.png" alt="Yozex work screenshot" loading="lazy" style="max-width:100%;width:360px">';
$('#wins').innerHTML=WINS.map(([e,t,x])=>`<div class="panel"><h2>${e}</h2><h3>${t}</h3><p>${x}</p></div>`).join('');
$('#explore').innerHTML=chips(['LLM app engineering','RAG retrieval quality','Embeddings & vector search','AI agents & tools','AI-assisted code analysis','Prompt injection & security','Distributed systems reliability']);
const u='Arojit45',t='bg_color=11182B&title_color=00F5FF&text_color=94A3B8&icon_color=FF2BD6&hide_border=true';
$('#stats').innerHTML=[['Profile stats',`https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&${t}`],['Streak',`https://streak-stats.demolab.com/?user=${u}&background=11182B&ring=00F5FF&fire=FF2BD6&currStreakLabel=00F5FF&sideLabels=94A3B8&sideNums=F8FAFC&currStreakNum=F8FAFC&hide_border=true`],['Top languages',`https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&${t}`],['Activity graph',`https://github-readme-activity-graph.vercel.app/graph?username=${u}&bg_color=11182B&color=94A3B8&line=00F5FF&point=FF2BD6&hide_border=true`],['Trophies',`https://github-profile-trophy.vercel.app/?username=${u}&theme=radical&column=3`]]
.map(([n,s])=>`<div class="panel"><h3>${n}</h3><img src="${s}" alt="${n} for ${u}" loading="lazy" onerror="this.outerHTML='<p>Service unavailable. <a href=&quot;${PROFILE.github}&quot;>View on GitHub</a></p>'"></div>`).join('');
$('#galaxy').innerHTML=Object.entries(TECH).map(([g,[l,a]])=>`<div class="panel"><h3>${g}</h3><small style="color:var(--g)">${l}</small><br>${a.split(',').map(x=>`<button class="chip" data-t="${x}" data-l="${l}">${x}</button>`).join('')}</div>`).join('');
$('#galaxy').onclick=e=>{const d=e.target.dataset;if(d.t){$('#info').textContent=`${d.t} · ${d.l} · ${USED[d.t]?'Used in '+USED[d.t]:'Part of my toolkit'}`;$('#info').scrollIntoView({block:'nearest'})}};
$('#links').innerHTML=link(PROFILE.github,'GitHub')+link(PROFILE.linkedin,'LinkedIn')+`<a class="btn" href="mailto:${PROFILE.email}">Email</a>`+(PROFILE.whatsapp?link('https://wa.me/'+PROFILE.whatsapp,'WhatsApp'):'');
let r=0,n=0,del=false;(function type(){const w=PROFILE.roles[r];if(calm){$('#type').textContent=w;return}n+=del?-1:1;$('#type').textContent=w.slice(0,n)+'▌';let ms=del?30:70;if(n===w.length){del=true;ms=1500}else if(!n){del=false;r=(r+1)%PROFILE.roles.length}setTimeout(type,ms)})();
let s='';for(let x=0,i=0;x<1200;i++){const w=40+i*37%50,h=90+i*97%260;s+=`<rect x="${x}" y="${400-h}" width="${w}" height="${h}" fill="#0b1020" stroke="${i%2?'#ff2bd6':'#00f5ff'}" stroke-opacity=".4"/>`;for(let y=420-h;y<390;y+=26)s+=`<rect x="${x+8+y%3*9}" y="${y}" width="6" height="9" fill="${y%4?'#00f5ff':'#c7ff00'}" opacity=".5"/>`;x+=w+4}$('#city').innerHTML=s;
if(!calm){const c=$('#rain'),g=c.getContext('2d'),d=[...Array(60)].map(()=>[Math.random(),Math.random()]);(function f(){if(c.width!==innerWidth){c.width=innerWidth}c.height=innerHeight;g.fillStyle='#00f5ff33';d.forEach(p=>{p[1]=(p[1]+.004)%1;g.fillRect(p[0]*c.width,p[1]*c.height,1,14)});requestAnimationFrame(f)})()}
