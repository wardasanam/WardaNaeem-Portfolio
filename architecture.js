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
 // The gallery is intentionally column-free: its displays need clear sightlines.
 if(i!==2){
 for(const x of[-5.8,5.8]){
  box(g,.28,4.8,.4,stone,x,2.4,-3.3);
  box(g,.28,4.8,.4,stone,x,2.4,-10.7);
  for(const z of[-3.3,-10.7])box(g,.018,4.6,.035,accent,x+(x<0?.15:-.15),2.4,z+.22);
  noPick(box(g,.022,.006,11.4,gold,x,.016,-6.5));
 }
 if(i!==6){for(const z of[-2.8,-10.6]){box(g,12,.25,.35,stone,0,4.82,z);box(g,11.4,.025,.06,accent,0,4.68,z)}}
 for(let z=-2;z>-12;z-=2){noPick(box(g,12,.008,.012,stone,0,.008,z))}
 }else{
  // Flush, curved brass and warm-light ribbons echo the exhibition wall.
  // All decorative gallery geometry sits at the floor or ceiling, not in front of a screen.
  const cz=-5.8, start=Math.PI/2-1.42, sweep=2.84;
  const ribbon=(radius,width,y,material,ceiling=false)=>{
   const mesh=new T.Mesh(new T.RingGeometry(radius-width/2,radius+width/2,112,1,start,sweep),material);
   mesh.rotation.x=ceiling?Math.PI/2:-Math.PI/2;
   // RingGeometry faces down on the ceiling; mirror the sector to follow the same wall.
   if(ceiling)mesh.rotation.z=Math.PI;
   mesh.position.set(0,y,cz);g.add(mesh);noPick(mesh);
   return mesh;
  };
  const inlay=mat({color:'#b79867',metalness:.78,roughness:.36});
  const light=new T.MeshBasicMaterial({color:'#ffe5b5',toneMapped:false});
  ribbon(5.74,.048,.013,inlay);
  ribbon(5.60,.022,.014,light);
  ribbon(6.12,.045,4.994,inlay,true);
  ribbon(5.99,.052,4.993,light,true);
 }
 if(i===3){for(let j=0;j<6;j++){const a=j*Math.PI/3;const x=4.8*Math.sin(a),z=-7+3.1*Math.cos(a);box(g,.62,.48,.62,stone,x,.24,z);const mesh=new T.Mesh(new T.OctahedronGeometry(.32,0),mat({color:colors[i],metalness:.8,roughness:.15,emissive:'#123f55'}));mesh.position.set(x,.96,z);g.add(mesh);spin.push(mesh)}}
 // Education: leave the degree wall unobstructed. Retain the perimeter portals and bookcases.
 if(i===6){for(const x of[-6.85,6.85]){box(g,.05,1.15,12.5,glass,x,.58,-6.5);box(g,.08,.05,12.5,gold,x,1.18,-6.5)}}
 // The original rooms contain their own objects and wall lettering. No universal display.
 const anchors=[[0,1.8,-9.6],[0,2.4,-12.7],[0,2.5,-11],[0,2.5,-7],[0,2.5,-12],[0,.95,-6.5],[0,1.42,-7]];
 const anchor=new T.Group();anchor.position.set(...anchors[i]);g.add(anchor);installations[i]=anchor;
 // Make each sculptural lab pedestal an individual exhibit.
 if(i===3){let n=0;g.children.filter(o=>o.geometry?.type==='OctahedronGeometry').forEach(o=>{o.userData.install=3;o.userData.category=(n++)%4;});}
}
