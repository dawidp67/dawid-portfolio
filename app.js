/* ------------------------------------------------------------------
   Portfolio home screen.
   All content lives in APPS / DOCK below: edit text there, the home
   screen, app pages and list view all render from it.
   ------------------------------------------------------------------ */

const CONTACT_EMAIL = "dawidsapps@gmail.com";
const GITHUB_URL = "https://github.com/dawidp67";
const RESUME_URL = ""; // TODO: add resume.pdf to the folder and put "resume.pdf" here

const APPS = [
  {
    id: "studio",
    name: "Studio",
    icon: "assets/icons/studio.png",
    color: "#2f28b8",
    tagline: "A study planner that schedules your work before the deadline, not on it.",
    category: "iOS app · Swift",
    status: "Coming to the App Store",
    stats: [
      ["Platform", "iPhone · iOS 17+"],
      ["Competition", "Congressional App Challenge 2026"],
      ["Built with", "SwiftUI · Appwrite"],
    ],
    links: [
      ["Website", "https://www.getstudio.app"],
      ["Showcase repo", "https://github.com/dawidp67/studio-showcase"],
    ],
    shots: [{ src: "assets/shots/studio-card.webp", frame: "browser", alt: "Studio's share card: your essay isn't due Friday, it's due Tuesday, Wednesday and Thursday." }],
    sections: [
      ["The problem", "Most planners sort assignments by due date, so everything piles up the night before. I wanted a planner that decides which day to actually do the work."],
      ["What I built", "A SwiftUI app with a scheduler that puts each task on the lightest day before it's due, inside a 7-day window and a daily task limit, with strict, balanced or relaxed pacing. It also reads your timetable from a photo, blocks distracting apps during Focus Mode with Apple's Screen Time framework, and has Home and Lock Screen widgets plus a Live Activity."],
      ["The hard part", "Dates. A UTC vs. Central time bug made tasks silently disappear from the Today screen, and fixing it meant tracing every place a date crossed between the app and the server. The other was security: anything that needs a secret, like the AI key or Apple's sign-in key, runs in server functions that only ever act on the signed-in user."],
      ["Stack", "Swift, SwiftUI, WidgetKit, ActivityKit, FamilyControls, Appwrite with Node.js functions, RevenueCat, Sentry, and a Next.js website."],
    ],
  },
  {
    id: "stopby",
    name: "StopBy",
    icon: "assets/icons/stopby.svg",
    color: "#e2366b",
    badge: "New",
    tagline: "My current project. More details soon.", // TODO: one-line pitch
    category: "In development",
    status: "In development",
    stats: [
      ["Status", "Building now"],
      ["Platform", "TODO"],
      ["Built with", "TODO"],
    ],
    links: [],
    shots: [],
    sections: [
      ["What it is", "TODO: what StopBy does and who it's for."],
      ["Why I'm building it", "TODO: the problem it solves."],
    ],
  },
  {
    id: "grader",
    name: "Grader",
    title: "Python Grader",
    icon: "assets/icons/grader.svg",
    color: "#1a1d24",
    tagline: "An autograder my AP CSP teacher uses with two classes.",
    category: "Web app · TypeScript",
    status: "In use",
    stats: [
      ["Students", "~40 across 2 classes"],
      ["Grading time", "Seconds per submit"],
      ["Load tested", "24 students submitting at once"],
    ],
    links: [],
    shots: [
      { src: "assets/shots/grader-submit.webp", frame: "browser", alt: "A student submission showing 2 of 3 tests passed." },
      { src: "assets/shots/grader-gradebook.webp", frame: "browser", alt: "The teacher's gradebook." },
      { src: "assets/shots/grader-editor.webp", frame: "browser", alt: "The assignment editor." },
    ],
    sections: [
      ["The problem", "My AP CSP teacher graded Python by hand. Students waited days to find out their code was wrong."],
      ["What I built", "Students write Python in the browser and press Submit. The server runs hidden tests and shows a grade within seconds. The teacher gets a gradebook, a CSV export for Schoology, and integrity signals for work that might not be the student's own."],
      ["The hard part", "Running untrusted code from 40 teenagers on a server. Every submission runs in a fresh, locked-down process with no network, no file writes and no secrets, and there's a test suite of attacks it has to survive. The same Python runtime (Pyodide) runs in the browser and on the server, so code that works on Run works on Submit."],
      ["Stack", "TypeScript, React, Fastify, PostgreSQL, Pyodide, Playwright and Vitest tests, GitHub Actions with a secret scan, deployed on Heroku."],
    ],
  },
  {
    id: "studyhub",
    name: "Study Hub",
    title: "AP World Study Hub",
    icon: "assets/icons/studyhub.svg",
    color: "#a3263a",
    tagline: "A study site I build a new chapter for every week of AP World History.",
    category: "Website · JavaScript",
    status: "Live",
    stats: [
      ["Chapters", "8 and counting"],
      ["Study tools", "5 per chapter"],
      ["Hosting", "Vercel"],
    ],
    links: [["Open the site", "https://dawidapworldstudy.vercel.app"]],
    shots: [
      { src: "assets/shots/hub-cheatsheet.webp", frame: "phone", alt: "Chapter 18 cheat sheet." },
      { src: "assets/shots/hub-flashcards.webp", frame: "phone", alt: "Flashcards for Chapter 18." },
      { src: "assets/shots/hub-quiz.webp", frame: "phone", alt: "Quiz settings, including a matching mode." },
    ],
    sections: [
      ["The problem", "Each AP World chapter has 70+ terms and the tests mix multiple choice with vocab matching. Flipping through the textbook wasn't cutting it."],
      ["What I built", "One page per chapter with a cheat sheet ranked by how likely each term is to be tested, flashcards with starring, a quiz that practices the exact matching format our tests use, and a timeline. Progress saves on your device."],
      ["Stack", "A single HTML, CSS and JavaScript file per site, no framework, deployed on Vercel from GitHub."],
    ],
  },
  {
    id: "pickyup",
    name: "PickyUp",
    icon: "assets/icons/pickyup.svg",
    color: "#1565d8",
    tagline: "Find and join pickup soccer and basketball games near you.",
    category: "iOS app · Swift",
    status: "Open source",
    stats: [
      ["Platform", "iPhone"],
      ["Built with", "SwiftUI · Firebase"],
      ["Features", "Map, RSVPs, friends, group chat"],
    ],
    links: [["View on GitHub", "https://github.com/dawidp67/PickyUp"]],
    shots: [],
    sections: [
      ["The problem", "Pickup games get organized in scattered group chats, so if you're not in the right chat you never hear about them."],
      ["What I built", "An iOS app that shows nearby games on a map. You can RSVP, add friends and chat with everyone who's going."],
      ["Stack", "Swift, SwiftUI, MapKit, Firebase Auth and Firestore."],
    ],
  },
  {
    id: "sideline",
    name: "Sideline",
    title: "Sideline Replay",
    icon: "assets/icons/sideline.svg",
    color: "#1d7a3c",
    badge: "Soon",
    tagline: "Live instant replay for my school's football team, on iPads they already own.",
    category: "iPad app · Swift",
    status: "Planned",
    stats: [
      ["Devices", "4 iPads"],
      ["Cloud servers", "0"],
      ["Target", "Fall 2027 season"],
    ],
    links: [],
    shots: [],
    sections: [
      ["The problem", "My teacher coaches football and right now he memorizes plays to correct players between series. Live replay from the big film companies only comes in their most expensive packages."],
      ["The plan", "One iPad at the top of the bleachers records each play. Seconds later it shows up on two coaches' iPads on the sideline and on a TV, where coaches can slow it down and draw on it."],
      ["How it works", "The camera iPad is the server. The others find it on the local network with Bonjour and pull clips over HTTP, so nothing goes to the internet and video of players never leaves the team's devices. Clips delete themselves after 48 hours."],
      ["Stack", "Swift, SwiftUI, AVFoundation, Network framework, PencilKit."],
    ],
  },
  {
    id: "changelog",
    name: "Changelog",
    title: "Release Notes",
    icon: "assets/icons/changelog.svg",
    color: "#2a2a2a",
    tagline: "What I shipped, by version. One major version per school year.",
    category: "About me",
    changelog: [
      {
        version: "10.0",
        label: "Sophomore year · 2026–27",
        current: true,
        items: [
          ["added", "Python Grader, now used by about 40 students in two classes"],
          ["added", "AP World Study Hub, a new chapter every week"],
          ["added", "Studio, submitted to the 2026 Congressional App Challenge"],
          ["added", "Started building StopBy"],
          ["added", "Planned Sideline Replay with my football coach"],
          ["learning", "USACO, for data structures and algorithms without AI"],
        ],
      },
      {
        version: "9.5",
        label: "Summer 2026",
        items: [
          ["added", "Rubik's cube solver for 2×2 through 6×6, solving in a background worker"],
          ["added", "2026 World Cup bracket predictor with FIFA's third-place rules"],
          ["added", "Website concepts for local Chicago-area businesses"],
        ],
      },
      {
        version: "9.0",
        label: "Freshman year · 2025–26",
        items: [
          ["added", "PickyUp, my first full iOS app with a backend"],
          ["added", "Started building Studio"],
        ],
      },
    ],
  },
  {
    id: "about",
    name: "About",
    title: "About me",
    icon: "assets/icons/about.svg",
    color: "#3a32c4",
    tagline: "Sophomore. iOS developer. Chicago suburbs.",
    category: "About me",
    sections: [
      ["Hi", "I'm Dawid Pankiewicz, a high school sophomore in Des Plaines, Illinois. I mostly build iOS apps in Swift, plus web tools when a problem calls for one."],
      ["What I care about", "Building things people actually use. My favorite projects started with a real person who had a problem: my CS teacher grading by hand, my football coach memorizing plays."],
      ["Next", "Taking AP Computer Science A next year, working through USACO, and getting Studio on the App Store."],
      ["Outside of code", "Volleyball, sim racing, and spending time in Poland with family."],
    ],
  },
];

