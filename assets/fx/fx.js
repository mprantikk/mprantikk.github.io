/* Portfolio effects: hanging ID card, cursor ring, floating "let's talk" button.
   Adapted from github.com/zzfahh/portfolio-effects by Jaman Mahi (MIT).
   3D button: Venom Button by exteestudio (MIT), see collab/LICENSE. */
(function () {
  "use strict";
  var CONFIG = {
    name: "Masud Parvej",
    role: "Lead, Data Ops",
    code: "ID · 2026 · MP-01",
    photo: "assets/portrait.webp",
    strapText: "LEAD, DATA OPS • MASUD PARVEJ • ",
    collabLabel: "let’s talk",
    collabLink: "#contact"
  };
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ================= 1. Hanging ID card ================= */
  (function idCard() {
    var stage = $("#idstage"); if (!stage) return;
    var card = $(".idcard", stage), inner = $(".idcard__inner", stage), holo = $(".idcard__holo", stage),
        strap = $("#strapPath"), pin = $("#strapPin"), hint = $(".idhint", stage);
    $(".idcard__name", stage).textContent = CONFIG.name;
    $(".idcard__role", stage).textContent = CONFIG.role;
    $(".idcard__code", stage).textContent = CONFIG.code;
    $("#strapText").textContent = Array(9).join(CONFIG.strapText);

    var SEGMENTS = 12, GRAVITY = 0.55, DAMPING = 0.982, MAX_SPEED = 16, CLIP_GAP = 16, LIFT = 78;
    var narrow = matchMedia("(max-width: 620px)");
    var W, H, anchor, pts = [], cons = [], drag = null, hasDragged = false, settled = 0, running = false, visible = true;

    function build() {
      W = card.offsetWidth; H = card.offsetHeight;
      LIFT = narrow.matches ? 4 : 78;
      var sh = stage.clientHeight;
      var restTop = Math.max(40, (sh - H) / 2 - 6);
      var ropeLen = Math.max(60, restTop - CLIP_GAP + LIFT);
      anchor = { x: stage.clientWidth * 0.5, y: -LIFT };
      var segLen = ropeLen / SEGMENTS;
      pts = []; cons = [];
      var lift = reduceMotion ? 0 : ropeLen + H + 60, sway = reduceMotion ? 0 : 80;
      for (var i = 0; i <= SEGMENTS; i++) {
        var t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
        pts.push({ x: x, y: y, px: x, py: y, w: i === 0 ? 0 : 1 });
      }
      var clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (reduceMotion ? 0 : 26);
      [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]].forEach(function (c) {
        pts.push({ x: c[0], y: c[1], px: c[0], py: c[1], w: 0.35 });
      });
      var TL = SEGMENTS + 1, TR = SEGMENTS + 2, BR = SEGMENTS + 3, BL = SEGMENTS + 4;
      for (var k = 0; k < SEGMENTS; k++) cons.push({ a: k, b: k + 1, len: segLen, stretchOnly: true });
      var d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
      cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d },
        { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H }, { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H },
        { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
      card.classList.add("ready");
      settled = 0;
    }
    function corners() { return pts.slice(SEGMENTS + 1, SEGMENTS + 5); }
    function solve() {
      for (var i = 0; i < cons.length; i++) {
        var c = cons[i], A = pts[c.a], B = pts[c.b];
        var dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
        if (c.stretchOnly && dist <= c.len) continue;
        var diff = (dist - c.len) / dist, wsum = A.w + B.w;
        if (!wsum) continue;
        A.x += dx * diff * (A.w / wsum); A.y += dy * diff * (A.w / wsum);
        B.x -= dx * diff * (B.w / wsum); B.y -= dy * diff * (B.w / wsum);
      }
    }
    function bilinear(u, v) {
      var c = corners(), a = c[0], b = c[1], cc = c[2], d = c[3];
      return {
        x: (1-u)*(1-v)*a.x + u*(1-v)*b.x + u*v*cc.x + (1-u)*v*d.x,
        y: (1-u)*(1-v)*a.y + u*(1-v)*b.y + u*v*cc.y + (1-u)*v*d.y,
        w: [(1-u)*(1-v), u*(1-v), u*v, (1-u)*v]
      };
    }
    function step() {
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; if (!p.w) continue;
        var vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED);
        var vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + GRAVITY;
      }
      if (drag) {
        var g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
        corners().forEach(function (p, i) { var k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
      }
      for (var n = 0; n < 14; n++) solve();
    }
    function render() {
      var c = corners(), TL = c[0], TR = c[1], BR = c[2], BL = c[3];
      var ax = (TR.x - TL.x) / W, ay = (TR.y - TL.y) / W, bx = (BL.x - TL.x) / H, by = (BL.y - TL.y) / H;
      card.style.transform = "matrix(" + ax + "," + ay + "," + bx + "," + by + "," + TL.x + "," + TL.y + ")";
      var cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
      var ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
      inner.style.transform = "perspective(900px) rotateY(" + ry + "deg) rotateX(" + rx + "deg)";
      holo.style.setProperty("--gx", (50 + ry * 1.5 + Math.atan2(ay, ax) * 60) + "%");
      holo.style.setProperty("--gy", (50 + rx * 1.5) + "%");
      var d = "M " + pts[0].x + " " + (pts[0].y - (LIFT < 10 ? 0 : 60)) + " L " + pts[0].x + " " + pts[0].y;
      for (var i = 1; i < SEGMENTS; i++) d += " Q " + pts[i].x + " " + pts[i].y + " " + (pts[i].x + pts[i+1].x) / 2 + " " + (pts[i].y + pts[i+1].y) / 2;
      d += " L " + pts[SEGMENTS].x + " " + (pts[SEGMENTS].y + 6);
      strap.setAttribute("d", d);
      if (pin) { pin.setAttribute("cx", pts[0].x); pin.setAttribute("cy", pts[0].y + 2); pin.setAttribute("r", LIFT < 10 ? 7 : 0); }
      var moving = Math.abs(cxv) + Math.abs(cyv);
      settled = moving < 0.15 && !drag ? settled + 1 : 0;
      if (!hasDragged) {
        hint.style.left = ((BR.x + BL.x) / 2) + "px"; hint.style.top = (Math.max(BR.y, BL.y) + 18) + "px";
        hint.classList.toggle("show", settled > 30);
      }
    }
    function loop() {
      step(); render();
      if ((settled > 90 && !drag) || !visible) { running = false; return; }
      requestAnimationFrame(loop);
    }
    function wake() { settled = 0; if (!running) { running = true; requestAnimationFrame(loop); } }

    function local(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    card.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      var p = local(e), c = corners(), TL = c[0], TR = c[1], BL = c[3];
      var ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
      drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), x: p.x, y: p.y };
      card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
      if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); }
      wake();
    });
    card.addEventListener("pointermove", function (e) { if (drag) { var p = local(e); drag.x = p.x; drag.y = p.y; } });
    function release() {
      if (!drag) return;
      drag = null; card.classList.remove("dragging");
      pts.forEach(function (p) { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); });
      wake();
    }
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    addEventListener("resize", function () {
      if (!anchor) return;
      var nw = card.offsetWidth;
      if (nw !== W) { build(); render(); wake(); return; }
      var nx = stage.clientWidth * 0.5, dx = nx - anchor.x;
      pts.forEach(function (p) { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx; wake();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) wake(); }).observe(stage);
    }
    var img = $(".idcard__photo img", stage);
    function start() { build(); render(); wake(); }
    if (img.complete) start(); else { img.addEventListener("load", start); img.addEventListener("error", start); }
  })();

  /* ================= 2. Cursor follower ring ================= */
  (function cursor() {
    if (!finePointer || reduceMotion) return;
    var el = document.createElement("div");
    el.className = "cur"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<i class="cur__halo"></i><i class="cur__ring"></i><i class="cur__dot"></i>';
    document.body.appendChild(el);
    var dot = $(".cur__dot", el), ring = $(".cur__ring", el), halo = $(".cur__halo", el);
    var mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my, raf = 0, idle = 0;
    var HOT = "a,button,[role=button],input,select,textarea,label,summary,.idcard,video";
    function tick() {
      rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2); hx = lerp(hx, mx, 0.12); hy = lerp(hy, my, 0.12);
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      halo.style.transform = "translate3d(" + hx + "px," + hy + "px,0)";
      idle = Math.abs(hx - mx) + Math.abs(hy - my) < 0.3 ? idle + 1 : 0;
      raf = idle > 20 ? 0 : requestAnimationFrame(tick);
    }
    addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY; el.classList.add("on");
      var t = e.target;
      el.classList.toggle("hot", !!(t && t.closest && t.closest(HOT)));
      idle = 0; if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () { el.classList.remove("on"); });
    var mo = new MutationObserver(function () { el.classList.toggle("hide", document.documentElement.classList.contains("venom-engaged")); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  })();

  /* ================= 3. Floating "let's talk" button ================= */
  (function collab() {
    var hit = document.createElement("a");
    hit.className = "venom-hit"; hit.href = CONFIG.collabLink; hit.textContent = CONFIG.collabLabel;
    hit.setAttribute("aria-label", "Let's talk: go to contact details");
    document.body.appendChild(hit);

    // hide the floating button once the contact section is on screen (it has its own buttons)
    var contact = document.getElementById("contact");
    if (contact && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        document.documentElement.classList.toggle("near-contact", en[0].isIntersecting);
      }, { rootMargin: "0px 0px -20% 0px" }).observe(contact);
    }
    if (!finePointer || reduceMotion) return;

    var frame = document.createElement("iframe");
    frame.className = "venom-frame"; frame.title = "Let's talk button"; frame.setAttribute("aria-hidden", "true"); frame.tabIndex = -1;
    document.body.appendChild(frame);
    var geo = null, ready = false, rect = null;
    var SLOW = "fx-goo-slow";
    try { if (localStorage.getItem(SLOW) === "1") { frame.remove(); return; } } catch (e) {}

    function gpuFastEnough() {
      try {
        var w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
        var probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
        var sync = function () { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); };
        v._debug.paused = true; sync();
        var t = [];
        for (var i = 0; i < 5; i++) { var s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
        v._debug.paused = false;
        t.sort(function (a, b) { return a - b; });
        return t[2] < 10;
      } catch (e) { return false; }
    }
    function measure() { rect = frame.getBoundingClientRect(); }
    function place() {
      if (!geo || !ready) return;
      measure();
      hit.style.left = (rect.left + geo.cx - geo.hw) + "px"; hit.style.top = (rect.top + geo.cy - geo.hh) + "px";
      hit.style.width = (geo.hw * 2) + "px"; hit.style.height = (geo.hh * 2) + "px";
    }
    function send(t, e) {
      if (!ready || !rect || !frame.contentWindow) return;
      frame.contentWindow.postMessage({ venom: "ptr", t: t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
    }
    addEventListener("pointermove", function (e) { send("move", e); }, { passive: true });
    addEventListener("pointerdown", function (e) { send("down", e); }, { passive: true });
    addEventListener("pointerup", function (e) { send("up", e); }, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () { send("leave"); });
    addEventListener("blur", function () { send("leave"); });
    addEventListener("resize", function () { measure(); send("layout"); place(); });
    addEventListener("message", function (m) {
      if (m.source !== frame.contentWindow || !m.data) return;
      var d = m.data;
      if (d.venom === "layout") { geo = d; place(); }
      if (d.venom === "ready") setTimeout(function () {
        if (!gpuFastEnough()) { frame.remove(); try { localStorage.setItem(SLOW, "1"); } catch (e) {} return; }
        ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
      }, 400);
      if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) send("leave"); });
    var go = function () { frame.src = "collab/venom.html?label=" + encodeURIComponent(CONFIG.collabLabel); };
    setTimeout(function () { ("requestIdleCallback" in window) ? requestIdleCallback(go, { timeout: 3000 }) : go(); }, 3500);
  })();
})();

