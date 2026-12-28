// V4 environments. k = scene kit passed from build()
const spin=[];
function add(k,geo,m,x,y,z,g=k.g){const o=new k.T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
const cyl=(k,r1,r2,h,m,x,y,z,g,n=32)=>add(k,new k.T.CylinderGeometry(r1,r2,h,n),m,x,y,z,g);
const ball=(k,r,m,x,y,z,g,d=2)=>add(k,new k.T.IcosahedronGeometry(r,d),m,x,y,z,g);
function fx(k,geo,col,op,x,y,z){const o=add(k,geo,new k.T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:2}),x,y,z);o.raycast=()=>{};return o}

function lobby(k){const{T,g,box,mat,gold,marble,dark,green}=k,glow=new T.MeshBasicMaterial({color:'#ffe2ad'});
 // spiral staircase
 cyl(k,.16,.16,4.9,gold,-4.6,2.45,-9.4);
 for(let n=0;n<26;n++){const s=new T.Group();s.position.set(-4.6,.12+n*.185,-9.4);s.rotation.y=n*.3-1;g.add(s);box(s,1.7,.09,.46,marble,.95,0,0);box(s,.035,.9,.035,gold,1.75,.45,0);box(s,.07,.05,.56,gold,1.75,.9,0)}
 // chandelier
 const c=new T.Group();c.position.set(0,4.2,-6);g.add(c);spin.push(c);
 [[1.5,0],[1,-.4],[.5,-.8]].forEach(([r,y])=>{add(k,new T.TorusGeometry(r,.025,8,64),gold,0,y,0,c).rotation.x=Math.PI/2;for(let n=0;n<r*24;n++){const a=n/(r*24)*6.283;cyl(k,.018,.018,.3+(n%3)*.12,glow,Math.cos(a)*r,y-.2,Math.sin(a)*r,c,6)}});
 // window wall with skyline
 const sky=k.city(false);for(let z=-11;z<0;z+=2.5){add(k,new T.PlaneGeometry(2.35,4.6),new T.MeshBasicMaterial({map:sky}),6.86,2.4,z).rotation.y=-Math.PI/2;box(g,.12,4.8,.08,gold,6.82,2.4,z-1.25);fx(k,new T.PlaneGeometry(3,2.2),'#ffb060',.07,5,.02,z).rotation.x=-Math.PI/2}
 // indoor trees
 for(const[x,z]of[[4.8,-10.5],[5,-3],[-5.4,-3]]){k.shade(g,x,z,2,2);cyl(k,.45,.32,.6,marble,x,.3,z);cyl(k,.05,.09,1.8,k.wood,x,1.4,z);for(let n=0;n<130;n++){const a=Math.random()*6.283,b=Math.random()*3.14,r=.75*Math.cbrt(Math.random());ball(k,.11,green,x+r*Math.sin(b)*Math.cos(a),2.6+r*Math.cos(b),z+r*Math.sin(b)*Math.sin(a),g,0)}}
 // curved reception desk with directory
 const desk=add(k,new T.CylinderGeometry(1.9,1.9,1.05,48,1,true,-1.1,2.2),k.wood,0,.53,-9.6);desk.material=k.wood.clone();desk.material.side=2;
 add(k,new T.TorusGeometry(1.9,.04,8,48,2.2),gold,0,1.08,-9.6).rotation.set(Math.PI/2,0,Math.PI/2-1.1);
 wall(k,'Directory',['G  Lobby','1  About','2  Projects','3  Skills','4  Experience','5  Education','6  Contact'],2.2,3.2,5.1,2.6,-12.85);
 k.sign(g,['WARDA NAEEM','Front-End Developer'],7,2,0,3,-12.8,'#2b2118');
 k.chair(2.8,-6);k.chair(-2.8,-5)}

