(function(){
var post=function(o){window.ReactNativeWebView&&ReactNativeWebView.postMessage(JSON.stringify(o))},T=window.THREE,ok=false,R;
try{R=new T.WebGLRenderer({antialias:false});ok=!!R.getContext()}catch(e){}
if(!ok){document.body.innerHTML='<p style="color:#EAFBFF;padding:16px;font:14px sans-serif">3D view unavailable: WebGL or the bundled Three.js is missing. Molecule Library and Periodic Table still work.</p>';post({type:'ready',webgl:false});return}
var COL={H:0xffffff,C:0x909090,N:0x3050f8,O:0xff0d0d,S:0xffff30,Cl:0x1ff01f,Na:0xab5cf2,K:0x8f40d4,Ca:0x3dff00,Mg:0x8aff00,Fe:0xe06633,Cu:0xc88033,Mn:0x9c7ac7,P:0xff8000},VD={H:1.2,C:1.7,N:1.55,O:1.52,S:1.8,Cl:1.75,Na:2.27,K:2.75,Ca:2.31,Mg:1.73,Fe:2,Cu:1.4,Mn:2,P:1.8},ZN={H:1,He:2,Li:3,Be:4,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20};
var S={atoms:[],bonds:[],mode:'ball'},U=[],R2=[],sel={},nid=1,gr={},br=[],quality='perf',sched=0;
var scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,300),tgt=new T.Vector3(),th=.6,ph=1.2,dist=8;
scene.background=new T.Color(0x05080D);var root=new T.Group();scene.add(root);var sp=[];for(var si=0;si<240;si++){var sa=Math.random()*6.283,sb=Math.acos(2*Math.random()-1),sr=40+Math.random()*50;sp.push(sr*Math.sin(sb)*Math.cos(sa),sr*Math.cos(sb),sr*Math.sin(sb)*Math.sin(sa))}var stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(sp,3)),new T.PointsMaterial({color:0x8BA7BA,size:.5}));scene.add(stars);var fl=false,ft=0,busy=false,tm=0;root.add(new T.AmbientLight(0xffffff,.75));var dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(3,5,4);root.add(dl);
document.body.style.margin=0;var cv=R.domElement;cv.style.cssText='display:block;touch-action:none';document.body.appendChild(cv);
var sg=new T.SphereGeometry(1,16,12),cg=new T.CylinderGeometry(1,1,1,8),bmat=new T.MeshLambertMaterial({color:0x8BA7BA}),selm=new T.MeshBasicMaterial({color:0x22D3EE,wireframe:true}),rm=new T.LineBasicMaterial({color:0x168BFF}),mats={},ringG={};
function mat(s){return mats[s]||(mats[s]=new T.MeshLambertMaterial({color:COL[s]||0x22d3ee}))}
function ring(r){return ringG[r]||(ringG[r]=(function(){var p=[];for(var i=0;i<=48;i++)p.push(new T.Vector3(r*Math.cos(i/48*6.2832),0,r*Math.sin(i/48*6.2832)));return new T.BufferGeometry().setFromPoints(p)})())}
function req(){if(!sched&&!document.hidden){sched=1;requestAnimationFrame(function(){sched=0;cam.position.set(tgt.x+dist*Math.sin(ph)*Math.cos(th),tgt.y+dist*Math.cos(ph),tgt.z+dist*Math.sin(ph)*Math.sin(th));cam.lookAt(tgt);cam.updateMatrixWorld();R.render(scene,cam)})}}
function size(){R.setPixelRatio(quality==='hq'?Math.min(devicePixelRatio||1,2):1);R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();req()}
function A(id){return S.atoms.find(function(a){return a.id===id})}
function rad(a){var v=VD[a.s]||1.8;return S.mode==='space'?v*.9:S.mode==='wire'?.07:S.mode==='shell'?.12:v*.28}
function clear(){for(var k in gr)root.remove(gr[k]);br.forEach(function(r){root.remove(r.m)});gr={};br=[]}
function shells(Z){var r=[],n=[2,8,8,18],z=Z;n.forEach(function(c){if(z>0){r.push(Math.min(c,z));z-=c}});return r}
function build(){clear();S.atoms.forEach(function(a){var g=new T.Group(),m=new T.Mesh(sg,mat(a.s)),r=rad(a);m.scale.setScalar(r);m.userData.id=a.id;g.add(m);if(sel[a.id]){var h=new T.Mesh(sg,selm);h.scale.setScalar(r*1.3);g.add(h)}
 if(S.mode==='shell'&&ZN[a.s])shells(ZN[a.s]).forEach(function(c,i){var l=new T.Line(ring(.5+.4*i),rm);l.rotation.x=i*.6;g.add(l)});
 g.position.set(a.x,a.y,a.z);g.visible=!a.hid;gr[a.id]=g;root.add(g)});
 S.bonds.forEach(function(b){for(var i=0;i<b.order;i++){var m=new T.Mesh(cg,bmat);root.add(m);br.push({m:m,b:b,i:i})}});br.forEach(upd);req()}
