(() => {
'use strict';
const $=id=>document.getElementById(id), clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const media=matchMedia('(prefers-reduced-motion: reduce)'), body=document.body, count=projects.length;
const stage=$('stage'), camera=$('camera'), scroll=$('projectScroll'), panel=$('detailPanel'), list=$('projectList');
let view='home', index=0, rowHeight=105, paused=media.matches, motionFrame=0, cameraFrom=null, cameraTo=null, cameraNow=null, startedAt=0, lastFrame=0;
let pointerX=0,pointerY=0,parallaxX=0,parallaxY=0,scrollTarget=0,scrollFloat=0,scrollFrame=0,lastScrollFrame=0,scrollTimer=0,scrollProgrammatic=false,previewTimer=0,homeWheelUntil=0,scrollingTouch=false;
let lastGalleryWheel=0,lastWheelDirection=0,edgeGesture=false,edgeWheel=0,listTouch=null,leftWheel=0;
const screenshotPath=file=>'assets/'+encodeURIComponent(file)+'?v=9';
const shotPath=p=>screenshotPath(p.slug+'.jpg');
function galleryMarkup(p){
 const screens=galleryScreens[p.slug];
 return `<section class="project-gallery" aria-label="Project screenshots"><header class="gallery-heading"><h3>Project screenshots</h3><span>${screens.length} views</span></header>${p.slug==='react-expense-tracker'?'<p class="gallery-note">Dashboard views require sign-in. These are the publicly available screens.</p>':''}${p.slug==='instagram-clone'?'<p class="gallery-note">Captured using the project’s documented mock profile.</p>':''}${screens.map(([file,caption,w,h],i)=>`<figure class="gallery-figure"><a class="detail-preview" href="${screenshotPath(file)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot: ${caption}"><img src="${screenshotPath(file)}" alt="${p.title} — ${caption}" width="${w}" height="${h}" loading="eager" decoding="async"></a><figcaption><span>${caption}</span><a href="${screenshotPath(file)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size ${caption}">Full size ↗</a></figcaption></figure>`).join('')}</section>`;
}
list.innerHTML=projects.map((p,i)=>`<button class="project-choice" data-index="${i}" type="button"><strong>${p.title}</strong><small>${p.tech.replaceAll(',',' ·')}</small></button>`).join('');
$('dots').innerHTML=projects.map((p,i)=>`<button data-index="${i}" aria-label="Show ${p.title}" title="${p.title}"></button>`).join('');
const choices=[...list.children], dots=[...$('dots').children];
const timeline=items=>items.map(q=>`<div class="timeline-item"><time>${q.period}</time><div><b>${q.title}</b><small>${q.organisation}</small>${q.description?`<p>${q.description}</p>`:''}</div></div>`).join('');
$('experience').innerHTML=$('resumeExperience').innerHTML=timeline(experience);$('education').innerHTML=$('resumeEducation').innerHTML=timeline(education);$('skills').innerHTML=$('resumeSkills').innerHTML=skills.map(t=>`<span>${t}</span>`).join('');
let seed=123456;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
$('particles').innerHTML=Array.from({length:26},()=>`<i class="particle" style="--x:${(rnd()*100).toFixed(2)}%;--y:${(rnd()*100).toFixed(2)}%;--size:${(1+rnd()*2.2).toFixed(1)}px;--dur:${(4+rnd()*8).toFixed(2)}s;--delay:-${(rnd()*12).toFixed(2)}s;--dx:${(rnd()*36-18).toFixed(1)}px"></i>`).join('');

// All screenshots are captured from Warda's live applications. Images are cached once,
// then composited as two simple layers; no iframes or DOM illustrations compete with motion.
const photos=projects.map(p=>{const img=new Image();img.className='project-shot';img.alt='';img.decoding='async';img.src=shotPath(p);$('coverStage').append(img);return img});
let shown=-1, shotToken=0, shotZ=1, cleanupTimer=0;
function showShot(i){
 if(shown===i)return;
 const token=++shotToken, photo=photos[i];
 const apply=()=>{if(token!==shotToken)return;
  // Retain the old frame underneath until the new image is fully opaque.
  clearTimeout(cleanupTimer);photo.style.zIndex=String(++shotZ);photo.classList.add('visible');shown=i;
  cleanupTimer=setTimeout(()=>{if(token!==shotToken)return;photos.forEach((img,j)=>{if(j!==i)img.classList.remove('visible')});},300);
 };
 if(photo.complete&&photo.naturalWidth){photo.decode().then(apply,apply)}else photo.addEventListener('load',()=>photo.decode().then(apply,apply),{once:true});
}
function updateDetail(){
 const p=projects[index];$('detailAddress').textContent=p.site.replace('https://','');$('visitProject').href=p.site;$('detailPrev').disabled=index===0;$('detailNext').disabled=index===count-1;
 panel.innerHTML=`<h2>${p.title}</h2><p class="type">${p.type}</p><hr><p class="lead">${p.summary}</p><p class="description">${p.description}</p><h3>Built with</h3><div class="tags">${p.tech.split(/,|·/).map(x=>`<span>${x.trim()}</span>`).join('')}</div><h3>Project focus</h3><p class="description">${p.focus}.</p><div class="detail-links"><a href="${p.site}" target="_blank" rel="noopener noreferrer">Open live project ↗</a><a href="${p.repo}" target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a></div>${galleryMarkup(p)}`;
 panel.scrollTop=0;
}
function select(i,{force=false,immediate=false}={}){
 const j=clamp(i,0,count-1);if(j===index&&!force)return;
 index=j;const p=projects[index];
 choices.forEach((b,k)=>{b.classList.toggle('active',k===index);if(k===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 dots.forEach((b,k)=>{b.classList.toggle('active',k===index);b.setAttribute('aria-pressed',String(k===index))});
 $('projectCount').textContent=`${String(index+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}`;$('previousProject').disabled=index===0;$('nextProject').disabled=index===count-1;
 $('screenCaption').href=p.site;clearTimeout(previewTimer);
 if(immediate||view==='detail'||media.matches)showShot(index);else previewTimer=setTimeout(()=>showShot(index),80);
 if(view==='detail')updateDetail();
}

// Camera keyframes use actual elapsed time and a deliberate scene composition.
// Interpolate camera focus in world-space, together with the zoom, not scroll offsets.
function cameraPose(){
 const w=stage.clientWidth,h=stage.clientHeight,mobile=w<=760,base=Math.min(w/1600,h/900);
 let cx=800,cy=450,scale=base,vx=w*.5,vy=h*.52;
 if(view==='home'&&mobile){scale=Math.min(w/1125,h/1150);cx=800;cy=545;vy=h*.57}
 if(view==='about'){
  if(mobile){scale=Math.min(w/865,h/850);cx=1005;cy=400;vy=h*.23}
  else {scale=Math.min(w/1600*1.65,h/900*1.7);cx=1018;cy=483;vx=w*.27;vy=h*.5}
 }
 if(view==='projects'||view==='detail'){
  const detail=view==='detail';
  if(mobile){
   scale=Math.min((w-42)/(detail?375:330),h*(detail?.29:.34)/(detail?270:340));cx=580;cy=detail?390:484;vx=w*.5;vy=h*(detail?.255:.28);
  }else{
   const pane=$('projects').querySelector('.project-panel');
   const left=pane.offsetLeft||w*.557;
   const safeTop=Math.max(80,Math.min(122,h*.12)),safeBottom=Math.max(48,Math.min(75,h*.07));
   const available=h-safeTop-safeBottom;
   scale=Math.min((left-60)/(detail?410:390),available/(detail?450:380));
   cx=580;cy=detail?485:518;vx=left*.5;vy=(safeTop+h-safeBottom)*.5;
  }
 }
 return {cx,cy,scale,vx,vy};
}
const eased=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function draw(p){camera.style.transform=`translate3d(${(p.vx-p.cx*p.scale+parallaxX).toFixed(3)}px,${(p.vy-p.cy*p.scale+parallaxY).toFixed(3)}px,0) scale(${p.scale.toFixed(5)})`}
function schedule(){if(!motionFrame)motionFrame=requestAnimationFrame(tick)}
function tick(now){
 motionFrame=0;
 const dt=lastFrame?Math.min(64,now-lastFrame):16;lastFrame=now;
 const t=media.matches?1:clamp((now-startedAt)/1060,0,1), e=eased(t);
 cameraNow={};for(const k of Object.keys(cameraTo))cameraNow[k]=cameraFrom[k]+(cameraTo[k]-cameraFrom[k])*e;
 const f=1-Math.exp(-dt/130),px=paused?0:pointerX,py=paused?0:pointerY;parallaxX+=(px-parallaxX)*f;parallaxY+=(py-parallaxY)*f;draw(cameraNow);
 if(t<1||Math.abs(parallaxX-px)+Math.abs(parallaxY-py)>.045)schedule();else lastFrame=0;
}
function moveCamera(immediate=false){
 const next=cameraPose();cameraFrom=cameraNow||next;cameraTo=next;startedAt=performance.now();
 if(immediate||media.matches){cameraFrom=next;cameraNow=next;parallaxX=parallaxY=0;draw(next)}else schedule();
}

// Equal blank space at both ends means the first and last project are always centered.
function resizeList(){
 const h=scroll.clientHeight||180;rowHeight=innerWidth<=760?clamp(h*.58,70,100):clamp(h*.28,76,138);
 scroll.style.setProperty('--row-height',rowHeight+'px');const pad=Math.max(0,(h-rowHeight)/2);
 scroll.querySelectorAll('.list-spacer').forEach(el=>el.style.height=pad+'px');
}
function clearScroll(){cancelAnimationFrame(scrollFrame);scrollFrame=0;lastScrollFrame=0;clearTimeout(scrollTimer);scrollProgrammatic=false}
function alignList(i=index,smooth=false){
 clearScroll();scrollTarget=clamp(i,0,count-1)*rowHeight;
 if(!smooth||media.matches){scroll.scrollTop=scrollTarget;select(i,{immediate:true});return}
 scrollProgrammatic=true;scheduleScroll();
}
function scheduleScroll(){if(!scrollFrame){scrollFloat=scroll.scrollTop;scrollFrame=requestAnimationFrame(scrollTick)}}
function scrollTick(now){
 scrollFrame=0;if(view!=='projects')return;
 const dt=lastScrollFrame?Math.min(50,now-lastScrollFrame):16;lastScrollFrame=now;
 const delta=scrollTarget-scrollFloat, f=media.matches?1:1-Math.exp(-dt/85);
 if(Math.abs(delta)<.6){scroll.scrollTop=scrollTarget;lastScrollFrame=0;scrollProgrammatic=false;select(Math.round(scroll.scrollTop/rowHeight),{immediate:true});return}
 scrollFloat+=delta*f;scroll.scrollTop=scrollFloat;select(Math.round(scroll.scrollTop/rowHeight));scrollFrame=requestAnimationFrame(scrollTick);
}
function settle(){
 clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{
  if(view!=='projects'||scrollingTouch)return;
  scrollTarget=clamp(Math.round((scrollFrame?scrollTarget:scroll.scrollTop)/rowHeight),0,count-1)*rowHeight;scheduleScroll();
 },150);
}
scroll.addEventListener('scroll',()=>{
 if(view!=='projects')return;
 if(!scrollFrame){select(Math.round(scroll.scrollTop/rowHeight));scrollTarget=scroll.scrollTop;if(!scrollProgrammatic)settle()}
},{passive:true});
scroll.addEventListener('touchstart',e=>{clearScroll();scrollingTouch=true;listTouch={y:e.touches[0].clientY,atTop:scroll.scrollTop<3&&index===0}},{passive:true});
scroll.addEventListener('touchend',e=>{scrollingTouch=false;const back=listTouch?.atTop&&e.changedTouches[0].clientY-listTouch.y>55;listTouch=null;if(back&&view==='projects'){zoomHome();return}settle()},{passive:true});
scroll.addEventListener('touchcancel',()=>{scrollingTouch=false;listTouch=null;settle()},{passive:true});

function hashFor(v){return v==='home'?'#home':v==='detail'?'#projects/'+encodeURIComponent(projects[index].slug):'#'+v}
function setView(v,{selected=index,historyMode='push'}={}){
 if(!['home','projects','detail','about'].includes(v))v='home';
 const old=view;clearScroll();if(v!==old)resetWheelGesture();view=v;body.dataset.view=v;pointerX=pointerY=0;
 const focused=document.activeElement;if(focused&&focused.closest('section')&&focused.closest('section').id!==v)focused.blur();
 for(const q of ['home','projects','detail','about'])$(q).inert=q!==v;
 document.querySelectorAll('[data-nav]').forEach(n=>{const on=n.dataset.nav===(v==='detail'?'projects':v);n.classList.toggle('active',on);n.setAttribute('aria-current',on?'page':'false')});
 $('screenCaption').hidden=!['projects','detail'].includes(v);
 select(selected,{force:true,immediate:true});
 if(v==='projects'){resizeList();alignList(index)}
 if(historyMode==='push'&&location.hash!==hashFor(v))history.pushState(null,'',hashFor(v));else if(historyMode==='replace')history.replaceState(null,'',hashFor(v));
 document.title=v==='detail'?`${projects[index].title} — Warda Naeem`:'Warda Naeem — Front-End Developer';
 if(v!==old)moveCamera();
}
function fromHash(){let h;try{h=decodeURIComponent(location.hash.slice(1))}catch{h='home'}if(h.startsWith('projects/')){const i=projects.findIndex(p=>p.slug===h.slice(9));setView(i>=0?'detail':'projects',{selected:i>=0?i:index,historyMode:'none'})}else setView(h==='projects'||h==='about'?h:'home',{historyMode:'none'})}
function step(n){
 if(view==='detail'){
  const i=clamp(index+n,0,count-1);if(i!==index){select(i,{immediate:true});history.pushState(null,'',hashFor('detail'));document.title=`${projects[index].title} — Warda Naeem`}
 }else{
  const base=scrollFrame?Math.round(scrollTarget/rowHeight):index;alignList(base+n,true)
 }
}
choices.forEach((b,i)=>b.addEventListener('click',()=>setView('detail',{selected:i})));
dots.forEach((b,i)=>b.addEventListener('click',()=>alignList(i,true)));
document.querySelectorAll('[data-nav]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.nav)));
$('previousProject').onclick=()=>step(-1);$('nextProject').onclick=()=>step(1);$('detailPrev').onclick=()=>step(-1);$('detailNext').onclick=()=>step(1);
$('openProject').onclick=$('screenClick').onclick=()=>setView('detail',{selected:scrollProgrammatic?clamp(Math.round(scrollTarget/rowHeight),0,count-1):index});$('closeDetail').onclick=()=>setView('projects');
$('enterProjects').onclick=$('sceneEnter').onclick=()=>setView('projects');
$('resumeOpen').onclick=()=>$('resumeDialog').showModal();$('resumeClose').onclick=()=>$('resumeDialog').close();$('resumeDialog').addEventListener('click',e=>{if(e.target===$('resumeDialog'))$('resumeDialog').close()});
function updatePause(){body.classList.toggle('paused',paused);$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Resume animation':'Pause animation');$('pause').title=paused?'Resume animation':'Pause animation';schedule()}
$('pause').onclick=()=>{paused=!paused;updatePause()};
// Zoom out from the scene at any project, or from the list once its first item
// is centered. Treat a wheel/trackpad burst as one gesture so list inertia never
// accidentally throws the visitor back to the homepage.
function resetWheelGesture(){lastGalleryWheel=0;lastWheelDirection=0;edgeGesture=false;edgeWheel=0;leftWheel=0}
function zoomHome(){homeWheelUntil=performance.now()+800;resetWheelGesture();setView('home')}
function zoomProjects(){homeWheelUntil=performance.now()+800;resetWheelGesture();setView('projects')}
function wheelPixels(e){return e.deltaMode===1?e.deltaY*20:e.deltaMode===2?e.deltaY*rowHeight:e.deltaY}
window.addEventListener('wheel',e=>{
 if($('resumeDialog').open||e.ctrlKey||Math.abs(e.deltaY)<Math.abs(e.deltaX)||e.deltaY===0)return;
 const now=performance.now(),delta=wheelPixels(e),direction=Math.sign(delta);
 if(view==='home'){
  e.preventDefault();if(now>=homeWheelUntil&&delta>10)zoomProjects();
 }else if(view==='projects'){
  e.preventDefault();if(now<homeWheelUntil)return;
  const fresh=now-lastGalleryWheel>210||direction!==lastWheelDirection;
  const outsideList=!e.target.closest('.project-panel,.dots');
  if(fresh){edgeGesture=index===0&&scroll.scrollTop<=3&&(!scrollFrame||scrollTarget<=3);edgeWheel=0;leftWheel=0}
  lastGalleryWheel=now;lastWheelDirection=direction;
  if(delta<0){
   if(outsideList){leftWheel+=-delta;if(leftWheel>=41){zoomHome();return}}
   else if(edgeGesture){edgeWheel+=-delta;if(edgeWheel>=41){zoomHome();return}}
  }else{edgeGesture=false;edgeWheel=leftWheel=0}
  if(!scrollFrame)scrollTarget=scroll.scrollTop;
  scrollTarget=clamp(scrollTarget+clamp(delta*.86,-rowHeight*2.7,rowHeight*2.7),0,(count-1)*rowHeight);scheduleScroll();settle()
 }else if(view==='detail'&&!e.target.closest('.detail-panel')){
  if(!e.target.closest('.detail-nav')){
   e.preventDefault();
   // An upward gesture on the display is a reverse camera zoom; scroll the
   // article itself inside its own panel, without moving the scene.
   if(delta<0&&now>=homeWheelUntil){if(now-lastGalleryWheel>210||lastWheelDirection!==-1)leftWheel=0;lastGalleryWheel=now;lastWheelDirection=-1;leftWheel+=-delta;if(leftWheel>=41){zoomHome();return}}
   else if(delta>0)panel.scrollTop+=delta;
  }
 }
},{passive:false});
let touch=null;
window.addEventListener('touchstart',e=>{
 if(e.target.closest('.project-scroll,.detail-panel,.about-panel,dialog,a')||(e.target.closest('button')&&!e.target.closest('.screen-click,.scene-enter')))return;
 touch={x:e.touches[0].clientX,y:e.touches[0].clientY,view};
},{passive:true});
window.addEventListener('touchend',e=>{
 if(!touch)return;const start=touch;touch=null;
 const dy=e.changedTouches[0].clientY-start.y,dx=e.changedTouches[0].clientX-start.x;if(Math.max(Math.abs(dy),Math.abs(dx))<45||view!==start.view)return;
 if(view==='home'&&dy<0){if(e.cancelable)e.preventDefault();zoomProjects()}
 else if((view==='projects'||view==='detail')&&dy>45&&Math.abs(dy)>Math.abs(dx)){if(e.cancelable)e.preventDefault();zoomHome()}
 else if(view==='projects'){if(e.cancelable)e.preventDefault();step((Math.abs(dy)>Math.abs(dx)?dy:dx)<0?1:-1)}
},{passive:false});
window.addEventListener('touchcancel',()=>{touch=null},{passive:true});
window.addEventListener('keydown',e=>{
 if($('resumeDialog').open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return;
 if(e.key==='Escape'){if(view==='detail')setView('projects');else if(view!=='home')zoomHome()}
 else if(view==='home'&&['ArrowDown','PageDown'].includes(e.key)){e.preventDefault();zoomProjects()}
 else if(view==='projects'&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown','PageUp'].includes(e.key)){
  e.preventDefault();const forward=['ArrowDown','ArrowRight','PageDown'].includes(e.key);
  if(!forward&&index===0&&scroll.scrollTop<3&&['ArrowUp','PageUp'].includes(e.key)){zoomHome();return}step(forward?1:-1)
 }else if(view==='detail'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||paused||media.matches)return;pointerX=(e.clientX/stage.clientWidth-.5)*8;pointerY=(e.clientY/stage.clientHeight-.5)*5;schedule()},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pointerX=pointerY=0;schedule()});
window.addEventListener('resize',()=>{resizeList();if(view==='projects')alignList(index);moveCamera(true)},{passive:true});
window.addEventListener('popstate',fromHash);window.addEventListener('hashchange',()=>{if(location.hash!==hashFor(view))fromHash()});
media.addEventListener?.('change',()=>{paused=media.matches;updatePause();moveCamera(true)});
select(0,{force:true,immediate:true});resizeList();fromHash();moveCamera(true);updatePause();
})();
