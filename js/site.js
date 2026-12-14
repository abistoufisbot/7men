{
document.body.classList.remove('no-js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const HAS=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
const AR='<span class="ar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content (lists are written into the page at build time) ---------- */
const R=(s,f)=>{const e=$(s);if(e&&!e.children.length)e.innerHTML=f()};
const services=[
  {k:'rec',t:'Recording',d:'Vocals, instruments and full band sessions, tracked in Studio A or B with our engineer, in a quiet villa far from the city.',img:'img/v/other-mic.webp'},
  {k:'prod',t:'Production',d:'Beats, arrangements and full productions built around the artist, from a voice memo to a finished record. Made in Studio B.',img:'img/v/other-maschine.webp'},
  {k:'lyrics',t:'Lyric writing',d:'Original lyrics or revisions to suit your theme, language and vocal style.',img:'img/v/studiob3.webp'},
  {k:'comp',t:'Composition',d:'An original melody and harmony developed from your lyrics or idea.',img:'img/v/other-pads.webp'},
  {k:'mix',t:'Mixing',d:'Mixes with weight and detail that keep the soul of the song, from individual tracks, with two rounds of revisions included.',img:'img/v/studioa1.webp'},
  {k:'master',t:'Mastering',d:'The final polish and loudness of your stereo mix, delivered as a WAV master ready for streaming, radio and stage.',img:'img/v/other-seq.webp'}
];
const wall=[['img/v/studioa4.webp','The desk','Studio A'],['img/v/studiob1.webp','The wall','Studio B'],['img/v/studioa5.webp','Overview','Studio A'],['img/v/studioa1.webp','Console','Studio A'],['img/v/other-pads.webp','Pads','Studio B'],['img/v/studiob3.webp','Synths','Studio B'],['img/v/studioa2.webp','Lounge','Studio A']];
const villa=[['img/v/salon3.webp','Salon','Pool table for the crew'],['img/v/suitea2.webp','Suites','Two suites and a guest room'],['img/v/pool.webp','Pool & garden','Olive trees and a long pool'],['img/v/garden-lounge.webp','Garden lounge','Tea between takes'],['img/v/salon2.webp','Dining room','Under Moroccan lanterns'],['img/v/kitchen.webp','Kitchen','Opens onto the pool'],['img/v/garden-table.webp','Garden table','Lunch outside'],['img/v/room-bed.webp','Guest room','Quiet nights'],['img/v/sport.webp','Gym','Bike and cross trainer'],['img/v/terrasse3.webp','Rooftop terrace','Under the reeds'],['img/v/terrasse2.webp','Terrace bar','Drinks at sunset']];
const faqs=[
  ['How does pricing work?','Every project is quoted on its own, based on the studio, the number of days, the engineer and the services you choose. Send a request and you get a personalised quote within 24 hours.'],
  ['What does a stay at the villa include?','Your room, meals and cleaning are included. Airport transfers are not included.'],
  ['Can we work without your sound engineer?','Yes. Book a Sevenmenstudio engineer for setup and recording support, or work on your own and bring your own engineer.'],
  ['How long is a studio day?','A session is 4 or 8 hours. An 8-hour day excludes the lunch break, for example 10:00-14:00 and 15:00-19:00. Extra hours are quoted on request.'],
  ['Where is SEVENMEN?','In Douar Rha, Sidi Bouzguia, in the countryside south of Marrakech, just under 20 km from the city in a straight line.'],
  ['Which languages do you speak?','Arabic, French and English.'],
  ['How fast do you reply?','Within 24 hours, on WhatsApp or by email.']
];
const collab=['Samira Saïd','GIMS','Saad Lamjarred','Niska','ElGrandeToto','Nora Fatehi','L’Algérino','RedOne','Sayf Nabeel','Hind Ziadi','Cheb Bilal','Jamila El Badaoui','Abd El Fattah Grini'];

const CC=['var(--bg)','var(--sand)','var(--sand3)','var(--bg)','var(--sand)','var(--sand3)'];
R('#trk',()=>services.map((s,i)=>`<li class="sc" style="--i:${i};--c:${CC[i]}"><div class="sci"><i class="shd" aria-hidden="true"></i><div class="sct"><h3>${s.t}</h3><p>${s.d}</p><a class="btn" href="#book" data-pre="${s.k}">Request a quote ${AR}</a></div><div class="scp" data-cur="Quote"><img data-par src="${s.img}" alt="" loading="lazy" decoding="async"></div></div></li>`).join(''));
const AS=[1.5,1.2,1.5,.8,1.5,1.3,1.5];
R('#wall',()=>wall.map((w,i)=>`<figure style="--a:${AS[i]}" data-cur="View"><img src="${w[0]}" alt="${w[1]}" loading="lazy" decoding="async"><figcaption>${w[1]} <span>${w[2]}</span></figcaption></figure>`).join(''));
R('#rail',()=>villa.map(v=>`<figure><div class="im"><img src="${v[0]}" alt="${esc(v[1])}" loading="lazy" decoding="async" draggable="false"></div><figcaption><b>${esc(v[1])}</b><span>${esc(v[2])}</span></figcaption></figure>`).join(''));
R('#fqs',()=>faqs.map((f,i)=>`<details${i?'':' open'}><summary>${f[0]}<i aria-hidden="true"></i></summary><p>${f[1]}</p></details>`).join(''));
R('#mq',()=>[...collab,...collab].map(c=>`<span>${c}</span>`).join(''));
R('#svpicks',()=>services.map(s=>`<label class="pk"><input type="checkbox" name="need" value="${s.k}"><span><b>${s.t}</b></span><i class="ck"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg></i></label>`).join(''));

/* button labels roll on hover: the label is wrapped once, its text node kept so translation still reaches it */
const btSync=()=>$$('.bt>span').forEach(x=>x.dataset.t=x.textContent.trim());
$$('.btn').forEach(b=>{if(b.id==='cpy')return;const n=[...b.childNodes].find(x=>x.nodeType===3&&x.nodeValue.trim());if(!n)return;const o=document.createElement('span'),i=document.createElement('span');o.className='bt';o.appendChild(i);b.insertBefore(o,n);i.appendChild(n)});btSync();

/* ---------- languages: EN default, FR and ES; text swapped in place and remembered ---------- */
const L10N=window.SM_I18N||{};
let LANG=document.documentElement.lang||'en';
const T=x=>(L10N[LANG]&&L10N[LANG][x])||x;
const TA=['aria-label','alt','placeholder','data-cur'];
const tn=[],ta=[];

const stmt=$('#stmt'),STMT=stmt?stmt.textContent.trim():'';let words=[];
const setStmt=()=>{if(!stmt)return;stmt.innerHTML=T(STMT).split(/\s+/).map(x=>`<span class="w">${esc(x)}</span>`).join(' ');words=$$('.w',stmt)};
const applyLang=l=>{
  LANG=L10N[l]||l==='en'?l:'en';
  document.documentElement.lang=LANG;
  tn.forEach(([n,raw,t])=>{n.nodeValue=raw.replace(t,()=>T(t))});
  ta.forEach(([e,a,v])=>e.setAttribute(a,T(v)));
  $$('.lng button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===LANG)));pill();
  try{localStorage.setItem('sm-lang',LANG)}catch(_){}
  setStmt();btSync();if(window.__smLit)window.__smLit();
  syncForm&&syncForm();
  setPlay();
  if(HAS)ScrollTrigger.refresh();
};
let syncForm=null;
function pill(){const b=document.querySelector('.lng [aria-current=page]'),i=document.getElementById('lpi');if(!b||!i)return;i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft-3}px)`}
addEventListener('resize',pill);
const LNAME={en:'English',fr:'Français',es:'Español'};


/* ---------- audio ---------- */
const aud=(()=>{try{if(parent!==window&&parent.SM_SHELL)return parent.document.getElementById('aud')}catch(_){}return $('#aud')})(),pl=$('#play');
const wp=$('#wp');
const setPlay=()=>{const on=!aud.paused&&!aud.muted,t=T(on?'Pause the session':'Play the session');pl.classList.toggle('on',on);pl.setAttribute('aria-pressed',String(on));if(wp){wp.classList.toggle('on',on);wp.setAttribute('aria-label',t);$('#wpl').textContent=t}$('#plb').textContent=t};
const toggle=()=>{if(aud.paused||aud.muted){aud.muted=false;aud.volume=1;if(!aud.paused)return;const p=aud.play();if(p&&p.catch)p.catch(()=>{$('#plb').textContent=T('Audio unavailable');if(wp)$('#wpl').textContent=T('Audio unavailable')})}else aud.pause()};
pl.addEventListener('click',toggle);if(wp)wp.addEventListener('click',toggle);
/* the floating player appears once the hero's own player has scrolled away */
addEventListener('scroll',()=>{const h=$('#hframe');if(!h){pl.classList.remove('away');return}const r=h.getBoundingClientRect();pl.classList.toggle('away',r.bottom>innerHeight*.35)},{passive:true});
aud.addEventListener('play',setPlay);aud.addEventListener('pause',setPlay);aud.addEventListener('volumechange',setPlay);if(!aud.paused)setPlay();
if(aud!==$('#aud'))addEventListener('pagehide',()=>{aud.removeEventListener('play',setPlay);aud.removeEventListener('pause',setPlay);aud.removeEventListener('volumechange',setPlay)});

/* ---------- colour picker: accent and background, remembered on this device ---------- */
{
  /* Tropic Tonalities palette: Majorelle stays first as the house colour, then the seven tropic brights */
  const ACC=[['Majorelle','#2840d8'],['Iris Orchid','#a767a5'],['Capri','#44bbca'],['Kiwi Colada','#bcca25'],['Sunny Lime','#dfef87'],['Bright Marigold','#ff8d00'],['Paradise Pink','#e4445e'],['Blazing Yellow','#fee715']];
  /* backgrounds: [name, light, dark], each a soft wash of one tropic colour */
  const GRD=[['White','#ffffff','#0e0d0c'],['Cloud Dancer','#f0eee9','#131210'],['Capri mist','#ecf7f9','#0b1719'],['Kiwi haze','#f5f8e4','#121509'],['Lime cream','#f9fce8','#13160b'],['Orchid blush','#f6eef6','#161016'],['Marigold sand','#fff4e6','#1a1209'],['Pink shell','#fdeef0','#1a0e10']];
  const root=document.documentElement,cp=$('#cpp'),cb=$('#cpb'),cc=$('#cpc'),note=$('#cpn');
  const lum=h=>{const n=parseInt(h.slice(1),16),c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const shade=(h,k)=>{const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0');return '#'+f(n>>16&255)+f(n>>8&255)+f(n&255)};
  let st={a:'#2840d8',g:'#ffffff',m:'light'};
  const dk=()=>st.m==='dark';
  const apply=()=>{root.style.setProperty('--blue',st.a);root.style.setProperty('--blue-d',shade(st.a,.8));root.style.setProperty('--on',lum(st.a)>.4?'#141414':'#ffffff');const gg=GRD.find(x=>x[1]===st.g)||GRD[0];root.style.setProperty('--bg',dk()?gg[2]:gg[1]);root.dataset.mode=st.m;$$('#mdrow button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===st.m)));const md=$('#md');md.setAttribute('aria-pressed',String(dk()));md.setAttribute('aria-label',T(dk()?'Switch to light mode':'Switch to dark mode'));
    cc.value=st.a;$$('#swa .sw').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===st.a)));$$('#swg .sw').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===st.g)));
    try{localStorage.setItem('sm-colours',JSON.stringify(st))}catch(_){}};
  $('#swa').innerHTML=ACC.map(([n,c])=>`<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="${n}" title="${n}"></button>`).join('');
  $('#swg').innerHTML=GRD.map(([n,c,d])=>`<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="${n}" title="${n}"></button>`).join('');
  $$('#swg .sw').forEach((b,i)=>b.style.background=`linear-gradient(135deg,${GRD[i][1]} 50%,${GRD[i][2]} 50%)`);
  try{const v=JSON.parse(localStorage.getItem('sm-colours')||'null');if(v&&/^#[0-9a-f]{6}$/i.test(v.a)&&/^#[0-9a-f]{6}$/i.test(v.g))st={a:v.a,g:v.g,m:v.m==='dark'?'dark':'light'}}catch(_){}
  apply();
  $('#swa').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;st.a=b.dataset.c;apply();note.textContent=b.title+' · '+st.a});
  $('#swg').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;st.g=b.dataset.c;apply();note.textContent=b.title+' · '+st.g});
  cc.addEventListener('input',()=>{st.a=cc.value;apply();note.textContent=T('Custom')+' · '+st.a});
  $('#cpr').addEventListener('click',()=>{st={a:'#2840d8',g:'#ffffff',m:st.m};apply();note.textContent=T('Back to the original colours')});
  $('#cpy2').addEventListener('click',async()=>{const t=`--accent: ${st.a};\n--background: ${st.g};`;try{await navigator.clipboard.writeText(t);note.textContent=T('Copied: ')+st.a+' / '+st.g}catch(_){note.textContent=st.a+' / '+st.g}});
  /* light and dark: the new mode spreads out in a circle from the switch you pressed */
  const setMode=(m,el)=>{if(m===st.m)return;const go=()=>{st.m=m;apply();const sec=$$('main>section').find(x=>{const r=x.getBoundingClientRect();return r.top<innerHeight*.55&&r.bottom>innerHeight*.55});document.body.style.backgroundColor=(sec&&sec.dataset.bg)||'var(--bg)'};
    if(!document.startViewTransition||RM){go();return}
    const r=(el||$('#md')).getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.body.style.transition='none';
    const vt=document.startViewTransition(go);
    vt.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.77,0,.175,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
    vt.finished.then(()=>document.body.style.transition='').catch(()=>{})};
  $('#md').addEventListener('click',e=>setMode(dk()?'light':'dark',e.currentTarget));
  $('#mdrow').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m,b)});
  const setOpen=o=>{cp.hidden=!o;cb.setAttribute('aria-expanded',String(o))};
  cb.addEventListener('click',()=>setOpen(cp.hidden));
  document.addEventListener('click',e=>{if(!cp.hidden&&!e.target.closest('#cp'))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!cp.hidden){setOpen(false);cb.focus()}});
}

/* ---------- smooth scroll + anchors ---------- */
let lenis=null;
if(!RM&&FINE&&typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.09,wheelMultiplier:1});if(HAS){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}else{const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}}
const goTo=t=>{if(!t)return;if(lenis)lenis.scrollTo(t,{offset:-80,duration:1.4});else t.scrollIntoView({behavior:RM?'auto':'smooth'})};
const menu=$('#menu'),mb=$('#mb');
let mLock=false,mY=0;const lockScroll=on=>{if(on===mLock)return;mLock=on;const b=document.body.style;if(on){mY=scrollY;Object.assign(b,{position:'fixed',top:-mY+'px',left:'0',right:'0',width:'100%'})}else{Object.assign(b,{position:'',top:'',left:'',right:'',width:''});scrollTo(0,mY);if(lenis)lenis.scrollTo(mY,{immediate:true,force:true})}};const setMenu=on=>{menu.classList.toggle('on',on);document.documentElement.classList.toggle('mopen',on);if(on)$('#hd').classList.remove('hide');mb.setAttribute('aria-expanded',String(on));mb.setAttribute('aria-label',T(on?'Close menu':'Open menu'));if(lenis)on?lenis.stop():lenis.start();lockScroll(on)};
mb.addEventListener('click',()=>setMenu(!menu.classList.contains('on')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))setMenu(false)});
/* page transition: a dark curtain pours down from the top, names where you're going, and drains off the bottom */
const pt=$('#pt'),ptl=$('#ptl');let busy=false;
/* liquid edge: each edge of the curtain is a row of damped springs (stepped at 120 Hz),
   pushed by the curtain's own speed and acceleration, so it bellies, lags and sloshes as it moves.
   GSAP tweens lq.p (0 above the screen, 1 covering it, 2 gone below); the tick draws it as a clip-path. */
const lq=(()=>{
  const N=36,DT=1/120,K=70,C=210,D=10.5,AMT=1.8;
  const mk=()=>({x:new Float32Array(N),v:new Float32Array(N),f:new Float32Array(N)});
  const E=[mk(),mk()],shape=new Float32Array(N),o={p:0};
  let on=false,acc=0,clock=0,y=null,vy=0,W=0,H=0,P=0;
  const size=()=>{W=innerWidth;H=innerHeight;P=Math.round(H*.3)};
  /* the curtain's leading edge, in px from the bottom of the screen going up (drawn mirrored, so it falls) */
  const sAt=p=>p<=1?(H+40)+(-P-H-40)*p:-P+(-H-P-40)*(p-1);
  const reshape=()=>{const ph=Math.random()*6.28,l=(Math.random()<.5?-1:1)*(.25+Math.random()*.2);for(let i=0;i<N;i++){const u=i/(N-1);shape[i]=Math.sin(Math.PI*u)+l*Math.sin(2*Math.PI*u+ph)}};
  const relax=e=>{const{x,v,f}=e;for(let i=0;i<N;i++){const a=x[i>0?i-1:0],b=x[i<N-1?i+1:N-1];v[i]+=(f[i]-K*x[i]+C*(a+b-2*x[i])-D*v[i])*DT}for(let i=0;i<N;i++)x[i]+=v[i]*DT};
  const step=()=>{const s=sAt(o.p);if(y===null)y=s;const v=(s-y)/DT,a=(v-vy)/DT;y=s;vy=v;
    const push=-(1.05*v+.045*a)/(H/800)*AMT;
    for(let k=0;k<2;k++){const e=E[k];for(let i=0;i<N;i++)e.f[i]=push*shape[i]*(k?.85:1)+90*AMT*Math.sin(clock*2.1+i*.38+k*2)*Math.sin(clock*1.3+k)}
    relax(E[0]);relax(E[1]);clock+=DT};
  const draw=()=>{const lim=H*.3,X=i=>(i/(N-1))*(W+40)-20,c=v=>Math.max(-lim,Math.min(lim,v));
    const T=[],B=[];for(let i=0;i<N;i++){T.push([X(i),H-(y+c(E[0].x[i]))]);const j=N-1-i;B.push([X(j),H-(y+H+2*P+c(E[1].x[j]))])}
    const q=a=>{let d='';for(let j=1;j<a.length-1;j++)d+=`Q${a[j][0].toFixed(1)} ${a[j][1].toFixed(1)} ${((a[j][0]+a[j+1][0])/2).toFixed(1)} ${((a[j][1]+a[j+1][1])/2).toFixed(1)}`;const z=a[a.length-1];return d+`L${z[0].toFixed(1)} ${z[1].toFixed(1)}`};
    pt.style.clipPath=`path('M${T[0][0]} ${T[0][1].toFixed(1)}${q(T)}L${B[0][0]} ${B[0][1].toFixed(1)}${q(B)}Z')`};
  if(pt&&typeof gsap!=='undefined')gsap.ticker.add((t,dt)=>{if(!on)return;acc+=Math.min(50,dt)/1000;while(acc>=DT){step();acc-=DT}draw()});
  return{o,
    show(p){size();reshape();for(const e of E){e.x.fill(0);e.v.fill(0)}o.p=p;y=null;vy=0;acc=0;clock=0;on=true;step();draw();gsap.set(pt,{visibility:'visible'})},
    hide(){on=false;o.p=0;gsap.set(pt,{visibility:'hidden'});pt.style.clipPath=''}};
})();
const curtain=(label,mid)=>{if(!HAS||RM){mid();return}if(busy)return;busy=true;
  ptl.innerHTML=[...label].map(c=>`<span>${c===' '?'&nbsp;':esc(c)}</span>`).join('');
  lq.show(0);
  gsap.timeline({onComplete:()=>{busy=false;lq.hide()}})
    .to(lq.o,{p:1,duration:.6,ease:'power4.inOut'})
    .from('#ptl span',{yPercent:-110,duration:.5,stagger:.025,ease:'power3.out'},'-=.2')
    .add(()=>{mid();if(HAS)ScrollTrigger.update()})
    .to('#ptl span',{yPercent:110,duration:.4,stagger:.02,ease:'power3.inOut'},'+=.25')
    .to(lq.o,{p:2,duration:.7,ease:'power4.inOut'},'-=.2')
    .to({},{duration:.5})};
window.__smCurtain=curtain;
const jump=t=>{if(!t)return;const y=t.getBoundingClientRect().top+scrollY-80;if(lenis)lenis.scrollTo(Math.max(0,y),{immediate:true,force:true});else scrollTo(0,Math.max(0,y))};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(!a)return;e.preventDefault();const t=$(a.getAttribute('href'));const lab=a.classList.contains('logo')||a.getAttribute('href')==='#hero'?'SEVENMEN':(a.querySelector('.bt')||a).textContent.trim();
  /* same page: always a smooth glide, never the curtain (the curtain is for changing pages) */
  if(menu.classList.contains('on')){setMenu(false);requestAnimationFrame(()=>goTo(t))}else goTo(t)});

/* header hides on the way down, returns on the way up */
{const hd=$('#hd');let last=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('hide',y>last&&y>400&&!menu.classList.contains('on'));last=y},{passive:true})}

/* ---------- cursor, magnetic buttons, layered hero ---------- */
if(FINE){
  const c=$('#cur'),cl=$('#curl');let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('vis')},{passive:true});
  document.addEventListener('pointerleave',()=>c.classList.remove('vis'));
  document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cur]');if(t){c.classList.add('lg');cl.textContent=t.getAttribute('data-cur')}else c.classList.remove('lg');c.classList.toggle('inv',!!e.target.closest('.fin'));c.classList.toggle('hid',!!e.target.closest('.btn,.lng,.lbk,.wp')&&!t)});
  const loop=()=>{cx+=(x-cx)*.25;cy+=(y-cy)*.25;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};loop();
  if(!RM){
    $$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>{b.style.transition='transform .6s var(--e),background .35s,color .35s';b.style.transform='';setTimeout(()=>b.style.transition='',600)})});
    /* hero layers drift against each other with the pointer, like glass panes at different depths */
    if($('#hframe')){const hf=$('#hframe'),hl=$('#hl'),gcs=$$('.gc[data-d]',hf);let tx=0,ty=0,ax=0,ay=0;
    hf.addEventListener('pointermove',e=>{const r=hf.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5});
    hf.addEventListener('pointerleave',()=>{tx=0;ty=0});
    const hloop=()=>{ax+=(tx-ax)*.06;ay+=(ty-ay)*.06;hl.style.transform=`translate3d(${ax*-18}px,${ay*-14}px,0) scale(1.02)`;gcs.forEach(g=>{const d=+g.dataset.d;g.style.translate=`${ax*d}px ${ay*d}px`});requestAnimationFrame(hloop)};hloop();}
  }
}
/* sound wave: three soft lines that breathe at rest and dance while the track plays */
if($('#wave')){const cv=$('#wave'),cx=cv.getContext('2d');let W=0,H=0,amp=.25,vis=true;
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};size();new ResizeObserver(size).observe(cv);
  const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
  const draw=t=>{requestAnimationFrame(draw);if(!vis||!W)return;const on=!aud.paused,tt=t/1000;
    const beat=on?Math.pow(Math.max(0,Math.sin(tt*Math.PI*1.5)),8):0;amp+=((on?.75+beat*.6:.22)-amp)*.06;
    cx.clearRect(0,0,W,H);
    [[1,.95,2],[1.7,.5,1.4],[2.6,.28,1]].forEach(([f,a,lw],k)=>{cx.beginPath();for(let x=0;x<=W;x+=3){const u=x/W,env=Math.sin(u*Math.PI);const yv=H/2+env*amp*(H*.42)*(Math.sin(u*f*9+tt*(1.6+k*.7))*.6+Math.sin(u*f*23-tt*(2.3+k))*.4*(on?1:.4));x?cx.lineTo(x,yv):cx.moveTo(x,yv)}cx.strokeStyle=`rgba(255,255,255,${a})`;cx.lineWidth=lw;cx.stroke()});
    if(RM)return};
  requestAnimationFrame(draw);
}

/* ---------- photo viewer: the photo grows out of its frame into a full-screen print ---------- */
{
  const lb=$('#lb'),lbw=$('#lbw'),lbi=$('#lbi'),GROUPS=['.hzt figure','.pg figure','.rail figure','.abt .ph,.abt .duo div','.vis .ph'];
  let list=[],idx=0,from=null,last=null,open=false;
  const info=el=>{const im=el.querySelector('img'),fc=el.querySelector('figcaption');let t=im.alt||'',sub='';if(fc){const b=fc.querySelector('b');t=b?b.textContent:(fc.childNodes[0]?fc.childNodes[0].textContent.trim():t);const sp=fc.querySelector('span');sub=sp?sp.textContent:''}return{src:im.currentSrc||im.src,t,sub,ar:im.naturalWidth?im.naturalWidth/im.naturalHeight:1.5}};
  const target=ar=>{const W=innerWidth,H=innerHeight-(innerWidth<640?120:96),m=innerWidth<640?12:32;let w=W-2*m,h=w/ar;if(h>H-2*m){h=H-2*m;w=h*ar}return{left:(W-w)/2,top:Math.max(m,(H-h)/2),width:w,height:h}};
  const fill=()=>{const d=info(list[idx]);lbi.src=d.src;lbi.alt=d.t;$('#lbt').textContent=d.t;$('#lbs').textContent=d.sub;$('#lbn').textContent=`${idx+1} / ${list.length}`;return d};
  const rectOf=el=>{const r=el.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}};
  const show=el=>{const g=GROUPS.find(q=>el.matches(q));list=$$(g);idx=list.indexOf(el);from=el;last=document.activeElement;open=true;
    const d=fill();lb.hidden=false;if(lenis)lenis.stop();document.body.style.overflow='hidden';const to=target(d.ar);
    if(HAS&&!RM){gsap.set(lbw,{...rectOf(el),borderRadius:20});gsap.fromTo(lb,{backgroundColor:'rgba(0,0,0,0)'},{backgroundColor:getComputedStyle(document.documentElement).getPropertyValue('--lbg').trim(),duration:.35,clearProps:'backgroundColor'});gsap.to(lbw,{...to,borderRadius:12,duration:.5,ease:'power4.inOut'});gsap.fromTo('.lbb',{y:16,opacity:0},{y:0,opacity:1,duration:.3,delay:.25,ease:'power3.out'})}
    else Object.assign(lbw.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});
    $('#lbx').focus({preventScroll:true})};
  const close=()=>{if(!open)return;open=false;const done=()=>{lb.hidden=true;if(lenis)lenis.start();document.body.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true})};
    const el=list[idx],r=el&&el.getBoundingClientRect();
    if(HAS&&!RM&&r&&r.bottom>0&&r.top<innerHeight){gsap.to('.lbb',{opacity:0,duration:.2});gsap.to(lb,{backgroundColor:'rgba(0,0,0,0)',duration:.3,onComplete:()=>gsap.set(lb,{clearProps:'backgroundColor'})});gsap.to(lbw,{...rectOf(el),borderRadius:20,duration:.38,ease:'power3.inOut',onComplete:done})}
    else if(HAS&&!RM)gsap.to(lb,{opacity:0,duration:.3,onComplete:()=>{gsap.set(lb,{clearProps:'opacity'});done()}});else done()};
  const go=(dir,kb)=>{if(!open)return;idx=(idx+dir+list.length)%list.length;const d=fill();const to=target(d.ar);
    if(HAS&&!RM&&!kb){gsap.to(lbw,{...to,duration:.35,ease:'power3.inOut'});gsap.fromTo(lbi,{opacity:0,xPercent:dir*4,filter:'blur(2px)'},{opacity:1,xPercent:0,filter:'blur(0px)',duration:.3,ease:'power3.out',clearProps:'filter'})}
    else Object.assign(lbw.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'})};
  const SEL=GROUPS.join(',');
  $$(SEL).forEach(el=>{el.classList.add('zoomable');el.setAttribute('tabindex','0');el.setAttribute('role','button');if(!el.hasAttribute('data-cur'))el.setAttribute('data-cur','View')});
  document.addEventListener('click',e=>{const el=e.target.closest(SEL);if(!el||open)return;const r=el.closest('.rail');if(r&&r.dataset.drag)return;e.preventDefault();show(el)});
  document.addEventListener('keydown',e=>{if(open){if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1,true);if(e.key==='ArrowLeft')go(-1,true);if(e.key==='Tab'){const f=$$('.lbk button');const i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}return}
    const el=e.target.closest&&e.target.closest(SEL);if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(el)}});
  $('#lbx').addEventListener('click',close);$('#lbp').addEventListener('click',()=>go(-1));$('#lbnx').addEventListener('click',()=>go(1));
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  let sx=null;lbw.addEventListener('pointerdown',e=>{sx=e.clientX});addEventListener('pointerup',e=>{if(sx===null||!open)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50)go(dx<0?1:-1)});
  addEventListener('resize',()=>{if(!open)return;const to=target(info(list[idx]).ar);Object.assign(lbw.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'})});
}

/* ---------- residence rail ---------- */
if($('#rail')){const r=$('#rail'),pg=$('#prog');
  const step=d=>{const f=r.querySelector('figure');const w=f?f.getBoundingClientRect().width+16:300;r.scrollBy({left:d*w,behavior:RM?'auto':'smooth'})};
  $('#rprev').addEventListener('click',()=>step(-1));$('#rnext').addEventListener('click',()=>step(1));
  r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
  const up=()=>{const m=r.scrollWidth-r.clientWidth;const p=m>0?r.scrollLeft/m:1;pg.style.transform=`scaleX(${.1+.9*p})`};r.addEventListener('scroll',up,{passive:true});up();
  if(FINE){let down=false,sx=0,sl=0,moved=0;
    r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=r.scrollLeft;r.classList.add('drag')});
    addEventListener('pointermove',e=>{if(!down)return;moved=Math.abs(e.clientX-sx);r.scrollLeft=sl-(e.clientX-sx)});
    addEventListener('pointerup',()=>{if(!down)return;down=false;r.classList.remove('drag');if(moved>6){r.dataset.drag='1';setTimeout(()=>delete r.dataset.drag,60)}const f=r.querySelector('figure');if(f){const w=f.getBoundingClientRect().width+16;r.scrollTo({left:Math.round(r.scrollLeft/w)*w,behavior:'smooth'})}});
  }
}

/* ---------- quote form (not on every page, e.g. the 404) ---------- */
if($('#bk')){
  const f=$('#bk'),err=$('#err'),done=$('#done'),fend=$('#fend');
  const has=k=>!!f.querySelector(`input[name="need"][value="${k}"]:checked`);
  const r=n=>{const e=f.querySelector(`input[name="${n}"]:checked`);return e?e.value:''};
  const v=n=>(f.elements[n].value||'').trim();
  const num=k=>{const e=f.elements[k];let n=parseInt(e.value,10);if(isNaN(n))n=+e.min;return Math.min(+e.max,Math.max(+e.min,n))};
  const resOn=()=>has('studio')||has('rec'),stayOn=()=>has('stay');
  const ccp=()=>['lyrics','comp','prod'].every(has);
  const dIn=$('#f-date');{const d=new Date();dIn.min=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
  const fmtD=x=>{if(!x)return'';const p=x.split('-').map(Number);const d=new Date(p[0],p[1]-1,p[2]);return isNaN(d)?x:d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'})};
  const stp=()=>$$('.stp',f).forEach(g=>{const i=g.querySelector('input'),n=num(i.name);g.querySelector('[data-st="-1"]').disabled=n<=+i.min;g.querySelector('[data-st="1"]').disabled=n>=+i.max});
  let nightsTouched=false;
  syncForm=()=>{const a=resOn(),b=stayOn();$('#d-studio').hidden=!a;$('#d-stay').hidden=!b;$('#n-stay').textContent=a?3:2;$('#n-det').textContent=1+(a?1:0)+(b?1:0)+1;stp()};
  f.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const i=b.parentNode.querySelector('input');i.value=num(i.name)+(+b.dataset.st);i.value=num(i.name);if(i.name==='nights')nightsTouched=true;if(i.name==='days'&&!nightsTouched)f.elements.nights.value=num('days');stp()});
  f.addEventListener('change',e=>{const t=e.target;if(t.type==='number'){t.value=num(t.name);if(t.name==='nights')nightsTouched=true}const k=t.closest('[data-k]');if(k){k.classList.remove('bad');const fe=k.querySelector(':scope>.fe');if(fe)fe.remove()}syncForm()});
  const FIX={need:'Choose at least one option above.',room:'Choose Studio A or Studio B.',len:'Choose 4 or 8 hours.',date:'Pick a start date from today onwards.',eng:'Answer yes or no.',name:'Add your name or artist name.',email:'Enter an email like name@example.com.'};
  const need=(k,ok,label,m)=>{const el=f.querySelector(`[data-k="${k}"]`);if(el){el.classList.toggle('bad',!ok);let fe=el.querySelector(':scope>.fe');if(!ok){if(!fe){fe=document.createElement('small');fe.className='fe';el.appendChild(fe)}fe.textContent=T(FIX[k])}else if(fe)fe.remove()}if(!ok)m.push(T(label))};
  const check=()=>{const m=[];
    const any=$$('input[name="need"]:checked',f).length>0;need('need',any,'what you need',m);
    if(resOn()){need('room',!!r('room'),'a studio',m);need('len',!!r('len'),'a session length',m);need('date',!!v('date')&&v('date')>=dIn.min,'a start date',m);need('eng',!!r('eng'),'the sound engineer question',m)}
    need('name',!!v('name'),'your name',m);need('email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')),'a valid email address',m);
    err.textContent=m.length?T('Please add')+' '+(m.length>1?m.slice(0,-1).join(', ')+' '+T('and')+' '+m[m.length-1]:m[0])+'.':'';
    if(m.length){const b=f.querySelector('.bad');if(b)goTo(b)}
    return !m.length};
  let lastMsg='';const pl=(n,a,b)=>n+' '+(n===1?a:b);
  const msg=()=>{const out=['Hello Sevenmenstudio, I would like to request a quote.','','Name: '+v('name'),'Email: '+v('email')];
    if(LANG!=='en')out.push('Preferred language: '+{fr:'French',es:'Spanish'}[LANG]);
    if(v('phone'))out.push('Phone / WhatsApp: '+v('phone'));
    out.push('','STUDIO BOOKING');
    if(resOn())out.push('Studio: '+r('room'),'Session length: '+r('len')+' per day','Days: '+num('days'),'Start date: '+fmtD(v('date')),'Sound engineer: '+(r('eng')==='yes'?'Yes':'No'));else out.push('No studio booking');
    out.push('','VILLA STAY',stayOn()?pl(num('nights'),'night','nights')+' for '+pl(num('guests'),'guest','guests'):'No');
    out.push('','CREATIVE & AUDIO SERVICES');const sv=[];if(ccp())sv.push('Complete Creation Package (lyric writing, composition and production)');services.forEach(s=>{if(has(s.k)&&!(ccp()&&['lyrics','comp','prod'].includes(s.k)))sv.push(s.t)});
    if(sv.length)sv.forEach(x=>out.push('- '+x));else out.push('None');
    if(v('msg'))out.push('','PROJECT',v('msg'));
    return out.join('\n')};
  f.addEventListener('submit',e=>{e.preventDefault();if(!check())return;const m=msg();lastMsg=m;const o=$('#out');o.textContent='';m.split('\n\n').forEach(t=>{const d=document.createElement('div');d.textContent=t;o.appendChild(d)});
    $('#s-wa').href='https://wa.me/212661602604?text='+encodeURIComponent(m);
    $('#s-ml').href='mailto:Sevenmenstudio@gmail.com?subject='+encodeURIComponent('Quote request: '+v('name'))+'&body='+encodeURIComponent(m);
    fend.hidden=true;done.hidden=false;done.focus({preventScroll:true});goTo(done);if(HAS)ScrollTrigger.refresh()});
  $('#edit').addEventListener('click',()=>{done.hidden=true;fend.hidden=false;if(HAS)ScrollTrigger.refresh();goTo(document.querySelector('#book .sh')||f)});
  $('#cpy').addEventListener('click',async e=>{const b=e.currentTarget;const t=lastMsg;let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);ok=true}}catch(_){}if(!ok){const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);try{ok=document.execCommand('copy')}catch(_){}a.remove()}b.textContent=T(ok?'Copied':'Select the text above to copy');setTimeout(()=>b.textContent=T('Copy the message'),2400)});
  /* quote buttons around the page open the form already filled in */
  const PRE={A:{need:['studio'],room:'Studio A'},B:{need:['studio'],room:'Studio B'},stay:{need:['studio','stay']},ccp:{need:['lyrics','comp','prod']}};
  services.forEach(s=>PRE[s.k]={need:[s.k]});
  document.addEventListener('click',e=>{const a=e.target.closest('[data-pre]');if(!a)return;const o=PRE[a.dataset.pre];if(!o)return;e.preventDefault();
    o.need.forEach(k=>{const i=f.querySelector(`input[name="need"][value="${k}"]`);if(i)i.checked=true});
    if(o.room){const i=f.querySelector(`input[name="room"][value="${o.room}"]`);if(i)i.checked=true}
    done.hidden=true;fend.hidden=false;err.textContent='';$$('.bad',f).forEach(x=>x.classList.remove('bad'));syncForm();if(HAS)ScrollTrigger.refresh();goTo($('#book'))});
  syncForm();
}

/* ---------- wordmark fits the width exactly ---------- */
const fit=()=>$$('#wm,#big').forEach(el=>{el.style.fontSize='100px';const pn=el.parentNode,cs=getComputedStyle(pn),av=pn.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),w=el.getBoundingClientRect().width;if(w)el.style.fontSize=(100*av/w*.99)+'px'});
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(()=>{fit();if(HAS)ScrollTrigger.refresh()});

/* ---------- language on load ---------- */
setStmt();
pill();if(document.fonts)document.fonts.ready.then(pill);
setPlay();

/* ---------- motion ---------- */
/* ---------- intro score: synthesised in the page, so every sound lands on its move ---------- */
const smSfx=()=>{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  const ac=new AC(),out=ac.createGain(),comp=ac.createDynamicsCompressor();
  out.gain.value=.7;comp.threshold.value=-16;comp.ratio.value=4;out.connect(comp);comp.connect(ac.destination);
  const L=Math.floor(ac.sampleRate*2.4),ir=ac.createBuffer(2,L,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}
  const rv=ac.createConvolver();rv.buffer=ir;const wet=ac.createGain();wet.gain.value=.4;rv.connect(wet);wet.connect(out);
  const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const now=()=>ac.currentTime+.01,N=m=>440*Math.pow(2,(m-69)/12);
  const bus=send=>{const g=ac.createGain();g.connect(out);if(send){const x=ac.createGain();x.gain.value=send;g.connect(x);x.connect(rv)}return g};
  const env=(g,t,a,pk,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  const osc=(type,f,t,d,pk,o={})=>{const{a=.004,send=.2,glide=0,filt=0}=o;const v=ac.createOscillator();v.type=type;v.frequency.setValueAtTime(f,t);
    if(glide)v.frequency.exponentialRampToValueAtTime(glide,t+a+d*.6);let n=v;if(filt){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filt;v.connect(fl);n=fl}
    const e=ac.createGain();n.connect(e);e.connect(bus(send));env(e,t,a,pk,d);v.start(t);v.stop(t+a+d+.05)};
  const noise=(t,d,pk,o={})=>{const{type='bandpass',f=2000,f2=0,q=1,a=.002,send=.2}=o;const x=ac.createBufferSource();x.buffer=nb;x.loop=true;
    const fl=ac.createBiquadFilter();fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+d);
    const e=ac.createGain();x.connect(fl);fl.connect(e);e.connect(bus(send));env(e,t,a,pk,d);x.start(t,Math.random()*.5);x.stop(t+a+d+.05)};
  const kick=(t,p)=>{osc('sine',160,t,.38,p,{glide:40,send:0,a:.002});noise(t,.02,.18*p,{f:3500,send:0})};
  const pads=[];
  const pad=(ns,pk,at)=>{const t=now(),g=ac.createGain(),fl=ac.createBiquadFilter(),x=ac.createGain();fl.type='lowpass';fl.frequency.value=1000;fl.Q.value=.5;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+at);fl.connect(g);g.connect(out);x.gain.value=.7;g.connect(x);x.connect(rv);
    const os=[];ns.forEach(m=>[-8,8].forEach(dt=>{const v=ac.createOscillator();v.type='sawtooth';v.frequency.value=N(m);v.detune.value=dt;v.connect(fl);v.start(t);os.push(v)}));
    const p={stop(rel){const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(g.gain.value,.0002),t);g.gain.exponentialRampToValueAtTime(.0001,t+rel);os.forEach(v=>v.stop(t+rel+.1))}};
    pads.push(p);return p};
  let p1,p2,p3;
  const S={ac,
    arm(){const t=now();noise(t,.05,.3,{f:1600,q:2,send:.15});osc('sine',50,t,.7,.3,{glide:100,send:.25,a:.03});osc('triangle',N(69),t+.08,.6,.08,{send:.6})},
    type(){noise(now(),.03,.13,{f:2200+Math.random()*1800,q:3,send:.05})},
    tick(){noise(now(),.02,.09,{f:4500+Math.random()*1500,q:4,send:.05})},
    brand(){const t=now();kick(t,.45);noise(t,.45,.07,{f:400,f2:3000,q:1.5,a:.05});p1=pad([45,52,55,59,60],.016,1.2)},
    pop(){const t=now();osc('sine',480,t,.2,.32,{glide:1250,send:.3});osc('triangle',N(81),t+.05,.3,.06,{send:.5})},
    whirl(){noise(now(),.32,.05,{f:900,f2:5200,q:5,a:.12})},
    take(){noise(now(),.16,.035,{f:1400,f2:4200,q:2,a:.05,send:.1})},
    land(i){const t=now(),m=[69,72,74,76,79][i%5];kick(t,.55);osc('triangle',N(m),t,.55,.26,{send:.35});osc('sine',N(m+12),t,.32,.09,{send:.4})},
    gather(d){const t=now();noise(t,.06,.16,{f:300,f2:6500,q:2,a:d});osc('sine',110,t,.05,.12,{a:d,glide:440,send:.2})},
    pulse(){kick(now(),.5)},
    burst(){const t=now(),hi=[81,84,86,88,91,93,96];kick(t,1);osc('sine',N(33),t,.9,.55,{send:0});
      for(let k=0;k<16;k++)osc('sine',N(hi[k%7]),t+Math.random()*.42,.2,.06,{send:.55})},
    count(){const t=now();osc('triangle',N(45),t,.55,.3,{send:.25});osc('sine',N(57),t,.4,.12,{send:.3})},
    wipe(d){const t=now();noise(t,.05,.22,{f:500,f2:9000,q:1.2,a:d});osc('sawtooth',N(45),t,.05,.05,{a:d,glide:N(69),filt:2200})},
    hit(){const t=now();kick(t,1);osc('sine',N(29),t,1.1,.6,{send:0});noise(t,1.5,.2,{type:'highpass',f:4500,send:.7});
      if(p1)p1.stop(.35);p2=pad([41,48,52,57,60],.018,.25);
      for(let k=1;k<7;k++)noise(t+k*.25,.045,k%2?.05:.07,{type:'highpass',f:8000,send:.05});kick(t+.5,.6);kick(t+1,.6)},
    letters(){const t=now();[69,71,73,76,78,81,83,85].forEach((m,i)=>osc('triangle',N(m),t+i*.03,.14,.045,{send:.4}))},
    impact(k){const t=now();if(!k){kick(t,1);[57,64,69,73,76,83].forEach(m=>osc('triangle',N(m),t,1.4,.07,{send:.6}));if(p2)p2.stop(1.2);p3=pad([45,52,57,61,64],.018,.6)}
      osc('sine',N(88),t,.28,.16*Math.pow(.45,k),{send:.4})},
    out(quick){const t=now(),e=quick?.7:3;noise(t,.6,.09,{f:3000,f2:300,q:1.5,a:.05});out.gain.setValueAtTime(.7,t+(quick?.1:.4));out.gain.linearRampToValueAtTime(.0001,t+e);if(p3)p3.stop(e);setTimeout(()=>ac.close(),e*1000+500)},
    stop(){const t=ac.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(.0001,t+.35);setTimeout(()=>ac.close(),600)}};
  return S};
/* ---------- home intro: kinetic type, once per visit, skippable ---------- */
const smIntro=(ld,tl)=>{
  const q=s=>ld.querySelector(s),qa=s=>[...ld.querySelectorAll(s)];
  let seen=false;try{seen=sessionStorage.getItem('sm-intro')==='1'}catch(_){}
  const blk=e=>{if(ld.isConnected&&document.documentElement.classList.contains('ilock')){e.preventDefault();e.stopImmediatePropagation()}};
  const SK=[' ','PageDown','PageUp','ArrowDown','ArrowUp','Home','End'];const blkK=e=>{if(SK.includes(e.key)&&!(e.target.closest&&e.target.closest('button')))blk(e)};
  const lockI=on=>{document.documentElement.classList.toggle('ilock',on);if(lenis){on?lenis.stop():lenis.start()}
    const m=on?'addEventListener':'removeEventListener';window[m]('wheel',blk,{capture:true,passive:false});window[m]('touchmove',blk,{capture:true,passive:false});window[m]('keydown',blkK,{capture:true})};
  /* the site track rides in on the same Enter tap: it starts muted inside the tap (so phones allow it),
     already buffered, and it starts from the top on the very frame the intro ends and the site is revealed.
     The score's last chord is cut to fit inside the reveal, so the two never play on top of each other */
  let mus=false;
  const music=()=>{if(!mus||!aud.muted)return;mus=false;try{aud.currentTime=0}catch(_){}aud.volume=1;aud.muted=false;
    if(aud.paused){const p=aud.play();if(p&&p.catch)p.catch(()=>{})}};
  const done=()=>{music();try{if(!document.documentElement.classList.contains('lk'))sessionStorage.setItem('sm-intro','1')}catch(_){}lockI(false);ld.remove()};
  let snd=null,playing=false;const cues=[],cue=(at,f)=>cues.push([at,f]);let nl=0;
  const it=gsap.timeline({onComplete:done});
  const dot=q('.idot'),R=el=>{const a=el.getBoundingClientRect(),b=ld.getBoundingClientRect();return{x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}};
  const on=el=>({x:()=>R(el).x,y:()=>R(el).y,width:()=>R(el).w,height:()=>R(el).h});
  const squash=()=>(it.addLabel('l'+nl),cue('l'+nl,(n=>()=>snd.land(n))(nl++)),it).to(dot,{scaleY:.68,scaleX:1.3,duration:.1,ease:'sine.out',transformOrigin:'50% 100%'})
    .to(dot,{scaleX:1,scaleY:1,duration:.6,ease:'elastic.out(1,.45)'});
  /* one smooth arc: a curve from where the square is to the target, eased in and out, re-measured every frame */
  const hop=(el,d,h)=>{
    const P={p:0};let a=null;
    it.fromTo(P,{p:0},{p:1,duration:d,ease:'sine.inOut',immediateRender:false,
      onStart(){a={x:gsap.getProperty(dot,'x'),y:gsap.getProperty(dot,'y'),w:dot.offsetWidth,h:dot.offsetHeight,r:gsap.getProperty(dot,'rotation')}},
      onUpdate(){if(!a)return;const b=R(el),p=P.p,top=Math.min(a.y,b.y)-(b.y>a.y+20?h*.3:h),c=2*top-(a.y+b.y)/2;
        gsap.set(dot,{x:a.x+(b.x-a.x)*p,y:(1-p)*(1-p)*a.y+2*(1-p)*p*c+p*p*b.y,width:a.w+(b.w-a.w)*p,height:a.h+(b.h-a.h)*p,rotation:a.r+360*p,transformOrigin:'50% 50%'})}},'<');
    it.addLabel('t'+nl,'<');cue('t'+nl,()=>snd.take());
    squash()};
  if(!seen&&getComputedStyle(ld).visibility==='hidden')seen=true;
  if(seen||!ld.classList.contains('intro')){it.to(ld,{autoAlpha:0,duration:.35,ease:'power2.out'});return it}
  const ty=q('.ity');ty.innerHTML=ty.dataset.t.split(' ').map(w=>`<b class="iw">${[...w].map(ch=>`<span>${esc(ch)}</span>`).join('')}</b>`).join(' ');
  ld.classList.add('run');scrollTo(0,0);lockI(true);
  it.set(q('.is1'),{visibility:'visible'}).addLabel('ty','+=.05')
    .to(qa('.ity span'),{visibility:'visible',duration:0,stagger:.028},'ty')
    .fromTo(q('.ibr'),{visibility:'visible',yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.4,ease:'power3.out'},'+=.02').addLabel('brand','<')
    .set(dot,{...on(q('.is1 .isq')),opacity:1,scale:0,transformOrigin:'50% 50%'})
    .to(dot,{scale:1,duration:.35,ease:'back.out(3)'}).addLabel('pop','<')
    .to(dot,{rotation:'+=360',duration:.4,ease:'power2.inOut'},'-=.1').addLabel('whirl','<')
    .to(q('.is1'),{yPercent:-12,autoAlpha:0,duration:.28,ease:'power2.in'},'-=.12')
    .set(q('.is2'),{visibility:'visible'});
  /* the label types itself out with the blue square riding just after the last letter */
  const sm=q('.is2 small');sm.innerHTML=[...sm.textContent].map(ch=>`<span>${esc(ch)}</span>`).join('');
  const sms=qa('.is2 small span'),T={k:0};
  const tip=k=>{const e=sms[Math.max(0,Math.min(sms.length,k)-1)],a=e.getBoundingClientRect(),b=ld.getBoundingClientRect(),z=Math.max(7,a.height*.28);
    return{x:(k<1?a.left:a.right)-b.left+2,y:a.top-b.top+a.height*.8-z,width:z,height:z}};
  it.to(dot,{...Object.fromEntries(['x','y','width','height'].map(n=>[n,()=>tip(0)[n]])),rotation:'+=180',transformOrigin:'50% 50%',duration:.3,ease:'power2.inOut'},'<')
    .addLabel('lt').to(T,{k:sms.length,duration:sms.length*.04,ease:'none',onUpdate(){const k=Math.round(T.k);sms.forEach((e,i)=>e.style.visibility=i<k?'visible':'hidden');gsap.set(dot,{...tip(k),rotation:180+k*90})}})
    .to(dot,{rotation:'+=0',duration:.12});
  const lis=qa('.is2 li');
  lis.forEach((li,i)=>{
    it.add(()=>{lis.forEach((x,j)=>{x.style.display=j<=i?'block':'none';x.classList.toggle('big',j===i)})},i?'-=.55':'+=0');
    it.fromTo(li,{opacity:0,y:26},{opacity:1,y:0,duration:.24,ease:'power3.out'},'<');
    hop(li.querySelector('.ph'),.5,innerWidth<640?60:110);
    it.to({},{duration:i===lis.length-1?.15:0});
  });
  const cx=()=>ld.clientWidth/2,cy=()=>ld.clientHeight/2,big=()=>Math.min(ld.clientWidth,ld.clientHeight)*.12;
  it.to(q('.is2'),{autoAlpha:0,duration:.25})
    .to(dot,{x:()=>cx()-big()/2,y:()=>cy()-big()/2,width:big,height:big,rotation:'+=225',transformOrigin:'50% 50%',duration:.4,ease:'power3.inOut'},'<').addLabel('gather','<')
    .to(dot,{scale:1.3,duration:.09,ease:'power1.inOut',yoyo:true,repeat:1}).addLabel('pulse','<')
    .to(dot,{scale:0,duration:.16,ease:'power3.in'}).addLabel('burst');
  const g=q('.igrid'),cols=innerWidth<640?10:17,rows=Math.ceil((innerHeight/(innerWidth*1.24))*cols)+2;g.style.setProperty('--cols',cols);
  g.innerHTML=Array.from({length:cols*rows},(_,i)=>`<i${i%17===5?' class="b"':''}></i>`).join('');
  it.set(q('.is3'),{visibility:'visible'})
    .fromTo(qa('.igrid i'),{opacity:0,scale:0},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',stagger:{amount:.35,from:'center',grid:[rows,cols]}},'<.05')
    .from(q('.icount'),{scale:.6,opacity:0,duration:.35,ease:'back.out(2)'},'<.1').addLabel('count','<');
  const D=()=>Math.hypot(ld.clientWidth,ld.clientHeight)*1.05;
  it.set(dot,{x:()=>cx()-D()/2,y:()=>cy()-D()/2,width:D,height:D,rotation:45,scale:0,transformOrigin:'50% 50%'},'+=.15')
    .to(dot,{scale:1,rotation:135,duration:.42,ease:'power3.in'}).addLabel('wipe','<')
    .set(q('.is4'),{visibility:'visible'}).addLabel('hit','<')
    .set(q('.is3'),{autoAlpha:0})
    .to(dot,{scale:0,rotation:225,duration:.45,ease:'power3.out'})
    .to(qa('.icol img'),{opacity:1,duration:.25,stagger:.04},'<')
    .fromTo(q('.icol'),{scale:1.6},{scale:1.1,duration:1.1,ease:'power3.out'},'<')
    .from(q('.ivilla'),{y:30,opacity:0,duration:.45,ease:'power3.out'},'-=1.05')
    .set(q('.is5'),{visibility:'visible'},'-=.3')
    .set(q('.is4'),{autoAlpha:0});
  const wm=q('.iwm');wm.innerHTML=[...'SEVENMEN'].map(ch=>`<span>${ch}</span>`).join('')+'<i class="isq ph"></i>';
  it.from(qa('.iwm span'),{yPercent:100,opacity:0,duration:.45,stagger:.03,ease:'power4.out'}).addLabel('letters','<')
    .set(dot,{x:()=>R(q('.is5 .isq')).x,y:()=>-R(q('.is5 .isq')).h*3,width:()=>R(q('.is5 .isq')).w,height:()=>R(q('.is5 .isq')).h,rotation:0,scale:1,transformOrigin:'50% 100%'},'-=.45')
    .to(dot,{y:()=>R(q('.is5 .isq')).y,duration:.7,ease:'bounce.out'},'<').addLabel('drop','<')
    .to(ld,{yPercent:-100,duration:.75,ease:'power4.inOut'},'+=.2').addLabel('out','<');
  /* the score: one cue per move */
  [...ty.querySelectorAll('span')].forEach((_,i)=>cue('ty+='+(i*.028),()=>snd.type()));
  sms.forEach((_,i)=>cue('lt+='+(i*.04),()=>snd.tick()));
  cue('brand',()=>snd.brand());cue('pop',()=>snd.pop());cue('whirl',()=>snd.whirl());
  cue('gather',()=>snd.gather(.55));cue('pulse',()=>snd.pulse());cue('burst',()=>snd.burst());cue('count',()=>snd.count());
  cue('wipe',()=>snd.wipe(.42));cue('hit',()=>snd.hit());cue('letters',()=>snd.letters());
  [.364,.727,.909,.955].forEach((f,k)=>cue('drop+='+(.7*f).toFixed(3),()=>snd.impact(k)));cue('out',()=>snd.out(mus));
  cues.forEach(([at,f])=>it.call(()=>{if(snd)try{f()}catch(_){}},null,at));
  const skip=q('.iskip');
  const go=()=>{if(!playing)return;const end=it.duration()-.8;if(tl.time()<end){if(snd){snd.stop();snd=null}tl.seek(end);const p=R(q('.is5 .isq'));gsap.set(dot,{x:p.x,y:p.y,width:p.w,height:p.h,scale:1,rotation:0,opacity:1})}};
  skip.addEventListener('click',go);
  addEventListener('keydown',function k(e){if(e.key==='Escape'&&playing){go();removeEventListener('keydown',k)}});
  /* ask first: one tap unlocks sound in every browser, then the intro and its score start together */
  tl.pause();ld.classList.add('ask');
  /* the entrance: the square already beats at the end of the line; pressing play sends it off and the intro begins */
  const ent=q('.ienter');
  const start=(e,withSound)=>{e.stopPropagation();if(playing||ent.dataset.go)return;ent.dataset.go='1';
    if(withSound){try{snd=smSfx();if(snd&&snd.ac.resume)snd.ac.resume();snd&&snd.arm()}catch(_){snd=null}
      if(aud.paused)try{aud.muted=true;const p=aud.play();mus=true;if(p&&p.catch)p.catch(()=>{mus=false;aud.muted=false})}catch(_){aud.muted=false}}
    const sq=q('.ibeat');sq.style.animation='none';
    gsap.timeline({onComplete:()=>{ld.classList.remove('ask');playing=true;tl.play()}})
      .to(sq,{scaleX:1.4,scaleY:.6,duration:.1,ease:'power2.out'})
      .to(sq,{y:-innerHeight*.6,rotation:360,scaleX:.8,scaleY:1.25,duration:.45,ease:'power3.in'})
      .to(q('.iet'),{yPercent:-12,autoAlpha:0,duration:.3,ease:'power2.in'},.15)};
  q('.ion').addEventListener('click',e=>start(e,true));
  requestAnimationFrame(()=>q('.ion').focus({preventScroll:true,focusVisible:false}));
  return it};
const ld=$('#ld');
if(!HAS||RM){if(ld)ld.remove()}
else{
  gsap.registerPlugin(ScrollTrigger);
  const tl=gsap.timeline();
  if(ld)tl.add(smIntro(ld,tl))
    .from('#wm span',{yPercent:100,opacity:0,duration:1,stagger:.05,ease:'power4.out'},'-=.45')
    .fromTo('.hrow>*',{y:24,opacity:0},{y:0,opacity:1,duration:.8,stagger:.08,ease:'power3.out',clearProps:'transform,opacity'},'-=.7')
    .from('#hl img',{scale:1.2,duration:1.8,ease:'power3.out'},'-=.9')
    .from('.gc',{y:40,opacity:0,duration:1,stagger:.12,ease:'power3.out'},'-=1.2');

  /* hero print opens to full bleed and the photo drifts */
  const gp=()=>Math.max(innerWidth*.04,16);
  const hfx=$('#hframe');
  if(hfx)gsap.fromTo('#hframe',{clipPath:()=>`inset(0px ${gp()}px 0px ${gp()}px round 22px)`},{clipPath:'inset(0px 0px 0px 0px round 0px)',ease:'none',immediateRender:false,invalidateOnRefresh:true,scrollTrigger:{trigger:'#hframe',start:'top 70%',end:'top 5%',scrub:true}});
  /* glass panes slide past the photo at their own speeds; the wordmark letters lift apart */
  $$('#hframe .gc').forEach(g=>gsap.to(g,{y:-(+g.dataset.d)*4,ease:'none',scrollTrigger:{trigger:'#hframe',start:'top 60%',end:'bottom top',scrub:true}}));
  gsap.to('#sp',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.3}});
  if(hfx)gsap.to('#hl img',{yPercent:6,ease:'none',scrollTrigger:{trigger:'#hframe',start:'top bottom',end:'bottom top',scrub:true}});

  /* statement lights up word by word as you read */
  document.documentElement.classList.add('anim');
  const lit=p=>{const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n))};
  const stt=stmt?ScrollTrigger.create({trigger:stmt,start:'top 85%',end:'bottom 45%',scrub:true,onUpdate:st=>lit(st.progress)}):{progress:0};
  window.__smLit=()=>lit(stt.progress);
    /* (figures shown as text: no count-up) */
  /* gentle parallax inside framed photos */
  $$('[data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
  /* service cards stack: each one sinks back as the next slides over it */
  const scs=$$('.sc .sci');scs.forEach((c,i)=>{if(i===scs.length-1)return;const st={trigger:scs[i+1].parentNode,start:'top bottom',end:'top 30%',scrub:true};gsap.to(c,{scale:.92,ease:'none',scrollTrigger:st});gsap.to(c.querySelector('.shd'),{opacity:.22,ease:'none',scrollTrigger:{...st}})});
  /* photos open from a slit, like a shutter */
  $$('.side .ph,.abt .ph,.vis .ph,.bkp,.abt .duo div').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)return;const im=el.querySelector('img');gsap.fromTo(el,{clipPath:'inset(18% 10% 18% 10% round 40px)'},{clipPath:'inset(0% 0% 0% 0% round 22px)',duration:1.4,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});if(im&&!im.hasAttribute('data-par'))gsap.from(im,{scale:1.3,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})});
  /* headlines come into focus */
  $$('.h2,.endt h2,.fd blockquote').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)return;gsap.from(el,{y:50,opacity:0,filter:'blur(14px)',duration:1.3,ease:'power3.out',clearProps:'filter',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
  /* the inside reel: pinned and moved sideways on laptops, with a giant word drifting the other way */
  const mm=gsap.matchMedia();
  mm.add('(min-width:901px) and (pointer:fine)',()=>{const hz=$('#hz'),tr=$('#wall');if(!hz)return;document.documentElement.classList.add('pinned');
    const dist=()=>Math.max(0,tr.scrollWidth-hz.clientWidth);
    const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#inside',start:'top top+=10',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});
    gsap.fromTo('#hzbg',{x:0},{x:()=>-innerWidth*.5,ease:'none',scrollTrigger:{trigger:'#inside',start:'top bottom',end:()=>'+='+(dist()+innerHeight*2),scrub:true,invalidateOnRefresh:true}});
    $$('img',tr).forEach(im=>gsap.fromTo(im,{xPercent:-5},{xPercent:5,ease:'none',scrollTrigger:{trigger:im.parentNode,containerAnimation:tw,start:'left right',end:'right left',scrub:true}}));
    return()=>document.documentElement.classList.remove('pinned')});
  /* section transitions: the page ground changes colour as each section takes over */
  document.documentElement.classList.add('secbg');
  $$('main>section').forEach(sec=>{const c=sec.dataset.bg||'var(--bg)';ScrollTrigger.create({trigger:sec,start:'top 55%',end:'bottom 55%',onToggle:st=>{if(st.isActive)document.body.style.backgroundColor=c}})});
  /* the finale sheet rises with rounded shoulders that square off */
  {const g=()=>Math.max(innerWidth*.04,16);gsap.fromTo('#fin',{clipPath:()=>`inset(0px ${g()}px 0px ${g()}px round 64px 64px 0px 0px)`},{clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',ease:'none',immediateRender:false,invalidateOnRefresh:true,scrollTrigger:{trigger:'#fin',start:'top bottom',end:'top 25%',scrub:true}})}
  /* nav dot follows the section you're in */
  /* top-bar quote button waits until the hero one has scrolled away */
  {const bar=$('#hd .bar'),hq=$('.hrow .btn');if(bar&&hq&&'IntersectionObserver' in window){new IntersectionObserver(([e])=>bar.classList.toggle('noq',e.isIntersecting||e.boundingClientRect.top>0),{threshold:0}).observe(hq)}else if(bar)bar.classList.remove('noq')}
  $$('.nav a').forEach(a=>{const h=a.getAttribute('href')||'';const sec=h[0]==='#'?$(h):null;if(sec)ScrollTrigger.create({trigger:sec,start:'top 50%',end:'bottom 50%',onToggle:st=>a.classList.toggle('cur-on',st.isActive)})});
  /* answers glide open and closed */
  $$('details').forEach(d=>{const sm=d.querySelector('summary'),pp=d.querySelector('p');sm.addEventListener('click',e=>{e.preventDefault();if(!d.open){d.open=true;gsap.fromTo(pp,{height:0,opacity:0},{height:'auto',opacity:1,duration:.3,ease:'power3.out',clearProps:'height,opacity',onComplete:()=>ScrollTrigger.refresh()})}else gsap.to(pp,{height:0,opacity:0,duration:.22,ease:'power3.out',onComplete:()=>{d.open=false;gsap.set(pp,{clearProps:'height,opacity'});ScrollTrigger.refresh()}})})});
  /* the giant footer wordmark slides in */
  gsap.from('#big',{yPercent:40,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});
}
/* ---------- curtain between pages ----------
   Leaving: the curtain rises over this page and names the page you're going to.
   Arriving: the new page starts under the curtain (a flag in sessionStorage), then it lifts.
   Same-page anchors, outside links, new tabs, back/forward and reduced motion get no curtain. */
const PT_OK=HAS&&!RM&&!!pt;
const ptLabel=(a,u)=>{
  if(a.closest('.lng'))return a.getAttribute('title')||a.textContent.trim();
  const n=[...document.querySelectorAll('#hd .nav a')].find(x=>{try{return new URL(x.href).pathname===u.pathname}catch(_){return false}});
  return n?n.textContent.trim():'SEVENMEN'};
const ptLink=e=>{
  if(!PT_OK||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return null;
  const a=e.target.closest('a[href]');if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download')||a.hasAttribute('data-go'))return null;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return null;
  if(u.pathname===location.pathname&&u.search===location.search)return null;
  return {a,u,label:ptLabel(a,u)}};
const ptCover=(label,then)=>{if(busy)return;busy=true;
  try{sessionStorage.setItem('sm-pt',label);sessionStorage.setItem('sm-intro','1')}catch(_){}
  ptl.innerHTML=[...label].map(c=>`<span>${c===' '?'&nbsp;':esc(c)}</span>`).join('');
  lq.show(0);
  gsap.timeline({onComplete:then})
    .to(lq.o,{p:1,duration:.55,ease:'power4.inOut'})
    .from('#ptl span',{yPercent:-110,duration:.45,stagger:.02,ease:'power3.out'},'-=.2')
    .to({},{duration:.15})};
if(PT_OK){
  let inLabel=null;try{inLabel=sessionStorage.getItem('sm-pt');sessionStorage.removeItem('sm-pt')}catch(_){}
  if(inLabel!==null&&document.documentElement.classList.contains('ptin')){busy=true;
    ptl.innerHTML=[...inLabel].map(c=>`<span>${c===' '?'&nbsp;':esc(c)}</span>`).join('');
    lq.show(1);document.documentElement.classList.remove('ptin');
    const lift=()=>gsap.timeline({onComplete:()=>{busy=false;lq.hide()}})
      .to('#ptl span',{yPercent:110,duration:.4,stagger:.02,ease:'power3.inOut'},'+=.15')
      .to(lq.o,{p:2,duration:.7,ease:'power4.inOut'},'-=.2')
      .to({},{duration:.5});
    Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,400))]).then(lift)}
  /* coming back with the browser's back button from a page kept in memory: no curtain left on screen */
  addEventListener('pageshow',e=>{if(e.persisted){busy=false;lq.hide();try{sessionStorage.removeItem('sm-pt')}catch(_){}}});
}
document.documentElement.classList.remove('ptin');
window.__smPT={ok:PT_OK,link:ptLink,cover:ptCover,hide:()=>{if(PT_OK){busy=false;lq.hide()}}};
}

/* ---------- music between pages ---------- */
{
  const SP=window.__smPT||{ok:false,link:()=>null,cover:(l,t)=>t(),hide:()=>{}};const ptLink=SP.link,ptCover=SP.cover;
  let inFrame=false;try{inFrame=parent!==window&&!!parent.SM_SHELL}catch(_){}
  if(inFrame){
    /* inside the frame: outside links leave the frame; keep the address bar and title in step */
    document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target)return;const u=new URL(a.href,location.href);if(u.origin!==location.origin){a.target='_top';return}
      const L=ptLink(e);if(L){e.preventDefault();if(typeof setMenu==='function')try{setMenu(false)}catch(_){}ptCover(L.label,()=>location.assign(L.u.href))}});
    try{parent.SM_SHELL.sync(location.href,document.title)}catch(_){}
  }else{
    const html=document.documentElement;let fr=null;
    window.SM_SHELL={sync(href,title){try{history.replaceState({sm:1},'',href)}catch(_){}document.title=title}};
    const open=href=>{
      if(!fr){if(!document.querySelector('base')){const bs=document.createElement('base');bs.href=location.href;document.head.prepend(bs)}
        fr=document.createElement('iframe');fr.id='smf';fr.title=document.title;document.body.appendChild(fr);
        fr.addEventListener('load',()=>{SP.hide();if(!html.classList.contains('shelled')){html.classList.add('shelled');if(window.gsap)gsap.ticker.sleep();if(typeof lenis!=='undefined'&&lenis&&typeof lenis.stop==='function')lenis.stop()}});
        try{history.pushState({sm:1},'',href)}catch(_){}}
      fr.src=href};
    document.addEventListener('click',e=>{
      if(aud.paused||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const a=e.target.closest('a[href]');if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
      const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return;
      if(u.pathname===location.pathname&&u.search===location.search&&u.hash)return;
      const L=ptLink(e);e.preventDefault();if(typeof setMenu==='function')try{setMenu(false)}catch(_){}if(L)ptCover(L.label,()=>open(u.href));else open(u.href)});
    /* music off: a page link gets the curtain, then the browser goes to the page */
    document.addEventListener('click',e=>{const L=ptLink(e);if(!L)return;e.preventDefault();if(typeof setMenu==='function')try{setMenu(false)}catch(_){}ptCover(L.label,()=>location.assign(L.u.href))});
    addEventListener('popstate',e=>{if(fr&&!(e.state&&e.state.sm))location.reload()});
  }
}

/* Font tester: preview other heading and text fonts, saved in this browser only */
(()=>{
  const H=['Archivo','Inter Tight','Space Grotesk','Syne','Unbounded','Bricolage Grotesque','Sora','Playfair Display','Fraunces','DM Serif Display','Instrument Serif','Cormorant Garamond'];
  const B=['Archivo','Inter','DM Sans','Manrope','Work Sans','Instrument Sans','Figtree','Plus Jakarta Sans'];
  const ONE=['DM Serif Display','Instrument Serif'];
  const HS='h1,h2,h3,.h2,.wide,.logo,#menu a.m,.wm,.stmt,.side h3,.sct h3,.pkg b,.hzbg,.fd blockquote,.mq span,legend,.done h3,.endt h2,.big,.pt p,.phd h1,.cards3 h3,#ld p,#ld.intro .is2 li,#ld.intro .icount,#ld.intro .ivilla,#ld.intro .iwm,#ld.intro .ion';
  const BS='body,button:not(.fpo),input,textarea,select,.in,.stp input';
  let st={h:'Archivo',b:'Archivo'};
  try{const v=JSON.parse(localStorage.getItem('sm-fonts')||'null');if(v&&H.includes(v.h)&&B.includes(v.b))st=v}catch(_){}
  const loaded=new Set(['Archivo']);
  const load=fs=>{const need=fs.filter(f=>!loaded.has(f));if(!need.length)return;need.forEach(f=>loaded.add(f));
    const l=document.createElement('link');l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?'+need.map(f=>'family='+f.replace(/ /g,'+')+(ONE.includes(f)?'':':wght@400;500;600;700')).join('&')+'&display=swap';
    document.head.appendChild(l)};
  const css=document.createElement('style');css.id='fontx';document.head.appendChild(css);
  const q=f=>`'${f}',Archivo,system-ui,sans-serif`;
  const apply=()=>{load([st.h,st.b]);
    css.textContent=(st.b!=='Archivo'?`${BS}{font-family:${q(st.b)}!important}`:'')+(st.h!=='Archivo'?`${HS}{font-family:${q(st.h)}!important;font-variation-settings:normal!important}`:'');
    document.querySelectorAll('#fpp .fpo').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.k]===b.dataset.f));
    const n=document.getElementById('fpn');if(n)n.textContent='Headings: '+st.h+' · Text: '+st.b;
    try{localStorage.setItem('sm-fonts',JSON.stringify(st))}catch(_){}};
  const wrap=document.createElement('div');wrap.className='cp fp';wrap.id='fp';
  const opts=(k,list)=>list.map(f=>`<button type="button" class="fpo" data-k="${k}" data-f="${f}" style="font-family:${q(f)}">${f}</button>`).join('');
  wrap.innerHTML=`<div aria-label="Font picker" class="cpp" hidden id="fpp" role="dialog">
<div><h3>Try a font</h3><p>Preview the site in other fonts. Only you see it, on this browser.</p></div>
<div><p style="margin-bottom:8px">Headings</p><div class="fpg">${opts('h',H)}</div></div>
<div><p style="margin-bottom:8px">Text</p><div class="fpg">${opts('b',B)}</div></div>
<div class="cprow"><button id="fpr" type="button">Reset to Archivo</button></div>
<p aria-live="polite" class="cpn" id="fpn"></p></div>
<button aria-controls="fpp" aria-expanded="false" aria-label="Try a font" class="cpb fpb" type="button">Aa</button>`;
  document.body.appendChild(wrap);
  const pan=wrap.querySelector('#fpp'),btn=wrap.querySelector('.fpb');
  const open=o=>{pan.hidden=!o;btn.setAttribute('aria-expanded',o);if(o)load(H.concat(B))};
  btn.addEventListener('click',e=>{e.stopPropagation();open(pan.hidden)});
  pan.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('.fpo');if(b){st[b.dataset.k]=b.dataset.f;apply()}});
  wrap.querySelector('#fpr').addEventListener('click',()=>{st={h:'Archivo',b:'Archivo'};apply()});
  document.addEventListener('click',()=>open(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  apply();
})();
