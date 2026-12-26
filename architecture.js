// Floor-specific physical installations and architectural detail.
const installations=[];
function decorate(k,i){
 const {T,g,box,mat,wood,gold,marble,dark}=k;
 const colors=['#d9b786','#f0c49d','#faf1de','#7ad9ff','#ebbd87','#ffe1ac','#f3be84'];
 const accent=new T.MeshBasicMaterial({color:colors[i],toneMapped:false});
 const stone=mat({color:['#88786a','#bcb3a1','#b4aba0','#172b40','#9e8873','#61503b','#927f6b'][i],roughness:.48,metalness:.1});
 const glass=mat({color:'#a7c7d5',transparent:true,opacity:.12,metalness:.7,roughness:.12,depthWrite:false});
 const noPick=o=>{o.raycast=()=>{};return o};
 // Architectural portals, recessed coves, floor joints and metal inlay.
 for(const x of[-5.8,5.8]){
  box(g,.28,4.8,.4,stone,x,2.4,-3.3);
  box(g,.28,4.8,.4,stone,x,2.4,-10.7);
  for(const z of[-3.3,-10.7])box(g,.018,4.6,.035,accent,x+(x<0?.15:-.15),2.4,z+.22);
  noPick(box(g,.022,.006,11.4,gold,x,.016,-6.5));
 }
 if(i!==6){for(const z of[-2.8,-10.6]){box(g,12,.25,.35,stone,0,4.82,z);box(g,11.4,.025,.06,accent,0,4.68,z)}}
 for(let z=-2;z>-12;z-=2){noPick(box(g,12,.008,.012,stone,0,.008,z))}
 if(i===2){ // gallery's central, wide exhibition screen
  for(const x of[-5,5]){box(g,.3,3.8,.35,gold,x,1.9,-8.6);box(g,.04,3.65,.03,accent,x,1.9,-8.39)}
  box(g,9.8,.08,.28,gold,0,.17,-8.6);
 }
 if(i===3){for(let j=0;j<6;j++){const a=j*Math.PI/3;const x=4.8*Math.sin(a),z=-7+3.1*Math.cos(a);box(g,.62,.48,.62,stone,x,.24,z);const mesh=new T.Mesh(new T.OctahedronGeometry(.32,0),mat({color:colors[i],metalness:.8,roughness:.15,emissive:'#123f55'}));mesh.position.set(x,.96,z);g.add(mesh);spin.push(mesh)}}
 if(i===5){for(let j=0;j<9;j++){const x=-5.4+j*1.35;box(g,.13,4.5,.18,gold,x,2.25,-11.6)}}
 if(i===6){for(const x of[-6.85,6.85]){box(g,.05,1.15,12.5,glass,x,.58,-6.5);box(g,.08,.05,12.5,gold,x,1.18,-6.5)}}
 // The original rooms contain their own objects and wall lettering. No universal display.
 const anchors=[[0,1.8,-9.6],[0,2.4,-12.7],[0,2.5,-11],[0,2.5,-7],[0,2.5,-12],[0,.95,-6.5],[0,1.42,-7]];
 const anchor=new T.Group();anchor.position.set(...anchors[i]);g.add(anchor);installations[i]=anchor;
 // Make each sculptural lab pedestal an individual exhibit.
 if(i===3){let n=0;g.children.filter(o=>o.geometry?.type==='OctahedronGeometry').forEach(o=>{o.userData.install=3;o.userData.category=(n++)%4;});}
}
