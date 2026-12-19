(function () {
  "use strict";

  const T = window.TRIP;
  const app = document.getElementById("app");
  const PHOTO_SLOTS = 4;

  const LINES = {
    R: { name: "Red", color: "#e3002c" },
    G: { name: "Green", color: "#008659" },
    BL: { name: "Blue", color: "#0070bd" },
    O: { name: "Orange", color: "#f5a800", dark: true },
    BR: { name: "Brown", color: "#c48c31" },
    Y: { name: "Yellow", color: "#ffdb00", dark: true },
    A: { name: "Airport", color: "#8246af" },
  };

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = encodeURIComponent;
  const $ = (sel, root = document) => root.querySelector(sel);

  const links = {
    maps: (q) => `https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=transit`,
    mapsSearch: (q) => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`,
    uber: (q, name) => `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[nickname]=${enc(name)}&dropoff[formatted_address]=${enc(q)}`,
    images: (q) => `https://www.google.com/search?tbm=isch&q=${enc(q)}`,
  };

  // Directions + ride buttons depend on the city (Google/Uber in Taiwan, Amap/Didi in mainland China)
  // Directions open Apple Maps everywhere (transit mode). In mainland China Apple Maps runs on Amap data.
  const dir = (city, q) => `https://maps.apple.com/?daddr=${enc(q)}&dirflg=r`;
  const altMap = (city, q) => city.mapsApp === "amap"
    ? { label: "Amap", href: `https://uri.amap.com/search?keyword=${enc(q)}&city=${enc(city.amapCity || "")}&callnative=1` }
    : { label: "Google Maps", href: links.maps(q) };
  const rideBtn = (city, p, name) => city.mapsApp === "amap"
    ? `<button class="act" data-copy="${esc(p.zh || name)}">📋 Copy for Didi</button>`
    : `<a class="act" target="_blank" rel="noopener" href="${links.uber(p.address || p.maps, name)}">🚕 Uber</a>`;
  const lineOf = (city, k) => (city && city.lines && city.lines[k]) || LINES[k] || { name: k, color: "#555" };

  function nowIn(tz) {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour").replace("24", "00")}:${get("minute")}` };
  }

  const photoUrl = (cityId, placeId, i) => `photos/${cityId}/${placeId}-${i}.jpg`;

  const doneKey = (city, day, i) => `trip:done:${city}:${day}:${i}`;
  const isDone = (city, day, i) => localStorage.getItem(doneKey(city, day, i)) === "1";

  // ---------- routing ----------
  function parse() {
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const parts = path.split("/").filter(Boolean);
    const qp = new URLSearchParams(query || "");
    const place = qp.get("place"), page = qp.get("page");
    return { city: parts[0] || null, day: parts[1] || null, tab: parts[2] || "overview", place, page };
  }

  function render() {
    if (mapInst) { mapInst.remove(); mapInst = null; }
    const r = parse();
    renderNav(r.city);
    closeSheet(true);
    if (!r.city) return renderHome();
    if (r.city === "checklist") return renderChecklist();
    if (r.city === "camera") return renderCamera(r.day);
    const city = T.cities[r.city];
    if (!city) return renderPlanning(r.city);
    if (r.day === "info") return renderCity(city, "info");
    let dayN = parseInt(r.day, 10);
    if (!dayN) {
      const today = nowIn(city.tz).date;
      const match = city.days.find((d) => d.date === today);
      dayN = match ? match.n : 1;
    }
    renderCity(city, dayN, ["schedule", "map", "plan"].includes(r.tab) ? r.tab : "overview");
    if (r.place) openSheet(city, r.place);
    if (r.page) { const el = document.getElementById(`planPage${r.page}`); if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 50); }
  }

  // ---------- top nav ----------
  function renderNav(active) {
    const nav = document.getElementById("citynav");
    nav.innerHTML = T.route
      .map((c) => {
        const ready = !!T.cities[c.id];
        return `<a class="cityPill${c.id === active ? " active" : ""}${ready ? "" : " soon"}" href="#/${c.id}">${c.emoji} ${esc(c.name.split(" ")[0])}</a>`;
      })
      .join("") +
      (T.checklist ? `<a class="cityPill${active === "checklist" ? " active" : ""}" href="#/checklist">✅ Checklist</a>` : "") +
      (T.camera ? `<a class="cityPill${active === "camera" ? " active" : ""}" href="#/camera">📷 Camera</a>` : "");
    const act = nav.querySelector(".active");
    if (act) act.scrollIntoView({ inline: "center", block: "nearest" });
  }

  // ---------- home ----------
  function renderHome() {
    document.documentElement.style.setProperty("--accent", "#d9483b");
    document.documentElement.style.setProperty("--accent-soft", "#fbe9e6");
    app.innerHTML = `
      <section class="hero">
        <div class="hero-kicker">${esc(T.subtitle)}</div>
        <h1>${esc(T.title)}</h1>
        <p class="hero-sub">${T.people.map(esc).join(" · ")}</p>
      </section>

      <h2 class="section-h">The route</h2>
      <div class="route">
        ${T.route
          .map((c, i) => {
            const ready = !!T.cities[c.id];
            return `
          <a class="routeCard${ready ? "" : " is-soon"}" href="#/${c.id}">
            <div class="routeDot">${c.emoji}</div>
            <div class="routeBody">
              <div class="routeTop"><span class="routeName">${esc(c.name)}</span><span class="routeZh">${esc(c.zh)}</span></div>
              <div class="routeDates">${esc(c.dates)}</div>
              <div class="routeMeta">${esc(c.who)}</div>
              <div class="routeMeta">🛏 ${esc(c.stay)}</div>
            </div>
            <span class="routeBadge">${ready ? "Planned →" : "Planning"}</span>
          </a>${i < T.route.length - 1 ? '<div class="routeLine"></div>' : ""}`;
          })
          .join("")}
      </div>

      ${T.checklist ? `<a class="card ckLink" href="#/checklist">✅ <b>Packing + prep checklist</b> <span class="muted">→</span></a>` : ""}

      <h2 class="section-h">Flights</h2>
      <div class="card list">
        ${T.flights
          .map(
            (f) => `<div class="listRow">
              <div class="listMain"><b>${esc(f.code)}</b> <span class="muted">· ${esc(f.who)}</span><div class="small">${esc(f.route)}</div></div>
              <div class="listSide">${esc(f.when)}</div>
            </div>`
          )
          .join("")}
      </div>

      <h2 class="section-h">Still to sort out</h2>
      <div class="card list">
        ${T.gaps.map((g) => `<div class="listRow"><div class="listMain">⚠️ ${esc(g)}</div></div>`).join("")}
      </div>
      <div class="footer-space"></div>`;
    window.scrollTo(0, 0);
  }

  // ---------- packing checklist ----------
  const packKey = (id) => `trip:pack:${id}`;
  function renderChecklist() {
    document.documentElement.style.setProperty("--accent", "#d9483b");
    document.documentElement.style.setProperty("--accent-soft", "#fbe9e6");
    const all = T.checklist.flatMap((g) => g.items);
    const done = all.filter((it) => localStorage.getItem(packKey(it.id)) === "1").length;
    app.innerHTML = `
      <section class="dayHead">
        <div class="dayKicker">Before you fly · Dec 20</div>
        <h1>Checklist</h1>
        <p class="muted">Built from everything on the plan. Ticks save on this phone only, so everyone keeps their own.</p>
        <div class="ckProgress"><div class="ckBar" style="width:${all.length ? Math.round((done / all.length) * 100) : 0}%"></div></div>
        <p class="small muted" id="ckCount">${done} of ${all.length} done</p>
      </section>
      ${T.checklist.map((g) => `
        <h2 class="section-h">${g.icon} ${esc(g.title)}</h2>
        <div class="card list">
          ${g.items.map((it) => {
            const on = localStorage.getItem(packKey(it.id)) === "1";
            return `<button class="ckRow${on ? " done" : ""}" data-pack="${esc(it.id)}">
              <span class="check">${on ? "✓" : ""}</span>
              <span class="ckText"><span class="ckTitle">${esc(it.text)}</span>${it.note ? `<span class="small muted ckNote">${esc(it.note)}</span>` : ""}</span>
            </button>`;
          }).join("")}
        </div>`).join("")}
      <p style="text-align:center;margin-top:22px"><button class="act" id="resetPack">Clear all ticks</button></p>
      <div class="footer-space"></div>`;
    app.onclick = (e) => {
      const row = e.target.closest("[data-pack]");
      if (row) {
        const k = packKey(row.dataset.pack);
        const next = localStorage.getItem(k) !== "1";
        next ? localStorage.setItem(k, "1") : localStorage.removeItem(k);
        row.classList.toggle("done", next);
        row.querySelector(".check").textContent = next ? "✓" : "";
        const n = all.filter((it) => localStorage.getItem(packKey(it.id)) === "1").length;
        $("#ckCount").textContent = `${n} of ${all.length} done`;
        $(".ckBar").style.width = `${Math.round((n / all.length) * 100)}%`;
        return;
      }
      if (e.target.id === "resetPack" && confirm("Clear all ticks on this phone?")) {
        all.forEach((it) => localStorage.removeItem(packKey(it.id)));
        renderChecklist();
      }
    };
    window.scrollTo(0, 0);
  }

  // ---------- camera cheat sheet ----------
  function renderCamera(sub) {
    const c = T.camera;
    sub = sub === "howto" || sub === "settings" ? sub : "presets";
    document.documentElement.style.setProperty("--accent", "#d9483b");
    document.documentElement.style.setProperty("--accent-soft", "#fbe9e6");
    app.innerHTML = `
      <section class="dayHead">
        <div class="dayKicker">📷 ${esc(c.model)}</div>
        <h1>Camera settings</h1>
        <p class="muted">${esc(c.intro)}</p>
      </section>
      <div class="seg" role="tablist">
        <a role="tab" class="${sub === "presets" ? "on" : ""}" href="#/camera">Presets</a>
        <a role="tab" class="${sub === "howto" ? "on" : ""}" href="#/camera/howto">How do I</a>
        <a role="tab" class="${sub === "settings" ? "on" : ""}" href="#/camera/settings">Settings</a>
      </div>
      ${c.look ? `<p class="small camTip">🎞️ ${esc(c.look)}</p>` : ""}
      ${sub === "howto" ? `
        <div class="card list">${c.howto.map((h) => `<details class="camQ"><summary>${esc(h.q)}</summary><p>${esc(h.a)}</p>${h.why ? `<p class="small muted">${esc(h.why)}</p>` : ""}</details>`).join("")}</div>`
      : sub === "settings" ? `
        ${c.features.map((f) => `<div class="card camCard"><div class="camName">${esc(f.name)}</div><p class="camWhat">${esc(f.what)}</p><p class="small camUse">👉 ${esc(f.use)}</p></div>`).join("")}`
      : `
        <div class="camJump">${c.presets.map((p, i) => `<a class="cityPill" href="#/camera" data-jump="cam${i}">${p.icon} ${esc(p.title.replace(/^\d+\.\s*/, ""))}</a>`).join("")}</div>
      ${c.presets.map((p, i) => `
        <h2 class="section-h" id="cam${i}">${p.icon} ${esc(p.title)}</h2>
        <p class="small muted camWhen">${esc(p.when)}</p>
        ${p.options.map((o) => `
          <div class="card camCard">
            <div class="camName">${esc(o.name)}</div>
            <div class="small muted">${esc(o.why)}</div>
            <ol class="camSteps">${o.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          </div>`).join("")}
        ${p.tip ? `<p class="small camTip">💡 ${esc(p.tip)}</p>` : ""}`).join("")}
      `}
      <h2 class="section-h">✋ Every photo</h2>
      <div class="card list">${c.tips.map((t) => `<div class="listRow"><div class="listMain">${esc(t)}</div></div>`).join("")}</div>
      <div class="footer-space"></div>`;
    app.onclick = (e) => {
      const j = e.target.closest("[data-jump]");
      if (j) { e.preventDefault(); const el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    };
    window.scrollTo(0, 0);
  }

  function renderPlanning(id) {
    const c = T.route.find((x) => x.id === id);
    app.innerHTML = `
      <section class="empty">
        <div class="empty-emoji">${c ? c.emoji : "🗺️"}</div>
        <h1>${esc(c ? c.name : "Not found")}</h1>
        <p class="muted">${c ? esc(c.dates) + ". The hour by hour plan is coming next." : ""}</p>
        <a class="btn" href="#/">Back to the trip</a>
      </section>`;
  }

  // ---------- city ----------
  function renderCity(city, dayN, tab) {
    document.documentElement.style.setProperty("--accent", city.accent || "#d9483b");
    document.documentElement.style.setProperty("--accent-soft", (city.accent || "#d9483b") + "1f");
    const today = nowIn(city.tz).date;
    const strip = `
      <div class="dayStrip" id="dayStrip">
        ${city.days
          .map(
            (d) => `<a class="dayChip${d.n === dayN ? " active" : ""}" href="#/${city.id}/${d.n}${tab && tab !== "overview" ? "/" + tab : ""}">
              <span class="dayN">Day ${d.n}${d.date === today ? ' <i class="todayDot"></i>' : ""}</span>
              <span class="dayDate">${esc(d.label)}</span>
            </a>`
          )
          .join("")}
        <a class="dayChip info${dayN === "info" ? " active" : ""}" href="#/${city.id}/info"><span class="dayN">ℹ️ Info</span><span class="dayDate">Hotel, tips</span></a>
      </div>`;

    if (dayN === "info") {
      app.innerHTML = cityHeader(city) + strip + renderInfo(city);
    } else {
      const day = city.days.find((d) => d.n === dayN) || city.days[0];
      app.innerHTML =
        cityHeader(city) +
        strip +
        `<section class="dayHead">
          <div class="dayKicker">Day ${day.n} · ${esc(day.label)}</div>
          <h1>${esc(day.title)}</h1>
          <p class="muted">${esc(day.vibe)}</p>
        </section>
        <div class="seg${day.plan ? " four" : ""}" role="tablist">
          <a role="tab" class="${tab === "overview" ? "on" : ""}" href="#/${city.id}/${day.n}">Overview</a>
          <a role="tab" class="${tab === "schedule" ? "on" : ""}" href="#/${city.id}/${day.n}/schedule">Schedule</a>
          <a role="tab" class="${tab === "map" ? "on" : ""}" href="#/${city.id}/${day.n}/map">Map</a>
          ${day.plan ? `<a role="tab" class="${tab === "plan" ? "on" : ""}" href="#/${city.id}/${day.n}/plan">📄 Plan</a>` : ""}
        </div>
        ${tab === "schedule" ? renderSchedule(city, day) : tab === "map" ? renderMapTab(city, day) : tab === "plan" && day.plan ? renderPlan(day) : renderOverview(city, day)}
        <div class="footer-space"></div>`;
    }

    if (tab === "map" && dayN !== "info") initMap(city, city.days.find((d) => d.n === dayN) || city.days[0]);
    const active = $("#dayStrip .active");
    if (active) active.scrollIntoView({ inline: "center", block: "nearest" });
    bindCity(city);
    window.scrollTo(0, 0);
  }

  function cityHeader(city) {
    return `<section class="cityHead" style="--accent:${city.accent}">
      <div><span class="cityEmoji">${city.emoji}</span> <b>${esc(city.name)}</b> <span class="muted">${esc(city.zh)} · ${esc(city.dates)}</span></div>
    </section>`;
  }

  function placeCard(city, id) {
    const p = city.places[id];
    if (!p) return "";
    return `<button class="placeCard" data-place="${id}">
      <div class="placeImg"><span class="placeEmoji">${p.emoji || "📍"}</span><img loading="lazy" alt="" src="${photoUrl(city.id, id, 1)}" onerror="this.remove()"></div>
      <div class="placeText"><div class="placeName">${esc(p.name)}</div><div class="placeZh">${esc(p.zh)}</div></div>
    </button>`;
  }

  function renderOverview(city, day) {
    // Short "the day in one glance" list from the schedule
    const picked = day.schedule.filter((s) => s.meal || (s.place && !["hotel", "airport"].includes(s.place)) || s.optional);
    const glance = (picked.length ? picked : day.schedule)
      
      .map((s) => `<li><span class="gTime">${esc(s.t)}</span><span>${s.meal ? "🍽️ " : ""}${esc(s.title || s.meal + " time")}${s.optional ? ' <em class="opt">optional</em>' : ""}</span></li>`)
      .join("");
    return `
      ${day.highlights.length ? `<h2 class="section-h">Where we're going <span class="hint">tap for photos</span></h2>
      <div class="placeGrid">${day.highlights.map((id) => placeCard(city, id)).join("")}</div>` : ""}

      <h2 class="section-h">The day at a glance</h2>
      <ul class="card glance">${glance}</ul>

      ${day.tips && day.tips.length ? `<h2 class="section-h">Good to know</h2><div class="card tips">${day.tips.map((t) => `<p>💡 ${esc(t)}</p>`).join("")}</div>` : ""}

      <a class="btn wide" href="#/${city.id}/${day.n}/schedule">See the hour by hour →</a>`;
  }

  function goStep(g, city) {
    if (g.line) {
      const L = lineOf(city, g.line);
      return `<div class="goStep"><span class="lineChip${L.dark ? " dark" : ""}" style="background:${L.color}">${esc(g.line === "A" ? "Airport" : L.name)}</span><span>${esc(g.text)}</span></div>`;
    }
    if (g.walk) return `<div class="goStep"><span class="modeChip">🚶 Walk</span><span>${esc(g.walk)}</span></div>`;
    if (g.taxi) return `<div class="goStep"><span class="modeChip">🚕 Car</span><span>${esc(g.taxi)}</span></div>`;
    return "";
  }

  function foodBlock(city, s) {
    const label = s.foodLabel || "Good food nearby";
    return `<details class="food"${s.meal ? "" : ""}>
      <summary><span>${esc(label)}</span><span class="foodCount">${s.food.length} ${s.food.length === 1 ? "spot" : "spots"}</span></summary>
      <ul>${s.food
        .map(
          (f) => `<li class="foodItem">
            <div class="foodThumb">${f.photo ? `<img loading="lazy" alt="" src="photos/${city.id}/${f.photo}.jpg" onerror="this.remove()">` : ""}<span>${s.foodIcon || "🍜"}</span></div>
            <div class="foodText">
              <div class="foodName">${esc(f.name)} <span class="muted">${esc(f.zh)}</span></div>
              <div class="small">${esc(f.what)}</div>
              <a class="act mini" target="_blank" rel="noopener" href="${dir(city, f.maps)}">🧭 Directions</a>
            </div>
          </li>`
        )
        .join("")}</ul>
    </details>`;
  }

  // ---------- day map ----------
  let mapInst = null;

  function dayStops(city, day) {
    // Ordered stops with a place that has coordinates. The hotel is "home", everything else is numbered.
    const stops = [];
    let n = 0;
    day.schedule.forEach((s) => {
      const id = s.place;
      const p = id && city.places[id];
      if (!p || !p.ll) return;
      const prev = stops[stops.length - 1];
      if (prev && prev.id === id) { prev.end = s.end || s.t; return; }
      const home = id === "hotel";
      const already = !home && stops.find((x) => x.id === id);
      stops.push({ id, p, t: s.t, end: s.end, title: s.title || p.name, home, n: home ? null : already ? already.n : ++n, optional: !!s.optional });
    });
    return stops;
  }

  function renderMapTab(city, day) {
    const stops = dayStops(city, day);
    if (!stops.length) return `<div class="card empty small" style="margin-top:12px;padding:30px 16px">No map for this day. The family organizes.</div>`;
    const list = stops
      .map((st, i) => `<li><button class="mapRow" data-stop="${i}">
          <span class="pin small${st.home ? " home" : ""}${st.optional ? " opt" : ""}">${st.home ? "🏨" : st.n}</span>
          <span class="mapRowText"><b>${esc(st.title)}</b><span class="small">${esc(st.t)}${st.end ? " to " + esc(st.end) : ""} · ${esc(st.p.zh)}</span></span>
        </button></li>`)
      .join("");
    return `
      <div class="mapWrap"><div id="dayMap" class="dayMap"></div></div>
      <p class="small mapHint">The line shows the order you go in, not the exact streets. Tap a stop for directions.</p>
      <ol class="card mapList">${list}</ol>`;
  }

  function initMap(city, day) {
    const el = document.getElementById("dayMap");
    if (!el || !window.L) return;
    const stops = dayStops(city, day);
    if (!stops.length) return;
    mapInst = L.map(el, { zoomControl: false, attributionControl: true, scrollWheelZoom: false });
    L.control.zoom({ position: "bottomright" }).addTo(mapInst);
    const esri = (name) => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${name}/MapServer/tile/{z}/{y}/{x}`;
    L.tileLayer(esri("World_Light_Gray_Base"), { maxZoom: 16, attribution: "Tiles &copy; Esri, HERE, Garmin, OpenStreetMap contributors" }).addTo(mapInst);
    L.tileLayer(esri("World_Light_Gray_Reference"), { maxZoom: 16 }).addTo(mapInst);

    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#d9483b";
    const path = stops.map((st) => st.p.ll);
    if (path.length > 1) L.polyline(path, { color: accent, weight: 3, opacity: 0.75, dashArray: "6 8" }).addTo(mapInst);

    const markers = {};
    stops.forEach((st, i) => {
      const key = st.home ? "home" : st.id;
      if (markers[key]) { markers[key].stopIdx.push(i); return; }
      const icon = L.divIcon({ className: "", html: `<span class="pin${st.home ? " home" : ""}${st.optional ? " opt" : ""}">${st.home ? "🏨" : st.n}</span>`, iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] });
      const m = L.marker(st.p.ll, { icon }).addTo(mapInst);
      m.stopIdx = [i];
      m.bindPopup(`<div class="pop"><b>${esc(st.p.name)}</b><div class="small">${esc(st.p.zh)}</div>
        <div class="small">${esc(st.t)}${st.end ? " to " + esc(st.end) : ""}</div>
        <div class="actions"><a class="act primary" target="_blank" rel="noopener" href="${dir(city, st.p.maps)}">🧭 Directions</a>
        ${st.home ? "" : `<button class="act" data-place="${st.id}">📷 Photos</button>`}</div></div>`, { closeButton: false });
      markers[key] = m;
    });

    mapInst.setMaxZoom(16);
    if (path.length === 1) mapInst.setView(path[0], 15);
    else mapInst.fitBounds(L.latLngBounds(path), { padding: [30, 30] });

    document.querySelectorAll(".mapRow").forEach((row) => {
      row.addEventListener("click", () => {
        const st = stops[+row.dataset.stop];
        const m = markers[st.home ? "home" : st.id];
        mapInst.flyTo(st.p.ll, Math.max(mapInst.getZoom(), 15), { duration: 0.6 });
        setTimeout(() => m.openPopup(), 650);
        document.getElementById("dayMap").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  // ---------- day plan (PDF as page images) ----------
  function renderPlan(day) {
    const pl = day.plan;
    return `
      <div class="planBar">
        <button class="act primary" data-viewer="0">⛶ Full screen</button>
        <a class="act" target="_blank" rel="noopener" href="${esc(pl.pdf)}">⬇️ PDF</a>
      </div>
      <div class="planPages">${pl.pages.map((src, i) => `<button class="planPage" id="planPage${i + 1}" data-viewer="${i}"><img loading="${i < 2 ? "eager" : "lazy"}" alt="Page ${i + 1}" src="${esc(src)}"><span class="pageNo">${i + 1} / ${pl.pages.length}</span></button>`).join("")}</div>`;
  }

  function openViewer(day, start) {
    const v = document.getElementById("viewer");
    const pl = day.plan;
    document.getElementById("viewer-title").textContent = pl.title;
    const body = document.getElementById("viewer-body");
    body.innerHTML = pl.pages.map((src, i) => `<img id="vPage${i}" alt="Page ${i + 1}" src="${esc(src)}">`).join("");
    v.hidden = false;
    document.body.classList.add("noscroll");
    requestAnimationFrame(() => { const el = document.getElementById(`vPage${start}`); if (el) body.scrollTop = el.offsetTop - 8; });
  }
  function closeViewer() {
    const v = document.getElementById("viewer");
    if (v.hidden) return;
    v.hidden = true;
    document.body.classList.remove("noscroll");
  }

  function renderSchedule(city, day) {
    const now = nowIn(city.tz);
    let currentIdx = -1;
    if (now.date === day.date) day.schedule.forEach((s, i) => { if (s.t <= now.time) currentIdx = i; });

    const items = day.schedule
      .map((s, i) => {
        const p = s.place ? city.places[s.place] : null;
        const done = isDone(city.id, day.n, i);
        const actions = p
          ? `<div class="actions">
              <a class="act primary" target="_blank" rel="noopener" href="${dir(city, p.maps)}">🧭 Directions</a>
              <button class="act" data-place="${s.place}">📷 Photos &amp; more</button>
            </div>`
          : "";
        const also = (s.also || []).map((id) => city.places[id]).filter(Boolean);
        return `<li class="tItem${s.meal ? " meal" : ""}${done ? " done" : ""}${i === currentIdx ? " now" : ""}${s.optional ? " optional" : ""}">
          <div class="tTime${/^\d/.test(s.t) ? "" : " word"}">${esc(s.t)}${s.end ? `<span class="tEnd">${esc(s.end)}</span>` : ""}</div>
          <div class="tCard">
            <div class="tTop">
              <div class="tTitle">${s.meal ? "🍽️ " : ""}${esc(s.title || s.meal + " time")}${s.optional ? ' <em class="opt">optional</em>' : ""}${i === currentIdx ? ' <em class="nowTag">now</em>' : ""}</div>
              <button class="check" data-check="${i}" aria-label="Mark done">${done ? "✓" : ""}</button>
            </div>
            ${p ? `<div class="tPlace">${esc(p.zh)}</div>` : ""}
            ${s.area ? `<div class="tPlace">${esc(s.area)}</div>` : ""}
            ${s.note ? `<div class="tNote">${esc(s.note)}</div>` : ""}
            ${also.length ? `<div class="tNote">Also: ${also.map((a) => `<button class="link" data-place="${Object.keys(city.places).find((k) => city.places[k] === a)}">${esc(a.name)}</button>`).join(", ")}</div>` : ""}
            ${s.go ? `<div class="go">${s.go.map((g) => goStep(g, city)).join("")}</div>` : ""}
            ${s.food ? foodBlock(city, s) : ""}
            ${s.link ? `<div class="actions"><a class="act primary" target="_blank" rel="noopener" href="${esc(s.link.href)}">${esc(s.link.label)}</a></div>` : ""}
            ${actions}
          </div>
        </li>`;
      })
      .join("");

    return `<ol class="timeline" data-day="${day.n}">${items}</ol>
      <button class="btn ghost wide" id="resetDone">Clear checkmarks for this day</button>`;
  }

  function renderInfo(city) {
    const h = city.hotel;
    const sec = (title, body) => (body ? `<h2 class="section-h">${title}</h2>${body}` : "");
    const hotel = h ? `<div class="card hotel">
        <div class="hotelName">${esc(h.name)} <span class="muted">${esc(h.zh)}</span></div>
        <div class="small">${esc(h.addressEn)}</div>
        <div class="small zhAddr">${esc(h.address)}</div>
        <p class="small">🚇 ${esc(h.nearest)}</p>
        <p class="small">${esc(h.notes)}</p>
        <div class="actions">
          <a class="act" target="_blank" rel="noopener" href="${dir(city, h.address)}">🧭 Directions</a>
          ${rideBtn(city, { zh: h.zh, address: h.address, maps: h.address }, h.name)}
          <button class="act" data-driver="hotel">🀄 Show driver</button>
        </div>
      </div>` : "";
    const split = (city.split || []).map((x) => `<div class="card ess"><div class="essIcon">👪</div><div><b>${esc(x.who)} · ${esc(x.where)}</b><p class="small">${esc(x.text)}</p></div></div>`).join("");
    const flights = (city.flights || []).map((f) => `<div class="listRow"><div class="listMain"><b>${esc(f.label)}: ${esc(f.code)}</b><div class="small">${esc(f.route)}</div></div><div class="listSide">${esc(f.when)}</div></div>`).join("");
    const ess = (city.essentials || []).map((e) => `<div class="card ess"><div class="essIcon">${e.icon}</div><div><b>${esc(e.title)}</b><p class="small">${esc(e.text)}</p></div></div>`).join("");
    const legend = (city.legend || ["R", "G", "BL", "A"]).map((k) => { const L = lineOf(city, k); return `<span class="lineChip${L.dark ? " dark" : ""}" style="background:${L.color}">${esc(k === "A" ? "Airport" : city.lines ? L.name : L.name + " " + k)}</span>`; }).join("");
    const decide = (city.decide || []).map((d) => `<div class="listRow"><div class="listMain">🤔 ${esc(d)}</div></div>`).join("");
    const cut = (city.cut || []).map((c) => `<div class="listRow"><div class="listMain"><s>${esc(c.name)}</s><div class="small">${esc(c.why)}</div></div></div>`).join("");
    return `
      <section class="dayHead"><div class="dayKicker">${esc(city.name)} essentials</div><h1>Info</h1></section>
      ${sec("Who's where", split ? `<div class="essentials">${split}</div>` : "")}
      ${sec("Hotel", hotel)}
      ${sec("Flights", flights ? `<div class="card list">${flights}</div>` : "")}
      ${sec("Getting around", ess ? `<div class="essentials">${ess}</div>` : "")}
      ${sec(`${esc(city.metroWord || "MRT")} lines on this trip`, legend ? `<div class="card legend">${legend}</div>` : "")}
      ${sec("Still to decide", decide ? `<div class="card list">${decide}</div>` : "")}
      ${sec("Cut from the list", cut ? `<div class="card list">${cut}</div>` : "")}
      <div class="footer-space"></div>`;
  }

  // ---------- interactions ----------
  function bindCity(city) {
    app.onclick = (e) => {
      const vb = e.target.closest("[data-viewer]");
      if (vb) { const d = city.days.find((x) => x.n === parseInt(parse().day, 10)); if (d && d.plan) openViewer(d, +vb.dataset.viewer); return; }
      const placeBtn = e.target.closest("[data-place]");
      if (placeBtn) return openSheet(city, placeBtn.dataset.place);
      const drv = e.target.closest("[data-driver]");
      if (drv) return openDriver(city, drv.dataset.driver);
      const chk = e.target.closest("[data-check]");
      if (chk) {
        const dayN = chk.closest(".timeline").dataset.day;
        const k = doneKey(city.id, dayN, chk.dataset.check);
        const next = localStorage.getItem(k) !== "1";
        next ? localStorage.setItem(k, "1") : localStorage.removeItem(k);
        chk.textContent = next ? "✓" : "";
        chk.closest(".tItem").classList.toggle("done", next);
        return;
      }
      if (e.target.id === "resetDone") {
        const dayN = $(".timeline").dataset.day;
        Object.keys(localStorage).filter((k) => k.startsWith(`trip:done:${city.id}:${dayN}:`)).forEach((k) => localStorage.removeItem(k));
        render();
      }
    };
  }

  // Sheet with photo carousel
  const sheet = document.getElementById("sheet");
  const backdrop = document.getElementById("sheet-backdrop");

  let sheetCity = null;
  function openSheet(city, id) {
    const p = city.places[id];
    if (!p) return;
    sheetCity = city;
    const slides = Array.from({ length: PHOTO_SLOTS }, (_, i) => `<img class="slide" alt="" src="${photoUrl(city.id, id, i + 1)}" onerror="this.remove()">`).join("");
    document.getElementById("sheet-body").innerHTML = `
      <div class="carousel" id="carousel">${slides}
        <div class="slide placeholder"><span>${p.emoji || "📍"}</span><small>No photos yet. Add them to<br><code>photos/${esc(city.id)}/${esc(id)}-1.jpg</code></small></div>
      </div>
      <div class="dots" id="dots"></div>
      <div class="sheetText">
        <h3>${esc(p.name)}</h3>
        <div class="placeZh big">${esc(p.zh)}</div>
        <p>${esc(p.blurb)}</p>
        ${p.address ? `<p class="small zhAddr">📍 ${esc(p.address)}</p>` : ""}
        <div class="actions">
          <a class="act" target="_blank" rel="noopener" href="${dir(city, p.maps)}">🧭 Directions</a>
          <a class="act" target="_blank" rel="noopener" href="${altMap(city, p.maps).href}">🗺️ ${altMap(city, p.maps).label}</a>
          ${rideBtn(city, p, p.name)}
          <button class="act" data-driver="${esc(id)}">🀄 Show driver</button>
          <a class="act" target="_blank" rel="noopener" href="${links.images(p.zh + " " + p.name)}">🔎 More photos</a>
        </div>
      </div>`;
    backdrop.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add("open"); backdrop.classList.add("open"); });
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("noscroll");
    setupCarousel();
  }

  function setupCarousel() {
    const car = document.getElementById("carousel");
    const dots = document.getElementById("dots");
    const refresh = () => {
      const real = car.querySelectorAll("img.slide");
      const ph = car.querySelector(".placeholder");
      if (ph) ph.style.display = real.length ? "none" : "";
      const n = real.length;
      dots.innerHTML = n > 1 ? Array.from({ length: n }, (_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("") : "";
    };
    car.querySelectorAll("img").forEach((img) => {
      img.addEventListener("load", refresh);
      img.addEventListener("error", () => setTimeout(refresh, 0));
    });
    car.addEventListener("scroll", () => {
      const i = Math.round(car.scrollLeft / car.clientWidth);
      dots.querySelectorAll("i").forEach((d, k) => d.classList.toggle("on", k === i));
    }, { passive: true });
    refresh();
  }

  function closeSheet(instant) {
    sheet.classList.remove("open");
    backdrop.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("noscroll");
    if (instant) backdrop.hidden = true;
    else setTimeout(() => (backdrop.hidden = true), 250);
  }
  backdrop.addEventListener("click", () => closeSheet());
  sheet.addEventListener("click", (e) => {
    const d = e.target.closest("[data-driver]");
    if (d && sheetCity) openDriver(sheetCity, d.dataset.driver);
  });

  // Drag the sheet down to close
  let startY = null;
  sheet.addEventListener("touchstart", (e) => { if (sheet.scrollTop <= 0) startY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchmove", (e) => {
    if (startY === null) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) sheet.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    if (startY === null) return;
    const dy = e.changedTouches[0].clientY - startY;
    sheet.style.transform = "";
    startY = null;
    if (dy > 90) closeSheet();
  });

  // Show the driver
  const driver = document.getElementById("driver");
  function openDriver(city, id) {
    const p = id === "hotel" ? { ...city.places.hotel, address: city.hotel.address } : city.places[id];
    if (!p) return;
    document.getElementById("driver-body").innerHTML = `
      <div class="driverAsk">${city.mapsApp === "amap" ? "请带我们去" : "請帶我們去"}</div>
      <div class="driverName">${esc(p.zh)}</div>
      ${p.address ? `<div class="driverAddr">${esc(p.address)}</div>` : ""}
      <div class="driverEn">${esc(p.name)} · "Please take us here"</div>`;
    driver.hidden = false;
  }
  document.getElementById("driver-close").addEventListener("click", () => (driver.hidden = true));
  driver.addEventListener("click", (e) => { if (e.target === driver) driver.hidden = true; });

  // Copy Chinese name for Didi
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const text = b.dataset.copy;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
      () => toast("Copied: " + text + ". Paste it into Didi"),
      () => toast(text)
    );
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSheet(); driver.hidden = true; closeViewer(); }
  });

  document.getElementById("viewer-close").addEventListener("click", closeViewer);
  window.addEventListener("hashchange", () => { closeViewer(); render(); });
  render();
})();
