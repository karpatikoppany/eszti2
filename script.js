// script.js

/* ---------------------------
   Slides / story data
--------------------------- */
const slides = [
  { badge: "Szia, Cuki 💗", title: "Igeen, Te. 😊", text: "Megnyitottad ezt az oldalt… és ezzel elindítottál valamit, ami (remélem) mosolyt csal az arcodra." },
  { badge: "Tudom, már beszéltük 💌", title: "Szerelmes levélből, versből, novellából volt már..", text: "Én meg gondoltam… csináljunk inkább valami egyedit." },
  { badge: "És igen, muszáj megemlítenem 🌙", title: "Olyan gyönyörű szép szemeid vannak:", text: "amitől mindig elfelejtem mit akarok mondani, meg igazából minden mást ami létezik a világon." },
  { badge: "Nem ígérek nagy szavakat 💞", title: "Csak az apróságokat", text: "nevetést, figyelmet, és azt, hogy mindig legyen valaki, aki kíváncsi arra, hogy milyen napod volt😁" },
  { title: "Én;P"},
  { badge: "De térjünk is a lényegre ✨", title: "Gondoltam elhívnálak randevúzni."}, 
  { badge: "Bár talán ez nem akkora meglepetés", title: "De valentin napkor lehet ez kicsit különlegesebb", text: "Főleg, hogy így volt okom ezt a kis projektet is megcsinálni;)"},
  { badge: "Sose tettem még fel ilyen kérdést", title: "De hát egyszer mindent ki kell próbálni.", final: true},
  
];

let idx = 0;
let busy = false;

/* ---------------------------
   DOM references (story slider)
--------------------------- */
const viewport = document.getElementById("pageViewport");
const track = document.getElementById("pageTrack");

const pageA = document.getElementById("pageA");
const pageB = document.getElementById("pageB");
const cardA = pageA.querySelector(".card");
const cardB = pageB.querySelector(".card");

const badgeTextA = document.getElementById("badgeTextA");
const titleA = document.getElementById("titleA");
const textA = document.getElementById("textA");
const progressA = document.getElementById("progressA");
const nextBtnA = document.getElementById("nextBtnA");

const badgeTextB = document.getElementById("badgeTextB");
const titleB = document.getElementById("titleB");
const textB = document.getElementById("textB");
const progressB = document.getElementById("progressB");
const nextBtnB = document.getElementById("nextBtnB");

/* ---------------------------
   DOM references (question overlay)
--------------------------- */
const questionOverlay = document.getElementById("questionOverlay");
const questionActions = document.getElementById("questionActions");
const questionBadge = document.getElementById("questionBadge");
const questionNote = document.getElementById("questionNote");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

/* ---------------------------
   Background hearts
--------------------------- */
const bgHearts = document.getElementById("bgHearts");
const bgChars = ["💗","💖","💘","💝","💞","💕","💓","❤️"];

