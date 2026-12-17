(()=>{
'use strict';
const html=document.documentElement;
const wrapper=document.querySelector('[data-barba="wrapper"]');
if(!wrapper)return;
html.dataset.ebdeNavigationId=String(Date.now());
let root=wrapper.querySelector('[data-ebde-root]'),active=root.dataset.ebdeRoot;
const cached=new Map([[active,root]]);
const styles=new Map([[active,[...document.querySelectorAll('style[data-ebde-style]')]]]);
const header=root.querySelector('header');
const menu=header.querySelector('#mobile-menu');
const media=matchMedia('(max-width:700px)');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let host=null,avatarPromise=null,placeholder=null,busy=false;
const mask=document.createElement('div');mask.id='ebde-mask';mask.setAttribute('aria-hidden','true');document.body.append(mask);
function closeMenu(){header.classList.remove('menu-open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';header.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open))};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
header.addEventListener('click',e=>{const b=e.target.closest('.mobile-discipline');if(b){closeMenu();root._discipline?.(b.textContent);return}const index=e.target.closest('#index');if(index&&active==='home'&&!busy){e.preventDefault();closeMenu();root._index?.()}});
const clock=header.querySelector('#vilnius-clock');const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Vilnius',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});function tick(){clock.textContent=fmt.format(new Date())+' local time'}tick();setInterval(tick,1000);
function navState(){for(const a of header.querySelectorAll('nav a.link')){if((a.id==='index'&&active==='home')||(a.id==='about'&&active==='about'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
function targetAvatar(){return root.querySelector(active==='about'?'#head':media.matches?'#mobile-avatar':'#desktop-avatar')}
function placeAvatar(){
 const target=targetAvatar();if(!target||target===host)return;
 if(!host){host=target;placeholder=target.cloneNode(true);avatarPromise=import('/ebde-avatar.js').then(m=>m.avatar(host)).catch(e=>console.warn('EBDE avatar fallback',e));return}
 const nextPlaceholder=target.cloneNode(true);if(host.parentNode&&placeholder)host.replaceWith(placeholder);
 const state=['data-ready','data-loading'];for(const a of [...host.attributes])if(!state.includes(a.name))host.removeAttribute(a.name);
 for(const a of [...target.attributes])if(!state.includes(a.name))host.setAttribute(a.name,a.value);
 target.replaceWith(host);placeholder=nextPlaceholder;
}
media.addEventListener('change',()=>{if(!busy){placeAvatar();root._activate?.()}});
function activate(){html.dataset.ebdePage=active;navState();placeAvatar();if(!root.dataset.initialized){window.EBDEPages[active](root);root.dataset.initialized='1'}root._activate?.()}
activate();
if(active==='home')window.EBDEIntro?.();
function prepareStyles(name,doc){
 if(!styles.has(name)){const list=[...doc.querySelectorAll('style[data-ebde-style]')].map(e=>{const node=document.importNode(e,true);node.media='not all';document.head.append(node);return node});styles.set(name,list)}
 for(const [key,list] of styles)for(const e of list)e.media=key===name?'all':'not all';
}
function animate(target,vars){return new Promise(resolve=>window.gsap.to(target,{...vars,onComplete:resolve,overwrite:true}))}
const motionTargets=()=>active==='about'?[root.querySelector('main')]:[...root.querySelectorAll('#works,#mobile-rail,#intro,#label')];
function clean(targets){window.gsap.set(targets,{clearProps:'transform,opacity'});}
const positions=new Map();let previousKey=location.pathname;
function setMeta(doc){document.title=doc.title;for(const selector of ['link[rel="canonical"]','meta[name="description"]','meta[property="og:url"]','meta[property="og:title"]']){const from=doc.querySelector(selector);const to=document.head.querySelector(selector);if(from&&to){const attr=from.tagName==='LINK'?'href':'content';to.setAttribute(attr,from.getAttribute(attr))}}}
if(!window.barba||!window.gsap){console.warn('EBDE transition libraries unavailable; using normal links');return}
const barba=window.barba;
function warm(){const url=active==='home'?'/about.html':'/';try{barba.prefetch(url)}catch(e){}}
barba.init({preventRunning:true,timeout:10000,prevent:({el,href})=>{const url=new URL(href||el.href,location.href);return !['/','/index.html','/about.html'].includes(url.pathname)||url.origin!==location.origin},transitions:[{
 name:'ebde-mask',
 before({current}){busy=true;positions.set(previousKey,scrollY);root._deactivate?.();closeMenu();html.classList.add('ebde-transitioning');if(!reduce.matches)window.gsap.set(mask,{visibility:'visible',scaleY:0,transformOrigin:'bottom center'});},
 async leave(){if(reduce.matches)return;const targets=motionTargets();await Promise.all([animate(mask,{scaleY:1,duration:.27,ease:'power3.inOut'}),animate(targets,{y:-24,duration:.27,ease:'power3.inOut'}),animate(host,{opacity:0,duration:.22,ease:'power2.in'})]);clean(targets);},
 beforeEnter({current,next,trigger}){
 const doc=new DOMParser().parseFromString(next.html,'text/html');
 const old=root;const clone=header.cloneNode(true);header.replaceWith(clone);
 current.container.remove();
 active=next.namespace;
 if(cached.has(active)){root=cached.get(active);next.container.replaceChildren(root)}else{root=next.container.querySelector('[data-ebde-root]');cached.set(active,root)}
 root.querySelector('header').replaceWith(header);
 prepareStyles(active,doc);setMeta(doc);
 html.classList.remove('opening-active','opening-spreading');html.classList.add('opening-handoff');document.body.classList.remove('discipline-active','scroll-end');
 try{sessionStorage.setItem('ebde-intro-seen','1')}catch(e){}
 activate();const path=new URL(next.url.href,location.href).pathname;const back=trigger==='back'||trigger==='forward'||trigger==='popstate';window.scrollTo(0,back?(positions.get(path)||0):0);previousKey=path;root._activate?.();
 if(!reduce.matches){window.gsap.set(mask,{scaleY:1,transformOrigin:'top center'});window.gsap.set(motionTargets(),{y:24});window.gsap.set(host,{opacity:0})}
 },
 async enter(){if(reduce.matches)return;const targets=motionTargets();await Promise.all([animate(mask,{scaleY:0,duration:.38,ease:'power3.inOut'}),animate(targets,{y:0,duration:.38,ease:'power3.out'}),animate(host,{opacity:1,duration:.38,ease:'power2.out'})]);clean(targets);window.gsap.set(host,{clearProps:'opacity'});},
 after(){html.classList.remove('ebde-transitioning');window.gsap.set(mask,{visibility:'hidden',scaleY:0});busy=false;placeAvatar();warm();},
}]});
warm();html.dataset.ebdeTransitions='ready';
})();