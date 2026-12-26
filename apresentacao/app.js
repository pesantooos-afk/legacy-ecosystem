{const $=i=>document.getElementById(i),S=[...document.querySelectorAll('.s')],T=12,pdf=/[?&]pdf/.test(location.search),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let n=0,sono;
let L='pt-BR';const LG=['pt-BR','pt-PT','es','en'],NOS=[],TIT=document.title;
{const w=document.createTreeWalker($('palco'),4);while(w.nextNode()){const x=w.currentNode,t=x.data.trim();if(t)NOS.push([x,x.data,t])}}
window.NOS=NOS;const tr=t=>{const i=LG.indexOf(L)-1;return i<0?t:(IDI[t]&&IDI[t][i])||t};
function idioma(l){L=LG.includes(l)?l:'pt-BR';document.documentElement.lang=L;NOS.forEach(([x,o,t])=>{x.data=/^\d+,\d%$/.test(t)&&L==='en'?o.replace(',','.'):o.replace(t,tr(t))});document.title=L==='en'?'Legacy Ecosystem: sales presentation':L==='es'?'Legacy Ecosystem: presentación comercial':TIT;if($('lg'))$('lg').value=L;window.dispatchEvent(new Event('idioma'))}
{let l=new URLSearchParams(location.search).get('idioma');if(!l&&!pdf)try{l=localStorage.getItem('legacy-idioma')}catch{}idioma(l)}
if(pdf)document.documentElement.classList.add('pdf');
const ajusta=()=>{const d=document.documentElement,k=Math.min(d.clientWidth/1600,d.clientHeight/900);$('palco').style.transform=`scale(${k}) translate(-50%,-50%)`};
const fmt=(v,d)=>{const x=v.toFixed(d);return(L==='en'?x:x.replace('.',','))+'%'};
function conta(s){if(calmo)return;s.querySelectorAll('[data-n]').forEach(e=>{const f=+e.dataset.n,d=e.dataset.n.includes('.')?1:0,t0=performance.now()+350,id=e._c=(e._c||0)+1;const q=t=>{if(e._c!==id)return;const p=Math.min(1,Math.max(0,(t-t0)/1500));e.textContent=fmt(f*(1-(1-p)**4),d);if(p<1)requestAnimationFrame(q)};q(performance.now())})}
function vai(i,muda=true){i=Math.max(0,Math.min(S.length-1,i));if(S[i].classList.contains('on'))return;n=i;S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.inert=k!==i});conta(S[i]);
 $('pg').textContent=i<T?`${i+1} / ${T}`:{es:'Fuentes',en:'Sources'}[L]||'Fontes';$('bar').style.width=Math.min(100,(i+1)/T*100)+'%';
 if(muda)try{history.replaceState(null,'','#slide-'+(i+1))}catch{}}
const doHash=()=>{const m=/^#slide-(\d+)$/.exec(location.hash);return m?m[1]-1:0};
if(!pdf){ajusta();addEventListener('resize',ajusta);new ResizeObserver(ajusta).observe(document.documentElement);addEventListener('load',ajusta);vai(doHash(),false);addEventListener('hashchange',()=>vai(doHash(),false));
 $('ant').onclick=()=>vai(n-1);$('pro').onclick=()=>vai(n+1);
 const cheia=async()=>{try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen(),await screen.orientation?.lock?.('landscape').catch(()=>{}))}catch{$('cheia').title='Este navegador não permite tela cheia'}};$('cheia').onclick=cheia;
 addEventListener('keydown',e=>{if(e.target.matches('input,select')||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if([' ','Enter'].includes(k)&&e.target.matches('a,button'))return;if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();vai(n+1)}else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();vai(n-1)}else if(k==='Home')vai(0);else if(k==='End')vai(T-1);else if(k==='f'||k==='F')cheia()});
 let x0=null,y0;addEventListener('touchstart',e=>{x0=e.touches.length===1&&!e.target.closest('#ct')?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y0)*1.4)vai(n+(dx<0?1:-1));x0=null});
 const acorda=()=>{document.body.classList.remove('quieto');clearTimeout(sono);sono=setTimeout(()=>!$('ct').contains(document.activeElement)&&document.body.classList.add('quieto'),3200)};['pointermove','pointerdown','keydown'].forEach(v=>addEventListener(v,acorda));acorda();
}
if(!pdf)$('lg').onchange=e=>{idioma(e.target.value);try{localStorage.setItem('legacy-idioma',L)}catch{}e.target.blur()};
// Globo vivo na capa
if(!pdf&&window.NexusGlobo)NexusGlobo.carregada.then(()=>{try{NexusGlobo.mede();const t0=performance.now(),q=t=>{if(n===0&&!document.hidden){const s=Math.max(0,t-t0)/1000;NexusGlobo.desenha({cx:1240,cy:470,r:480,lon:-46+(calmo?0:Math.sin(s*.13)*13),lat:-10,noite:1,acesos:9,linhas:1,t:calmo?2:s});S[0].classList.add('vivo')}if(!calmo)requestAnimationFrame(q)};q(t0)}catch(e){console.warn(e)}});}