const DOCK = [
  { id: "github", name: "GitHub", icon: "assets/icons/github.svg", href: GITHUB_URL },
  { id: "mail", name: "Email", icon: "assets/icons/mail.svg", href: "mailto:" + CONTACT_EMAIL },
  { id: "resume", name: "Resume", icon: "assets/icons/resume.svg", href: RESUME_URL },
  { id: "about-dock", name: "About", icon: "assets/icons/about.svg", opens: "about" },
];

/* ------------------------------------------------------------------ */

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const byId = Object.fromEntries(APPS.map((a) => [a.id, a]));

/* Clock */
function tick() {
  const d = new Date();
  $("#clock").textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, "");
}
tick();
setInterval(tick, 15000);

/* Home screen */
function iconButton(app, extraClass = "") {
  return `
    <button class="app-icon ${extraClass}" data-open="${app.opens || app.id}" aria-label="Open ${esc(app.title || app.name)}">
      <span class="icon-wrap">
        <span class="icon-shadow"><span class="icon-img" style="--c:${app.color || "#333"}"><img src="${app.icon}" alt="" draggable="false"></span></span>
        ${app.badge ? `<span class="icon-badge">${esc(app.badge)}</span>` : ""}
      </span>
      <span class="icon-label">${esc(app.name)}</span>
    </button>`;
}

