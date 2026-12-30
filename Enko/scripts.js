/* =========================================================
   ENKO scroll story
   1. Edit SCENES below (text + image or video per scene).
   2. Scrolling moves a "progress" value from 0 to 1.
   3. Progress decides which scene is visible, how much it
      zooms, and which text is shown.
   ========================================================= */

const SCENES = [
  { tag: "Our brand",
    title: "Welcome to ENKO",
    text: "Comfort meets everyday style. Simple pieces, relaxed fits, and comfort for every day.",
    cta: "Discover our story",
    panelLabel: "The idea", panelText: "Dressing well doesn't have to be complicated.",
    image: "image/cloth.png", fallback: "#d9b58a" },

  { tag: "The fabric",
    title: "Soft, heavy cotton",
    text: "Brushed fleece that holds its shape wash after wash, and feels good from the first wear.",
    cta: "See the fabrics",
    panelLabel: "Material", panelText: "Heavyweight cotton fleece, brushed inside.",
    image: "image/hoodie.png", fallback: "#8f7456" },

  { tag: "The fit",
    title: "Relaxed, never sloppy",
    text: "Dropped shoulders, easy lengths and wide cuts. Room to move, still clean to look at.",
    cta: "Find your fit",
    panelLabel: "Cut", panelText: "Oversized hoodies, cargo trousers, easy layers.",
    image: "images/shirt.jpg", fallback: "#5b4a3a" },

  { tag: "Everyday",
    title: "Made for your day",
    text: "From the first coffee to the last bus home. Pieces that work with everything you own.",
    cta: "Shop the collection",
    panelLabel: "Wear it", panelText: "Mix and match. Every piece pairs with the next.",
    image: "images/scene4.jpg", fallback: "#2c231c" }
];

const SCROLL_PER_SCENE = 1.2;   // screens of scrolling per scene (bigger = slower)
const ZOOM = 0.08;              // how much each image slowly zooms in

/* ---------- grab elements ---------- */
const $ = id => document.getElementById(id);
const story = document.querySelector(".story");
const holder = document.querySelector(".scenes");
const copy = document.querySelector(".copy");
const panel = $("panel"), meta = document.querySelector(".meta");
const dots = $("dots");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- build the scenes ---------- */
const els = SCENES.map((s, i) => {
  const d = document.createElement("div");
  d.className = "scene";
  d.style.background = s.fallback;               // shows if the image is missing
  if (s.video) {                                 // optional: video that plays as you scroll
    const v = document.createElement("video");
    v.src = s.video; v.muted = true; v.playsInline = true; v.preload = "auto";
    d.appendChild(v); d._video = v;
  } else {
    const img = new Image();
    img.onload = () => { d.style.backgroundImage = url(${s.image}); };
    img.src = s.image;
  }
  holder.appendChild(d);

  const li = document.createElement("li");       // progress dots, clickable
  li.onclick = () => scrollToScene(i);
  dots.appendChild(li);
  return d;
});

/* give the page its scroll distance */
story.style.height = ${SCENES.length * SCROLL_PER_SCENE * 100}vh;

/* ---------- scroll maths ---------- */
let target = 0, current = 0, active = -1;

function readScroll() {
  const max = story.offsetHeight - innerHeight;
  const top = -story.getBoundingClientRect().top;
  target = Math.min(1, Math.max(0, top / max));
}
addEventListener("scroll", readScroll, { passive: true });
addEventListener("resize", readScroll);

function scrollToScene(i) {
  const max = story.offsetHeight - innerHeight;
  const p = (i + 0.5) / SCENES.length;
  scrollTo({ top: story.offsetTop + max * p, behavior: reduce ? "auto" : "smooth" });
}

/* ---------- swap the text when the scene changes ---------- */
function setText(i) {
  const s = SCENES[i];
  copy.classList.add("swap"); panel.classList.add("swap"); meta.classList.add("swap");
  setTimeout(() => {
    $("title").textContent = s.title;
    $("text").textContent = s.text;
    $("cta").textContent = s.cta;
    $("tag").textContent = s.tag;
    $("count").textContent = ${String(i + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")};
    $("panel-label").textContent = s.panelLabel;
    $("panel-text").textContent = s.panelText;
    copy.classList.remove("swap"); panel.classList.remove("swap"); meta.classList.remove("swap");
  }, active === -1 ? 0 : 350);
  [...dots.children].forEach((d, n) => d.classList.toggle("on", n === i));
}

/* ---------- animation loop ---------- */
function frame() {
  // ease toward the target so motion feels smooth, not jumpy
  current += (target - current) * (reduce ? 1 : 0.08);

  const n = SCENES.length;
  const pos = current * n;                        // 0 .. n
  const idx = Math.min(n - 1, Math.floor(pos));
  const local = pos - idx;                        // 0..1 inside the current scene

  // keep the first scene fully visible at the top and the last one at the bottom
  const view = Math.min(n - 0.5, Math.max(0.5, pos));

  els.forEach((el, i) => {
    // how far this scene is from the current position (0 = fully visible)
    const dist = Math.abs(view - (i + 0.5));
    const opacity = Math.max(0, 1 - Math.max(0, dist - 0.18) / 0.32);
    el.style.opacity = opacity;
    const t = Math.min(1, Math.max(0, pos - i));  // personal progress for zoom
    el.style.transform = scale(${1 + ZOOM * t});
    

    if (el._video && el._video.duration) {        // scrub video with scroll
      el._video.currentTime = el._video.duration * Math.min(1, Math.max(0, pos - i));
    }
  });

  if (idx !== active) { setText(idx); active = idx; }

  $("bar").style.width = ${current * 100}%;
  $("hint").style.opacity = current < 0.02 ? 0.8 : 0;
  requestAnimationFrame(frame);
}

readScroll();
current = target;
requestAnimationFrame(frame);