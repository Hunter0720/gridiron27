// Reusable low-poly articulated football player. Pass a Three.js namespace.
const geometryCache=new WeakMap();
export function createFootballPlayer(THREE, {jersey=0x234fa9, helmet=0xdce4ef, pants=0xd5d9df, skin=0x9c684a, number=12}={}) {
 const root=new THREE.Group(), mat=(color,metalness=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.65});
 const j=mat(jersey),h=mat(helmet,.35),p=mat(pants),s=mat(skin),dark=mat(0x17212d),white=mat(0xffffff),steel=mat(0x8e9ba8,.65);
 let geo=geometryCache.get(THREE);if(!geo){geo={sphere:new THREE.SphereGeometry(1,20,14),cylinder:new THREE.CylinderGeometry(1,1,1,10)};geometryCache.set(THREE,geo)}
 function ell(parent,m,x,y,z,a,b,c){const o=new THREE.Mesh(geo.sphere,m);o.scale.set(a,b,c);o.position.set(x,y,z);parent.add(o);return o}
 function bar(parent,m,a,b,r){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const o=new THREE.Mesh(geo.cylinder,m);o.scale.set(r,v.length(),r);o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());parent.add(o);return o}
 function joint(parent,x,y,z){const o=new THREE.Group();o.position.set(x,y,z);parent.add(o);return o}
 const body=joint(root,0,1.03,0);
 ell(body,p,0,0,0,.25,.19,.18);ell(body,j,0,.29,0,.29,.36,.20);ell(body,j,0,.46,0,.36,.24,.23);
 for(const side of [-1,1]){ell(body,j,side*.32,.49,0,.19,.15,.23);ell(body,white,side*.435,.48,0,.035,.09,.205)}
 ell(body,s,0,.67,0,.105,.12,.1);const head=joint(body,0,.67,0);root.userData.head=head;
 ell(head,h,0,.19,0,.19,.23,.21);ell(head,white,0,.19,0,.035,.235,.215);for(const side of [-1,1])ell(head,dark,side*.18,.13,0,.017,.045,.045);
 ell(head,dark,0,.16,.15,.155,.11,.09);ell(head,s,0,.11,.19,.11,.075,.06);
 for(const y of [.045,.095,.145])bar(head,steel,[-.15,y,.23],[.15,y,.23],.013);
 for(const x of [-.14,.14])bar(head,steel,[x,.23,.12],[x,.07,.23],.013);
 const arms=[],legs=[];
 for(const side of [-1,1]){
 const arm=joint(body,side*.37,.48,0);ell(arm,j,0,-.13,0,.105,.17,.11);const elbow=joint(arm,0,-.27,0);ell(elbow,s,0,-.12,0,.075,.15,.075);ell(elbow,white,0,-.25,0,.085,.10,.08);ell(elbow,dark,0,-.18,0,.078,.035,.078);arms.push({arm,elbow});
 const hip=joint(root,side*.14,1.0,0);ell(hip,p,0,-.22,0,.13,.25,.14);const knee=joint(hip,0,-.44,0);ell(knee,p,0,-.18,0,.09,.22,.10);ell(knee,white,0,-.28,0,.092,.105,.105);ell(knee,dark,0,-.39,.055,.10,.075,.17);ell(knee,white,0,-.425,.055,.10,.025,.16);legs.push({hip,knee});
 }
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.font='bold 54px sans-serif';ctx.textAlign='center';ctx.fillText(String(number),64,52);const tex=new THREE.CanvasTexture(c);for(const side of [-1,1]){const n=new THREE.Mesh(new THREE.PlaneGeometry(.37,.19),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));n.position.set(0,.33,side*.215);n.rotation.y=side===1?0:Math.PI;body.add(n)}}
 let lastTime=null,cycle=number*.37,blend=0;root.userData.animate=(time,speed=0)=>{const dt=lastTime===null?1/60:Math.max(0,Math.min(.05,time-lastTime));lastTime=time;const target=Math.min(1,Math.max(0,speed/7)),alpha=1-Math.exp(-dt*13);blend+=(target-blend)*alpha;const a=blend;cycle+=dt*(5+7*a);const t=cycle;body.position.y=1.03+Math.abs(Math.sin(t))*.035*a+.008*Math.sin(time*2.5)*(1-a);body.rotation.y=0;body.rotation.x=.13*a;body.rotation.z=Math.sin(t)*.035*a;for(let i=0;i<2;i++){const w=Math.sin(t+i*Math.PI),side=i?1:-1;arms[i].arm.rotation.x=-w*.72*a;arms[i].arm.rotation.z=side*.10;arms[i].elbow.rotation.x=-.35-.75*a;legs[i].hip.rotation.x=w*.76*a;legs[i].knee.rotation.x=.08+Math.max(0,-w)*.92*a}};
 root.userData.celebrate=(time,kind)=>{const t=time*7,w=Math.sin(t),q=Math.cos(t);body.position.y=1.03;body.rotation.set(0,0,0);head.rotation.y=0;for(let i=0;i<2;i++){const side=i?1:-1;arms[i].arm.rotation.set(0,0,0);arms[i].elbow.rotation.x=-.5;legs[i].hip.rotation.x=0;legs[i].knee.rotation.x=.12;if(kind===0){body.position.y+=.05*Math.abs(w);body.rotation.x=.12;arms[i].arm.rotation.x=-.65+.35*w*side;arms[i].arm.rotation.z=side*(.5+.2*q);arms[i].elbow.rotation.x=-1.35;legs[i].hip.rotation.x=.42*w*side;legs[i].knee.rotation.x=.3+.45*Math.max(0,-w*side)}else if(kind===1){arms[i].arm.rotation.z=side*(2.45+.15*w);body.position.y+=.09*Math.abs(w);legs[i].knee.rotation.x=.2+.18*Math.abs(w)}else{arms[i].arm.rotation.x=-.8;arms[i].arm.rotation.z=side*(.65+.25*w);arms[i].elbow.rotation.x=-1.6;body.rotation.y=.16*w;legs[i].hip.rotation.x=.12*w*side}}};
 root.userData.replayRun=(time,speed=0)=>{const a=Math.min(1,Math.max(0,speed/7)),t=time*(5+7*a)+number*.37;body.position.y=1.03+Math.abs(Math.sin(t))*.035*a+.008*Math.sin(time*2.5)*(1-a);body.rotation.set(.13*a,0,Math.sin(t)*.035*a);for(let i=0;i<2;i++){const w=Math.sin(t+i*Math.PI),side=i?1:-1;arms[i].arm.rotation.set(-w*.72*a,0,side*.10);arms[i].elbow.rotation.x=-.35-.75*a;legs[i].hip.rotation.x=w*.76*a;legs[i].knee.rotation.x=.08+Math.max(0,-w)*.92*a}};
 root.userData.tacklePose=(t,carrier,side=1)=>{const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},contact=smooth(t/.22),fall=smooth((t-.18)/.57),settle=smooth((t-.75)/.25);body.position.y=1.03-.17*contact*(1-fall);body.rotation.set(carrier?-.18*contact:.35*contact,0,side*.12*contact);head.rotation.set(carrier?.18*contact:-.12*contact,0,0);for(let i=0;i<2;i++){const sign=i?1:-1;arms[i].arm.rotation.set(carrier?-.8-.45*fall:-.45-1.15*contact,0,sign*(carrier?.15+.22*fall:.42-.28*contact));arms[i].elbow.rotation.x=carrier?-1.65:-.45-1.05*contact;legs[i].hip.rotation.x=(i?-.38:.48)*contact*(1-fall)+(i?.18:-.35)*fall;legs[i].knee.rotation.x=.12+.7*contact*(1-fall)+(.35+i*.22)*fall-.15*settle}};
 return root;
}