function museum(k){const{T,g,box,mat,gold,marble,dark,green,P}=k,R=6.5,cz=-5.8;
 const wall=mat({color:'#f3f0ea',roughness:.9,side:2});
 add(k,new T.CylinderGeometry(6.78,6.78,5,64,1,true,Math.PI-1.45,2.9),wall,0,2.5,cz);
 for(const y of[.1,4.55])add(k,new T.TorusGeometry(6.72,.035,6,96,2.9),new T.MeshBasicMaterial({color:'#ffe2ad'}),0,y,cz).rotation.set(Math.PI/2,0,-Math.PI/2-1.45);
 
 const upperCount=Math.ceil(P.length/2), lowerCount=P.length-upperCount;
 P.forEach((p,n)=>{const upper=n<upperCount,cols=upper?upperCount:lowerCount,col=upper?n:n-upperCount,step=Math.min(.52,2.30/Math.max(1,cols-1)),a=(col-(cols-1)/2)*step,y=upper?3.15:1.25,at=r=>[Math.sin(a)*r,cz-Math.cos(a)*r];
  const t=k.tex(1024,680,(c,w,h)=>{c.fillStyle='#0b0b10';c.fillRect(0,0,w,h)});
  const img=new Image();let shot=0,info=false,ctl=false;
  const paint=()=>{const c=t.image.getContext('2d');c.fillStyle='#0b0b10';c.fillRect(0,0,1024,680);c.fillStyle='#fff';
   if(info){const d=p[5];c.font="600 60px 'Cormorant Garamond',serif";c.fillText(p[1],40,80,940);c.font='30px Jost,sans-serif';let Y=140;for(const s of[d.description,d.tech]){let l='';for(const q of s.split(' ')){if(c.measureText(l+q).width>940){c.fillText(l,40,Y);Y+=38;l=''}l+=q+' '}c.fillText(l,40,Y);Y+=56}}
   else if(img.width){const s=Math.max(1024/img.width,680/img.height);c.drawImage(img,(1024-img.width*s)/2,0,img.width*s,img.height*s)}
   if(ctl){c.fillStyle='#000d';c.fillRect(0,566,1024,114);c.fillStyle='#fff';c.font='500 38px Jost,sans-serif';c.textAlign='center';['‹ Prev','Next ›',info?'Picture':'Details','Live demo','GitHub'].forEach((s,j)=>c.fillText(s,102+j*205,636,190));c.textAlign='left'}
   else{c.fillStyle='#000b';c.fillRect(0,590,1024,90);c.fillStyle='#fff';c.font="600 56px 'Cormorant Garamond',serif";c.fillText(p[1],40,652,940)}t.needsUpdate=true};
  const load=()=>img.src='assets/'+galleryScreens[p[0]][shot][0];img.onload=paint;load();
  const[x,z]=at(R),v=add(k,new T.PlaneGeometry(2.6,1.72),new T.MeshBasicMaterial({map:t,toneMapped:false}),x,y,z);v.rotation.y=-a;v.userData.p=n;v.userData.go=3.2;k.screens.push(v);v.userData.focus=on=>{ctl=on;if(!on)info=false;paint()};v.userData.press=j=>{const m=galleryScreens[p[0]].length;if(j<2){info=false;shot=(shot+(j?1:m-1))%m;load()}else if(j==2){info=!info;paint()}else return j==3?p[5].site:p[5].repo};
  add(k,new T.BoxGeometry(2.72,1.84,.04),dark,...[at(R+.05)[0],y,at(R+.05)[1]]).rotation.y=-a;
});
 k.sign(g,['T H E   W O R K','Selected digital experiences'],3.8,.85,0,4.6,-11.9,'#2b2118')}

function lab(k){const{T,g,box,mat,gold,dark}=k,cy=2.5,z=-7,blue=new T.MeshBasicMaterial({color:'#6fc6ff'});
 const core=new T.Group();core.position.set(0,cy,z);g.add(core);spin.push(core);core.userData.install=3;
 add(k,new T.IcosahedronGeometry(1.15,2),new T.MeshBasicMaterial({color:'#8fd4ff',wireframe:true}),0,0,0,core);ball(k,.7,mat({color:'#0d3b66',emissive:'#1667a8',metalness:.6,roughness:.15}),0,0,0,core,4);
 for(const r of[1.6,2.3,3])add(k,new T.TorusGeometry(r,.012,6,128),blue,0,cy,z).rotation.x=1.45;
 const orbit=new T.Group();orbit.position.set(0,cy,z);g.add(orbit);spin.push(orbit);
 [].forEach((n,j)=>{const a=j/9*6.283,m=k.sign(orbit,[n],1.3,.4,Math.sin(a)*2.2,Math.sin(a*3)*.5,Math.cos(a)*2.2,'#ffffff');m.rotation.y=a;m.visible=false});core.scale.setScalar(.55);
 [...document.querySelectorAll('#skills h3')].forEach((h,n)=>wall(k,h.textContent,h.nextElementSibling.textContent.split(', '),2.4,3.4,...[[-2.9,2.6,-12.85,0],[2.9,2.6,-12.85,0],[-6.86,2.6,-7,Math.PI/2],[6.86,2.6,-7,-Math.PI/2]][n],'#eaf6ff'));
 cyl(k,1.3,1.6,.35,dark,0,.18,z);fx(k,new T.ConeGeometry(1.2,2,48,1,true),'#3aa8ff',.12,0,1.3,z);
 for(const x of[-5,5])for(const d of[-4,-9]){box(g,1.8,.08,.9,mat({color:'#bfe2ff',transparent:true,opacity:.35,roughness:0}),x,.9,d);box(g,.1,.9,.6,gold,x,.45,d);box(g,.9,.55,.04,dark,x,1.3,d-.25);for(let l=0;l<6;l++)box(g,.2+Math.random()*.45,.03,.01,blue,x-.1,1.12+l*.075,d-.22)}}
