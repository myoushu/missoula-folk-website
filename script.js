/* =========================================================
   Missoula Folklore Society: events + small interactions
   ---------------------------------------------------------
   To update the site, edit the EVENTS list below. Past events
   hide automatically and the soonest one becomes "Next dance".
   ========================================================= */

const VENUES = {
  elks: { name: "Elks Lodge, 2nd-floor ballroom", address: "112 N. Pattee St, Missoula, MT" },
};

const EVENTS = [
  {
    type: "swing", title: "Swing & Social Dance Party",
    start: "2026-12-02T19:00", end: "2026-12-02T21:00", venue: "elks",
    notes: ["15-min intro swing lesson to start", "All ages, no partner needed"],
  },
  {
    type: "contra", title: "1st Saturday Contra Dance",
    start: "2026-12-05T19:30", end: "2026-12-05T22:30", venue: "elks",
    music: "Skippin' a Groove", caller: "Mark Matthews",
    notes: ["Beginners' workshop 7:30 PM", "Dance 8:00–10:30 PM"],
  },
  {
    type: "english", title: "English Country Dance",
    start: "2026-12-11T19:00", end: "2026-12-11T21:00", venue: "elks",
    music: "More the Merrier (live Renaissance music)",
    notes: ["Easy-to-learn dances, all taught", "No partner needed"],
  },
  {
    type: "contra", title: "3rd Saturday Contra Dance",
    start: "2026-12-19T19:30", end: "2026-12-19T22:30", venue: "elks",
    music: "Swing Away", caller: "Bev Young",
    notes: ["Beginners' workshop 7:30 PM", "Dance 8:00–10:30 PM"],
  },
  {
    type: "swing", title: "Swing & Social Dance Party",
    start: "2027-01-06T19:00", end: "2027-01-06T21:00", venue: "elks",
    notes: ["15-min intro swing lesson to start", "Triple-step, lindy, west coast & cowboy swing"],
  },
  {
    type: "class", title: "Intermediate English Country Dance class",
    start: "2027-01-06T19:00", end: "2027-01-06T20:30",
    series: "4 Wednesdays: Jan 6, 13, 20 & 27", link: "https://www.missoulafolk.org/classes",
    notes: ["Pre-registration required"],
  },
  {
    type: "class", title: "Beginning English Country Dance class",
    start: "2027-02-03T19:15", end: "2027-02-03T20:30",
    series: "4 Wednesdays: Feb 3, 10, 17 & 24", link: "https://www.missoulafolk.org/classes",
    notes: ["Pre-registration required"],
  },
];

const TYPE_LABEL = { contra: "Contra", english: "English Country", swing: "Swing", class: "Class" };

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

function venueLine(e) {
  const v = VENUES[e.venue];
  return v ? v.name : "";
}

function mapsUrl(e) {
  const v = VENUES[e.venue];
  return v ? `https://maps.google.com/?q=${encodeURIComponent(v.address)}` : null;
}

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

/* ---------- render: next dance ---------- */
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
      <p class="next-meta">${esc(whenLine(next))}<br>${esc(venueLine(next))}</p>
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

/* ---------- render: list ---------- */
function renderList(filter = "all") {
  const list = document.getElementById("event-list");
  if (!list) return;
  const items = upcoming().filter((e) => filter === "all" || e.type === filter);
  if (!items.length) {
    list.innerHTML = `<li class="event-empty">Nothing scheduled here yet. Check the <a href="https://www.missoulafolk.org/calendar">full calendar</a> or sign up for the newsletter.</li>`;
    return;
  }
  list.innerHTML = items.map((e) => {
    const s = toDate(e.start);
    const people = [e.caller && `Caller <b>${esc(e.caller)}</b>`, e.music && `Music <b>${esc(e.music)}</b>`].filter(Boolean).join(" · ");
    return `
      <li class="event" data-type="${e.type}">
        <div class="event-date" aria-hidden="true">${dateBlock(s)}</div>
        <div>
          <span class="event-type">${TYPE_LABEL[e.type]}</span>
          <h3>${esc(e.title)}</h3>
          <p class="event-meta">${esc(whenLine(e))}${e.venue ? `<br>${esc(venueLine(e))}` : ""}</p>
          ${people ? `<p class="event-people">${people}</p>` : ""}
          ${e.notes && e.type === "class" ? `<p class="event-people">${esc(e.notes.join(" · "))}</p>` : ""}
        </div>
        <div class="event-actions">
          ${e.link
            ? `<a class="btn btn-ink" href="${e.link}">Register</a>`
            : `<a class="btn btn-outline" href="${icsHref(e)}" download="mfs-${e.type}.ics">+ Calendar</a>`}
          ${mapsUrl(e) ? `<a class="btn btn-outline" href="${mapsUrl(e)}">Map</a>` : ""}
        </div>
      </li>`;
  }).join("");
}

/* ---------- filters ---------- */
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on);
    });
    renderList(chip.dataset.filter);
  });
});

/* ---------- mobile menu ---------- */
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", open);
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

renderNext();
renderList();
