/* Portfolio v3: scroll story, reveals, interaction states, lead form, confetti. */
(function(){
"use strict";
var doc=document.documentElement;
doc.classList.remove("no-js");
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var coarse=window.matchMedia("(max-width: 880px), (pointer: coarse)").matches;
if(reduce||coarse)doc.classList.add("no3d");

/* ---------- confetti in palette colours (short burst, <300ms spawn) ---------- */
var cv=document.getElementById("confetti"),cx=cv&&cv.getContext("2d");
function confetti(fromEl){
  if(reduce||!cx)return;
  var dpr=window.devicePixelRatio||1,w=innerWidth,h=innerHeight;
  cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+"px";cv.style.height=h+"px";cx.setTransform(dpr,0,0,dpr,0,0);
  var r=fromEl.getBoundingClientRect(),ox=r.left+r.width/2,oy=r.top+r.height/2;
  var cols=["#C9A24A","#14213D","#F8F3E8"],P=[];
  for(var i=0;i<70;i++){var a=Math.random()*Math.PI*2,s=4+Math.random()*7;
    P.push({x:ox,y:oy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-5,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:cols[i%3],l:1})}
  var t0=performance.now();
  (function tick(t){var k=(t-t0)/900;cx.clearRect(0,0,w,h);
    P.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
      cx.save();cx.globalAlpha=Math.max(0,1-k);cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;
      cx.strokeStyle="#14213D";cx.lineWidth=.5;cx.fillRect(-4,-2,8,4);if(p.c==="#F8F3E8")cx.strokeRect(-4,-2,8,4);cx.restore()});
    if(k<1)requestAnimationFrame(tick);else cx.clearRect(0,0,w,h)})(t0);
}

/* ---------- copy email: success state ---------- */
var cm=document.getElementById("copyMail");
if(cm)cm.addEventListener("click",function(){
  var done=function(){cm.textContent="✓ Copied";cm.classList.add("is-done");setTimeout(function(){cm.textContent="Copy email";cm.classList.remove("is-done")},2200)};
  if(navigator.clipboard)navigator.clipboard.writeText("mprantikk@gmail.com").then(done,done);else done();
});

/* ---------- lead form (same endpoint as before) ---------- */
(function(){
var ENDPOINT="https://script.google.com/macros/s/AKfycbzRb1zWQYhZIOWrSNd2GyPukNx5h1rUdkH0TFEAdzjZB3ErNB0-tbuVoZC6af0A8KxmJg/exec";
var f=document.getElementById("leadForm");if(!f)return;
var msg=document.getElementById("leadMsg"),btn=document.getElementById("leadBtn"),need=document.getElementById("lf-needs");
function say(t,k){msg.textContent=t;msg.className="full lead-msg show "+k}
document.querySelectorAll("a[data-need]").forEach(function(a){a.addEventListener("click",function(){need.value=a.getAttribute("data-need")})});
if(/[?&]need=perfexio/.test(location.search))need.value="Perfexio for my company";
f.addEventListener("submit",function(e){
  e.preventDefault();
  var d={};new FormData(f).forEach(function(v,k){d[k]=String(v).trim()});
  if(!d.name||!d.company||!d.needs){say("Please add your name, company and what you are looking for.","warn");return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){say("Please enter a valid work email.","warn");return}
  d.source="portfolio";d.page=location.href.split("#")[0];
  var body=new URLSearchParams(d).toString(),h={"Content-Type":"application/x-www-form-urlencoded"};
  btn.disabled=true;btn.textContent="Sending...";
  fetch(ENDPOINT,{method:"POST",headers:h,body:body}).then(function(r){return r.json()})
  .catch(function(){return fetch(ENDPOINT,{method:"POST",mode:"no-cors",headers:h,body:body}).then(function(){return{ok:true}})})
  .then(function(r){if(!r||!r.ok)throw new Error(r&&r.error||"");
    f.reset();btn.textContent="✓ Call requested";btn.classList.add("is-done");confetti(btn);
    say("Thank you, "+d.name.split(/\s+/)[0]+". Your request is in. You'll get a confirmation at "+d.email+", and I'll reply within one working day.","ok")})
  .catch(function(err){btn.disabled=false;btn.textContent="Book a call";say((err&&err.message)||"Could not send. Please try again, or email mprantikk@gmail.com.","warn")});
});
})();

/* ---------- reveals (works without GSAP) ---------- */
var rv=[].slice.call(document.querySelectorAll(".rv")),io=null;
if(reduce||!("IntersectionObserver" in window)){rv.forEach(function(el){el.classList.add("in")})}
else{io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
  rv.forEach(function(el){io.observe(el)})}

/* ---------- hero story: sunrise → sunset → moonlit lake ---------- */
var caps=["Morning · dashboards","Evening · benchmarks","Night · automation"];
var lines=[].slice.call(document.querySelectorAll(".hero-lines h1"));
var scenes=[].slice.call(document.querySelectorAll(".scene"));
var cap=document.getElementById("stageCap");
var cur=0;
function setScene(i){
  if(i===cur)return;cur=i;
  lines.forEach(function(h,j){var on=j===i;h.classList.toggle("on",on);h.setAttribute("aria-hidden",on?"false":"true")});
  if(cap)cap.textContent=caps[i];
  window.dispatchEvent(new CustomEvent("scene",{detail:i}));
  if(window.gsap&&!reduce){
    scenes.forEach(function(s,j){gsap.to(s,{opacity:j===i?1:0,duration:.28,ease:"power1.out"})});
    lines.forEach(function(h,j){if(j!==i)gsap.set(h,{clearProps:"opacity,transform"})});
    gsap.fromTo(lines[i],{opacity:0,y:16},{opacity:1,y:0,duration:.28,ease:"power2.out",clearProps:"opacity,transform"});
  }else{scenes.forEach(function(s,j){s.style.opacity=j===i?1:0})}
}

function initGsap(){
  if(!window.gsap||!window.ScrollTrigger||reduce)return false;
  gsap.registerPlugin(ScrollTrigger);
  /* section fade + slide via ScrollTrigger */
  if(io){rv.forEach(function(el){io.unobserve(el)})}
  ScrollTrigger.batch(".rv:not(.in)",{start:"top 92%",once:true,onEnter:function(b){b.forEach(function(el){el.classList.add("in")})}});
  if(coarse)return false;
  ScrollTrigger.create({trigger:".hero",start:"top top",end:"+=150%",pin:".hero-pin",pinSpacing:true,
    onUpdate:function(s){setScene(Math.min(2,Math.floor(s.progress*3)))}});
  return true;
}
function boot(){
  if(!initGsap()&&!reduce){
    /* phones: no pinning; the story plays on its own while the hero is visible */
    /* fallback: cycle scenes slowly so the story still shows */
    var i=0;setInterval(function(){i=(i+1)%3;setScene(i)},4000);
  }
}
if(document.readyState==="complete")boot();else window.addEventListener("load",boot);
})();
