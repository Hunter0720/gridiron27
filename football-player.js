// Reusable low-poly articulated football player. Pass a Three.js namespace.
export function createFootballPlayer(THREE, {jersey=0x234fa9, helmet=0xdce4ef, pants=0xd5d9df, skin=0x9c684a, number=12}={}) {
 const root=new THREE.Group(), mat=(color,metalness=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.65});
 const j=mat(jersey),h=mat(helmet,.35),p=mat(pants),s=mat(skin),dark=mat(0x17212d),white=mat(0xffffff),steel=mat(0x8e9ba8,.65);
 function ell(parent,m,x,y,z,a,b,c){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),m);o.scale.set(a,b,c);o.position.set(x,y,z);parent.add(o);return o}
 function bar(parent,m,a,b,r){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,v.length(),8),m);o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());parent.add(o);return o}
 function joint(parent,x,y,z){const o=new THREE.Group();o.position.set(x,y,z);parent.add(o);return o}
 const body=joint(root,0,1.03,0);
 ell(body,p,0,0,0,.25,.19,.17);ell(body,j,0,.32,0,.34,.36,.21);
 for(const side of [-1,1])ell(body,j,side*.33,.53,0,.19,.17,.22);
 ell(body,s,0,.67,0,.105,.12,.1);const head=joint(body,0,.67,0);root.userData.head=head;
 ell(head,h,0,.19,0,.19,.23,.21);
 ell(head,dark,0,.16,.15,.155,.11,.09);ell(head,s,0,.11,.19,.11,.075,.06);
 for(const y of [.08,.14])bar(head,steel,[-.15,y,.23],[.15,y,.23],.013);
 for(const x of [-.14,.14])bar(head,steel,[x,.23,.12],[x,.07,.23],.013);
 const arms=[],legs=[];
 for(const side of [-1,1]){
 const arm=joint(body,side*.37,.48,0);ell(arm,j,0,-.13,0,.105,.17,.11);const elbow=joint(arm,0,-.27,0);ell(elbow,s,0,-.12,0,.075,.15,.075);ell(elbow,white,0,-.25,0,.085,.10,.08);arms.push({arm,elbow});
 const hip=joint(root,side*.14,1.0,0);ell(hip,p,0,-.22,0,.13,.25,.14);const knee=joint(hip,0,-.44,0);ell(knee,p,0,-.18,0,.09,.22,.10);ell(knee,dark,0,-.39,.055,.10,.075,.17);legs.push({hip,knee});
 }
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.font='bold 54px sans-serif';ctx.textAlign='center';ctx.fillText(String(number),64,52);const tex=new THREE.CanvasTexture(c);for(const side of [-1,1]){const n=new THREE.Mesh(new THREE.PlaneGeometry(.37,.19),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));n.position.set(0,.33,side*.215);n.rotation.y=side===1?0:Math.PI;body.add(n)}}
 root.userData.animate=(time,speed=0)=>{const a=Math.min(1,Math.max(0,speed/7)),t=time*11;body.position.y=1.03+Math.abs(Math.sin(t))*.035*a;body.rotation.x=.12*a;for(let i=0;i<2;i++){const w=Math.sin(t+i*Math.PI);arms[i].arm.rotation.x=-w*.65*a;arms[i].elbow.rotation.x=-.25-.8*a;legs[i].hip.rotation.x=w*.7*a;legs[i].knee.rotation.x=Math.max(0,-w)*.85*a}};
 return root;
}