var v1=new T.Vector3(),v2=new T.Vector3(),UP=new T.Vector3(0,1,0);
function upd(r){var a=A(r.b.a),b=A(r.b.b);if(!a||!b)return;v1.set(b.x-a.x,b.y-a.y,b.z-a.z);var l=v1.length()||1e-6;v1.normalize();
 var p=Math.abs(v1.z)>.9?v2.set(1,0,0):v2.set(0,0,1);p=p.cross(v1).normalize().multiplyScalar((r.i-(r.b.order-1)/2)*.18);
 r.m.position.set((a.x+b.x)/2+p.x,(a.y+b.y)/2+p.y,(a.z+b.z)/2+p.z);r.m.quaternion.setFromUnitVectors(UP,v1);var w=S.mode==='wire'?.02:.07;r.m.scale.set(w,l,w);r.m.visible=S.mode!=='space'&&!a.hid&&!b.hid}
function place(a){gr[a.id].position.set(a.x,a.y,a.z);br.forEach(function(r){if(r.b.a===a.id||r.b.b===a.id)upd(r)});req()}
function snap(){U.push(JSON.stringify(S));if(U.length>50)U.shift();R2=[]}
function send(){post({type:'state',state:S})}
function fit(){var v=S.atoms.filter(function(a){return!a.hid});if(!v.length)return;var c=new T.Vector3(),r=0;v.forEach(function(a){c.add(v1.set(a.x,a.y,a.z))});c.divideScalar(v.length);v.forEach(function(a){r=Math.max(r,c.distanceTo(v1.set(a.x,a.y,a.z))+rad(a))});tgt.copy(c);dist=Math.max(4,r*2.6)}
function ids(){return S.atoms.filter(function(a){return sel[a.id]})}
var H={mode:function(m){S.mode=m.mode},quality:function(m){quality=m.quality==='hq'?'hq':'perf';size()},fit:fit,focus:function(){var s=ids()[0];if(s){tgt.set(s.x,s.y,s.z);dist=Math.min(dist,5)}},camera:function(){th=.6;ph=1.2;fit()},
 add:function(m){snap();S.atoms.push({id:nid++,s:m.symbol,x:(S.atoms.length%5)-2,y:Math.floor(S.atoms.length/5)%5-2,z:0})},
 reset:function(){snap();S.atoms=[];S.bonds=[];sel={}},
 'delete':function(){snap();var s=sel;S.atoms=S.atoms.filter(function(a){return!s[a.id]});S.bonds=S.bonds.filter(function(b){return!s[b.a]&&!s[b.b]});sel={}},
 bond:function(){var s=ids();if(s.length!==2)throw new Error('select exactly 2 atoms');snap();var i=S.bonds.findIndex(function(b){return sel[b.a]&&sel[b.b]});if(i<0)S.bonds.push({a:s[0].id,b:s[1].id,order:1});else if(++S.bonds[i].order>3)S.bonds.splice(i,1)},
 duplicate:function(){var s=ids();if(!s.length)throw new Error('select atoms first');snap();var map={};s.forEach(function(a){var n={id:nid++,s:a.s,x:a.x+.6,y:a.y+.6,z:a.z};map[a.id]=n.id;S.atoms.push(n)});S.bonds.slice().forEach(function(b){if(map[b.a]&&map[b.b])S.bonds.push({a:map[b.a],b:map[b.b],order:b.order})});sel={}},
 lock:function(){ids().forEach(function(a){a.lock=!a.lock})},hide:function(){snap();ids().forEach(function(a){a.hid=true});sel={}},showAll:function(){snap();S.atoms.forEach(function(a){a.hid=false})},
 moveAxis:function(m){snap();ids().forEach(function(a){if(!a.lock)a[m.axis]+=m.delta})},
 scale:function(m){snap();var s=ids();if(!s.length)s=S.atoms;var c={x:0,y:0,z:0};s.forEach(function(a){c.x+=a.x;c.y+=a.y;c.z+=a.z});['x','y','z'].forEach(function(k){c[k]/=s.length});s.forEach(function(a){if(!a.lock)['x','y','z'].forEach(function(k){a[k]=c[k]+(a[k]-c[k])*m.factor})})},
 undo:function(){if(U.length){R2.push(JSON.stringify(S));S=JSON.parse(U.pop());sel={}}},redo:function(){if(R2.length){U.push(JSON.stringify(S));S=JSON.parse(R2.pop());sel={}}},
 molecule:function(m){snap();S.atoms=m.atoms.map(function(a){return{id:nid++,s:a.symbol,x:a.x,y:a.y,z:a.z}});S.bonds=m.bonds.map(function(b){return{a:S.atoms[b.a].id,b:S.atoms[b.b].id,order:b.order}});sel={};fit()},
 load:function(m){S=m.state;nid=1+Math.max.apply(null,[0].concat(S.atoms.map(function(a){return a.id})));sel={};U=[];R2=[];fit()}};
