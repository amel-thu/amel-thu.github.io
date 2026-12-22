/* 共用版面：選單、頁尾、側邊欄、清單。一般更新內容不需要改這個檔案。 */
{
const NAV = [
  { t: "About", items: [["Who we are", "about.html"], ["Contact us", "contact.html"]] },
  { t: "People", items: [["Advisor", "advisor.html"], ["Members", "members.html"]] },
  { t: "Research", items: [["Metal interface engineering", "research.html#metal-interface"], ["Semiconductor packaging", "research.html#packaging"]] },
  { t: "Publications", items: [["Journals", "publications.html"]] },
  { t: "Events", items: [["Albums", "events.html"]] },
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const page = location.pathname.split("/").pop() || "index.html";
const file = u => u.split("#")[0];
const section = NAV.find(n => n.items.some(i => file(i[1]) === page));
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";

/* header */
$("#header").innerHTML = `
  <div class="util"><div class="wrap"><a href="https://www.thu.edu.tw/" target="_blank" rel="noopener">Tunghai University</a><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a></div></div>
  <div class="bar"><div class="wrap">
    <a class="brand" href="index.html"><img src="images/mark-white.png" alt="" width="62" height="44"><span>Advanced Materials<br>&amp; Electronics Laboratory</span></a>
    <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i></i><i></i><i></i></button>
    <nav id="nav" aria-label="Main">${NAV.map(n => `<div class="item${n === section ? " on" : ""}"><a href="${file(n.items[0][1])}">${n.t}</a>${n.items.length > 1 ? `<div class="drop">${n.items.map(i => `<a href="${i[1]}">${i[0]}</a>`).join("")}</div>` : ""}</div>`).join("")}</nav>
  </div></div>`;
$("#menu").onclick = e => {
  const open = document.body.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
};
$("#nav").onclick = e => { if (e.target.closest("a")) document.body.classList.remove("open"); };

/* footer */
$("#footer").innerHTML = `<div class="wrap">
  <img src="images/logo.png" alt="Advanced Materials &amp; Electronics Laboratory" width="96" height="115">
  <div><b>${esc(LAB.name)}</b><p>${esc(LAB.dept)}<br>${esc(LAB.address)}<br><span lang="zh-Hant">${esc(LAB.addressZh)}</span></p>
  <p><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a><span>${esc(LAB.phone)}</span></p>
  <small>© ${new Date().getFullYear()} ${esc(LAB.name)}</small></div></div>`;
document.body.insertAdjacentHTML("beforeend", `<button id="top" aria-label="Back to top"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5h14M6 15l6-6 6 6"/></svg></button>`);
$("#top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => $("#top").classList.toggle("show", scrollY > 500), { passive: true });

/* sub-page side menu and breadcrumb */
if (section && $("#side")) {
  const h = $("main h1").textContent;
  $("#side").innerHTML = `<h2>${section.t}</h2>${section.items.map(i => `<a href="${i[1]}"${i[1] === page ? ' aria-current="page"' : ""}>${i[0]}</a>`).join("")}`;
  $("#crumb").innerHTML = `<a href="index.html">Home</a><span>${section.t}</span>${h !== section.t ? `<span>${esc(h)}</span>` : ""}`;
}

/* contact details written in the pages as <span data-lab="email"> */
$$("[data-lab]").forEach(e => {
  const k = e.dataset.lab;
  if (k === "email") e.innerHTML = `<a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>`;
  else e.textContent = LAB[k];
});

/* lists */
const fill = (id, html) => { const e = $("#" + id); if (e) e.innerHTML = html; };
const doi = p => `https://doi.org/${encodeURI(p.doi)}`;
fill("news", NEWS.map(n => `<li><a href="${esc(n.link)}"${ext(n.link)}><time>${esc(n.date)}</time><span>${esc(n.text)}</span></a></li>`).join(""));
fill("home-events", EVENTS.slice(0, 3).map(e => `<a href="events.html#${esc(e.id)}"><img src="images/events/${esc(e.photos[0])}" alt="${esc(e.title)}"><b>${esc(e.title)}</b><time>${esc(e.date)}</time></a>`).join(""));
fill("home-pubs", PUBLICATIONS.slice(0, 3).map(p => `<a href="${doi(p)}" target="_blank" rel="noopener"><i>${esc(p.journal)}</i><b>${esc(p.title)}</b><time>${p.year}.${p.month}</time></a>`).join(""));
fill("members", MEMBERS.map(m => `<article><img src="images/people/${esc(m.photo)}" alt="${esc(m.name)}" width="520" height="520"><h2>${esc(m.name)}</h2><p><a href="${esc(m.topicLink)}">${esc(m.topic)}</a></p><p><a href="mailto:${esc(m.email)}">${esc(m.email)}</a></p>${m.award ? `<p class="award">${esc(m.award)}</p>` : ""}</article>`).join(""));
fill("pubs", [...new Set(PUBLICATIONS.map(p => p.year))].sort((a, b) => b - a).map(y => `<section><h2>${y}</h2><div>${PUBLICATIONS.filter(p => p.year === y).map(p => `<article><h3>${esc(p.title)}</h3><p>${esc(p.authors).replace(/Chia-Hua Lin/g, "<b>Chia-Hua Lin</b>")}</p><p class="src"><i>${esc(p.journal)}</i> ${esc(p.detail)} (${p.year}.${p.month}) <a href="${doi(p)}" target="_blank" rel="noopener">doi.org/${esc(p.doi)}</a></p></article>`).join("")}</div></section>`).join(""));
fill("albums", EVENTS.map(e => `<section id="${esc(e.id)}"><h2>${esc(e.title)}</h2><p><time>${esc(e.date)}</time><span lang="zh-Hant">${esc(e.titleZh)}</span></p><div class="photos">${e.photos.map((p, i) => `<button data-src="images/events/${esc(p)}"><img src="images/events/${esc(p)}" alt="${esc(e.title)}, photo ${i + 1}"></button>`).join("")}</div></section>`).join(""));

/* enlarge album photos */
if ($("#albums")) {
  document.body.insertAdjacentHTML("beforeend", `<dialog id="zoom"><img alt=""><button aria-label="Close">×</button></dialog>`);
  const z = $("#zoom");
  $("#albums").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("img", z).src = b.dataset.src; $("img", z).alt = $("img", b).alt; z.showModal(); };
  z.onclick = () => z.close();
}

/* home page slides */
const slides = $$(".slide");
if (slides.length) {
  let n = 0, timer;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#dots").innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
  const dots = $$("#dots button");
  const go = i => {
    n = (i + slides.length) % slides.length;
    slides.forEach((s, j) => { s.classList.toggle("on", j === n); s.inert = j !== n; });
    dots.forEach((d, j) => d.setAttribute("aria-current", j === n));
  };
  const stop = () => clearInterval(timer);
  const play = () => { stop(); if (!still) timer = setInterval(() => go(n + 1), 6500); };
  dots.forEach((d, i) => d.onclick = () => { go(i); play(); });
  $("#prev").onclick = () => { go(n - 1); play(); };
  $("#next").onclick = () => { go(n + 1); play(); };
  const hero = $(".hero");
  hero.onmouseenter = stop; hero.onmouseleave = play; hero.onfocusin = stop; hero.onfocusout = play;
  go(0); play();
}

/* lists are drawn after load, so jump to #links again */
const jump = () => location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
jump(); addEventListener("load", jump);
}