/* ---------------------------
   Story slider functions
--------------------------- */
function setButton(btn, isFinal){
  if (isFinal) {
    btn.textContent = "Szóval térjünk is inkább a lényegre";
  } else {
    btn.innerHTML = `Tovább
      <svg class="btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 18l6-6-6-6" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }
}

function fillPageA(slide){
  badgeTextA.textContent = slide.badge;
  titleA.textContent = slide.title;
  textA.textContent = slide.text;
  progressA.textContent = `${idx + 1} / ${slides.length}`;
  setButton(nextBtnA, !!slide.final);
}

function fillPageB(slide, virtualIndex){
  badgeTextB.textContent = slide.badge;
  titleB.textContent = slide.title;
  textB.textContent = slide.text;
  progressB.textContent = `${virtualIndex + 1} / ${slides.length}`;
  setButton(nextBtnB, !!slide.final);
}

function renderInitial(){
  const s = slides[idx];
  fillPageA(s);

  const nextIndex = s.final ? 0 : Math.min(idx + 1, slides.length - 1);
  fillPageB(slides[nextIndex], nextIndex);

  track.style.transform = "translateX(0%)";
  cardA.classList.remove("outgoing","incoming");
  cardB.classList.remove("outgoing","incoming");

  questionOverlay.classList.remove("active");
  questionOverlay.setAttribute("aria-hidden", "true");
}

function showQuestionOverlay(){
  busy = true;
  questionOverlay.classList.add("active");
  questionOverlay.setAttribute("aria-hidden", "false");
  resetNoButtonState();
  setTimeout(() => yesBtn?.focus(), 250);
}

function next(){
  if (busy) return;

  if (slides[idx]?.final) {
    showQuestionOverlay();
    return;
  }

  busy = true;

  const nextIndex = Math.min(idx + 1, slides.length - 1);
  fillPageB(slides[nextIndex], nextIndex);

  cardA.classList.add("outgoing");
  cardB.classList.add("incoming");

  viewport.classList.add("is-animating");
  track.style.transform = "translateX(-50%)";

  const durStr = getComputedStyle(document.documentElement).getPropertyValue("--slide-duration").trim();
  const durMs = parseFloat(durStr) || 820;

  setTimeout(() => {
    idx = nextIndex;
    fillPageA(slides[idx]);

    const afterIndex = slides[idx].final ? 0 : Math.min(idx + 1, slides.length - 1);
    fillPageB(slides[afterIndex], afterIndex);

    viewport.classList.remove("is-animating");
    track.style.transform = "translateX(0%)";

    requestAnimationFrame(() => {
      cardA.classList.remove("outgoing");
      cardB.classList.remove("incoming");
    });

    busy = false;
  }, durMs + 60);
}

/* ---------------------------
   Event handlers (story)
--------------------------- */
nextBtnA.addEventListener("click", next);
nextBtnB.addEventListener("click", next);

document.addEventListener("keydown", (e) => {
  if (questionOverlay.classList.contains("active")) return;
  if (e.code === "Space" || e.code === "Enter") {
    e.preventDefault();
    next();
  }
});

/* ---------------------------
   Background hearts logic
--------------------------- */
function spawnBgHeart(){
  const h = document.createElement("div");
  h.className = "bg-heart";
  h.textContent = bgChars[Math.floor(Math.random()*bgChars.length)];

  const left = Math.random() * 100;
  const size = 14 + Math.random() * 18;
  const duration = 6 + Math.random() * 6;
  const drift = (-40 + Math.random() * 80);

  h.style.left = left + "vw";
  h.style.fontSize = size + "px";
  h.style.animationDuration = duration + "s";
  h.style.setProperty("--drift", drift + "px");
  h.style.opacity = (0.35 + Math.random() * 0.45).toFixed(2);

  bgHearts.appendChild(h);
  setTimeout(() => h.remove(), duration * 1000);
}

/* ---------------------------
   Init
--------------------------- */
renderInitial();
setInterval(spawnBgHeart, 900);
for (let i = 0; i < 12; i++) setTimeout(spawnBgHeart, i * 70);


/* =========================================================
   NO button logic (modalon belül, csúszós menekülés)
========================================================= */

let noClicks = 0;
let evading = false;

const noTexts_2_to_9 = [
  "Kitartó vagy mondhatom, nagyon nem szeretnél az lenni?🫣",
  "Na most már szerintem csak félrenyomtál...🙄",
  "Csak az idegeimmel szeretnél játszani? 😅",
  "JÓ, AKKOR NEM MEGYÜNK",
  "Még mindig a nem? Kíváncsi se vagy, mi lehet az igen mögött?👀",
  "Lehet, jobban jársz, ha mégis az igenre kattintasz😉",
  "Megígérem, hogy nem bánod meg",
  "Na most már tényleg… Igen? 💗"
];

let lastPointer = { x: null, y: null };
let lastNoPos = { x: null, y: null };

const EVADE_STEP = 190;
const MIN_DIST_BETWEEN_POS = 150;
const MIN_DIST_FROM_CURSOR = 160;
const AVOID_YES_MARGIN = 26;
const PADDING = 10;

const NO_MIN_SCALE = 0.55;
const YES_MAX_SCALE = 1.45;

function resetNoButtonState(){
  noClicks = 0;
  evading = false;

  noBtn.classList.remove("evading");
  noBtn.style.left = "";
  noBtn.style.top = "";

  noBtn.style.transform = "scale(1)";
  yesBtn.style.transform = "scale(1)";

  lastNoPos = { x: null, y: null };

  questionBadge.textContent = "Az óriási kérdés, minek hallatán mindenki tűkön ül  💘";

  yesBtn.disabled = false;
  noBtn.disabled = false;
}

function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }
function dist(ax, ay, bx, by){ return Math.hypot(ax - bx, ay - by); }

function rotateVec(x, y, degrees){
  const r = degrees * Math.PI / 180;
  const c = Math.cos(r), s = Math.sin(r);
  return { x: x * c - y * s, y: x * s + y * c };
}

function getPointerInArea(e){
  const area = questionActions.getBoundingClientRect();
  const clientX = e?.clientX ?? (area.left + area.width / 2);
  const clientY = e?.clientY ?? (area.top + area.height / 2);
  return { x: clientX - area.left, y: clientY - area.top };
}

function rectFromPos(x, y, w, h){ return { left: x, top: y, right: x + w, bottom: y + h }; }
function rectInflate(r, m){ return { left: r.left - m, top: r.top - m, right: r.right + m, bottom: r.bottom + m }; }
function rectsIntersect(a, b){
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

function getYesRectInArea(){
  const area = questionActions.getBoundingClientRect();
  const y = yesBtn.getBoundingClientRect();
  return {
    left: y.left - area.left,
    top: y.top - area.top,
    right: y.right - area.left,
    bottom: y.bottom - area.top
  };
}

function getNoSizeLayout(){
  return { w: noBtn.offsetWidth, h: noBtn.offsetHeight };
}

function clampPosToArea(x, y, w, h, areaW, areaH){
  const minX = PADDING;
  const minY = PADDING;
  const maxX = Math.max(PADDING, areaW - w - PADDING);
  const maxY = Math.max(PADDING, areaH - h - PADDING);
  return { x: clamp(x, minX, maxX), y: clamp(y, minY, maxY) };
}

function isValidNoPos(x, y, w, h, areaW, areaH, pointerXY){
  if (x < 0 || y < 0 || x + w > areaW || y + h > areaH) return false;

  const yesR = rectInflate(getYesRectInArea(), AVOID_YES_MARGIN);
  const noR = rectFromPos(x, y, w, h);
  if (rectsIntersect(noR, yesR)) return false;

  if (pointerXY && pointerXY.x != null && pointerXY.y != null) {
    const cx = x + w/2;
    const cy = y + h/2;
    if (dist(cx, cy, pointerXY.x, pointerXY.y) < MIN_DIST_FROM_CURSOR) return false;
  }

  if (lastNoPos.x != null && lastNoPos.y != null) {
    if (dist(x, y, lastNoPos.x, lastNoPos.y) < MIN_DIST_BETWEEN_POS) return false;
  }

  return true;
}

function placeNoAt(x, y){
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  lastNoPos = { x, y };
}

function ensureVerticalComponent(vx, vy){
  const minAbsY = 0.35;
  if (Math.abs(vy) >= minAbsY) return { vx, vy };

  const sign = (vy === 0) ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(vy);
  const newVy = sign * minAbsY;
  const newVx = vx;

  const len = Math.hypot(newVx, newVy);
  return { vx: newVx / len, vy: newVy / len };
}

function intelligentFallback(areaW, areaH, w, h, pointerXY){
  const tries = 32;
  const px = pointerXY?.x ?? areaW/2;
  const py = pointerXY?.y ?? areaH/2;

  for (let i = 0; i < tries; i++) {
    const angle = (i * (360 / tries)) * Math.PI / 180;
    const radius = MIN_DIST_FROM_CURSOR + 70 + (i % 6) * 16;

    const cx = px + Math.cos(angle) * radius;
    const cy = py + Math.sin(angle) * radius;

    let x = cx - w/2;
    let y = cy - h/2;
    ({x,y} = clampPosToArea(x, y, w, h, areaW, areaH));

    if (!isValidNoPos(x, y, w, h, areaW, areaH, pointerXY)) continue;
    placeNoAt(x, y);
    return;
  }

  const x = clamp((areaW - w)/2, PADDING, areaW - w - PADDING);
  const y = clamp((areaH - h)/2, PADDING, areaH - h - PADDING);
  placeNoAt(x, y);
}

function evadeFromPointer(pointerXY){
  const area = questionActions.getBoundingClientRect();
  const areaW = area.width;
  const areaH = area.height;

  const { w, h } = getNoSizeLayout();

  let curX = lastNoPos.x;
  let curY = lastNoPos.y;
  if (curX == null || curY == null) {
    curX = clamp((areaW - w)/2, PADDING, areaW - w - PADDING);
    curY = clamp((areaH - h)/2, PADDING, areaH - h - PADDING);
  }

  const curCx = curX + w/2;
  const curCy = curY + h/2;

  const px = pointerXY?.x ?? areaW/2;
  const py = pointerXY?.y ?? areaH/2;

  let vx = curCx - px;
  let vy = curCy - py;

  if (Math.abs(vx) < 0.0001 && Math.abs(vy) < 0.0001) {
    vx = 1;
    vy = -0.6;
  }

  let len = Math.hypot(vx, vy);
  vx /= len;
  vy /= len;

  ({ vx, vy } = ensureVerticalComponent(vx, vy));

  const angles = [0, 20, -20, 40, -40, 65, -65, 90, -90, 120, -120, 150, -150, 180];

  for (const a of angles) {
    const rv = rotateVec(vx, vy, a);

    const targetCx = curCx + rv.x * EVADE_STEP;
    const targetCy = curCy + rv.y * EVADE_STEP;

    let x = targetCx - w/2;
    let y = targetCy - h/2;
    ({x,y} = clampPosToArea(x, y, w, h, areaW, areaH));

    if (!isValidNoPos(x, y, w, h, areaW, areaH, pointerXY)) continue;
    placeNoAt(x, y);
    return;
  }

  intelligentFallback(areaW, areaH, w, h, pointerXY);
}

function enableEvadeMode(){
  evading = true;
  noBtn.classList.add("evading");

  const area = questionActions.getBoundingClientRect();
  const { w, h } = getNoSizeLayout();

  const startX = clamp((area.width - w)/2, PADDING, area.width - w - PADDING);
  const startY = clamp(10, PADDING, area.height - h - PADDING);

  placeNoAt(startX, startY);

  questionBadge.textContent = "A játékos időnek vége 😄";
  questionNote.textContent = "Na így nyomj a nemre öcskös 😉";
}

function applyScalingForClicks(count){
  if (count < 10) {
    noBtn.style.transform = "scale(1)";
    yesBtn.style.transform = "scale(1)";
    return;
  }

  const t = clamp((count - 10) / 5, 0, 1);

  const noScale = 1 - t * (1 - NO_MIN_SCALE);
  const yesScale = 1 + t * (YES_MAX_SCALE - 1);

  noBtn.style.transform = `scale(${noScale.toFixed(3)})`;
  yesBtn.style.transform = `scale(${yesScale.toFixed(3)})`;
}

function handleNoClick(e){
  if (evading) {
    e?.preventDefault();
    e?.stopPropagation();
    const p = lastPointer.x == null ? getPointerInArea(e) : lastPointer;
    evadeFromPointer(p);
    return;
  }

  noClicks += 1;

  if (noClicks === 1) {
    alert("Gondoltam, először ide kattintasz, hogy kipróbáld mi lesz, te kis csibész");
    questionNote.textContent = "Mégegyszer a nemre? Milyen dolog ez?😟";
    return;
  }

  if (noClicks >= 2 && noClicks <= 9) {
    const msg = noTexts_2_to_9[(noClicks - 2) % noTexts_2_to_9.length];
    questionNote.textContent = msg;
    return;
  }

  if (noClicks >= 10 && noClicks <= 15) {
    questionNote.textContent = `Oké… ha így szeretnél játszani 🙄😅 `;
    applyScalingForClicks(noClicks);

    if (noClicks === 15) {
      enableEvadeMode();
      const p = lastPointer.x == null
        ? { x: questionActions.clientWidth / 2, y: questionActions.clientHeight / 2 }
        : lastPointer;
      evadeFromPointer(p);
    }
  }
}

questionActions.addEventListener("pointermove", (e) => {
  if (!questionOverlay.classList.contains("active")) return;
  lastPointer = getPointerInArea(e);

  if (!evading) return;

  const area = questionActions.getBoundingClientRect();
  const { w, h } = getNoSizeLayout();
  const x = lastNoPos.x ?? (area.width - w)/2;
  const y = lastNoPos.y ?? (area.height - h)/2;
  const cx = x + w/2;
  const cy = y + h/2;

  if (dist(cx, cy, lastPointer.x, lastPointer.y) < MIN_DIST_FROM_CURSOR) {
    evadeFromPointer(lastPointer);
  }
});

noBtn.addEventListener("click", handleNoClick);

noBtn.addEventListener("pointerenter", (e) => {
  if (!evading) return;
  e.preventDefault();
  const p = getPointerInArea(e);
  lastPointer = p;
  evadeFromPointer(p);
});

noBtn.addEventListener("pointerdown", (e) => {
  if (!evading) return;
  e.preventDefault();
  e.stopPropagation();
  const p = getPointerInArea(e);
  lastPointer = p;
  evadeFromPointer(p);
});

window.addEventListener("resize", () => {
  if (!questionOverlay.classList.contains("active")) return;
  if (!evading) return;

  const area = questionActions.getBoundingClientRect();
  const { w, h } = getNoSizeLayout();

  let x = lastNoPos.x ?? (area.width - w)/2;
  let y = lastNoPos.y ?? (area.height - h)/2;
  ({x,y} = clampPosToArea(x, y, w, h, area.width, area.height));

  const p = lastPointer.x == null ? { x: area.width/2, y: area.height/2 } : lastPointer;
  if (!isValidNoPos(x, y, w, h, area.width, area.height, p)) {
    lastNoPos = { x, y };
    evadeFromPointer(p);
    return;
  }

  placeNoAt(x, y);
});

/* =========================================================
   YES behavior: fireworks + message + image placeholder
========================================================= */

/** Create overlay + canvas if not present in HTML (so no HTML edits needed) */
let yesOverlay = document.getElementById("yesOverlay");
let fireworksCanvas = document.getElementById("fireworksCanvas");

function ensureYesUI(){
  if (!fireworksCanvas) {
    fireworksCanvas = document.createElement("canvas");
    fireworksCanvas.id = "fireworksCanvas";
    document.body.appendChild(fireworksCanvas);
  }

  if (!yesOverlay) {
  yesOverlay = document.createElement("div");
  yesOverlay.id = "yesOverlay";
  yesOverlay.className = "yes-overlay";
  yesOverlay.innerHTML = `
    <div class="yes-card">
      <div class="question-badge">🎉 Yippie!</div>
      <div class="yes-title">Szóval ez egy randi;) Részleteket megbeszéljük 💖</div>
      <div class="yes-sub">Im gonna find your choo</div>

      <img class="yes-image" src="./kep.png" alt="Kép">
    </div>
  `;

  document.body.appendChild(yesOverlay);
}
}

/* Simple fireworks/confetti particle system */
let fwCtx = null;
let fwW = 0, fwH = 0;
let fwRunning = false;
let particles = [];
let lastTs = 0;

function resizeFireworks(){
  if (!fireworksCanvas) return;
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  fwW = window.innerWidth;
  fwH = window.innerHeight;
  fireworksCanvas.width = Math.floor(fwW * dpr);
  fireworksCanvas.height = Math.floor(fwH * dpr);
  fireworksCanvas.style.width = fwW + "px";
  fireworksCanvas.style.height = fwH + "px";
  fwCtx = fireworksCanvas.getContext("2d");
  fwCtx.setTransform(dpr,0,0,dpr,0,0);
}

function rand(min, max){ return min + Math.random() * (max - min); }

function addBurst(x, y, count){
  // fireworks-like burst + a few hearts
  const types = ["dot","dot","dot","heart"];
  for (let i = 0; i < count; i++){
    const a = rand(0, Math.PI * 2);
    const sp = rand(220, 520);
    const t = types[Math.floor(Math.random()*types.length)];

    particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      g: 520,
      drag: 0.985,
      life: rand(0.9, 1.4),
      age: 0,
      size: t === "heart" ? rand(10, 16) : rand(2.2, 3.6),
      kind: t
    });
  }
}

function addConfettiRain(count){
  for (let i = 0; i < count; i++){
    particles.push({
      x: rand(0, fwW),
      y: rand(-40, -10),
      vx: rand(-40, 40),
      vy: rand(160, 340),
      g: 260,
      drag: 0.995,
      life: rand(1.2, 2.2),
      age: 0,
      size: rand(2.2, 4.4),
      kind: "dot"
    });
  }
}

function drawHeart(ctx, x, y, s, alpha){
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(s/18, s/18);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(0, 0, -8, 0, -8, 6);
  ctx.bezierCurveTo(-8, 12, 0, 15, 0, 18);
  ctx.bezierCurveTo(0, 15, 8, 12, 8, 6);
  ctx.bezierCurveTo(8, 0, 0, 0, 0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function colorFor(p){
  // keep it pink-ish (no CSS colors needed)
  const palette = [
    "rgba(255,59,141,ALPHA)",   // accent
    "rgba(255,111,178,ALPHA)",  // accent2
    "rgba(255,182,213,ALPHA)",  // bg-ish
    "rgba(255,255,255,ALPHA)"   // sparkle
  ];
  return palette[Math.floor(Math.random()*palette.length)];
}

function stepFireworks(ts){
  if (!fwRunning || !fwCtx) return;
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.033, (ts - lastTs) / 1000);
  lastTs = ts;

  // fade the canvas (nice trailing effect)
  fwCtx.fillStyle = "rgba(255, 214, 231, 0.14)";
  fwCtx.fillRect(0, 0, fwW, fwH);

  for (let i = particles.length - 1; i >= 0; i--){
    const p = particles[i];
    p.age += dt;

    // physics
    p.vx *= Math.pow(p.drag, dt * 60);
    p.vy *= Math.pow(p.drag, dt * 60);
    p.vy += p.g * dt;

    p.x += p.vx * dt;
    p.y += p.vy * dt;

    const t = p.age / p.life;
    const alpha = Math.max(0, 1 - t);

    // draw
    if (p.kind === "heart"){
      fwCtx.fillStyle = colorFor(p).replace("ALPHA", alpha.toFixed(3));
      drawHeart(fwCtx, p.x, p.y, p.size, alpha);
    } else {
      fwCtx.fillStyle = colorFor(p).replace("ALPHA", alpha.toFixed(3));
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
    }

    // remove
    if (p.age >= p.life || p.y > fwH + 80) {
      particles.splice(i, 1);
    }
  }

  // stop automatically when empty
  if (particles.length === 0){
    // leave a short afterglow then stop
    setTimeout(() => {
      fwRunning = false;
      if (fwCtx){
        fwCtx.clearRect(0,0,fwW,fwH);
      }
    }, 420);
  } else {
    requestAnimationFrame(stepFireworks);
  }
}

function startFireworksShow(){
  ensureYesUI();
  resizeFireworks();

  fwRunning = true;
  lastTs = 0;
  particles = [];

  // initial burst(s)
  addBurst(fwW * 0.30, fwH * 0.42, 46);
  addBurst(fwW * 0.70, fwH * 0.46, 46);
  addBurst(fwW * 0.50, fwH * 0.34, 56);

  // a bit of rain
  addConfettiRain(90);

  requestAnimationFrame(stepFireworks);

  // add a few timed bursts
  let k = 0;
  const burstTimer = setInterval(() => {
    if (!fwRunning) { clearInterval(burstTimer); return; }
    k++;
    addBurst(rand(fwW*0.18, fwW*0.82), rand(fwH*0.20, fwH*0.55), 44);
    if (k >= 4) clearInterval(burstTimer);
  }, 420);
}

function onYes(){
  // stop NO system cleanly
  evading = false;
  noBtn.classList.remove("evading");
  noBtn.style.left = "";
  noBtn.style.top = "";
  lastNoPos = { x: null, y: null };

  // disable buttons to avoid spam
  yesBtn.disabled = true;
  noBtn.disabled = true;

  // hide question overlay (optional: you can keep it visible; I fade it out)
  questionOverlay.classList.remove("active");
  questionOverlay.setAttribute("aria-hidden", "true");

  // show yes overlay + fireworks
  ensureYesUI();
  yesOverlay.classList.add("active");

  startFireworksShow();
}

yesBtn.addEventListener("click", onYes);

window.addEventListener("resize", () => {
  // keep fireworks canvas sharp
  if (fireworksCanvas) resizeFireworks();
});
