/* =========================================================
   Missoula Folklore Society: shared page behavior
   Event data lives in events.js.
   ========================================================= */

const EVENTS = window.MFS_EVENTS || [];
const VENUES = window.MFS_VENUES || {};
const TYPE_LABEL = { contra: "Contra", english: "English Country", swing: "Swing", class: "Class", special: "Special" };

/* ---------- helpers ---------- */
const toDate = (s) => new Date(s);
const fmt = (d, opts) => d.toLocaleString("en-US", opts);
const time = (d) => fmt(d, { hour: "numeric", minute: "2-digit" }).replace(":00", "");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function upcoming() {
  const startOfToday = new Date(); startOfToday.setHours(0, 0, 0, 0);
  return EVENTS
    .filter((e) => toDate(e.end || e.start) >= startOfToday)
    .sort((a, b) => toDate(a.start) - toDate(b.start));
}

const venueName = (e) => (VENUES[e.venue] ? VENUES[e.venue].name : "");
const mapsUrl = (e) => (VENUES[e.venue] ? `https://maps.google.com/?q=${encodeURIComponent(VENUES[e.venue].address)}` : null);

/* .ics "Add to calendar" so people can save a dance in one tap */
function icsHref(e) {
  const stamp = (s) => s.replace(/[-:]/g, "") + "00";
  const v = VENUES[e.venue];
  const desc = [e.music && `Music: ${e.music}`, e.caller && `Caller: ${e.caller}`, ...(e.notes || []), "Suggested donation $10 (pay what you can)"]
    .filter(Boolean).join("\\n");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Missoula Folklore Society//EN",
    "BEGIN:VEVENT",
    `UID:${stamp(e.start)}-${e.type}@missoulafolk.org`,
    `DTSTART;TZID=America/Denver:${stamp(e.start)}`,
    `DTEND;TZID=America/Denver:${stamp(e.end || e.start)}`,
    `SUMMARY:${e.title} (Missoula Folklore Society)`,
    v ? `LOCATION:${v.name}\\, ${v.address.replace(/,/g, "\\,")}` : "",
    `DESCRIPTION:${desc}`,
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean).join("\r\n");
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
}

function dateBlock(d) {
  return `<span class="dow">${fmt(d, { weekday: "short" })}</span>
          <span class="day">${d.getDate()}</span>
          <span class="mon">${fmt(d, { month: "short" })}</span>`;
}

function whenLine(e) {
  const s = toDate(e.start), en = e.end ? toDate(e.end) : null;
  const t = en ? `${time(s)}–${time(en)}` : time(s);
  return e.series ? `${e.series} · ${t}` : `${fmt(s, { weekday: "long", month: "short", day: "numeric" })} · ${t}`;
}

function peopleLine(e, sep = " · ") {
  return [
    e.caller && `Caller <b>${esc(e.caller)}</b>`,
    e.teacher && `Teacher <b>${esc(e.teacher)}</b>`,
    e.music && `Music <b>${esc(e.music)}</b>`,
  ].filter(Boolean).join(sep);
}

/* ---------- next dance card (homepage) ---------- */
function renderNext() {
  const card = document.getElementById("next-card");
  const next = upcoming().find((e) => e.type !== "class");
  if (!card || !next) return;
  const s = toDate(next.start);
  const people = [next.caller && `Caller: <b>${esc(next.caller)}</b>`, next.music && `Music: <b>${esc(next.music)}</b>`].filter(Boolean);
  card.innerHTML = `
    <div class="next-date" aria-hidden="true">${dateBlock(s)}</div>
    <div class="next-body">
      <p class="eyebrow">Next dance</p>
      <h2>${esc(next.title)}</h2>
      <p class="next-meta">${esc(whenLine(next))}<br>${esc(venueName(next))}</p>
      <ul class="next-details">
        ${people.map((p) => `<li>${p}</li>`).join("")}
        ${(next.notes || []).map((n) => `<li>${esc(n)}</li>`).join("")}
        <li>$10 suggested, pay what you can</li>
      </ul>
    </div>
    <div class="next-actions">
      <a class="btn btn-red btn-sm" href="${icsHref(next)}" download="mfs-dance.ics">Add to calendar</a>
      ${mapsUrl(next) ? `<a class="btn btn-outline btn-sm" href="${mapsUrl(next)}">Directions</a>` : ""}
    </div>`;
}