// Permanent lettering on the architecture
let laptop, resumeBook;
function wall(k,title,paras,w,h,x,y,z,ry=0,col='#2b2118'){const t=k.tex(1024,Math.round(1024*h/w),()=>{}),c=t.image.getContext('2d');
 const paint=()=>{c.clearRect(0,0,1024,t.image.height);c.fillStyle=col;let Y=80;const text=(s,px,font)=>{c.font=`${font?600:400} ${px}px ${font?"'Cormorant Garamond',serif":'Jost,sans-serif'}`;let l='';for(const q of s.split(' ')){if(l&&c.measureText(l+' '+q).width>960){c.fillText(l,30,Y);Y+=px*1.25;l=q}else l=l?l+' '+q:q}c.fillText(l,30,Y);Y+=px*1.6};text(title,78,1);c.fillRect(30,Y-70,130,5);Y+=10;paras.forEach(p=>text(p,42));t.needsUpdate=true};paint();document.fonts.ready.then(paint);
 const m=add(k,new k.T.PlaneGeometry(w,h),new k.T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),x,y,z);m.rotation.y=ry;m.userData.go=Math.max(3.2,w*1.08);return m}
const aboutText=n=>{const a=document.querySelectorAll('#about article')[n];return[a.querySelector('h3').textContent,[...a.querySelectorAll('p,li')].map(e=>e.textContent)]};
function studio(k){const{g,box,wood,gold,dark,marble}=k;
 [[-4.4,-12.85,0],[0,-12.85,0],[4.4,-12.85,0],[-6.86,-7,Math.PI/2],[6.86,-7,-Math.PI/2]].forEach(([x,z,r],n)=>{if(document.querySelectorAll('#about article')[n]){const lettering=wall(k,...aboutText(n),3.9,3.9,x,2.6,z,r);lettering.userData.chapter=n;}});
 box(g,2.6,.1,1.1,wood,0,.85,-7);for(const x of[-1.2,1.2])box(g,.08,.85,.9,gold,x,.42,-7);box(g,.8,.04,.5,marble,0,.92,-6.9);cyl(k,.08,.07,.16,marble,.8,.98,-6.8);k.plant(5.8,-11);k.plant(-5.8,-11)}
function career(k){const{T,g,box,marble}=k,glow=new T.MeshBasicMaterial({color:'#ffb84d',toneMapped:false});
 [...experience].reverse().forEach((e,n)=>{const x=(n-1)*4.5,tools=e.description.includes('TYPO3')?['Tools: TYPO3, SEO']:[];wall(k,e.organisation.split(' · ')[0],[e.title,e.period,e.description,...tools],3.9,3.9,x,2.6,-12.85).userData.chapter=n;cyl(k,.22,.22,.03,glow,x,.03,-11);box(g,.05,.02,1.8,glow,x,.012,-11.9)});
 box(g,11,.02,.09,glow,0,.014,-11);for(const x of[-6.8,-2.25,2.25,6.8])box(g,.22,5,.45,marble,x,2.5,-12.75)}
function library(k){const{g,box,mat,marble}=k;
 education.forEach((e,n)=>wall(k,n?'Bachelor’s':'Master’s',[e.title.replace(/^(Master’s in|BS) /,''),e.organisation,e.period],3.4,2.8,n?2.3:-2.3,2.7,-12.85));
 k.shelf(-6.6);k.shelf(6.6);k.chair(-3,-6);k.chair(3,-6);box(g,.8,.9,.6,marble,0,.45,-6.5);
 const book=new k.T.Group();book.position.set(0,.94,-6.5);book.userData.cv=1;g.add(book);
 box(book,.62,.045,.46,mat({color:'#f1e8d3',roughness:.8}),0,0,0);
 const hinge=new k.T.Group();hinge.position.set(-.31,.04,0);book.add(hinge);
 box(hinge,.64,.035,.49,mat({color:'#49331d',roughness:.55}),.32,0,0);
 const title=k.sign(hinge,['W N','RÉSUMÉ'],.5,.36,.32,.022,0,'#e7c783');title.rotation.x=-Math.PI/2;
 resumeBook={book,hinge};
 k.sign(g,['Open résumé'],.6,.16,0,.75,-6.18,'#f4e3c0').userData.cv=1}
