const C=LOJA,L=TX[C.l],$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>(x=cl(x),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;
const I=C.it,foto=k=>(self.UR||{})["p"+k]||`${BASE}p/${k}.webp`,src=x=>x.c?(self.UR||{})["c"+x.c]||`${BASE}c/${x.c}.webp`:foto(x.p),BAN=C.ban;
document.documentElement.lang=C.loc;document.title=C.n;
const vars=o=>{for(const k in o)document.documentElement.style.setProperty('--'+k,o[k])};
const letra=f=>vars({fd:f[0],dw:f[1],ds:f[2],dl:f[3],dt:f[4],fk:({anybody:.82,syne:.86,unbounded:.72,'dela-gothic-one':.76,'rammetto-one':.76,'league-gothic':1.32,anton:1.12,'big-shoulders':1.2,'cormorant-upright':1.18,chonburi:.9,'bagel-fat-one':1.02,italiana:1.05,sora:.86,shrikhand:.98})[f[0]]||(f[0]==='archivo'?(f[1]>890?.8:.88):1)});
function sheet(msg){let d=$('.sheet');if(!d){d=document.createElement('dialog');d.className='sheet';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('button'))d.close()}}d.innerHTML=`<header><b>${esc(C.n)}</b><button aria-label="×">×</button></header><p class="bal"></p><p class="no">${L.ok}</p>`;$('.bal',d).textContent=msg;d.showModal()}

function cabe(r=document){$$('h1,h2,h3,.tk b,.par b,.gal b',r).forEach(e=>{if(!e.clientWidth||e.closest('.nome,.wd,.gig'))return;e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize),n=0;while(e.scrollWidth>e.clientWidth+1&&n++<14){f*=.93;e.style.fontSize=f+'px'}})}
const quebra=n=>{const w=n.split(' ');if(w.length<2||n.length<10)return[n];let b=1,d=99;w.forEach((_,i)=>{const x=Math.abs(w.slice(0,i+1).join(' ').length-n.length/2);if(i<w.length-1&&x<d){d=x;b=i+1}});return[w.slice(0,b).join(' '),w.slice(b).join(' ')]};