$("#iconGrid").innerHTML = APPS.filter((a) => a.id !== "about").map((a) => iconButton(a)).join("");

$("#dock").innerHTML = DOCK.map((d) => {
  if (d.opens) return iconButton({ ...d, opens: d.opens, color: byId[d.opens].color }, "in-dock");
  const missing = !d.href || d.href.endsWith("you@example.com");
  return `
    <a class="app-icon in-dock ${missing ? "is-todo" : ""}" href="${missing ? "#" : esc(d.href)}"
       ${d.href && d.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} aria-label="${esc(d.name)}"
       ${missing ? `title="${esc(d.name)}: add this in app.js"` : ""}>
      <span class="icon-wrap"><span class="icon-shadow"><span class="icon-img"><img src="${d.icon}" alt="" draggable="false"></span></span></span>
      <span class="icon-label">${esc(d.name)}</span>
    </a>`;
}).join("");

/* List view (for people who just want to scan) */
$("#listView").innerHTML = `
  <h1 class="lv-title">Dawid Pankiewicz</h1>
  <p class="lv-sub">High school iOS developer in the Chicago area.</p>
  <ul class="lv-list">
    ${APPS.filter((a) => !["changelog", "about"].includes(a.id)).map((a) => `
      <li>
        <button class="lv-row" data-open="${a.id}">
          <span class="icon-shadow"><span class="icon-img" style="--c:${a.color}"><img src="${a.icon}" alt=""></span></span>
          <span class="lv-text"><strong>${esc(a.title || a.name)}</strong><span>${esc(a.tagline)}</span></span>
          <span class="lv-status">${esc(a.status || "")}</span>
        </button>
      </li>`).join("")}
  </ul>
  <p class="lv-links"><button class="link" data-open="changelog">Release notes</button> · <button class="link" data-open="about">About me</button> · <a class="link" href="${GITHUB_URL}" target="_blank" rel="noopener">GitHub</a></p>`;