function rooftop(k){const{T,g,box,mat,wood,gold,dark,marble}=k,glass=mat({color:'#bcd',transparent:true,opacity:.18,roughness:0,depthWrite:false});
 box(g,14,1.1,.05,glass,0,.55,-12.8);box(g,14,.07,.1,gold,0,1.12,-12.8);
 for(const[x,z]of[[-6,-11],[6,-11],[-2.6,-8],[2.8,-8],[-6,-4],[6,-4]])k.plant(x,z);k.chair(-4.6,-8);k.chair(4.6,-8);
 const alu=mat({color:'#9ea2a8',metalness:1,roughness:.35});
 box(g,2.5,.1,1.25,wood,0,.87,-6.75);for(const x of[-1.15,1.15])for(const z of[-7.25,-6.25])box(g,.08,.84,.08,dark,x,.42,z);
 box(g,1.26,.04,.72,alu,0,.94,-6.6).userData.install=6;box(g,1.08,.008,.38,dark,0,.964,-6.72);box(g,.4,.008,.2,dark,0,.964,-6.37);
 const lid=new T.Group();lid.position.set(0,.96,-6.97);lid.rotation.x=-.12;g.add(lid);lid.userData.install=6;box(lid,1.26,.92,.03,alu,0,.46,-.022);
 // An always-on laptop welcome screen, with a clear action even before getting close.
 const welcome=k.tex(1024,732,(c,w,h)=>{
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#19262d');bg.addColorStop(1,'#10161a');c.fillStyle=bg;c.fillRect(0,0,w,h);
  c.textAlign='center';c.fillStyle='#e7c783';c.font='600 42px sans-serif';c.fillText('CONTACT',w/2,120);
  c.fillStyle='#fff4e3';c.font='600 110px Georgia, serif';c.fillText('Let’s build',w/2,285);c.fillText('together.',w/2,402);
  c.fillStyle='#e7c783';c.fillRect(392,455,240,5);c.fillStyle='#fff4e3';c.font='600 46px sans-serif';c.fillText('Tap to contact me',w/2,570);
 });
 const scr=add(k,new T.PlaneGeometry(1.2,.857),new T.MeshBasicMaterial({map:welcome,toneMapped:false}),0,.46,0,lid);scr.userData.go=1.36;scr.userData.install=6;laptop={scr,lid};
 // Open-air lettering is part of the rooftop scene, not a blocking information board.
 const invitation=k.tex(1600,540,(c,w,h)=>{
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  const line=(t,y,font,color,outline)=>{c.font=font;c.lineWidth=outline;c.strokeStyle='#25303d';c.strokeText(t,w/2,y,w-48);c.fillStyle=color;c.fillText(t,w/2,y,w-48)};
  line('Let’s build together.',185,'600 150px Georgia, serif','#fff4e3',9);
  c.fillStyle='#e7c783';c.fillRect(w/2-100,290,200,5);
  line('Tap the laptop to get in touch',382,'600 68px sans-serif','#fff4e3',7);
 });
 const lettering=add(k,new T.PlaneGeometry(3.9,1.32),new T.MeshBasicMaterial({map:invitation,transparent:true,depthWrite:false,toneMapped:false}),0,2.65,-8.65);
 lettering.userData.install=6;
 // Slim brass supports end below the lettering, keeping the skyline open.
 box(g,3.8,.035,.075,gold,0,1.99,-8.68);
 for(const x of[-1.88,1.88])box(g,.035,1.99,.05,gold,x,.995,-8.68);
 cyl(k,.075,.06,.15,marble,.98,.995,-6.55);add(k,new T.TorusGeometry(.04,.012,8,20),marble,1.07,1,-6.55);box(g,.4,.04,.3,mat({color:'#5a2222'}),-.95,.94,-6.55);
 box(g,.7,.1,.65,dark,1.75,.55,-6.3);box(g,.7,.8,.1,dark,1.75,1,-6.62);cyl(k,.05,.05,.5,alu,1.75,.27,-6.3);cyl(k,.35,.35,.05,alu,1.75,.03,-6.3)}
