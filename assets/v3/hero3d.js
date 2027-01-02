/* Three floating project cards that tilt toward the cursor. Desktop only. */
import * as THREE from "three";
const root=document.documentElement;
const canvas=document.getElementById("cards3d");
if(canvas && !root.classList.contains("no3d")){
  const stage=document.getElementById("stage");
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(35,1,0.1,100);camera.position.set(0,0,10);
  const group=new THREE.Group();scene.add(group);
  const loader=new THREE.TextureLoader();
  const defs=[
    {src:"assets/work/perfexio-promo-poster.jpg",x:-1.3,y:1.1,z:0.2,r:-0.12},
    {src:"assets/work/claims-qa.webp",x:1.2,y:0.05,z:0.9,r:0.10},
    {src:"assets/work/growth-ops.webp",x:-0.5,y:-1.3,z:-0.3,r:0.05},
  ];
  const NAVY=0x14213d,IVORY=0xf8f3e8;
  const cards=defs.map((d,i)=>{
    const g=new THREE.Group();
    const w=2.2,h=1.37,b=0.05;
    const frame=new THREE.Mesh(new THREE.PlaneGeometry(w+b*2,h+b*2),new THREE.MeshBasicMaterial({color:IVORY}));
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(w+b*2,h+b*2),new THREE.MeshBasicMaterial({color:NAVY,transparent:true,opacity:.22}));
    shadow.position.set(0.08,-0.12,-0.05);
    const tex=loader.load(d.src);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
    const img=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));img.position.z=0.01;
    g.add(shadow,frame,img);
    g.position.set(d.x,d.y,d.z);g.rotation.z=d.r;g.userData={base:{...d},phase:i*2.1};
    group.add(g);return g;
  });
  function size(){const r=stage.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
  size();new ResizeObserver(size).observe(stage);
  let tx=0,ty=0,mx=0,my=0;
  window.addEventListener("pointermove",e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
  /* bring a different card forward per scene */
  let focus=0;window.addEventListener("scene",e=>{focus=e.detail});
  let visible=true;new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(stage);
  const clock=new THREE.Clock();
  (function loop(){
    requestAnimationFrame(loop);if(!visible)return;
    const t=clock.getElapsedTime();
    mx+=(tx-mx)*.06;my+=(ty-my)*.06;
    group.rotation.y=mx*.35;group.rotation.x=my*.22;
    cards.forEach((c,i)=>{const b=c.userData.base,ph=c.userData.phase;
      const zf=i===focus?1.2:0;
      c.position.y=b.y+Math.sin(t*.8+ph)*.08;
      c.position.z+= (b.z+zf-c.position.z)*.08;
      c.rotation.x=Math.sin(t*.6+ph)*.05;c.rotation.y=Math.cos(t*.5+ph)*.06;});
    renderer.render(scene,camera);
  })();
}