const toggle = $("#viewToggle");
function setListView(on) {
  document.body.classList.toggle("is-list", on);
  $(".springboard").hidden = on;
  $("#listView").hidden = !on;
  toggle.textContent = on ? "Home screen" : "List view";
  toggle.setAttribute("aria-pressed", String(on));
  try { localStorage.setItem("listView", on ? "1" : "0"); } catch {}
}
toggle.addEventListener("click", () => setListView(!document.body.classList.contains("is-list")));
try { if (localStorage.getItem("listView") === "1") setListView(true); } catch {}

/* App pages */
function frame(shot) {
  return shot.frame === "phone"
    ? `<figure class="frame-phone"><img src="${shot.src}" alt="${esc(shot.alt)}" loading="lazy"></figure>`
    : `<figure class="frame-browser"><div class="fb-bar"><i></i><i></i><i></i></div><img src="${shot.src}" alt="${esc(shot.alt)}" loading="lazy"></figure>`;
}

function renderApp(app) {
  const title = app.title || app.name;
  const changelog = app.changelog ? `
    <div class="changelog">
      ${app.changelog.map((v) => `
        <section class="release ${v.current ? "is-current" : ""}">
          <header><h3>Version ${esc(v.version)}</h3><span>${esc(v.label)}</span>${v.current ? '<em>Current</em>' : ""}</header>
          <ul>${v.items.map(([kind, text]) => `<li><span class="tag tag-${kind}">${kind}</span>${esc(text)}</li>`).join("")}</ul>
        </section>`).join("")}
    </div>` : "";

  return `
    <button class="app-close" data-close aria-label="Close"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <div class="app-hero" style="--c:${app.color}">
      <span class="icon-shadow"><span class="icon-img" style="--c:${app.color}"><img src="${app.icon}" alt=""></span></span>
      <div class="ah-text">
        <h2 id="appTitle">${esc(title)}</h2>
        <p class="ah-tag">${esc(app.tagline)}</p>
        <div class="ah-actions">
          ${(app.links || []).map(([label, href], i) => `<a class="btn ${i ? "btn-ghost" : ""}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`).join("")}
          ${app.status ? `<span class="pill">${esc(app.status)}</span>` : ""}
        </div>
      </div>
    </div>

    ${app.stats ? `<dl class="stats">${app.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}

    ${app.shots && app.shots.length ? `<h3 class="section-title">Preview</h3><div class="shots ${app.shots[0].frame === "phone" ? "shots-phone" : "shots-browser"}">${app.shots.map(frame).join("")}</div>` : ""}

    ${changelog}

    ${(app.sections || []).map(([h, p]) => `<section class="copy"><h3>${esc(h)}</h3><p>${esc(p)}</p></section>`).join("")}

    <p class="app-foot"><button class="link" data-close>← Back to home</button></p>`;
}

/* Open / close with an icon-launch animation */
const layer = $("#appLayer");
const win = $("#appWindow");
const scroller = $("#appScroll");
let openId = null;
let lastIcon = null;
let gen = 0; // bumps on every open/close so a late finishing animation can't undo a newer one

function iconRectFor(id) {
  const el = document.querySelector(`.springboard [data-open="${id}"] .icon-img, .dock [data-open="${id}"] .icon-img, .lv-row[data-open="${id}"] .icon-img`);
  return el ? el.getBoundingClientRect() : null;
}

function targetRect() {
  const vw = window.innerWidth, vh = window.innerHeight;
  if (vw < 760) return { left: 0, top: 0, width: vw, height: vh, radius: 0 };
  const w = Math.min(980, vw - 64), h = vh - 64;
  return { left: (vw - w) / 2, top: 32, width: w, height: h, radius: 28 };
}

function openApp(id, { animate = true, push = true } = {}) {
  const app = byId[id];
  if (!app) return;
  gen++;
  layer.classList.remove("is-closing");
  win.getAnimations().forEach((a) => a.cancel());
  scroller.getAnimations().forEach((a) => a.cancel());
  openId = id;
  lastIcon = document.activeElement;
  scroller.innerHTML = renderApp(app);
  scroller.scrollTop = 0;
  win.style.setProperty("--c", app.color);
  layer.hidden = false;
  document.body.classList.add("app-open");
  if (push) history.pushState({ app: id }, "", "#/" + id);
  document.title = `${app.title || app.name} · Dawid Pankiewicz`;

  const to = targetRect();
  Object.assign(win.style, { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: to.radius + "px" });

  const from = iconRectFor(id);
  if (animate && from && !reduceMotion) {
    const sx = from.width / to.width, sy = from.height / to.height;
    const dx = from.left - to.left, dy = from.top - to.top;
    win.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: `${from.width * 0.225 / sx}px / ${from.height * 0.225 / sy}px`, opacity: 0.6 },
        { transform: "none", borderRadius: `${to.radius}px`, opacity: 1 },
      ],
      { duration: 460, easing: "cubic-bezier(.2,.9,.25,1.05)" }
    );
    scroller.animate([{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 460, easing: "ease-out" });
  } else {
    win.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduceMotion ? 120 : 200 });
  }
  setTimeout(() => $("#homeBar").focus({ preventScroll: true }), 50);
}