/* ---------- event list (homepage + calendar) ---------- */
function eventItem(e) {
  const s = toDate(e.start);
  const people = peopleLine(e);
  const showNotes = e.type === "class" || e.type === "special" || e.venue === "lubrecht" || /Friday|Ball/.test(e.title);
  const notes = showNotes ? (e.notes || []).join(" · ") : "";
  const actions = [];
  if (e.link) actions.push(`<a class="btn ${e.type === "class" ? "btn-ink" : "btn-outline"}" href="${e.link}">${esc(e.linkLabel || "Details")}</a>`);
  if (e.type !== "class") actions.push(`<a class="btn btn-outline" href="${icsHref(e)}" download="mfs-${e.type}.ics">+ Calendar</a>`);
  if (mapsUrl(e)) actions.push(`<a class="btn btn-outline" href="${mapsUrl(e)}">Map</a>`);
  return `
    <li class="event" data-type="${e.type}">
      <div class="event-date" aria-hidden="true">${dateBlock(s)}</div>
      <div>
        <span class="event-type">${TYPE_LABEL[e.type] || ""}</span>
        <h3>${esc(e.title)}</h3>
        <p class="event-meta">${esc(whenLine(e))}${e.venue ? `<br>${esc(venueName(e))}` : ""}</p>
        ${people ? `<p class="event-people">${people}</p>` : ""}
        ${notes ? `<p class="event-people">${esc(notes)}</p>` : ""}
        ${e.volunteer ? `<p class="event-volunteer"><a href="${e.volunteer}">Volunteer at this dance</a></p>` : ""}
      </div>
      <div class="event-actions">${actions.join("")}</div>
    </li>`;
}

function renderList(list, filter = "all") {
  const limit = Number(list.dataset.limit) || Infinity;
  const grouped = list.dataset.group === "month";
  const items = upcoming().filter((e) => filter === "all" || e.type === filter).slice(0, limit);

  if (!items.length) {
    list.innerHTML = `<li class="event-empty">Nothing scheduled here yet. Check back soon or sign up for the newsletter.</li>`;
    return;
  }
  if (!grouped) {
    list.innerHTML = items.map(eventItem).join("");
    return;
  }
  let html = "", month = "";
  for (const e of items) {
    const m = fmt(toDate(e.start), { month: "long", year: "numeric" });
    if (m !== month) { month = m; html += `<li class="month-head"><h2>${m}</h2></li>`; }
    html += eventItem(e);
  }
  list.innerHTML = html;
}

/* ---------- filter chips ---------- */
document.querySelectorAll(".filters[data-controls]").forEach((group) => {
  const target = document.getElementById(group.dataset.controls);
  if (!target) return;
  group.addEventListener("click", (ev) => {
    const chip = ev.target.closest(".chip");
    if (!chip) return;
    group.querySelectorAll(".chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on);
    });
    const f = chip.dataset.filter;
    if (target.classList.contains("event-list")) {
      renderList(target, f);
    } else {
      target.querySelectorAll("[data-type]").forEach((el) => {
        el.hidden = !(f === "all" || el.dataset.type.split(" ").includes(f));
      });
    }
  });
});

/* ---------- menu + dropdowns ---------- */
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");
const subToggles = [...document.querySelectorAll(".sub-toggle")];
const closeSubs = (except) => subToggles.forEach((b) => { if (b !== except) b.setAttribute("aria-expanded", "false"); });

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", open);
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); closeSubs(); } });
}
subToggles.forEach((b) => b.addEventListener("click", () => {
  const open = b.getAttribute("aria-expanded") !== "true";
  closeSubs(b);
  b.setAttribute("aria-expanded", open);
}));
document.addEventListener("click", (e) => { if (!e.target.closest(".has-sub")) closeSubs(); });

