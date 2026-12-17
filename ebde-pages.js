window.EBDEPages={home:function(root){
const projects=[[33,13,'Identity',"WITE","Visual identity",'#d4d8c6','<rect x="52" y="65" width="196" height="270" fill="#eff0e7" transform="rotate(-8 150 200)"/><circle cx="150" cy="170" r="52" fill="#223f2a"/><path d="M100 170h100M150 120v100" stroke="#eff0e7" stroke-width="8"/><text x="150" y="275" font-size="32" font-weight="bold" text-anchor="middle" fill="#223f2a">FORM</text>'],[49,12,'Art direction',"Rolandas Mackevičius","Personal brand and art direction",'#dc5927','<circle cx="230" cy="180" r="130" fill="#efb741"/><path d="M0 300L250 0H330L70 400H0Z" fill="#222"/><text x="20" y="165" fill="#fff" font-size="78" font-weight="bold">OFF</text><text x="20" y="240" fill="#fff" font-size="78" font-weight="bold">BEAT.</text>'],[65,23,'Packaging',"HIDE — Tropic Affair","Packaging design",'#d5cdc1','<g transform="rotate(-12 90 200)"><rect x="42" y="95" width="100" height="205" rx="12" fill="#b5c82e"/><text x="92" y="210" font-size="38" text-anchor="middle" font-weight="bold">FIZZ</text></g><g transform="rotate(12 205 205)"><rect x="155" y="105" width="100" height="205" rx="12" fill="#b13d58"/><text x="205" y="220" font-size="38" text-anchor="middle" fill="#f3d9bd">FIZZ</text></g>'],[71,48,'Lettering',"One More Time","Original hand lettering",'#1b1b1b','<g transform="rotate(-12 150 200)" fill="#eee" font-weight="bold" font-style="italic" text-anchor="middle"><text x="150" y="180" font-size="72">Stay</text><text x="150" y="250" font-size="76">Loose.</text></g>'],[57,64,'Digital',"ELTA","Website design",'#aebcd4','<g transform="rotate(-12 150 200)"><rect x="76" y="55" width="148" height="290" rx="18" fill="#222"/><rect x="83" y="62" width="134" height="276" rx="13" fill="#f7f7f3"/><text x="96" y="110" font-size="19">Space for</text><text x="96" y="132" font-size="19">better ideas.</text><circle cx="150" cy="220" r="44" fill="#557f77"/></g>'],[40,66,'Identity',"WITE","Visual identity",'#e4dfd4','<g transform="rotate(-9 150 200)"><rect x="36" y="55" width="228" height="290" fill="#eeeae0"/><text x="48" y="140" font-size="52" font-weight="bold">NORTH</text><path d="M48 160H252M48 170H252" stroke="#222" stroke-width="2"/><circle cx="220" cy="300" r="24" fill="#e45e32"/></g>'],[24,57,'Motion',"Red Bull Zero","Campaign motion — still frame",'#302b50','<defs><radialGradient id="g"><stop stop-color="#f8d7d1"/><stop offset=".6" stop-color="#a497d5"/><stop offset="1" stop-color="#2a254d"/></radialGradient></defs><ellipse cx="150" cy="200" rx="135" ry="95" fill="url(#g)" transform="rotate(-25 150 200)"/><ellipse cx="150" cy="200" rx="65" ry="150" fill="none" stroke="#e6c6df" stroke-width="18" transform="rotate(45 150 200)"/>'],[18,31,'Packaging',"HIDE — Tropic Affair","Packaging design",'#d9d3c7','<g transform="rotate(8 150 200)"><rect x="90" y="100" width="120" height="215" rx="5" fill="#244943"/><rect x="117" y="60" width="66" height="45" rx="4" fill="#202020"/><rect x="102" y="166" width="96" height="110" fill="#e4e0ce"/><text x="150" y="210" font-size="26" text-anchor="middle" fill="#244943" font-weight="bold">SLOW</text></g>']];const $=id=>root.querySelector('#'+id);const layout=[[40,27],[60,27],[70,50],[60,73],[40,73],[30,50]];let projectTimer,leaveTimer,activeProject=null;function showProject(c,n,d){clearTimeout(leaveTimer);clearTimeout(projectTimer);const label=$('label');const apply=()=>{$('cat').textContent=c;$('name').textContent=n;$('desc').textContent=d;activeProject=n;label.classList.add('visible');label.classList.remove('switching')};if(label.classList.contains('visible')&&activeProject!==n){label.classList.add('switching');projectTimer=setTimeout(apply,260)}else{apply()}}function hideProject(){clearTimeout(projectTimer);leaveTimer=setTimeout(()=>{$('label').classList.remove('visible','switching');activeProject=null},100)}const tiles=[0,1,2,4,6,3].map(j=>projects[j]).map(([x,y,c,n,d,b,art],i)=>{let t=document.createElement('button');t.className='tile';t.dataset.category=c;const [w,r,a]=[7.5,'3/4',0];t.style.setProperty('--w',w+'vw');t.style.setProperty('--mw',w*1.5+'vw');t.style.setProperty('--ratio',r);t.style.setProperty('--angle',a+'deg');t.style.left=layout[i][0]+'%';t.style.top=layout[i][1]+'%';let img=new Image();img.alt=n;img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" font-family="Arial"><rect width="300" height="400" fill="'+b+'"/>'+art+'</svg>');const fallback=img.src;const assets={"Identity":"wite","Art direction":"rolandas","Packaging":"hide","Digital":"elta","Motion":"redbull","Lettering":"one-more-time"};img.onerror=()=>{img.onerror=null;img.src=fallback};img.src=assets[c]+'.webp';const crop=document.createElement('span');crop.className='crop';crop.append(img);t.append(crop);t.style.setProperty('--art','url("'+img.src.replace(/"/g,'%22')+'")');$('works').append(t);let show=()=>showProject(c,n,d);let hide=()=>hideProject();t.onmouseenter=t.onfocus=show;t.onmouseleave=t.onblur=hide;t.onclick=()=>openDetail('<p>'+c+'</p><h1>'+n+'</h1><p>'+d+'</p><img src="'+img.src+'">');return t});let previousFocus;function openDetail(){previousFocus=document.activeElement;$('detail').innerHTML='<h1 id="modal-title">Work in progress.</h1><p>The new website is taking shape.<br>In the meantime, if you have a project in mind or would like to collaborate, I’d love to hear from you.</p><a class="link modal-email" href="mailto:hello@ebde.studio">hello@ebde.studio</a>';$('overlay').hidden=false;root.querySelector('main').inert=true;$('close').focus()}function closeDetail(){if($('overlay').hidden)return;$('overlay').hidden=true;root.querySelector('main').inert=false;previousFocus?.focus()}$('close').onclick=closeDetail;$('overlay').onclick=e=>{if(e.target===$('overlay'))closeDetail()};document.addEventListener('keydown',e=>{if(root.isConnected&&e.key==='Escape')closeDetail()});root.querySelector('main').onpointermove=e=>tiles.forEach((t,i)=>{let a=(14+i%4*9)*innerWidth/1600;t.style.setProperty('--dx',((e.clientX/innerWidth-.5)*a)+'px');t.style.setProperty('--dy',((e.clientY/innerHeight-.5)*a)+'px')});root.querySelector('main').onpointerleave=()=>tiles.forEach(t=>{t.style.removeProperty('--dx');t.style.removeProperty('--dy')});root.querySelectorAll('.category').forEach(b=>{const c=b.dataset.category;const filter=()=>{$('works').classList.add('filtering');tiles.forEach(t=>t.classList.toggle('matched',t.dataset.category===c))};const reset=()=>{$('works').classList.remove('filtering');tiles.forEach(t=>t.classList.remove('matched'))};b.onmouseenter=b.onfocus=filter;b.onmouseleave=b.onblur=reset;b.onclick=()=>{reset();openDetail('<h1>'+c+'</h1><div style="display:flex;flex-wrap:wrap;gap:24px">'+tiles.filter(t=>t.dataset.category===c).map(t=>'<div><img src="'+t.querySelector('img').src+'" alt="'+t.querySelector('img').alt+'"><p>'+t.querySelector('img').alt+'</p></div>').join('')+'</div>')}});const mobileQuery=matchMedia('(max-width:700px)');const touchQuery=matchMedia('(pointer:coarse)');let selectedTile=null;function syncMobileCenter(){if(!root.isConnected)return;if(mobileQuery.matches){const w=$('works');const y=w.offsetTop+w.offsetHeight/2;$('intro').style.top=y+'px';$('label').style.top=y+'px'}else{$('intro').style.removeProperty('top');$('label').style.removeProperty('top')}}function resetTouch(){selectedTile=null;$('works').classList.remove('touch-filter');tiles.forEach(t=>t.classList.remove('touch-active'));hideProject()}tiles.forEach(t=>{const click=t.onclick;const enter=t.onmouseenter;const leave=t.onmouseleave;t.onmouseenter=e=>{if(!touchQuery.matches)enter(e)};t.onmouseleave=e=>{if(!touchQuery.matches)leave(e)};t.onclick=e=>{if(mobileQuery.matches){click(e);return}if(!touchQuery.matches){click(e);return}if(selectedTile===t){resetTouch();click(e);return}selectedTile=t;tiles.forEach(x=>x.classList.toggle('touch-active',x===t));$('works').classList.add('touch-filter');enter(e)}});root.querySelector('main').addEventListener('click',e=>{if(touchQuery.matches&&selectedTile&&!e.target.closest('.tile'))resetTouch()});window.addEventListener('resize',syncMobileCenter);new ResizeObserver(syncMobileCenter).observe($('works'));syncMobileCenter();root.querySelectorAll('.category').forEach(b=>b.addEventListener('pointerenter',()=>{if(mobileQuery.matches){const t=tiles.find(t=>t.dataset.category===b.dataset.category);if(t)$('works').scrollTo({left:t.offsetLeft-($('works').clientWidth-t.offsetWidth)/2,behavior:'smooth'})}}));$('mobile-category').onchange=e=>{resetTouch();const t=tiles.find(t=>t.dataset.category===e.target.value);if(t)$('works').scrollTo({left:t.offsetLeft-$('works').offsetLeft-20,behavior:'smooth'});else $('works').scrollTo({left:0,behavior:'smooth'})};tiles.forEach(t=>{const enter=t.onmouseenter,leave=t.onmouseleave;t.onmouseenter=e=>{if(!mobileQuery.matches)enter(e)};t.onmouseleave=e=>{if(!mobileQuery.matches)leave(e)};const focus=t.onfocus,blur=t.onblur;t.onfocus=e=>{if(!mobileQuery.matches&&focus)focus(e)};t.onblur=e=>{if(!mobileQuery.matches&&blur)blur(e)}});[2,4,1,0,3,5].map(i=>tiles[i]).forEach(t=>{const b=document.createElement('button');b.className='mobile-project';const img=t.querySelector('img').cloneNode();img.onerror=()=>{img.onerror=null;img.src=t.querySelector('img').src};const caption=document.createElement('span');caption.textContent=t.dataset.category;b.append(img,caption);b.onclick=()=>openDetail();$('mobile-rail').append(b)});function fitVisibleMobile(){if(!root.isConnected)return;if(mobileQuery.matches){document.documentElement.style.setProperty('--mobile-visible-height',Math.floor(window.visualViewport?.height||window.innerHeight)+'px')}else document.documentElement.style.removeProperty('--mobile-visible-height')}window.visualViewport?.addEventListener('resize',fitVisibleMobile);window.addEventListener('resize',fitVisibleMobile);fitVisibleMobile();root._discipline=()=>openDetail();root._index=()=>openDetail();root._deactivate=()=>{if(!$('overlay').hidden)closeDetail();resetTouch()};
root._activate=()=>{syncMobileCenter();fitVisibleMobile()};
},about:function(root){

const blocks=[...root.querySelectorAll('.copy')];
const originals=blocks.map(p=>p.textContent.trim());
const ctx=document.createElement('canvas').getContext('2d');
const mobileFlow=matchMedia('(max-width:700px)');
const headElement=root.querySelector('#head');
function layout(){if(!root.isConnected)return;
 blocks.forEach((p,i)=>{
  const cs=getComputedStyle(p);ctx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
  const lines=[];let line='';
  for(const word of originals[i].split(/\s+/)){
   const next=line?line+' '+word:word;
   if(line&&ctx.measureText(next).width>p.clientWidth*.96){lines.push(line);line=word}else line=next;
  }
  if(line)lines.push(line);
  p.replaceChildren(...lines.map(t=>{const s=document.createElement('span');s.className='line';s.textContent=t;return s}));
 });
 update();
}
function update(){if(!root.isConnected)return;
 const head=headElement.getBoundingClientRect();
 const cx=head.left+head.width*.5,cy=head.top+head.height*.5;
 const rx=head.width*.40,ry=head.height*.38;
 const mobile=mobileFlow.matches;
 for(const p of blocks){
  const left=p.classList.contains('left'),pr=p.getBoundingClientRect();
  for(const line of p.children){
   const b=line.getBoundingClientRect(),y=b.top+b.height/2;
   const d=(y-cy)/ry; if(p.classList.contains('scatter-copy')){const i=Array.prototype.indexOf.call(p.children,line);const dir=i%2===0?-1:1;const w=ctx.measureText(line.textContent).width;const e=Math.abs(d)<1.15?(rx+18+w/2)*Math.sqrt(Math.max(0,1-(d/1.15)**2)):0;const limit=Math.max(0,(innerWidth-w)/2-12);line.style.width='100%';line.style.marginLeft='0';line.style.whiteSpace='nowrap';line.style.transform='translateX('+dir*Math.min(e,limit)+'px)';continue;}
   const edge=Math.abs(d)<1.15?(rx+22)*Math.sqrt(Math.max(0,1-(d/1.15)**2)):0;
   if(mobile){
    const available=left?cx-edge-pr.left:pr.right-(cx+edge);
    const w=Math.min(p.clientWidth,Math.max(1,available));
    line.style.width=w+'px';line.style.marginLeft=left?'0':'auto';
    line.style.whiteSpace='normal';line.style.transform='none';
   }else{
    // Shift each line outwards along the avatar's silhouette; its height and wrap stay fixed.
    const gap=left?cx-pr.right:pr.left-cx;
    const clearance=left?pr.left-30:innerWidth-pr.right-30;
    const shift=Math.max(0,Math.min(edge-gap,clearance));
    line.style.width='100%';line.style.marginLeft='0';line.style.whiteSpace='nowrap';
    line.style.transform='translateX('+(left?-shift:shift)+'px)';
   }
  }
 }
}
let pending=false;
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{update();pending=false})}},{passive:true});
addEventListener('resize',layout);
document.fonts.ready.then(layout);