/* Gentle extras: scroll progress, tucking header, pipeline steps, copy email */
(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar=document.querySelector(".sprog i"),top=document.querySelector(".top");
  var lastY=window.scrollY,ticking=false;
  function onScroll(){
    var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
    if(bar)bar.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")";
    if(top){
      var inNav=top.contains(document.activeElement);
      if(y>140&&y>lastY+4&&!inNav)top.classList.add("tuck");
      else if(y<lastY-4||y<=140)top.classList.remove("tuck");
    }
    lastY=y;ticking=false;
  }
  addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  addEventListener("resize",onScroll);
  if(top)top.addEventListener("focusin",function(){top.classList.remove("tuck")});
  onScroll();

  var pipe=document.querySelector(".pipe");
  if(pipe){
    var steps=[].slice.call(pipe.children);
    if(reduce||!("IntersectionObserver" in window)){document.documentElement.classList.add("no-pipe");steps.forEach(function(s){s.classList.add("on")})}
    else{
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}});
        var n=steps.filter(function(s){return s.classList.contains("on")}).length;
        pipe.style.setProperty("--fill",n<=1?0:(n-1)/(steps.length-1));
      },{rootMargin:"0px 0px -22% 0px",threshold:.6});
      steps.forEach(function(s){io.observe(s)});
    }
  }

  document.querySelectorAll(".copymail").forEach(function(b){
    var t=b.querySelector(".copymail__t"),txt=b.getAttribute("data-copy"),timer;
    b.addEventListener("click",function(){
      function ok(){b.classList.add("done");t.textContent="Copied";clearTimeout(timer);timer=setTimeout(function(){b.classList.remove("done");t.textContent="Copy email"},2000)}
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(ok,fallback);else fallback();
      function fallback(){var a=document.createElement("textarea");a.value=txt;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}a.remove()}
    });
    b.setAttribute("aria-live","polite");
  });
})();
