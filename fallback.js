/* Cinematic accessibility fallback: animated cabin with full-size physical floor installations. */
function enableCinematic(){
 body.classList.add('cinematic');
 const scene=document.createElement('div');scene.id='cinematic';
 scene.innerHTML='<div class="city"><div class="shaft"></div></div><div class="landing"></div><div class="cab"><div class="cab-front"><div class="lift-display">G</div><div class="lift-opening"><div class="destination"></div><div class="lift-door l"></div><div class="lift-door r"></div></div><div class="lift-controls"><span class="lift-control-label">FLOORS</span></div></div></div><div id="floor-stage"><div class="room-image"></div><div class="floor-launch"><span class="floor-label"></span><h2></h2><button class="launch-action"></button></div><div class="floor-installation" hidden></div></div>';
 document.body.insertBefore(scene,$('c'));
 const cab=scene.querySelector('.cab'),lift=scene.querySelector('.lift-controls'),display=scene.querySelector('.lift-display'),destView=scene.querySelector('.destination'),stage=scene.querySelector('#floor-stage'),root=stage.querySelector('.floor-installation');
 let current=0,inCab=false,moving=false,doorOpen=false,pending=null;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,pause=ms=>new Promise(r=>setTimeout(r,reduce?Math.min(ms,140):ms));
 const setState=s=>$('movement').textContent=s;
 const titles=['Welcome to my portfolio','Design meets development','Selected work','Creative technology','Professional journey','The reading room','Let’s build together'];
 const actions=['Visit reception','Meet Warda','Inspect exhibition','Activate lab','Explore career','Visit reading desk','Use workstation'];
 const launch=stage.querySelector('.floor-launch'),roomImage=stage.querySelector('.room-image');
 const back=document.createElement('button');back.id='fallback-back';back.textContent='View room';back.hidden=true;body.append(back);
 const activate=()=>{stage.classList.add('focused-installation');root.hidden=false;launch.hidden=true;back.hidden=true;root.scrollTop=0;};
 const stepBack=()=>{stage.classList.remove('focused-installation');root.hidden=true;launch.hidden=false;back.hidden=true};
 back.onclick=stepBack;addEventListener('keydown',e=>{if(e.key==='Escape'&&!back.hidden)stepBack()});
 const showRoom=i=>{stage.dataset.room=i;stage.classList.remove('focused-installation');root.hidden=true;launch.hidden=false;launch.querySelector('.floor-label').textContent=NM[i];launch.querySelector('h2').textContent=titles[i];launch.querySelector('button').textContent=actions[i];installSurface(root,i);destView.dataset.room=i;destView.innerHTML='<div class="room-inner"><h2>'+titles[i]+'</h2><button class="room-more">Enter floor</button></div>';destView.querySelector('button').onclick=explore};
 stage.querySelector('.launch-action').onclick=activate;
 const explore=()=>{if(moving||!doorOpen)return;scene.classList.add('exploring');$('walk').textContent='Return to cabin';$('explore-floor').hidden=true;activate()};
 const leave=()=>{scene.classList.remove('exploring');stepBack();$('walk').textContent='Exit elevator';$('explore-floor').hidden=false};
 const setDoors=async open=>{doorOpen=open;destView.inert=!open;scene.classList.toggle('doors-open',open);tone(open?240:180,.35);setState(open?'Doors opening':'Doors closing');await pause(850);setState(open?'Doors open':'Ready')};
 const updateCab=()=>{scene.classList.toggle('inside',inCab);$('walk').textContent=inCab?'Exit elevator':'Enter elevator';$('look').textContent=inCab?'View buttons':'View elevator'};
 const enter=async skip=>{if(moving)return;moving=true;$('intro').hidden=true;if(!skip){setState('Elevator arriving');await pause(700);playCue('chime')}inCab=true;updateCab();await setDoors(false);moving=false;if(pending!==null){const next=pending;pending=null;ride(next)}};
 ride=async i=>{if(moving){pending=i;return;}leave();lift.classList.remove('zoom');if(!inCab)await enter(true);if(moving)return;moving=true;await setDoors(false);const from=current,duration=reduce?250:500+Math.abs(i-from)*480,start=performance.now();$('direction').textContent=i>from?'ASCENDING':i<from?'DESCENDING':'READY';scene.classList.add('travelling');lift.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',+b.dataset.floor===i));await new Promise(resolve=>{function tick(t){let p=Math.min(1,(t-start)/duration),e=p*p*(3-2*p),h=from+(i-from)*e;display.textContent=N[Math.round(h)];$('ind').textContent=N[Math.round(h)];scene.style.setProperty('--travel-y',h*138+'px');setState(p<.2?'Accelerating':p>.8?'Decelerating':'Travelling');p<1?requestAnimationFrame(tick):resolve()}requestAnimationFrame(tick)});scene.classList.remove('travelling');current=i;setFloor(i);showRoom(i);display.textContent=N[i];$('direction').textContent='READY';playCue('chime');await setDoors(true);moving=false;await pause(250);explore();if(pending!==null){const next=pending;pending=null;ride(next)}};
 N.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.title=NM[i];b.dataset.floor=i;b.onclick=()=>{tone(1300,.06);ride(i)};lift.append(b)});
 $('enter').onclick=()=>enter(false);$('skip').onclick=()=>enter(true);
 $('walk').onclick=async()=>{if(moving)return;if(!inCab){await enter(false);return}if(scene.classList.contains('exploring'))leave();else{if(!doorOpen){await setDoors(true)}explore()}};
 $('look').onclick=()=>{if(!inCab){enter(true);return}leave();lift.classList.toggle('zoom')};
 $('explore-floor').onclick=async()=>{if(!inCab)await enter(true);if(!doorOpen)await setDoors(true);explore()};
 const oldOpen=open;open=i=>{if(body.classList.contains('quick'))return oldOpen(i);selectedProject=(i+P.length)%P.length;selectedShot=0;if(current===2&&doorOpen){showRoom(2);explore();activate()}else {ride(2)}};
 $('hint').textContent='Choose a floor using the cabin buttons or directory';
 showRoom(0);setFloor(0);updateCab();destView.inert=true;
 if(requestedHash&&requestedHash!=='lobby'){const f=secs.findIndex(s=>s.id===requestedHash),p=P.findIndex(x=>x[0]===requestedHash);if(p>=0)selectedProject=p;$('intro').hidden=true;ride(p>=0?2:Math.max(0,f))}
}