/* ---------- click-to-load YouTube (fast pages, no tracking until played) ---------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".yt[data-id]");
  if (!btn) return;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`;
  iframe.title = btn.getAttribute("aria-label") || "YouTube video";
  iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  btn.replaceWith(iframe);
});
document.querySelectorAll(".yt[data-id]").forEach((btn) => {
  btn.style.backgroundImage = `url(https://i.ytimg.com/vi/${btn.dataset.id}/hqdefault.jpg)`;
});

/* ---------- photo lightbox ---------- */
const gallery = document.querySelector(".gallery");
if (gallery) {
  const links = [...gallery.querySelectorAll("a")];
  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.innerHTML = `
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-btn lb-close" aria-label="Close">×</button>
    <button class="lb-btn lb-prev" aria-label="Previous photo">‹</button>
    <button class="lb-btn lb-next" aria-label="Next photo">›</button>`;
  document.body.append(box);
  const img = box.querySelector("img"), cap = box.querySelector("figcaption");
  let i = 0;
  const show = (n) => {
    i = (n + links.length) % links.length;
    const a = links[i], thumb = a.querySelector("img");
    img.src = a.href; img.alt = thumb.alt;
    cap.textContent = `${a.dataset.caption || thumb.alt}  (${i + 1} of ${links.length})`;
  };
  links.forEach((a, n) => a.addEventListener("click", (e) => { e.preventDefault(); show(n); box.showModal(); }));
  box.querySelector(".lb-close").onclick = () => box.close();
  box.querySelector(".lb-prev").onclick = () => show(i - 1);
  box.querySelector(".lb-next").onclick = () => show(i + 1);
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ---------- FAQ search ---------- */
const faqSearch = document.getElementById("faq-search");
if (faqSearch) {
  const items = [...document.querySelectorAll(".faq details")];
  const empty = document.getElementById("faq-empty");
  faqSearch.addEventListener("input", () => {
    const q = faqSearch.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((d) => {
      const hit = !q || d.textContent.toLowerCase().includes(q);
      d.hidden = !hit;
      if (hit) shown++;
      if (q && hit) d.open = true;
    });
    document.querySelectorAll(".faq-group").forEach((g) => {
      g.hidden = ![...g.querySelectorAll("details")].some((d) => !d.hidden);
    });
    if (empty) empty.hidden = shown > 0;
  });
}

/* ---------- spotlight (homepage) ---------- */
function renderSpotlight() {
  const slot = document.getElementById("spotlight");
  if (!slot) return;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const item = (window.MFS_SPOTLIGHT || []).find((x) =>
    (!x.from || toDate(`${x.from}T00:00`) <= today) && (!x.until || toDate(`${x.until}T23:59`) >= today));
  if (!item) return;
  const media = item.video
    ? `<div class="video-frame"><button class="yt" data-id="${esc(item.video)}" aria-label="Play video: ${esc(item.title)}" style="background-image:url(https://i.ytimg.com/vi/${esc(item.video)}/hqdefault.jpg)"></button></div>`
    : item.image ? `<img src="${esc(item.image)}" alt="">` : "";
  slot.innerHTML = `
    <div class="wrap">
      <article class="spotlight${media ? "" : " no-media"}">
        ${media ? `<div class="spotlight-media">${media}</div>` : ""}
        <div class="spotlight-body">
          <p class="eyebrow">Spotlight</p>
          <h2>${esc(item.title)}</h2>
          ${item.text ? `<p>${esc(item.text)}</p>` : ""}
          ${item.link ? `<a class="link-arrow" href="${esc(item.link)}">${esc(item.linkLabel || "Learn more")}</a>` : ""}
        </div>
      </article>
    </div>`;
  slot.hidden = false;
}

/* ---------- boot ---------- */
renderNext();
renderSpotlight();
document.querySelectorAll(".event-list").forEach((list) => renderList(list, list.dataset.filter || "all"));