(()=>{
 const section=root.querySelector('.discipline-section'),thumb=section.querySelector('.discipline-thumb'),rows=[...section.querySelectorAll('button')];
 const mobile=matchMedia('(max-width:700px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active=null,hovered=null,focusRow=null,previous=null,animation=null,frame=0;
 const images=rows.map(row=>{const img=new Image();img.src=row.dataset.image;return img});
 function clearPrevious(){if(previous){previous.remove();previous=null}}
 function cancel(){if(animation){animation.cancel();animation=null}clearPrevious()}
 function show(row,instant=false){
  if(!root.isConnected)return;
  if(active===row&&!instant)return;
  const hadActive=!!active&&!thumb.hidden;
  cancel();active=row;
  rows.forEach(r=>r.setAttribute('aria-pressed',String(r===row)));
  document.body.classList.toggle('discipline-active',!!row);
  if(instant||reduced.matches){thumb.hidden=!row;if(row){thumb.src=row.dataset.image;thumb.alt=row.textContent}return}
  if(!row){
   if(thumb.hidden)return;
   const exit=thumb.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:380,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
   animation=exit;exit.finished.then(()=>{if(animation===exit&&!active){thumb.hidden=true;animation=null;exit.cancel()}}).catch(()=>{});
   return;
  }
  // Keep the outgoing artwork underneath the incoming masked artwork.
  if(hadActive&&thumb.getAttribute('src')){
   previous=thumb.cloneNode(false);previous.classList.add('discipline-previous');previous.removeAttribute('alt');previous.setAttribute('aria-hidden','true');previous.hidden=false;thumb.before(previous);
  }
  thumb.src=row.dataset.image;thumb.alt=row.textContent;thumb.hidden=false;
  const reveal=thumb.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
  animation=reveal;reveal.finished.then(()=>{if(animation===reveal){clearPrevious();animation=null;reveal.cancel()}}).catch(()=>{});
 }
 function nearest(center){
  const first=rows[0].getBoundingClientRect(),last=rows[rows.length-1].getBoundingClientRect();
  if(first.top>center||last.bottom<center)return null;
  return rows.reduce((a,b)=>{const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();return Math.abs(ar.top+ar.height/2-center)<=Math.abs(br.top+br.height/2-center)?a:b});
 }
 function desktopUpdate(){
  if(!root.isConnected||mobile.matches)return;
  const bounds=section.getBoundingClientRect();
  if(bounds.bottom<=0||bounds.top>=innerHeight){hovered=null;focusRow=null;show(null);return}
  if(hovered&&!hovered.matches(':hover'))hovered=null;
  if(focusRow&&!focusRow.matches(':focus-visible'))focusRow=null;
  show(hovered||focusRow||nearest(innerHeight*.46));
 }
 function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!root.isConnected)return;if(mobile.matches){const row=nearest(innerHeight*.5);if(active!==row)show(row)}else desktopUpdate()})}
 rows.forEach(row=>{
  row.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;if(mobile.matches)show(row);else{hovered=row;show(row)}});
  row.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;if(mobile.matches)schedule();else{if(hovered===row)hovered=null;desktopUpdate()}});
  row.addEventListener('click',()=>{show(row)});
  row.addEventListener('focus',()=>{if(matchMedia('(hover:hover)').matches){if(mobile.matches)show(row);else if(row.matches(':focus-visible')){focusRow=row;show(row)}}});
  row.addEventListener('blur',()=>{if(mobile.matches)schedule();else{if(focusRow===row)focusRow=null;desktopUpdate()}});
 });
 new IntersectionObserver(([e])=>{if(!e.isIntersecting){hovered=null;focusRow=null;show(null)}else schedule()}).observe(section);
 window.addEventListener('scroll',()=>{if(!root.isConnected)return;schedule()},{passive:true});
 window.addEventListener('resize',()=>{if(root.isConnected)schedule()});
 document.addEventListener('click',e=>{if(!root.isConnected||section.contains(e.target))return;if(mobile.matches)schedule();else{hovered=null;focusRow=null;desktopUpdate()}});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!root.isConnected)return;if(mobile.matches)show(null);else{hovered=null;focusRow=null;show(null)}});
 root._deactivate=()=>{hovered=null;focusRow=null;show(null,true);cancel()};
 root._discipline=name=>{const row=rows.find(r=>r.textContent===name);row?.scrollIntoView({behavior:'smooth',block:'center'})};
})();
(()=>{const check=()=>{if(root.isConnected)document.body.classList.toggle('scroll-end',document.documentElement.scrollHeight-innerHeight-scrollY<32)};addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check()})();
root._activate=()=>{layout();window.dispatchEvent(new Event('scroll'))};
}};
window.EBDEIntro=function(){(()=>{const o=document.getElementById('opening'),root=document.documentElement,reel=document.getElementById('opening-reel');if(!o)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.remove('opening-active');o.remove();return}let finished=false;function drawLogo(){const paths=[...o.querySelectorAll('svg path')];const contours=[];for(const original of paths){const segments=(original.getAttribute('d')||'').match(/[Mm][^Mm]*/g)||[];for(const segment of segments){const path=original.cloneNode(false);path.removeAttribute('pathLength');path.setAttribute('d',segment);original.parentNode.insertBefore(path,original);contours.push(path)}original.remove()}contours.forEach((path,i)=>{const length=path.getTotalLength()+1;path.style.setProperty('--draw-length',String(length));path.style.setProperty('--draw-delay',Math.min(i*45,240)+'ms');path.style.strokeDasharray=length+' '+length;path.style.strokeDashoffset=String(length)});requestAnimationFrame(()=>requestAnimationFrame(()=>{if(finished)return;o.classList.add('drawing');setTimeout(begin,1540)}))}function finish(){if(finished)return;finished=true;try{sessionStorage.setItem('ebde-intro-seen','1')}catch(e){}root.classList.add('opening-handoff');root.classList.remove('opening-active');root.classList.remove('opening-spreading','opening-mobile-handoff');o.classList.add('done');setTimeout(()=>{o.remove();/* keep arrival animations disabled after intro */},400)}async function mobileOpening(){
 const avatar=document.getElementById('mobile-avatar');
 if(!avatar){finish();return}
 const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 let canvas=avatar.dataset.ready==='1'?avatar.querySelector('canvas'):null;
 for(let i=0;!canvas&&i<12&&!finished;i++){await sleep(80);canvas=avatar.dataset.ready==='1'?avatar.querySelector('canvas'):null}
 if(finished)return;
 const r=avatar.getBoundingClientRect(),fallback=avatar.querySelector('.head-fallback');
 const n=canvas?document.createElement('canvas'):new Image();
 n.className='opening-mobile-head';
 Object.assign(n.style,{position:'absolute',left:'50%',top:'50%',width:r.width+'px',height:r.height+'px',opacity:'0',objectFit:'contain',transform:'translate(-50%,-50%)',zIndex:'7'});
 if(canvas){
  n.width=canvas.width;n.height=canvas.height;reel.append(n);
  const copy=()=>{if(!n.isConnected)return;try{const ctx=n.getContext('2d');ctx.clearRect(0,0,n.width,n.height);ctx.drawImage(canvas,0,0)}catch(e){}requestAnimationFrame(copy)};copy();
 }else{n.src=fallback.src;n.style.filter=getComputedStyle(fallback).filter;reel.append(n);try{await Promise.race([n.decode(),sleep(400)])}catch(e){}}
 if(finished)return;
 const scale=Math.min(2,innerWidth*.88/r.width,innerHeight*.72/r.height);
 const ease='cubic-bezier(.22,1,.36,1)';
 o.classList.add('scatter');
 const appear=n.animate([{opacity:0,transform:'translate(-50%,-44%) scale('+scale*.92+')'},{opacity:1,transform:'translate(-50%,-50%) scale('+scale+')'}],{duration:540,easing:ease,fill:'forwards'});
 await appear.finished;await sleep(850);if(finished)return;
 root.classList.add('opening-handoff','opening-mobile-handoff');root.classList.remove('opening-active');o.style.background='transparent';
 const target=avatar.getBoundingClientRect(),rr=reel.getBoundingClientRect();
 const dx=target.left+target.width/2-(rr.left+rr.width/2),dy=target.top+target.height/2-(rr.top+rr.height/2);
 const move=n.animate([{opacity:1,transform:'translate(-50%,-50%) scale('+scale+')'},{opacity:1,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale('+target.width/r.width+')'}],{duration:780,easing:ease,fill:'forwards'});
 const reveal=(selector,delay,duration,frames)=>{const el=document.querySelector(selector);return el?.animate(frames,{delay,duration,easing:ease,fill:'both'})};
 const frames=[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}];
 const header=reveal('main>header',120,480,frames);
 const label=reveal('#intro',300,450,frames);
 const rail=reveal('#mobile-rail',390,600,[{opacity:0,clipPath:'inset(100% 0 0 0)',transform:'translateY(28px)'},{opacity:1,clipPath:'inset(0)',transform:'translateY(0)'}]);
 const footer=reveal('main>footer',580,450,frames);
 await move.finished;
 if(finished)return;
 // Switch from the intro copy back to the same persistent avatar.
 root.classList.remove('opening-mobile-handoff');n.remove();
 await Promise.allSettled([header,label,rail,footer].filter(Boolean).map(a=>a.finished));
 [header,label,rail,footer].filter(Boolean).forEach(a=>a.cancel());finish();
}async function begin(){const mobile=matchMedia('(max-width:700px)').matches;if(mobile){await mobileOpening();return;}const tiles=[...document.querySelectorAll(mobile?'#mobile-rail .mobile-project':'#works .tile')].slice(0,6);const cards=tiles.map((tile,i)=>{const source=tile.querySelector('img'),r=source.getBoundingClientRect(),n=new Image();n.src=source.currentSrc||source.src;n.style.width=r.width+'px';n.style.height=r.height+'px';n.style.borderRadius=getComputedStyle(tile.querySelector('.crop')||source).borderRadius;n.style.zIndex=i+1;reel.append(n);return {n,r}});const avatar=document.getElementById(mobile?'mobile-avatar':'desktop-avatar');let canvas=avatar?.dataset.ready==='1'?avatar.querySelector('canvas'):null;for(let i=0;!canvas&&i<25;i++){await new Promise(r=>setTimeout(r,80));canvas=avatar?.dataset.ready==='1'?avatar.querySelector('canvas'):null}if(finished)return;if(avatar){const r=avatar.getBoundingClientRect();const n=canvas?document.createElement('canvas'):new Image();n.style.cssText='position:absolute;left:50%;top:50%;opacity:0;transform:translate(-50%,-50%);z-index:7;object-fit:contain;';n.style.width=r.width+'px';n.style.height=r.height+'px';if(canvas){n.width=canvas.width;n.height=canvas.height;reel.append(n);const copy=()=>{if(!n.isConnected)return;try{const ctx=n.getContext('2d');ctx.clearRect(0,0,n.width,n.height);ctx.drawImage(canvas,0,0)}catch(e){}requestAnimationFrame(copy)};copy()}else{n.src=avatar.querySelector('.head-fallback').src;n.style.filter=getComputedStyle(avatar.querySelector('.head-fallback')).filter;reel.append(n)}const scale=Math.min(2,innerWidth*.9/r.width,innerHeight*.9/r.height);cards.unshift({n,r,head:true,scale})}o.classList.add('split');const hasHead=cards[0]?.head;const delayFor=i=>440+(hasHead&&i>0?1450+(i-1)*340:i*340);cards.forEach(({n,scale=1},i)=>{const delay=delayFor(i);n.style.zIndex=i+1;if(i>0)setTimeout(()=>{cards[i-1].n.style.visibility='hidden'},delay+180);n.animate([{opacity:0,transform:'translate(-50%,35%) scale('+(.98*scale)+')'},{opacity:1,transform:'translate(-50%,-50%) scale('+scale+')',offset:.7},{opacity:1,transform:'translate(-50%,-50%) scale('+scale+')'}],{duration:550,delay,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'})});setTimeout(()=>{o.classList.add('scatter');root.classList.add('opening-handoff');root.classList.remove('opening-active');o.style.background='transparent';root.classList.add('opening-spreading');const motions=cards.map(({n,r,head=false,scale=1},i)=>{n.style.visibility='visible';const dx=r.left+r.width/2-innerWidth/2,dy=r.top+r.height/2-innerHeight/2;const avatarCard=head;const frames=Array.from({length:61},(_,k)=>{const u=k/60;const p=1-Math.pow(1-u,3);const angle=(avatarCard?0:-.95)*(1-p);const x=p*(dx*Math.cos(angle)-dy*Math.sin(angle)),y=p*(dx*Math.sin(angle)+dy*Math.cos(angle));return {offset:u,opacity:i===cards.length-1?1:Math.min(1,u*7),transform:'translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px)) rotate('+(-6*Math.sin(Math.PI*p))+'deg) scale('+(1+(scale-1)*(1-p))+')'}});return n.animate(frames,{duration:1550,delay:0,fill:'forwards',easing:'linear'})});Promise.allSettled(motions.map(m=>m.finished)).then(finish)},delayFor(Math.max(0,cards.length-1))+570)}drawLogo();setTimeout(finish,12500)})();};
