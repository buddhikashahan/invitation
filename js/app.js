(() => {
  "use strict";

  const C = window.WEDDING;
  const T = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };
  const F = (form, n) => form.elements.namedItem(n);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const params = new URLSearchParams(location.search);
  const guest = { prefix: (params.get("p") || "").trim(), name: (params.get("n") || "").trim() };
  let lang = "en";
  const t = (k) => (T[lang] && T[lang][k] !== undefined ? T[lang][k] : T.en[k]);

  /* ------------------------------------------------------------ dates */
  const [Y, M, D] = C.date.split("-").map(Number);
  const MONTHS_SI = ["ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"];
  const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAYS_SI = ["ඉරිදා", "සඳුදා", "අඟහරුවාදා", "බදාදා", "බ්‍රහස්පතින්දා", "සිකුරාදා", "සෙනසුරාදා"];
  const weekdayIdx = new Date(Date.UTC(Y, M - 1, D)).getUTCDay();
  const pad = (n) => String(n).padStart(2, "0");
  const at = (hhmm) => new Date(`${C.date}T${hhmm}:00${C.timezoneOffset}`);

  function fmtTime(hhmm, l = lang) {
    const [h, m] = hhmm.split(":").map(Number);
    const h12 = pad(h % 12 || 12);
    if (l === "si") return `${h < 12 ? "පෙ.ව." : "ප.ව."} ${h12}.${pad(m)}`;
    return `${h12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
  }
  const dateShort = () => `${pad(D)} · ${pad(M)} · ${Y}`;
  const dateDots = () => `${Y}.${pad(M)}.${pad(D)}`;
  const weekday = () => (lang === "si" ? DAYS_SI[weekdayIdx] : DAYS_EN[weekdayIdx].toUpperCase());
  const dateLong = (l = lang) =>
    l === "si"
      ? `${Y} ${MONTHS_SI[M - 1]} ${D} ${DAYS_SI[weekdayIdx]}`
      : `${DAYS_EN[weekdayIdx]}, ${D} ${new Date(Date.UTC(Y, M - 1, D)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" })} ${Y}`;
  const nm = (who, l = lang) => C.couple[who][l];

  /* ------------------------------------------------------------ static media */
  $$("[data-src]").forEach((img) => { img.src = C.media[img.dataset.src]; });
  $$("[data-monogram]").forEach((el) => { el.textContent = C.couple.initials; });
  $$("[data-initials]").forEach((el) => { el.textContent = C.couple.initials.replace("&", " & "); });
  $$("[data-name='groom-en']").forEach((el) => { el.textContent = C.couple.groom.en; });
  $$("[data-name='bride-en']").forEach((el) => { el.textContent = C.couple.bride.en; });
  $$("[data-date-short]").forEach((el) => { el.textContent = dateShort(); });
  $$("[data-hashtag]").forEach((el) => { el.textContent = C.couple.hashtag; });
  // venue: photo of the house if given, otherwise the "Ayubowan" welcome card
  if (C.venue.photo) {
    $("#venueArch").innerHTML = `<img src="${esc(C.venue.photo)}" alt="" loading="lazy">`;
  }
  if (C.venue.mapsUrl) { $("#directionsBtn").href = C.venue.mapsUrl; $("#directionsBtn").hidden = false; }
  if (C.venue.mapQuery) $("#mapFrame").hidden = false;

  const fmtDate = (iso, l = lang) => {
    const [y, m, d] = iso.split("-").map(Number);
    return l === "si"
      ? `${y} ${MONTHS_SI[m - 1]} ${d}`
      : `${d} ${new Date(Date.UTC(y, m - 1, d)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" })} ${y}`;
  };

  /* ------------------------------------------------------------ language */
  const ICONS = {
    users: "i-users", heart: "i-heart", sparkles: "i-sparkles", utensils: "i-utensils", cake: "i-cake",
    music: "i-music", car: "i-car", lotus: "i-lotus", ring: "i-ring", bag: "i-bag", drum: "i-drum", pen: "i-pen",
  };
  const icon = (name) => `<svg class="ic"><use href="#${ICONS[name] || "i-heart"}"/></svg>`;
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

  function setLang(l) {
    lang = l === "si" ? "si" : "en";
    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-si", lang === "si");
    document.title = lang === "si"
      ? `${nm("groom")} සහ ${nm("bride")} · විවාහ ආරාධනය`
      : `${nm("groom")} & ${nm("bride")} · Wedding Invitation`;

    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-nav]").forEach((el) => { el.textContent = t("nav")[+el.dataset.nav]; });
    $$("[data-name='groom']").forEach((el) => { el.textContent = nm("groom"); });
    $$("[data-name='bride']").forEach((el) => { el.textContent = nm("bride"); });
    $$("[data-date-dots]").forEach((el) => { el.textContent = dateDots(); });
    $$("[data-weekday]").forEach((el) => { el.textContent = weekday(); });
    $$("[data-time]").forEach((el) => { el.textContent = fmtTime(el.dataset.time === "start" ? C.startTime : C.poruwaTime); });
    $$("[data-until]").forEach((el) => { el.textContent = t("until").replace("{t}", fmtTime(C.endTime)); });
    $$("[data-venue]").forEach((el) => { el.textContent = C.venue[el.dataset.venue][lang]; });
    $("[data-rsvp-text]").textContent = t("rsvpText").replace("{d}", C.rsvpDeadline[lang]);
    $$("[data-wa-note]").forEach((el) => { el.hidden = !!C.submitEndpoint; });
    $$("[data-lb]").forEach((b) => b.setAttribute("aria-label", t(b.dataset.lb)));

    // personal greeting
    $$("[data-greeting]").forEach((el) => {
      if (!guest.name) return;
      el.hidden = false;
      el.textContent = window.GREETING[lang](guest.prefix || "Dear", guest.name);
    });

    // parents
    $$("[data-parents]").forEach((el) => {
      const who = el.dataset.parents;
      const label = `<p class="label">${esc(t(who === "groom" ? "sonOf" : "daughterOf"))}</p>`;
      const names = `<p class="parents">${C.parents[who][lang].map(esc).join("<br>")}</p>`;
      el.innerHTML = lang === "si" ? names + label : label + names;
    });

    renderStory();
    renderTimeline();
    renderCountdownLabels();
    updateCalendarLink();
    observeReveals();
  }

  function renderStory() {
    const list = $("#storyList");
    list.innerHTML = C.story.map((ch, i) => `
      <article class="chapter${i % 2 ? " alt" : ""}">
        <div class="ch-media reveal zoom">
          <div class="ch-ph">${icon(ch.icon)}<img src="${esc(C.media.orchidCorner)}" alt=""></div>
          ${ch.photo ? `<img class="ch-photo" src="${esc(ch.photo)}" alt="" loading="lazy">` : ""}
        </div>
        <div class="ch-node reveal zoom">${icon(ch.icon)}</div>
        <div class="ch-text reveal">
          <span class="ch-chip">${ch.date ? esc(fmtDate(ch.date)) : `${esc(t("chapter"))} <b class="keep-track">${ROMAN[i] || i + 1}</b>`}</span>
          <h3>${esc(ch.title[lang])}</h3>
          <p>${esc(ch.text[lang])}</p>
        </div>
      </article>`).join("") + `<div class="story-end reveal zoom">${icon("heart")}</div>`;
    $$(".ch-photo", list).forEach((img) => {
      const done = () => img.parentElement.classList.add("has-photo");
      if (img.complete && img.naturalWidth) done();
      img.addEventListener("load", done);
      img.addEventListener("error", () => { img.style.display = "none"; });
    });
  }

  function renderTimeline() {
    $("#timeline").innerHTML = C.schedule.map((s, i) => {
      const [time, ampm] = lang === "si"
        ? [fmtTime(s.time).split(" ")[1], fmtTime(s.time).split(" ")[0]]
        : fmtTime(s.time).split(" ");
      return `<li class="tl-item reveal${s.highlight ? " hl" : ""}" style="--d:${i * 0.08}s">
          <span class="tl-time">${esc(time)}<small>${esc(ampm)}</small></span>
          <span class="tl-dot">${icon(s.icon)}</span>
          <span class="tl-card"><b>${esc(s[lang])}</b>${s.desc ? `<small>${esc(s.desc[lang])}</small>` : ""}</span>
        </li>`;
    }).join("");
  }

  /* ------------------------------------------------------------ gallery + lightbox */
  const grid = $("#galleryGrid");
  grid.innerHTML = C.gallery.map((g, i) => `
    <button class="g-item reveal${i % 5 === 0 ? " tall" : ""}" data-i="${i}" style="--d:${(i % 3) * 0.08}s" disabled>
      <span class="g-ph"><img src="${esc(C.media.orchidCorner)}" alt=""></span>
      <img class="g-photo" src="${esc(g.src)}" alt="" loading="lazy">
    </button>`).join("");
  const available = new Set();
  $$(".g-item", grid).forEach((btn) => {
    const img = $(".g-photo", btn), i = +btn.dataset.i;
    const ok = () => { btn.classList.add("loaded"); btn.disabled = false; available.add(i); };
    if (img.complete && img.naturalWidth) ok();
    img.addEventListener("load", ok);
    img.addEventListener("error", () => { img.style.display = "none"; });
    btn.addEventListener("click", () => openLightbox(i));
  });

  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbIndex = 0;
  const order = () => [...available].sort((a, b) => a - b);
  function showLb(i) {
    const list = order(); if (!list.length) return;
    lbIndex = i;
    const g = C.gallery[i];
    lbImg.classList.remove("in"); void lbImg.offsetWidth;
    lbImg.src = g.src; lbImg.classList.add("in");
    $("#lbCaption").textContent = g.caption ? g.caption[lang] || "" : "";
    $("#lbCount").textContent = `${list.indexOf(i) + 1} / ${list.length}`;
  }
  function step(dir) { const list = order(); const k = list.indexOf(lbIndex); showLb(list[(k + dir + list.length) % list.length]); }
  function openLightbox(i) { lb.hidden = false; document.documentElement.classList.add("lb-open"); showLb(i); $(".lb-close").focus(); }
  function closeLightbox() { lb.hidden = true; document.documentElement.classList.remove("lb-open"); }
  lb.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lb]");
    if (b) { if (b.dataset.lb === "close") closeLightbox(); else step(b.dataset.lb === "next" ? 1 : -1); }
    else if (e.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  });

  /* ------------------------------------------------------------ countdown */
  const target = at(C.poruwaTime).getTime();
  const cdEl = $("#countdownEl");
  cdEl.innerHTML = [0, 1, 2, 3].map((i) => `
    <div class="cd-item reveal" style="--d:${i * 0.12}s"><span class="cd-num">00</span><span class="cd-label"></span></div>`).join("");
  const cdNums = $$(".cd-num", cdEl);
  function renderCountdownLabels() { $$(".cd-label", cdEl).forEach((el, i) => { el.textContent = t("units")[i]; }); }
  function tickCountdown() {
    const diff = target - Date.now();
    if (diff <= 0) { cdEl.hidden = true; $("#countDone").hidden = false; return false; }
    const v = [Math.floor(diff / 864e5), Math.floor((diff % 864e5) / 36e5), Math.floor((diff % 36e5) / 6e4), Math.floor((diff % 6e4) / 1e3)];
    v.forEach((n, i) => {
      const s = pad(n);
      if (cdNums[i].textContent !== s) {
        cdNums[i].textContent = s;
        cdNums[i].classList.remove("tick"); void cdNums[i].offsetWidth; cdNums[i].classList.add("tick");
      }
    });
    return true;
  }
  if (tickCountdown()) { const id = setInterval(() => { if (!tickCountdown()) clearInterval(id); }, 1000); }

  /* ------------------------------------------------------------ music */
  const audio = $("#music");
  const musicBtn = $("#musicToggle");
  audio.src = C.media.music;
  audio.volume = 0;
  let wantMusic = false;

  let fadeId = 0;
  function fadeTo(vol, ms = 1500) {
    const id = ++fadeId, start = audio.volume, t0 = performance.now();
    const step = () => {
      if (id !== fadeId) return; // a newer fade took over
      const p = Math.min(1, Math.max(0, (performance.now() - t0) / ms));
      audio.volume = Math.min(1, Math.max(0, start + (vol - start) * p));
      if (p < 1) requestAnimationFrame(step); else if (vol === 0) audio.pause();
    };
    requestAnimationFrame(step);
  }
  function setMusicUI(on) {
    musicBtn.classList.toggle("off", !on);
    musicBtn.setAttribute("aria-label", on ? t("musicOn") : t("musicOff"));
  }
  function startMusic() {
    wantMusic = true;
    audio.play().then(() => { fadeTo(0.55); setMusicUI(true); musicBtn.classList.remove("nudge"); })
      .catch(() => { wantMusic = false; setMusicUI(false); musicBtn.classList.add("nudge"); });
  }
  function stopMusic() { wantMusic = false; fadeTo(0, 500); setMusicUI(false); }
  musicBtn.addEventListener("click", () => (audio.paused || !wantMusic ? startMusic() : stopMusic()));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio.pause();
    else if (wantMusic) audio.play().catch(() => {});
  });
  setMusicUI(false);

  /* ------------------------------------------------------------ petals */
  const petals = (() => {
    const cv = $("#petals"), ctx = cv.getContext("2d");
    if (reduceMotion || !ctx) return { set() {} };
    let W, H, dpr, list = [], raf = 0, count = 0;
    const COLORS = ["#F4CBD3", "#F8DDE2", "#EBC0C9", "#FFFFFF", "#E6E1E8", "#F1D7C9"];
    const make = (initial) => ({
      x: Math.random() * W, y: initial ? Math.random() * H : -20,
      s: 6 + Math.random() * 8, r: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03, vy: 0.4 + Math.random() * 0.8,
      sway: Math.random() * Math.PI * 2, swaySpeed: 0.01 + Math.random() * 0.015,
      c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.55 + Math.random() * 0.4,
    });
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (const p of list) {
        p.sway += p.swaySpeed; p.y += p.vy; p.x += Math.sin(p.sway) * 0.6; p.r += p.vr;
        if (p.y > H + 20) Object.assign(p, make(false));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c; ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * 0.8, -p.s * 0.5, p.s * 0.6, p.s * 0.6, 0, p.s);
        ctx.bezierCurveTo(-p.s * 0.6, p.s * 0.6, -p.s * 0.8, -p.s * 0.5, 0, -p.s);
        ctx.fill(); ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    }
    resize(); addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(raf); if (!document.hidden && count) raf = requestAnimationFrame(frame);
    });
    return {
      set(n) {
        count = Math.round(n * (innerWidth < 768 ? 0.6 : 1));
        while (list.length < count) list.push(make(true));
        list.length = count;
        cancelAnimationFrame(raf); if (count) raf = requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
      },
    };
  })();

  /* ------------------------------------------------------------ reveal & nav */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  function observeReveals() { $$(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in"))); }

  const navLinks = $$(".bottom-nav a");
  const navTargets = navLinks.map((a) => $(a.getAttribute("href")));
  const bar = $("#progress");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let active = 0;
    navTargets.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= innerHeight * 0.4) active = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === active));
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ------------------------------------------------------------ map (lazy) */
  const mapFrame = $("#mapFrame");
  const loadMap = () => {
    if (!C.venue.mapQuery || mapFrame.firstChild) return;
    mapFrame.innerHTML = `<iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(C.venue.mapQuery)}&z=15&output=embed"></iframe>`;
  };
  if ("IntersectionObserver" in window) {
    const mo = new IntersectionObserver((e) => { if (e[0].isIntersecting) { loadMap(); mo.disconnect(); } }, { rootMargin: "400px" });
    mo.observe(mapFrame);
  } else loadMap();

  /* ------------------------------------------------------------ calendar */
  const toUTC = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const calText = () => ({
    title: t("calTitle").replace("{g}", nm("groom")).replace("{b}", nm("bride")),
    details: t("calDetails").replace("{t}", fmtTime(C.poruwaTime)),
    location: `${C.venue.name[lang]}, ${C.venue.address[lang]}`,
  });
  function updateCalendarLink() {
    const c = calText();
    $("#gcalLink").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: c.title, details: [c.details, C.venue.mapsUrl].filter(Boolean).join("\n"), location: c.location,
      dates: `${toUTC(at(C.startTime))}/${toUTC(at(C.endTime))}`,
    });
  }
  const calBtn = $("#calBtn"), calMenu = $("#calMenu");
  calBtn.addEventListener("click", (e) => { e.stopPropagation(); calMenu.hidden = !calMenu.hidden; calBtn.setAttribute("aria-expanded", String(!calMenu.hidden)); });
  document.addEventListener("click", (e) => { if (!calMenu.hidden && !calMenu.contains(e.target)) { calMenu.hidden = true; calBtn.setAttribute("aria-expanded", "false"); } });
  $("#icsBtn").addEventListener("click", () => {
    const c = calText();
    const icsEsc = (s) => s.replace(/[\\,;]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:wedding-${C.date}-${C.couple.initials.replace(/\W/g, "")}@invitation`,
      `DTSTAMP:${toUTC(new Date())}`, `DTSTART:${toUTC(at(C.startTime))}`, `DTEND:${toUTC(at(C.endTime))}`,
      `SUMMARY:${icsEsc(c.title)}`, `DESCRIPTION:${icsEsc([c.details, C.venue.mapsUrl].filter(Boolean).join("\n"))}`, `LOCATION:${icsEsc(c.location)}`,
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(c.title)}`, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    calMenu.hidden = true;
  });

  /* ------------------------------------------------------------ toast & share */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  $("#shareBtn").addEventListener("click", async () => {
    const url = location.href.split("#")[0];
    const title = document.title;
    if (navigator.share) { try { await navigator.share({ title, text: title, url }); return; } catch { /* cancelled */ } }
    try { await navigator.clipboard.writeText(url); toast(t("copied")); } catch { prompt("", url); }
  });

  /* ------------------------------------------------------------ forms */
  const waOpen = (text) => {
    const num = (C.whatsappNumber || "").replace(/\D/g, "");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  async function submitTo(formName, data) {
    const q = new URLSearchParams({ formName, Language: lang, "Invited As": [guest.prefix, guest.name].filter(Boolean).join(" ") });
    Object.entries(data).forEach(([k, v]) => q.append(k, v));
    await fetch(`${C.submitEndpoint}?${q}`, { method: "GET", mode: "no-cors", cache: "no-cache" });
  }
  function setBusy(form, busy, labelKey) {
    const btn = $("button[type=submit]", form), span = $("span", btn);
    btn.disabled = busy; span.textContent = busy ? t("sending") : t(labelKey);
  }
  const showMsg = (form, msg) => { const m = $(".form-msg", form); m.textContent = msg; m.classList.remove("ok"); void m.offsetWidth; m.classList.add("ok"); };

  // RSVP
  const rsvp = $("#rsvpForm");
  if (guest.name) F(rsvp, "name").value = guest.name;
  const guestsIn = rsvp.querySelector("input[name=guests]"), guestsOut = rsvp.querySelector("output");
  $$("[data-step]", rsvp).forEach((b) => b.addEventListener("click", () => {
    const v = Math.min(10, Math.max(1, +guestsIn.value + +b.dataset.step));
    guestsIn.value = v; guestsOut.textContent = v;
  }));
  $$("input[name=attending]", rsvp).forEach((r) => r.addEventListener("change", () => {
    const yes = F(rsvp, "attending").value === "yes";
    $$("[data-when-attending]", rsvp).forEach((el) => { el.style.display = yes ? "" : "none"; });
  }));
  rsvp.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!F(rsvp, "name").value.trim()) { F(rsvp, "name").focus(); return; }
    const yes = F(rsvp, "attending").value === "yes";
    const data = {
      Name: F(rsvp, "name").value.trim(),
      Attending: yes ? "Yes" : "No",
      Guests: yes ? guestsIn.value : "0",
      Phone: F(rsvp, "phone").value.trim(),
      "Dietary Notes": yes ? F(rsvp, "dietary").value.trim() : "",
    };
    if (!C.submitEndpoint) {
      const L = lang === "si";
      const lines = [
        L ? `${nm("groom")} සහ ${nm("bride")} ගේ විවාහ මංගල්‍යය සඳහා පිළිතුර 💌` : `RSVP for ${nm("groom")} & ${nm("bride")}'s wedding 💌`,
        "",
        `${L ? "නම" : "Name"}: ${data.Name}`,
        `${L ? "පැමිණීම" : "Attending"}: ${yes ? t("fYes") : t("fNo")}`,
      ];
      if (yes) lines.push(`${L ? "පැමිණෙන ගණන" : "Guests"}: ${data.Guests}`);
      if (data.Phone) lines.push(`${L ? "දුරකථන" : "Phone"}: ${data.Phone}`);
      if (data["Dietary Notes"]) lines.push(`${L ? "ආහාර සටහන්" : "Dietary"}: ${data["Dietary Notes"]}`);
      waOpen(lines.join("\n"));
      showMsg(rsvp, yes ? t("thanksYes") : t("thanksNo"));
      return;
    }
    setBusy(rsvp, true, "fSend");
    try { await submitTo("rsvp", data); showMsg(rsvp, yes ? t("thanksYes") : t("thanksNo")); store.set("rsvp-sent", "1"); }
    catch { showMsg(rsvp, t("error")); }
    finally { setBusy(rsvp, false, "fSend"); }
  });

  // Wishes
  const wish = $("#wishForm");
  if (guest.name) F(wish, "name").value = guest.name;
  wish.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!F(wish, "name").value.trim()) { F(wish, "name").focus(); return; }
    if (!F(wish, "message").value.trim()) { F(wish, "message").focus(); return; }
    const data = { Name: F(wish, "name").value.trim(), Message: F(wish, "message").value.trim() };
    if (!C.submitEndpoint) {
      waOpen(`${lang === "si" ? "සුබ පැතුම් 💐" : "Best wishes 💐"}\n\n${data.Message}\n\n— ${data.Name}`);
      showMsg(wish, t("wishSent")); F(wish, "message").value = "";
      return;
    }
    setBusy(wish, true, "wishSend");
    try { await submitTo("wish", data); showMsg(wish, t("wishSent")); F(wish, "message").value = ""; }
    catch { showMsg(wish, t("error")); }
    finally { setBusy(wish, false, "wishSend"); }
  });

  /* ------------------------------------------------------------ flow */
  const gate = $("#gate"), intro = $("#intro"), site = $("#site"), curtain = $("#curtain");
  const video = $("#introVideo");
  let opened = false;

  function leave(el, cb) {
    el.classList.add("leaving");
    setTimeout(() => { el.hidden = true; el.classList.remove("leaving"); cb && cb(); }, reduceMotion ? 0 : 900);
  }

  function showIntro() {
    intro.hidden = false;
    video.src = C.media.introVideo;
    video.play().catch(() => {});
    petals.set(24);
  }

  function openInvitation(fromClick) {
    if (opened) return;
    opened = true;
    if (fromClick || !wantMusic) startMusic();
    curtain.classList.add("run");
    setTimeout(() => {
      intro.hidden = true;
      video.pause();
      site.hidden = false;
      document.body.classList.remove("locked");
      scrollTo(0, 0);
      observeReveals();
      onScroll();
      petals.set(14);
    }, reduceMotion ? 0 : 700);
    setTimeout(() => curtain.classList.remove("run"), reduceMotion ? 0 : 1900);
  }

  $("#openBtn").addEventListener("click", () => openInvitation(true));
  // when the couple meet at the end of the clip, hold the last frame and invite a tap
  video.addEventListener("ended", () => $("#openBtn").classList.add("ready"));
  video.addEventListener("error", () => { video.hidden = true; $("#openBtn").classList.add("ready"); });

  $("#langToggle").addEventListener("click", () => { setLang(lang === "si" ? "en" : "si"); store.set("lang", lang); setMusicUI(wantMusic && !audio.paused); });

  /* ------------------------------------------------------------ admin */
  function initAdmin() {
    gate.hidden = true;
    $("#admin").hidden = false;
    document.body.classList.remove("locked");
    document.title = "Invitation Link Generator";
    const base = location.href.split("#")[0].split("?")[0];
    const sign = { en: `${C.couple.groom.en} & ${C.couple.bride.en}`, si: `${C.couple.groom.si} සහ ${C.couple.bride.si}` };
    const body = {
      en: (g, link) => `${g} ❤️\n\nWith joyful hearts, we warmly invite you and your family to celebrate one of the most special days of our lives as we begin our journey together.\n\nPlease view our wedding invitation and all the event details through the link below 🌐:\n\n${link}\n\nYour presence would truly mean the world to us, and we would be honoured to celebrate this beautiful moment together.\n\nWith love,\n❤️ ${sign.en}`,
      si: (g, link) => `${g} ❤️\n\nඅපගේ ජීවිතයේ වඩාත්ම විශේෂ දිනය වන විවාහ මංගල්‍යයට ඔබටත් ඔබගේ පවුලේ සැමටත් සතුටින් ආරාධනා කරමු.\n\nආරාධනා පත්‍රය සහ සියලු විස්තර පහත සබැඳිය හරහා බලන්න 🌐:\n\n${link}\n\nඔබගේ පැමිණීම අපට මහත් සතුටක් වනු ඇත.\n\nආදරයෙන්,\n❤️ ${sign.si}`,
    };
    $("#aGenerate").addEventListener("click", () => {
      const p = $("#aPrefix").value, n = $("#aName").value.trim(), l = $("#aLang").value;
      if (!n) { $("#aName").focus(); return; }
      const q = new URLSearchParams({ p, n }); if (l) q.set("lang", l);
      const link = `${base}?${q}`;
      const ml = l || "en";
      const msg = body[ml](window.GREETING[ml](p, n), link);
      $("#aLink").textContent = link;
      $("#aMsg").textContent = msg;
      $("#aWa").href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      $("#aOpen").href = link;
      $("#aResult").hidden = false;
    });
    $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const txt = $("#" + b.dataset.copy).textContent;
      try { await navigator.clipboard.writeText(txt); b.textContent = "Copied ✓"; } catch { prompt("Copy:", txt); }
      setTimeout(() => { b.textContent = b.dataset.copy === "aLink" ? "Copy link" : "Copy message"; }, 1800);
    }));
  }

  /* ------------------------------------------------------------ boot */
  if (location.hash === "#admin") { initAdmin(); return; }

  document.body.classList.add("locked");
  const urlLang = params.get("lang");
  const lastLang = store.get("lang");
  if (lastLang) { const b = $(`.lang-btn[data-lang="${lastLang}"]`); b && b.classList.add("is-last"); }

  if (urlLang === "en" || urlLang === "si") {
    // personal link with a fixed language: go straight to the video intro
    setLang(urlLang);
    gate.hidden = true;
    showIntro();
  } else {
    setLang(lastLang === "si" ? "si" : "en");
    petals.set(20);
    $$(".lang-btn").forEach((b) => b.addEventListener("click", () => {
      setLang(b.dataset.lang);
      store.set("lang", lang);
      startMusic(); // the tap is a user gesture, so the browser allows audio
      leave(gate, showIntro);
    }));
  }
})();
