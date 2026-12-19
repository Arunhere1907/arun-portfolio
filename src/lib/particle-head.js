// particle-head.js — the approved particle statue head, same physics as the tested version.
// Usage: const dispose = await mountHead(containerEl, { base: '/head/' });  call dispose() on unmount.
// Container should be position:relative and cover the whole hero (ideally 100vw x 100vh).
import * as THREE from 'three'
const N=innerWidth<700?22000:52000
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s})
const px=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height).data}
export async function mountHead(el,{base='/head/'}={}){
let raf=0
const [ic,id,im]=await Promise.all([load(base+'shade.jpg'),load(base+'depth.png'),load(base+'mask.png')])
const W=ic.width,H=ic.height,C=px(ic),D=px(id),M=px(im);
const S=2.0,A=W/H,ZS=0.6;
const home=new Float32Array(N*3),col=new Float32Array(N*3),rnd=new Float32Array(N),siz=new Float32Array(N);
let k=0,tries=0;
while(k<N&&tries<N*40){tries++;
 const x=Math.random()*W,y=Math.random()*H,p=(Math.floor(y)*W+Math.floor(x));
 if(M[p*4]<Math.random()*255)continue;
 const d=D[p*4]/255,j=k*3;
 home[j]=(x/W-.5)*S*A; home[j+1]=(.5-y/H)*S; home[j+2]=(d-.45)*ZS;
 const g=C[p*4]/255*.95+.06;col[j]=g;col[j+1]=g*.97;col[j+2]=g*.92;
 rnd[k]=.4+Math.random()*1.2;siz[k]=.7+Math.random()*.9;k++}
const pos=home.slice(),vel=new Float32Array(N*3);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,.1,100);cam.position.z=3.1;
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(innerWidth,innerHeight);ren.setClearColor(0x000000,0);
ren.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';el.appendChild(ren.domElement);
const geo=new THREE.BufferGeometry();
geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
geo.setAttribute('color',new THREE.BufferAttribute(col,3));
geo.setAttribute('size',new THREE.BufferAttribute(siz,1));
const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{sc:{value:ren.domElement.height/2}},
vertexShader:`attribute float size;attribute vec3 color;varying vec3 v;uniform float sc;void main(){v=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*${(.0075*Math.sqrt(60000/N)).toFixed(4)}*sc/-m.z*2.2;gl_Position=projectionMatrix*m;}`,
fragmentShader:`varying vec3 v;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(v,smoothstep(.5,.15,d));}`});
const pts=new THREE.Points(geo,mat);scene.add(pts);
const fit=()=>{cam.aspect=innerWidth/innerHeight;cam.position.z=Math.max(3.1,2.6/cam.aspect*1.05+.4);cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight);mat.uniforms.sc.value=ren.domElement.height/2};
addEventListener('resize',fit);fit();
const m=new THREE.Vector2(),ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3();
let on=false,mx=0,my=0;
const mv=e=>{m.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);mx=m.x;my=m.y;on=true};addEventListener('pointermove',mv);
document.addEventListener('pointerleave',()=>{on=false;first=true});addEventListener('pointerup',e=>{if(e.pointerType==='touch')on=false});
const R=.38,F=.042,K=.05,Dm=.89,awake=new Uint8Array(N),RT=Float32Array.from({length:4096},Math.random);let fr=0,bx0=0,bx1=0,by0=0,by1=0,busy=true;const a=new THREE.Vector3(),b=new THREE.Vector3(),sg=new THREE.Vector3();let first=true;
let t=0;
function loop(){raf=requestAnimationFrame(loop);t+=.01;
 let sp=0;if(on){ray.setFromCamera(m,cam);ray.ray.intersectPlane(pl,hit);pts.updateMatrixWorld();b.copy(hit);pts.worldToLocal(b);if(first){a.copy(b);first=false}sg.subVectors(b,a);sp=sg.length()}
 const sl2=sg.lengthSq(),bo=1+Math.min(sp*8,1.1);fr++;
 if(on){bx0=Math.min(a.x,b.x)-R;bx1=Math.max(a.x,b.x)+R;by0=Math.min(a.y,b.y)-R;by1=Math.max(a.y,b.y)+R}
 let any=false;
 for(let i=0;i<N;i++){const j=i*3;let w=awake[i];
  if(!w){if(!on)continue;const hx=home[j],hy=home[j+1];if(hx<bx0||hx>bx1||hy<by0||hy>by1)continue;w=1}
  vel[j]+=(home[j]-pos[j])*K;vel[j+1]+=(home[j+1]-pos[j+1])*K;vel[j+2]+=(home[j+2]-pos[j+2])*K;
  if(on){let u=sl2>1e-9?((pos[j]-a.x)*sg.x+(pos[j+1]-a.y)*sg.y+(pos[j+2]-a.z)*sg.z)/sl2:0;u=u<0?0:u>1?1:u;
   const dx=pos[j]-(a.x+sg.x*u),dy=pos[j+1]-(a.y+sg.y*u),dz=pos[j+2]-(a.z+sg.z*u),d2=dx*dx+dy*dy+dz*dz;
   if(d2<R*R){const d=Math.sqrt(d2)+1e-4,f=(1-d/R)*F*rnd[i]*bo;
    vel[j]+=dx/d*f+sg.x*bo*.15;vel[j+1]+=dy/d*f+sg.y*bo*.15;vel[j+2]+=dz/d*f+(RT[(i+fr)&4095]*.8+.1)*f}}
  vel[j]*=Dm;vel[j+1]*=Dm;vel[j+2]*=Dm;
  pos[j]+=vel[j];pos[j+1]+=vel[j+1];pos[j+2]+=vel[j+2];
  const ex=home[j]-pos[j],ey=home[j+1]-pos[j+1],ez=home[j+2]-pos[j+2];
  if(ex*ex+ey*ey+ez*ez<4e-8&&vel[j]*vel[j]+vel[j+1]*vel[j+1]+vel[j+2]*vel[j+2]<4e-9){pos[j]=home[j];pos[j+1]=home[j+1];pos[j+2]=home[j+2];vel[j]=vel[j+1]=vel[j+2]=0;w=0}else any=true;
  awake[i]=w}
 if(any||busy)geo.attributes.position.needsUpdate=true;busy=any;if(on)a.copy(b);
 pts.rotation.y+=((mx*.18+Math.sin(t)*.03)-pts.rotation.y)*.05;pts.rotation.x+=((-my*.08)-pts.rotation.x)*.05;
 ren.render(scene,cam)}
const io=new IntersectionObserver(([x])=>{cancelAnimationFrame(raf);if(x.isIntersecting)loop()});io.observe(el);
return()=>{cancelAnimationFrame(raf);io.disconnect();removeEventListener('resize',fit);removeEventListener('pointermove',mv);geo.dispose();mat.dispose();ren.dispose();ren.domElement.remove()}
}