function closeApp({ push = true } = {}) {
  if (!openId) return;
  const id = openId;
  openId = null;
  const myGen = ++gen;
  document.body.classList.remove("app-open"); // home un-dims right away, via CSS transition
  layer.classList.add("is-closing");          // clicks fall through to the home screen while it shrinks
  const from = iconRectFor(id);
  const to = win.getBoundingClientRect();
  const done = () => {
    if (myGen !== gen) return; // something newer opened meanwhile: leave it alone
    layer.hidden = true;
    layer.classList.remove("is-closing");
    document.body.classList.remove("app-open");
    document.title = "Dawid Pankiewicz · iOS Developer";
    if (lastIcon && lastIcon.focus) lastIcon.focus({ preventScroll: true });
  };
  if (from && !reduceMotion) {
    const sx = from.width / to.width, sy = from.height / to.height;
    const dx = from.left - to.left, dy = from.top - to.top;
    scroller.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
    const a = win.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: `${from.width * 0.225 / sx}px / ${from.height * 0.225 / sy}px`, opacity: 0.4 },
      ],
      { duration: 380, easing: "cubic-bezier(.4,0,.2,1)" }
    );
    a.onfinish = () => { if (myGen === gen) scroller.getAnimations().forEach((x) => x.cancel()); done(); };
  } else {
    done();
  }
  if (push && location.hash) history.pushState({}, "", location.pathname + location.search);
}

document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open]");
  if (opener) { e.preventDefault(); openApp(opener.dataset.open); return; }
  if (e.target.closest("[data-close]") || e.target.closest("#homeBar")) { closeApp(); return; }
  if (e.target === layer) closeApp();
  const todo = e.target.closest(".is-todo");
  if (todo) e.preventDefault();
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape" && openId) closeApp(); });

window.addEventListener("popstate", () => {
  const id = (location.hash.match(/^#\/(\w+)/) || [])[1];
  if (id && byId[id]) openApp(id, { animate: false, push: false });
  else closeApp({ push: false });
});

window.addEventListener("resize", () => {
  if (!openId) return;
  const to = targetRect();
  Object.assign(win.style, { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: to.radius + "px" });
});

/* Swipe up on the home bar to close, like iOS */
(() => {
  const bar = $("#homeBar");
  let startY = null;
  bar.addEventListener("pointerdown", (e) => { startY = e.clientY; bar.setPointerCapture(e.pointerId); });
  bar.addEventListener("pointerup", (e) => { if (startY !== null && startY - e.clientY > 30) closeApp(); startY = null; });
})();

/* Deep link: dawid.dev/#/studio opens Studio directly */
const initial = (location.hash.match(/^#\/(\w+)/) || [])[1];
if (initial && byId[initial]) openApp(initial, { animate: false, push: false });