function loop(){clearTimeout(tm);if(!fl||busy||document.hidden)return;ft+=.04;root.position.y=Math.sin(ft)*.08;root.rotation.y=Math.sin(ft*.5)*.04;req();tm=setTimeout(loop,66)}
H.float=function(m){fl=!!m.on;if(!fl){root.position.set(0,0,0);root.rotation.set(0,0,0);req()}else loop()};stars.visible=true;
window.mv=function(m){try{if(!m||!H[m.type])throw new Error('unknown message '+(m&&m.type));H[m.type](m);build();send()}catch(e){post({type:'error',message:String(e.message||e)})}};
var P={},last,hit,moved,pd=0,pl=new T.Plane(),rc=new T.Raycaster(),pt=new T.Vector2(),off=new T.Vector3();
function ray(e){pt.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);rc.setFromCamera(pt,cam)}
cv.onpointerdown=function(e){busy=true;root.position.set(0,0,0);root.rotation.set(0,0,0);cv.setPointerCapture(e.pointerId);P[e.pointerId]=e;last=e;moved=false;pd=0;ray(e);var h=rc.intersectObjects(Object.values(gr).map(function(g){return g.children[0]}).filter(function(m){return m.parent.visible}))[0];hit=h?A(h.object.userData.id):null;
 if(hit){cam.getWorldDirection(v1);pl.setFromNormalAndCoplanarPoint(v1,gr[hit.id].position);rc.ray.intersectPlane(pl,off);off.set(hit.x-off.x,hit.y-off.y,hit.z-off.z)}};
cv.onpointermove=function(e){if(!P[e.pointerId])return;var k,o=last;P[e.pointerId]=e;k=Object.keys(P);
 if(k.length===2){var d=Math.hypot(P[k[0]].clientX-P[k[1]].clientX,P[k[0]].clientY-P[k[1]].clientY);if(pd)dist=Math.min(80,Math.max(1.5,dist*pd/d));pd=d;moved=true;hit=null;req();return}
 var dx=e.clientX-o.clientX,dy=e.clientY-o.clientY;if(!moved&&Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)<1&&false)return;
 if(hit&&!hit.lock){if(!moved){snap();moved=true}ray(e);if(rc.ray.intersectPlane(pl,v1)){hit.x=v1.x+off.x;hit.y=v1.y+off.y;hit.z=v1.z+off.z;place(hit)}}else if(!hit){th-=dx*.01;ph=Math.max(.1,Math.min(3.04,ph-dy*.01));moved=true;req()}last=e};
cv.onpointerup=cv.onpointercancel=function(e){busy=false;loop();delete P[e.pointerId];if(!moved&&hit){sel[hit.id]?delete sel[hit.id]:sel[hit.id]=1;build()}else if(moved&&hit)send();hit=null};
addEventListener('resize',size);document.addEventListener('visibilitychange',req);size();post({type:'ready',webgl:true})
})();
