/* =====================================================================
   GTCELC main script. Renders every section from window.CLUB (js/config.js).
   No frameworks. Works with Live Server and GitHub Pages.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CLUB;
  if (!C) { console.error("js/config.js did not load."); return; }

  C.achievements = (C.achievements || []).filter(Boolean); C.events = (C.events || []).filter(Boolean);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.dataset.page || "home";
  var isHome = page === "home";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C); };

  /* ---------- Image helpers with graceful fallback ---------- */
  var PALETTES = ["linear-gradient(135deg,#2a3590,#0c0f24)", "linear-gradient(135deg,#1c2468,#12163a 55%,#0c0f24)", "linear-gradient(135deg,#3a4aa8,#151a45)", "linear-gradient(135deg,#4a3d86,#0f1230)"];
  function hashN(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function avatarSVG(name) {
    var h = 222 + (hashN(name) % 30), id = "g" + hashN(name);
    return '<svg viewBox="0 0 96 96" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(name) + '"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + h + ',40%,38%)"/><stop offset="1" stop-color="hsl(' + h + ',45%,16%)"/></linearGradient></defs><rect width="96" height="96" fill="url(#' + id + ')"/><circle cx="48" cy="38" r="15" fill="rgba(255,255,255,.8)"/><path d="M18 96c2-22 14-32 30-32s28 10 30 32z" fill="rgba(255,255,255,.8)"/></svg>';
  }
  // photo with gradient + title fallback (image removed if file is missing)
  function mediaBox(folder, file, title, key, cls, alt) {
    return '<div class="media ' + (cls || "") + '" style="--bgc:' + PALETTES[hashN(key) % PALETTES.length] + '"><div class="mt">' + esc(title) + '</div>' + (alt ? '<img src="images/' + esc(alt) + '" alt="" loading="lazy" data-fb="remove">' : "") + '<img src="images/' + folder + "/" + esc(file) + '" alt="" loading="lazy" data-fb="remove"></div>';
  }
  function media(ev, cls) { return mediaBox("events", ev.photo || ev.id + ".jpg", ev.title, ev.id, cls, "gallery/" + ev.id + "/1.jpg"); }
  function personImg(p) { return '<img src="images/' + esc(p.folder || "committee") + '/' + esc(p.photo || slug(p.name) + ".jpg") + '" alt="' + esc(p.name) + '" loading="lazy" data-fb="avatar:' + esc(p.name) + '">'; }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG" || !t.dataset.fb) return;
    if (t.dataset.fb === "remove") t.remove();
    else if (t.dataset.fb.indexOf("avatar:") === 0) t.parentNode.innerHTML = avatarSVG(t.dataset.fb.slice(7));
  }, true);
  document.addEventListener("load", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList.contains("plogo")) t.parentNode.classList.add("has-img");
  }, true);

  /* ---------- data-club text fill + meta ---------- */
  $$("[data-club]").forEach(function (el) {
    var v = get(el.dataset.club);
    if (v == null) return;
    el.textContent = el.dataset.fmt === "num" ? Number(v).toLocaleString("en-US") : v;
  });
  var pt = document.body.dataset.title;
  document.title = pt ? pt + " | " + C.short : C.name + " (" + C.short + ")";
  [["meta[name=description]", C.description], ["meta[property='og:title']", document.title], ["meta[property='og:description']", C.motto]].forEach(function (m) { var el = $(m[0]); if (el) el.setAttribute("content", m[1]); });
  if (C.siteUrl) { var og = document.createElement("meta"); og.setAttribute("property", "og:url"); og.content = C.siteUrl; document.head.appendChild(og); }

  /* ---------- Header + footer ---------- */
  var home = isHome ? "" : "index.html";
  var NAV = [
    { id: "home", label: "Home", href: isHome ? "#home" : "index.html" },
    { id: "about", label: "About", href: home + "#about" },
    { id: "achievements", label: "Achievements", href: home + "#achievements" },
    { id: "committee", label: "Committee", href: home + "#committee" },
    { id: "magazine", label: "Magazine", href: home + "#magazine" },
    { id: "why", label: "Why Join", href: home + "#why" },
    { id: "events", label: "Events", href: isHome ? "#events" : "events.html" },
    { id: "photo", label: "Photo Frame", href: "photo-frame.html" }
  ];
  $("#site-header").innerHTML =
        '<div class="container"><div class="nav-inner"><a class="brand" href="' + (isHome ? "#home" : "index.html") + '" aria-label="' + esc(C.short) + ' home"><img src="images/logo-nav.png" alt="' + esc(C.short) + ' logo"></a>' +
    '<nav class="nav-pill" id="navPill" aria-label="Primary"><span class="nav-indicator"></span>' +
    NAV.map(function (n) { return '<a href="' + n.href + '" data-nav="' + n.id + '">' + n.label + "</a>"; }).join("") +
    '<a class="only-mobile" href="' + home + '#join">Become a Member</a></nav>' +
    '<a class="btn nav-cta btn-sm" href="' + home + '#join">Become a Member</a>' +
    '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button></div></div>';

  var FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z"/></svg>';
  var MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
  var PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>';
  $("#site-footer").innerHTML =
    '<div class="container"><div class="foot-grid"><div><div class="foot-brand"><img src="images/logo.png" alt=""><span>' + esc(C.short) + "</span></div><p>" + esc(C.name) + ". " + esc(C.motto) + '</p><div class="socials"><a href="' + esc(C.social.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + FB + '</a><a href="mailto:' + esc(C.contact.email) + '" aria-label="Email">' + MAIL + '</a><a href="tel:' + esc(C.contact.phoneHref) + '" aria-label="Phone">' + PHONE + "</a></div></div>" +
    "<div><h4>Explore</h4><ul>" + NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") + '<li><a href="' + home + '#join">Become a Member</a></li></ul></div>' +
    '<div><h4>Get in touch</h4><ul><li><a href="mailto:' + esc(C.contact.email) + '">' + esc(C.contact.email) + '</a></li><li><a href="tel:' + esc(C.contact.phoneHref) + '">' + esc(C.contact.phone) + "</a></li><li>" + esc(C.contact.address) + "</li></ul></div></div>" +
    '<p class="copy">&copy; ' + new Date().getFullYear() + " " + esc(C.name) + " (" + esc(C.short) + "). Est. " + C.established + ".</p></div>";

  /* ---------- Nav: sliding indicator + scroll-spy ---------- */
  var pill = $("#navPill"), indicator = $(".nav-indicator", pill), burger = $("#burger");
  var activeId = null, lockUntil = 0;
  function moveIndicator() {
    var a = $("a[data-nav].active", pill);
    if (!a || getComputedStyle(indicator).display === "none") { indicator.style.opacity = 0; return; }
    indicator.style.width = a.offsetWidth + "px";
    indicator.style.transform = "translateX(" + a.offsetLeft + "px)";
    indicator.style.opacity = 1;
  }
  function setActive(id) {
    activeId = id;
    $$("a[data-nav]", pill).forEach(function (a) {
      var on = a.dataset.nav === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", isHome ? "location" : "page"); else a.removeAttribute("aria-current");
    });
    moveIndicator();
  }
  var SECTIONS = ["home", "about", "journey", "achievements", "committee", "magazine", "why", "events", "join"];
  var SECTION_TO_NAV = { home: "home", about: "about", journey: "about", achievements: "achievements", committee: "committee", magazine: "magazine", why: "why", events: "events", join: null };
  function spy() {
    if (!isHome || Date.now() < lockUntil) return;
    var y = window.innerHeight * 0.34, cur = "home";
    SECTIONS.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= y) cur = id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "join";
    var nav = SECTION_TO_NAV[cur];
    if (nav !== activeId) setActive(nav);
  }
  if (isHome) {
    $$("a[data-nav]", pill).forEach(function (a) {
      a.addEventListener("click", function () { lockUntil = Date.now() + 1100; setActive(a.dataset.nav); setTimeout(spy, 1150); });
    });
    $$('a[href="#join"]').forEach(function (a) { a.addEventListener("click", function () { lockUntil = Date.now() + 1100; setActive(null); setTimeout(spy, 1150); }); });
  } else {
    setActive(page);
  }
  burger.addEventListener("click", function () {
    var open = pill.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  pill.addEventListener("click", function (e) { if (e.target.closest("a")) { pill.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  window.addEventListener("resize", moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  window.addEventListener("load", moveIndicator);

  /* ---------- Reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el); el.classList.add("in");
      if (!el.hasAttribute("data-reveal") && !el.classList.contains("j-row")) setTimeout(function () { el.classList.remove("reveal", "in"); el.style.transitionDelay = ""; }, 1200);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function watchReveal(root) {
    $$(".reveal,.j-row", root || document).forEach(function (el) {
      if (el.dataset.watched) return; el.dataset.watched = 1;
      if (io && !reduced) io.observe(el); else el.classList.add("in");
    });
  }
  function stagger(list) { list.forEach(function (el, i) { el.classList.add("reveal"); el.style.transitionDelay = Math.min(i, 8) * 70 + "ms"; }); }

  /* ---------- Stats ---------- */
  function renderStats() {
    var box = $("#statsRow"); if (!box) return;
    box.innerHTML = C.stats.map(function (s) {
      return '<div class="stat"><b><span class="count" data-to="' + s.value + '">0</span><span class="sfx">' + esc(s.suffix) + "</span></b><span>" + esc(s.label) + "</span></div>";
    }).join("");
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; cio.unobserve(e.target);
        var el = e.target, to = +el.dataset.to, t0 = performance.now(), dur = reduced ? 1 : 1500;
        (function tick(now) { var p = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = (to >= 1900 && to <= 2100) ? String(v) : v.toLocaleString("en-US"); if (p < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: 0.5 });
    $$(".count", box).forEach(function (c) { cio.observe(c); });
  }

  /* ---------- Partners ---------- */
  function renderPartners() {
    var tr = $("#partnerTrack"); if (!tr) return;
    var one = C.partners.map(function (p) {
      var inner = (p.logo ? '<img src="images/partners/' + esc(p.logo) + '" alt="' + esc(p.name) + '" data-fb="remove">' : "") + "<b>" + esc(p.name) + "</b><small>" + esc(p.role || "") + "</small>";
      return p.url ? '<a class="plogo" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + inner + "</a>" : '<div class="plogo">' + inner + "</div>";
    }).join("");
    tr.innerHTML = one + one + one + one;
    tr.style.animationDuration = Math.max(30, C.partners.length * 7) + "s";
    if (reduced) tr.style.animation = "none";
  }

  /* ---------- About ---------- */
  function renderAbout() {
    var m = $("#mvo"); if (!m) return;
    var A = C.about;
    m.innerHTML =
      '<article class="glass mvo-card"><h3>Mission</h3><p>' + esc(A.mission) + "</p></article>" +
      '<article class="glass mvo-card"><h3>Vision</h3><p>' + esc(A.vision) + "</p></article>" +
      '<article class="glass mvo-card"><h3>Objectives</h3><ol>' + A.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ol></article>";
    stagger($$(".mvo-card", m));
    var box = $("#skills");
    box.innerHTML = '<div class="skill-tabs" role="tablist">' + A.skills.map(function (k, i) { return '<button class="stab" type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '">' + esc(k.label) + "</button>"; }).join("") + '</div><div class="skill-panel glass static reveal" id="skillPanel"></div>';
    function show(i) {
      var k = A.skills[i];
      $$(".stab", box).forEach(function (b, n) { b.setAttribute("aria-selected", n === i); });
      $("#skillPanel").innerHTML = mediaBox("activities", k.id + ".jpg", k.label, k.id) + '<div class="skill-body"><h3>' + esc(k.label) + '</h3><p class="sl">' + esc(k.line) + "</p><ul>" + k.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
    }
    box.addEventListener("click", function (e) { var b = e.target.closest(".stab"); if (b) show(+b.dataset.i); });
    show(0);
  }

  /* ---------- Journey ---------- */
  function renderJourney() {
    var tl = $("#timeline"); if (!tl) return;
    tl.innerHTML = C.journey.map(function (j, i) {
      var left = i % 2 === 0;
      return '<li class="j-row"><div class="j-text reveal" data-reveal="' + (left ? "left" : "right") + '"><p class="j-date">' + esc(j.date) + "</p><h3>" + esc(j.title) + "</h3><p>" + esc(j.text) + '</p></div><div class="j-photo reveal" data-reveal="' + (left ? "right" : "left") + '">' + mediaBox("journey", j.photo, j.date, "journey" + i) + "</div></li>";
    }).join("");
  }
    function timelineProgress() {
    var tl = $("#timeline"); if (!tl) return;
    var r = tl.getBoundingClientRect(), p = (window.innerHeight * 0.6 - r.top) / r.height;
    tl.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
  }

/* ---------- Generic auto-scrolling track (left or right, pause on hover, draggable) ---------- */
  function autoScroll(tr, dir, speed) {
    var pos = 0, paused = false, drag = null, moved = 0, resumeT, last = performance.now();
    function half() { return tr.scrollWidth / 2; }
    function pause() { paused = true; clearTimeout(resumeT); }
    function resume(d) { clearTimeout(resumeT); resumeT = setTimeout(function () { pos = tr.scrollLeft; paused = false; }, d || 0); }
    requestAnimationFrame(function () { if (dir < 0) { pos = half() - 1; tr.scrollLeft = pos; } });
    tr.addEventListener("mouseenter", pause); tr.addEventListener("mouseleave", function () { if (!drag) resume(0); });
    tr.addEventListener("focusin", pause); tr.addEventListener("focusout", function () { resume(0); });
    tr.addEventListener("touchstart", pause, { passive: true }); tr.addEventListener("touchend", function () { resume(1800); }, { passive: true });
    tr.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; drag = { x: e.clientX, s: tr.scrollLeft }; moved = 0; tr.classList.add("drag"); pause(); });
    window.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx)); tr.scrollLeft = drag.s - dx; });
    window.addEventListener("pointerup", function () { if (drag) { drag = null; tr.classList.remove("drag"); resume(0); setTimeout(function () { moved = 0; }, 0); } });
    tr.addEventListener("click", function (e) { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
    (function loop(now) {
      var dt = Math.min(64, now - last); last = now; var h = half();
      if (h > 0) {
        if (!paused && !drag && !reduced) { pos += dir * dt * speed; if (pos >= h) pos -= h; if (pos < 0) pos += h; tr.scrollLeft = pos; }
        else { if (tr.scrollLeft >= h) tr.scrollLeft -= h; else if (tr.scrollLeft <= 0) tr.scrollLeft += h; }
      }
      requestAnimationFrame(loop);
    })(last);
  }
  function dupTrack(tr, list, cardFn) {
    var html = list.map(cardFn).join("");
    tr.innerHTML = html + html;
    $$("[data-open],[data-ach]", tr).forEach(function (c, i) { if (i >= list.length) { c.tabIndex = -1; c.setAttribute("aria-hidden", "true"); } });
  }

  /* ---------- Achievements ---------- */
  var achById = {}; C.achievements.forEach(function (a) { achById[a.id] = a; });
  function achCard(a) {
    return '<article class="glass ach-card" data-ach="' + a.id + '" data-cursor="View" tabindex="0" role="button" aria-label="' + esc(a.t) + '">' + mediaBox("achievements", a.photo || a.id + ".jpg", a.t, a.id, "", "gallery/" + a.id + "/1.jpg") + '<div class="body"><small>' + esc(a.cat) + "</small><h4>" + esc(a.t) + "</h4></div></article>";
  }
  function renderAchievements() {
    var rows = $("#achRows"); if (!rows) return;
    var list = C.achievements, mid = Math.ceil(list.length / 2);
    rows.innerHTML = '<div class="track" id="achA"></div><div class="track" id="achB"></div>';
    dupTrack($("#achA"), list.slice(0, mid), achCard); dupTrack($("#achB"), list.slice(mid), achCard);
    autoScroll($("#achA"), 1, 0.04); autoScroll($("#achB"), -1, 0.04);
  }
  function vlist(x) { return [].concat(x.videos || [], x.video || []).filter(Boolean); }
  function openAch(id) {
    var a = achById[id]; if (!a) return;
    if (a.event) { openEvent(a.event); return; }
    openDetail({ id: a.id, cover: mediaBox("achievements", a.photo || a.id + ".jpg", a.t, a.id), videos: vlist(a), title: a.t, tagline: a.cat, pills: [a.date], text: a.d + (a.more ? " " + a.more : ""), groups: a.groups, winners: a.winners, closing: a.closing });
  }

  /* ---------- Popups ---------- */
  var layers = [];
  function layer(html, opts) {
    opts = opts || {};
    var el = document.createElement("div");
    el.className = "layer" + (layers.length ? " top" : ""); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.innerHTML = '<div class="box' + (opts.wide ? " wide" : "") + '"><button class="x" type="button" aria-label="Close">&times;</button>' + html + "</div>";
    var l = { el: el, focus: document.activeElement };
    layers.push(l); document.body.appendChild(el); document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { el.classList.add("open"); });
    el.addEventListener("click", function (e) { if (e.target === el || e.target.closest(".x")) closeTop(); });
    $(".x", el).focus();
    return el;
  }
  function closeTop() {
    var l = layers.pop(); if (!l) return;
    l.el.classList.remove("open"); setTimeout(function () { l.el.remove(); }, 250);
    if (!layers.length) document.body.style.overflow = "";
    if (l.focus && l.focus.focus) l.focus.focus();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeTop(); });
  // Video: YouTube link, Facebook video link, or a local file (.mp4/.webm) in images/events/
    function ytEmbed(id, auto) { return '<iframe src="https://www.youtube.com/embed/' + id + "?rel=0" + (auto ? "&autoplay=1" : "") + '" title="Event video" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'; }
  function videoHTML(url) {
    if (!url) return "";
    var yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    if (yt) return '<button class="yt-facade" type="button" data-yt="' + yt[1] + '" style="background-image:url(https://i.ytimg.com/vi/' + yt[1] + '/hqdefault.jpg)" aria-label="Play video"><span class="yt-play"></span></button><a class="yt-link" href="https://www.youtube.com/watch?v=' + yt[1] + '" target="_blank" rel="noopener">Watch on YouTube</a>';
    if (/facebook\.com|fb\.watch/.test(url)) return '<iframe src="https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(url) + '&show_text=false" title="Event video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
    var src = /^(https?:)?\/\//.test(url) ? url : (url.indexOf("/") > -1 ? url : "images/events/" + url);
    return '<video controls preload="metadata" playsinline src="' + esc(src) + '"></video>';
  }
  document.addEventListener("click", function (e) { var f = e.target.closest(".yt-facade"); if (f) f.outerHTML = ytEmbed(f.dataset.yt, true); });
  /* ---------- Gallery: videos first, then photos, with arrows ---------- */
  var CHEV_L = '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', CHEV_R = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  function probeGallery(id, add, done) {
    var exts = ["jpg", "jpeg", "png", "webp"], finished = false;
    function end() { if (!finished) { finished = true; done(); } }
    function vid(n) {
      if (n > 20) return img(1);
      var v = document.createElement("video"), src = "images/gallery/" + id + "/video-" + n + ".mp4", t = setTimeout(function () { img(1); }, 4000), moved = false;
      function next(ok) { if (moved) return; moved = true; clearTimeout(t); if (ok) { add("v", src); vid(n + 1); } else img(1); }
      v.preload = "metadata"; v.onloadedmetadata = function () { next(true); }; v.onerror = function () { next(false); }; v.src = src;
    }
    function img(n) {
      if (n > 80) return end();
      (function tryExt(k) {
        if (k >= exts.length) return end();
        var im = new Image(), src = "images/gallery/" + id + "/" + n + "." + exts[k];
        im.onload = function () { add("i", src); img(n + 1); }; im.onerror = function () { tryExt(k + 1); }; im.src = src;
      })(0);
    }
    vid(1);
  }
  function initGallery(root, id, cfgVideos, cover) {
    var g = $(".gallery", root); if (!g) return;
    var stage = $(".g-stage", g), count = $(".g-count", g);
    var vids = (cfgVideos || []).map(function (u) { return { t: "v", src: u }; }), imgs = [], slides = [], cur = 0, shown = null;
    function build() { var keep = slides[cur]; slides = vids.concat(imgs); var k = slides.indexOf(keep); cur = k > -1 ? k : 0; }
    function draw(force) {
      if (!slides.length) { stage.innerHTML = cover; g.classList.remove("multi"); count.textContent = ""; return; }
      var s = slides[cur];
            if (force || shown !== s) {
        shown = s; stage.style.setProperty("--r", "1.778");
        if (s.t === "v") stage.innerHTML = videoHTML(s.src);
        else {
          stage.innerHTML = '<img src="' + esc(s.src) + '" alt="">';
          var probe = new Image(); probe.onload = function () { if (shown === s) stage.style.setProperty("--r", Math.max(0.6, Math.min(2.4, probe.naturalWidth / probe.naturalHeight)).toFixed(3)); }; probe.src = s.src;
        }
      }
      g.classList.toggle("multi", slides.length > 1); count.textContent = (cur + 1) + " / " + slides.length;
    }
    function step(d) { if (!slides.length) return; cur = (cur + d + slides.length) % slides.length; draw(); }
    g.addEventListener("click", function (e) { var b = e.target.closest(".g-btn"); if (b) step(+b.dataset.d); });
    root.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); });
    build(); draw(true);
    probeGallery(id, function (t, src) { var wasEmpty = !slides.length; (t === "v" ? vids : imgs).push({ t: t, src: src }); build(); draw(wasEmpty); }, function () {});
  }
  function galleryHTML() { return '<div class="gallery"><div class="g-stage"></div><button class="g-btn prev" type="button" data-d="-1" aria-label="Previous">' + CHEV_L + '</button><button class="g-btn next" type="button" data-d="1" aria-label="Next">' + CHEV_R + '</button><span class="g-count" aria-live="polite"></span></div>'; }
  function openDetail(o) {
    var el = layer(detailHTML(o));
    initGallery(el, o.id, o.videos, o.cover);
    return el;
  }

  function winnerImg(w) { return '<img src="images/achievements/' + esc(w.photo || slug(w.name) + ".jpg") + '" alt="' + esc(w.name) + '" loading="lazy" data-fb="avatar:' + esc(w.name) + '">'; }
  function winnersHTML(list) {
    return '<div class="winners">' + list.map(function (w) {
      return '<div class="winner ' + esc(w.rank || "first") + '"><div class="wph">' + winnerImg(w) + '</div><div class="wtx"><span class="rank">' + esc(w.result) + "</span><b>" + esc(w.name) + "</b><small>" + esc(w.role || "") + "</small>" + (w.event ? "<em>" + esc(w.event) + "</em>" : "") + "</div></div>";
    }).join("") + "</div>";
  }
  function detailHTML(o) {
    return (o.id ? galleryHTML() : (o.video ? '<div class="detail-photo detail-video">' + videoHTML(o.video) + "</div>" : "") + (o.photo ? '<div class="detail-photo">' + o.photo + "</div>" : "")) + "<h3>" + esc(o.title) + "</h3>" + (o.tagline ? '<p class="tag">' + esc(o.tagline) + "</p>" : "") +
      '<div class="pillrow">' + (o.pills || []).filter(Boolean).map(function (p) { return '<span class="pill">' + esc(p) + "</span>"; }).join("") + "</div>" +
      (o.text ? '<p style="color:var(--muted)">' + esc(o.text) + "</p>" : "") +
      (o.winners && o.winners.length ? '<h5>Our winners</h5>' + winnersHTML(o.winners) : "") +
      (o.closing ? '<p class="quote">' + esc(o.closing) + "</p>" : "") +
      (o.groups || []).map(function (d) { return "<h5>" + esc(d.h) + "</h5><ul>" + d.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }).join("") +
      (o.link ? '<a class="btn btn-primary" href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.linkLabel || "Learn more") + "</a>" : "");
  }

  /* ---------- Committee: panel cards -> sheet -> person details ---------- */
  function renderCommittee() {
    var box = $("#panelCards"); if (!box) return;
    box.innerHTML = C.committeePanels.map(function (p) {
      var list = C.committee[p.key];
      return '<button class="glass pcard" type="button" data-panel="' + p.key + '" data-cursor="Open"><div class="faces">' + list.slice(0, 3).map(function (x) { return '<div class="f">' + personImg(x) + "</div>"; }).join("") + "</div><h3>" + esc(p.title) + "</h3><p>" + esc(p.sub) + '</p><span class="open">' + list.length + " people &middot; Open</span></button>";
    }).join("");
    stagger($$(".pcard", box));
  }
  function openPanel(key) {
    var meta = C.committeePanels.filter(function (p) { return p.key === key; })[0], list = C.committee[key];
    var el = layer('<div class="sheet-head"><h3>' + esc(meta.title) + "</h3><p>" + esc(meta.sub) + (key === "admin" || key === "executives" ? " &middot; " + esc(C.committeeTerm) : "") + '</p></div><div class="people">' + list.map(function (p, i) {
      return '<button class="glass person" type="button" data-p="' + i + '" style="animation-delay:' + Math.min(i, 14) * 40 + 'ms"><div class="ph">' + personImg(p) + '</div><h4>' + esc(p.name) + '</h4><p class="role">' + esc(p.role) + "</p>" + (p.dept ? '<p class="meta">' + esc(p.dept) + (p.session ? " &middot; " + esc(p.session) : "") + "</p>" : "") + "</button>";
    }).join("") + "</div>", { wide: true });
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-p]"); if (b) openPerson(list, +b.dataset.p); });
  }
   /* ---------- Previous committees ---------- */
  function renderPrevCommittees() {
    var box = $("#panelCards"), L = C.previousCommittees; if (!box || !L || !L.length) return;
    var btn = document.createElement("button");
    btn.className = "glass pcard pcard-prev"; btn.type = "button";
    btn.setAttribute("data-prevhub", ""); btn.setAttribute("data-cursor", "Open");
    btn.innerHTML = '<div class="years">' + L.map(function (c) { return "<span>" + esc(c.year) + "</span>"; }).join("") + '</div><div class="pcard-txt"><h3>Previous committees</h3><p>Lists from past years</p></div><span class="open">' + L.length + " committees &middot; Open</span>";
    box.appendChild(btn); stagger([btn]);
  }
  function openPrevHub() {
    var L = C.previousCommittees;
    layer('<div class="sheet-head"><h3>Previous committees</h3><p>Choose a year to see the full list</p></div><div class="prev-grid">' + L.map(function (c, i) {
      return '<button class="glass prev-card" type="button" data-prev="' + i + '"><b class="yr">' + esc(c.year) + '</b><span class="term">' + esc(c.term) + '</span><p>President: ' + esc(c.president) + '</p><p>General Secretary: ' + esc(c.gs) + '</p><span class="open">' + c.pages.length + (c.pages.length > 1 ? " pages" : " page") + ' &middot; Open</span></button>';
    }).join("") + "</div>", { wide: true });
  }
  function openPrev(i) {
    var c = C.previousCommittees[i]; if (!c) return;
    layer('<div class="sheet-head"><h3>Executive committee ' + esc(c.year) + '</h3><p>' + esc(c.term) + '</p></div><div class="prev-pages">' + c.pages.map(function (f, n) {
      var src = "images/committee-archive/" + esc(f);
      return '<a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + esc(c.year) + ' committee, page ' + (n + 1) + '" loading="lazy"></a>';
    }).join("") + "</div>", { wide: true });
  }
  /* ---------- Hall of Fame banner ---------- */
  function renderHall() {
    var H = C.hallOfFame, host = $("#hof");
    if (!H || !H.people || !H.people.length || !host) return;
    var list = H.people.map(function (p) {
      return Object.assign({}, p, { role: "Hall of Fame", folder: "hall-of-fame", fields: (p.roles || []).map(function (r) { return { k: r.role, v: r.years }; }).concat(p.fields || []) });
    });
    host.innerHTML = '<div class="hof-in"><div class="hof-head"><p class="hof-eyebrow">' + esc(H.eyebrow || "Hall of Fame") + '</p>' +
      '<h3 class="hof-title" aria-label="Hall of Fame"><span class="gm">Hall</span><span class="of gm" aria-hidden="true">of</span><img class="hof-logo" src="images/logo.png" alt="" data-fb="remove"><span class="gm">Fame</span></h3>' +
      (H.intro ? '<p class="hof-intro">' + esc(H.intro) + "</p>" : "") + '</div><div class="hof-grid">' +
      list.map(function (p, i) {
        return '<button class="hof-card" type="button" data-h="' + i + '" data-cursor="Open" aria-label="' + esc(p.name) + ', Hall of Fame"><div class="hof-ph"><div>' + personImg(p) + '</div></div><h4>' + esc(p.name) + '</h4><div class="hof-roles">' +
          (p.roles || []).map(function (r) { return '<p><span>' + esc(r.role) + "</span><b>" + esc(r.years) + "</b></p>"; }).join("") + '</div><span class="hof-more">View story</span></button>';
      }).join("") + "</div></div>";
    host.addEventListener("click", function (e) { var b = e.target.closest("[data-h]"); if (b) openPerson(list, +b.dataset.h); });
    stagger($$(".hof-card", host));
  }
  var CHEV_D = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
  function listHTML(h, items) {
    if (!items || !items.length) return "";
    var cap = 3, many = items.length > cap;
    return '<div class="lst' + (many ? " collapsible" : "") + '"><h5>' + esc(h) + "</h5><ul>" + items.map(function (t, i) { return "<li" + (i >= cap ? ' class="extra"' : "") + ">" + esc(t) + "</li>"; }).join("") + "</ul>" +
      (many ? '<button class="show-all" type="button" aria-expanded="false" data-more="Show all ' + items.length + '" data-less="Show less"><span>Show all ' + items.length + "</span>" + CHEV_D + "</button>" : "") + "</div>";
  }
  function bioHTML(t) {
    var long = t.length > 220;
    return '<div class="lst' + (long ? " collapsible bio-wrap" : "") + '"><p class="bio' + (long ? " clamp" : "") + '">' + esc(t) + "</p>" + (long ? '<button class="show-all" type="button" aria-expanded="false" data-more="Read more" data-less="Show less"><span>Read more</span>' + CHEV_D + "</button>" : "") + "</div>";
  }
  function personHTML(p, i, n) {
    var rows = [["Role", p.role], ["Designation", p.designation], ["Former position", p.former], ["Department", p.dept], ["Session", p.session], ["Phone", p.phone], ["Email", p.email && '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>"], ["Facebook", p.facebook && '<a href="' + esc(p.facebook) + '" target="_blank" rel="noopener">Profile</a>'], ["LinkedIn", p.linkedin && '<a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">Profile</a>']];
    (p.fields || []).forEach(function (f) { rows.push([f.k, f.v]); });
    return '<div class="pbox"><div class="ph">' + personImg(p) + '</div><div><h3>' + esc(p.name) + '</h3><p class="role">' + esc(p.role) + '</p><dl class="rowsx">' +
      rows.filter(function (r) { return r[1]; }).map(function (r) { return '<div class="rowx"><dt>' + r[0] + "</dt><dd>" + (/^<a/.test(r[1]) ? r[1] : esc(r[1])) + "</dd></div>"; }).join("") + "</dl>" +
      (p.bio ? bioHTML(p.bio) : "") + listHTML("Achievements", p.achievements) + listHTML("What they have done", p.contributions) + (p.sections || []).map(function (x) { return listHTML(x.h, x.items); }).join("") + (p.quote ? '<p class="quote">' + esc(p.quote) + "</p>" : "") + "</div></div>" +
      (n > 1 ? '<div class="pnav"><button type="button" data-d="-1" aria-label="Previous person">' + CHEV_L + "</button><span>" + (i + 1) + " / " + n + '</span><button type="button" data-d="1" aria-label="Next person">' + CHEV_R + "</button></div>" : "");
  }
  function openPerson(list, i) {
    var el = layer('<div class="pwrap"></div>'), wrap = $(".pwrap", el);
    function fill() { wrap.innerHTML = personHTML(list[i], i, list.length); }
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".pnav button"); if (b) { i = (i + (+b.dataset.d) + list.length) % list.length; fill(); return; }
      var m = e.target.closest(".show-all");
      if (m) { var wrapEl = m.parentNode, open = !wrapEl.classList.contains("expanded"); wrapEl.classList.toggle("expanded", open); m.setAttribute("aria-expanded", open); $("span", m).textContent = open ? m.dataset.less : m.dataset.more; }
    });
    el.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { i = (i + 1) % list.length; fill(); } else if (e.key === "ArrowLeft") { i = (i - 1 + list.length) % list.length; fill(); } });
    fill();
  }

  /* ---------- Why join: goal picker ---------- */
  function renderWhy() {
    var g = $("#goals"); if (!g) return;
    g.innerHTML = '<div class="goal-list" role="tablist">' + C.why.map(function (w, i) { return '<button class="goal" type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '">' + esc(w.q) + "</button>"; }).join("") + '</div><div class="goal-panel glass static" id="goalPanel"></div>';
    function show(i) {
      var w = C.why[i];
      $$(".goal", g).forEach(function (b, n) { b.setAttribute("aria-selected", n === i); });
      $("#goalPanel").innerHTML = "<h3>" + esc(w.t) + "</h3><p>" + esc(w.text) + "</p><h5>What you can do at GTCELC</h5><ul>" + w.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><p class="first"><b>Your first step:</b> ' + esc(w.first) + '</p><a class="btn btn-primary" href="#join">Become a Member</a>';
    }
    g.addEventListener("click", function (e) { var b = e.target.closest(".goal"); if (b) show(+b.dataset.i); });
    show(0);
  }

  /* ---------- Events ---------- */
  var evById = {}; C.events.forEach(function (e) { evById[e.id] = e; });
  function evCard(ev) {
    return '<article class="glass ev-card" data-open="' + ev.id + '" data-cursor="View" tabindex="0" role="button" aria-label="' + esc(ev.title) + '">' + media(ev) + '<div class="body"><small>' + esc(ev.date) + (ev.video ? " &#9654; Video" : "") + "</small><h4>" + esc(ev.title) + "</h4><p>" + esc(ev.desc) + "</p></div></article>";
  }
  function renderSlider() {
    var box = $("#slider"); if (!box) return;
    var hl = C.events.filter(function (e) { return e.highlight; });
    if (!hl.length) { box.hidden = true; return; }
    var n = hl.length;
    box.innerHTML = hl.map(function (ev, i) {
      return '<div class="slide' + (i === 0 ? " on" : "") + '" role="group" aria-label="' + (i + 1) + " of " + n + '">' + media(ev) + '<div class="txt"><p class="tag">' + esc(ev.tagline) + "</p><h3>" + esc(ev.title) + '</h3><div class="pillrow">' + (ev.date ? '<span class="pill">' + esc(ev.date) + "</span>" : "") + (ev.place ? '<span class="pill">' + esc(ev.place) + "</span>" : "") + "</div><p>" + esc(ev.desc) + '</p><button class="btn btn-primary btn-sm" type="button" data-open="' + ev.id + '">View details</button></div></div>';
    }).join("") +
      '<div class="sl-ctrl"><button class="sl-btn" type="button" data-d="-1" aria-label="Previous event"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><b id="slCount"></b><button class="sl-btn" type="button" data-d="1" aria-label="Next event"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>';
    var cur = 0, slides = $$(".slide", box), timer;
    var pad = function (x) { return (x < 10 ? "0" : "") + x; };
    function go(i) { cur = (i + n) % n; slides.forEach(function (s, k) { s.classList.toggle("on", k === cur); }); $("#slCount").textContent = pad(cur + 1) + " / " + pad(n); }
    function play() { clearInterval(timer); if (n > 1 && !reduced) timer = setInterval(function () { go(cur + 1); }, 6500); }
    box.addEventListener("click", function (e) { var b = e.target.closest(".sl-btn"); if (b) { go(cur + +b.dataset.d); play(); } });
    box.addEventListener("mouseenter", function () { clearInterval(timer); });
    box.addEventListener("mouseleave", play);
    box.addEventListener("focusin", function () { clearInterval(timer); });
    box.addEventListener("focusout", play);
    go(0); play();
    // keep the first slide's height stable: stack others absolutely (CSS) and let .on be relative
  }
  function renderCarousel() {
    var tr = $("#carTrack"); if (!tr) return;
    tr.className = "track";
    var list = C.events.filter(function (e) { return !e.highlight; });
    dupTrack(tr, list.length ? list : C.events, evCard);
    autoScroll(tr, 1, 0.045);
  }
  function renderUpcoming() {
    var u = $("#upcoming"); if (!u) return;
    u.innerHTML = C.upcoming.map(function (t) { return '<div class="glass up">' + esc(t) + "</div>"; }).join("");
    stagger($$(".up", u));
  }
  function renderEventsPage() {
    var g = $("#evGrid"); if (!g) return;
    var f = $("#evFilters");
    f.innerHTML = C.eventCats.map(function (c, i) { return '<button type="button" class="chip' + (i === 0 ? " on" : "") + '" data-f="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + "</button>"; }).join("");
    function draw(id) {
      var list = C.events.filter(function (e) { return id === "all" || e.cat === id; });
      g.innerHTML = list.map(evCard).join("");
      $("#evEmpty").hidden = list.length > 0;
    }
    f.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", f).forEach(function (c) { var on = c === b; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
      draw(b.dataset.f);
    });
    draw("all");
  }

/* ---------- Event details ---------- */
  function openEvent(id) {
    var ev = evById[id]; if (!ev) return;
    openDetail({ id: ev.id, cover: media(ev), videos: vlist(ev), title: ev.title, tagline: ev.tagline, pills: [ev.date, ev.place], text: ev.desc, groups: ev.details, winners: ev.winners, closing: ev.closing, link: ev.link, linkLabel: ev.linkLabel });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open]"); if (t) return openEvent(t.dataset.open);
    t = e.target.closest("[data-ach]"); if (t) return openAch(t.dataset.ach);
    t = e.target.closest("[data-panel]"); if (t) return openPanel(t.dataset.panel);
        t = e.target.closest("[data-prev]"); if (t) return openPrev(t.dataset.prev);
            t = e.target.closest("[data-prevhub]"); if (t) return openPrevHub();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || !e.target.matches) return;
    if (e.target.matches(".ev-card[data-open]")) openEvent(e.target.dataset.open);
    if (e.target.matches(".ach-card[data-ach]")) openAch(e.target.dataset.ach);
  });


  /* ---------- Magazine flipbook ---------- */
  function renderMagazine() {
    var box = $("#book"); if (!box) return;
    var M = C.magazine || {};
    $("#magTitle").textContent = M.title || "Magazine"; $("#magIntro").textContent = M.intro || "";
    box.innerHTML = '<p class="empty">Loading the magazine...</p>';
    findPages(M).then(function (r) {
      if (!r || !r.pages.length) { box.innerHTML = '<p class="empty">The magazine is coming soon.</p>'; return; }
      buildBook(box, r, M);
    }).catch(function () { box.innerHTML = '<p class="empty">The magazine could not be loaded.</p>'; });
  }
  function probeImg(src) { return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; }); }
  function headOk(url) { return fetch(url, { method: "HEAD" }).then(function (r) { return r.ok; }).catch(function () { return false; }); }
  function loadScript(src) { return new Promise(function (res, rej) { var sc = document.createElement("script"); sc.src = src; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); }); }
  function findPages(M) {
    var folder = (M.folder || "images/magazine").replace(/\/$/, ""), exts = M.ext ? [M.ext] : ["jpg", "jpeg", "png", "webp"];
    function detect(k) { if (k >= exts.length) return Promise.resolve(null); return probeImg(folder + "/1." + exts[k]).then(function (im) { return im ? { ext: exts[k], im: im } : detect(k + 1); }); }
    return detect(0).then(function (d) {
      if (!d) return M.pdf ? pdfPages(M.pdf) : null;
      var url = function (n) { return folder + "/" + n + "." + d.ext; };
      function make(n) { var a = []; for (var i = 1; i <= n; i++) a.push({ get: (function (u) { return function () { return Promise.resolve(u); }; })(url(i)) }); return { pages: a, ratio: d.im.naturalWidth / d.im.naturalHeight, pdf: M.pdf }; }
      if (M.pages) return make(+M.pages);
      return headOk(url(1)).then(function (ok) {
        if (!ok) { // HEAD not available: fall back to probing images one by one
          var n = 1; return (function nxt() { return probeImg(url(n + 1)).then(function (im) { if (im && n < 300) { n++; return nxt(); } return make(n); }); })();
        }
        function count(start) { var b = []; for (var i = start; i < start + 10; i++) b.push(headOk(url(i))); return Promise.all(b).then(function (r) { var k = r.indexOf(false); if (k === -1 && start < 300) return count(start + 10); return start + (k === -1 ? 9 : k - 1); }); }
        return count(1).then(make);
      });
    });
  }
  function pdfPages(file) {
    var base = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
    return loadScript(base + "pdf.min.js").then(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.js";
      return window.pdfjsLib.getDocument(file).promise;
    }).then(function (doc) {
      var cache = {};
      function render(i) {
        if (cache[i]) return cache[i];
        return (cache[i] = doc.getPage(i).then(function (pg) {
          var v0 = pg.getViewport({ scale: 1 }), sc = 1000 / v0.width, v = pg.getViewport({ scale: sc }), cv = document.createElement("canvas");
          cv.width = v.width; cv.height = v.height;
          return pg.render({ canvasContext: cv.getContext("2d"), viewport: v }).promise.then(function () { return cv.toDataURL("image/jpeg", 0.88); });
        }));
      }
      return doc.getPage(1).then(function (p1) {
        var v = p1.getViewport({ scale: 1 }), a = [];
        for (var i = 1; i <= doc.numPages; i++) a.push({ get: (function (n) { return function () { return render(n); }; })(i) });
        return { pages: a, ratio: v.width / v.height, pdf: file };
      });
    });
  }
  function buildBook(box, R, M) {
    var pages = R.pages, N = pages.length, ratio = R.ratio || 0.707;
    var double = false, s = 0, total = 0, sheets = [], book, ui;
    function mode() { return box.clientWidth >= 720; }
    function sizes() {
      var fs = !!document.fullscreenElement, availW = box.clientWidth, availH = fs ? window.innerHeight - 120 : Math.min(window.innerHeight * 0.82, 820);
      var pw = double ? Math.min(availW / 2, availH * ratio) : Math.min(availW, availH * ratio);
      book.style.setProperty("--pw", Math.floor(pw) + "px"); book.style.setProperty("--ph", Math.floor(pw / ratio) + "px");
    }
    function pageEl(i) { return i < N ? '<img data-i="' + i + '" alt="Page ' + (i + 1) + '" draggable="false" decoding="async">' : ""; }
    function build() {
      double = mode();
      total = double ? Math.ceil(N / 2) : N;
      ui = box;
      ui.innerHTML = '<div class="book-stage"><div class="book ' + (double ? "double" : "single") + '" id="bookEl" tabindex="0" aria-label="Magazine, use arrow keys to turn pages"></div></div>' +
        '<div class="book-bar"><button class="g-btn-r" type="button" data-d="-1" aria-label="Previous page">' + CHEV_L + '</button><input type="range" id="bookRange" min="0" max="' + (double ? total : N - 1) + '" value="0" aria-label="Go to page"><button class="g-btn-r" type="button" data-d="1" aria-label="Next page">' + CHEV_R + '</button></div>' +
        '<div class="book-bar"><span class="b-count" id="bookCount" aria-live="polite"></span><button class="btn btn-outline btn-sm" id="bookFs" type="button">Full screen</button>' + (R.pdf ? '<a class="btn btn-outline btn-sm" href="' + esc(R.pdf) + '" download>Download PDF</a>' : "") + "</div>";
      book = $("#bookEl", ui); sheets = [];
      for (var j = 0; j < total; j++) {
        var el = document.createElement("div"); el.className = "sheet";
        el.innerHTML = double ? '<div class="face front">' + pageEl(2 * j) + '</div><div class="face back">' + pageEl(2 * j + 1) + "</div>" : '<div class="face front">' + pageEl(j) + '</div><div class="face back"></div>';
        el.style.zIndex = total - j; book.appendChild(el); sheets.push(el);
      }
      sizes(); s = 0; update(true);
    }
    var loaded = {};
    function ensure() {
      var c = double ? 2 * s : s;
      for (var i = Math.max(0, c - 4); i < Math.min(N, c + 7); i++) {
        if (loaded[i]) continue; loaded[i] = 1;
        (function (i) { var im = $('img[data-i="' + i + '"]', book); if (!im) return; pages[i].get().then(function (src) { im.src = src; }).catch(function () {}); })(i);
      }
    }
    function label() {
      if (double) { if (s === 0) return "Cover"; if (s === total) return "Back cover"; var l = 2 * s, r = 2 * s + 1; return "Pages " + l + (r <= N ? "–" + r : "") + " of " + N; }
      return "Page " + (s + 1) + " of " + N;
    }
    function update(instant) {
      book.classList.toggle("s-start", double && s === 0); book.classList.toggle("s-end", double && s === total);
      $("#bookCount", ui).textContent = label(); $("#bookRange", ui).value = s; ensure();
    }
    function go(ns, instant) {
      var max = double ? total : N - 1; ns = Math.max(0, Math.min(max, ns)); if (ns === s) return;
      var from = s, dur = instant || reduced ? 0 : 900; s = ns;
      book.classList.toggle("nofx", !!instant);
      sheets.forEach(function (el, j) {
        var fl = j < s, was = j < from;
        el.classList.toggle("flipped", fl);
        if (!fl) el.classList.remove("gone");
        if (fl !== was) {
          el.style.zIndex = total + 10;
          setTimeout(function () { el.style.zIndex = fl ? j : total - j; if (fl && !double) el.classList.add("gone"); }, dur);
        } else { el.style.zIndex = fl ? j : total - j; if (fl && !double) el.classList.add("gone"); }
      });
      if (instant) requestAnimationFrame(function () { requestAnimationFrame(function () { book.classList.remove("nofx"); }); });
      update();
    }
    function step(d) { go(s + d); }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".g-btn-r"); if (b) { step(+b.dataset.d); return; }
      if (e.target.closest("#bookFs")) { if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen(); return; }
      if (e.target.closest(".book") && !swiped) { var r = book.getBoundingClientRect(), x = e.clientX - r.left; step(x > r.width * (double ? 0.5 : 0.4) ? 1 : -1); }
    });
    box.addEventListener("input", function (e) { if (e.target.id === "bookRange") go(+e.target.value, true); });
    var sx = null, swiped = false;
    box.addEventListener("touchstart", function (e) { if (e.target.closest(".book")) { sx = e.touches[0].clientX; swiped = false; } }, { passive: true });
    box.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 45) { swiped = true; step(dx < 0 ? 1 : -1); setTimeout(function () { swiped = false; }, 400); } }, { passive: true });
    var visible = false;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.25 }).observe(box);
    document.addEventListener("keydown", function (e) {
      if (!visible || layers.length || (e.target.matches && e.target.matches("input[type=text],input[type=email],input[type=tel],input[type=url],textarea,select"))) return;
      if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
    });
    var rt;
    function onResize() { clearTimeout(rt); rt = setTimeout(function () { if (mode() !== double) { loaded = {}; var keep = double ? s * 2 : s; build(); go(mode() ? Math.floor(keep / 2) : keep, true); } else sizes(); }, 120); }
    window.addEventListener("resize", onResize); document.addEventListener("fullscreenchange", onResize);
    build();
  }

  /* ---------- Registration ---------- */
  function renderJoin() {
    var R = C.registration, st = $("#joinSteps"); if (!st) return;
    st.innerHTML = R.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    $("#feeAmount").textContent = R.fee + " " + R.currency;
    $("#feeMethod").textContent = "Pay with " + R.methods.join(" or ") + " (send money) to:";
    $("#payNum").textContent = R.payNumber;
    $("#payMethod").innerHTML = '<option value="">Choose one</option>' + R.methods.map(function (m) { return '<option value="' + esc(m) + '">' + esc(m) + "</option>"; }).join("");
    $("#copyPay").addEventListener("click", function () {
      var btn = this, txt = R.payNumber;
      function done() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy number"; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (x) {} ta.remove(); done(); }
    });
    var form = $("#joinForm"), msg = $("#formMsg"), btn = $("#joinBtn");
    function say(cls, html) { msg.className = "form-msg " + cls; msg.innerHTML = html; }
    function validate() {
      var bad = [], v = function (n) { return (form.elements[n].value || "").trim(); };
      $$("input,select", form).forEach(function (i) { i.classList.remove("bad"); });
      function fail(n) { bad.push(n); form.elements[n].classList.add("bad"); }
      ["name", "roll", "department", "session", "method"].forEach(function (n) { if (!v(n)) fail(n); });
      if (!/^(\+?88)?01[3-9]\d{8}$/.test(v("phone").replace(/[\s-]/g, ""))) fail("phone");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) fail("email");
      if (!/^(https?:\/\/)?([\w-]+\.)*(facebook|fb)\.com\/.+/i.test(v("facebook"))) fail("facebook");
      if (v("txn").replace(/\s/g, "").length < 4) fail("txn");
      if (!form.elements.agree.checked) bad.push("agree");
      return bad;
    }
    function send(e) {
      if (e) e.preventDefault();
      if (form.elements.website.value) { say("ok", esc(R.success)); return; } // honeypot: bots see success
      var bad = validate();
      if (bad.length) { say("err", "Please fix the highlighted fields" + (bad.indexOf("agree") > -1 ? " and tick the confirmation box" : "") + "."); var f = form.elements[bad[0]]; if (f && f.focus) f.focus(); return; }
      if (!R.scriptUrl) { say("err", "Registration is not connected yet. Site owner: set registration.scriptUrl in js/config.js (see README.md)."); return; }
      var data = new URLSearchParams();
      ["name", "roll", "department", "session", "phone", "email", "facebook", "method", "txn"].forEach(function (n) { data.append(n, form.elements[n].value.trim()); });
      data.append("submitted_at", new Date().toISOString());
      btn.disabled = true; btn.textContent = "Sending..."; say("", "");
      fetch(R.scriptUrl, { method: "POST", mode: "no-cors", body: data })
        .then(function () { say("ok", esc(R.success)); form.reset(); })
        .catch(function () { say("err", 'Something went wrong. Check your connection and <button type="button" id="retry">try again</button>.'); var r = $("#retry"); if (r) r.addEventListener("click", send); })
        .then(function () { btn.disabled = false; btn.textContent = "Submit"; });
    }
    form.addEventListener("submit", send);
  }

  /* ---------- Custom cursor ---------- */
  (function () {
    if (!window.matchMedia("(pointer: fine)").matches || reduced) return;
    var dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring"; ring.innerHTML = "<span></span><em></em>";
    document.body.append(dot, ring);
    document.body.classList.add("has-cursor");
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, first = true, label = $("em", ring);
    window.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      if (first) { first = false; rx = mx; ry = my; document.body.classList.add("cursor-on"); }
    }, { passive: true });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)"; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest("a,button,input,select,textarea,label,.chip,[data-cursor]");
      var l = e.target.closest("[data-cursor]");
      ring.classList.toggle("hover", !!t);
      ring.classList.toggle("label", !!l);
      label.textContent = l ? l.dataset.cursor : "";
    });
    document.addEventListener("pointerdown", function () { ring.classList.add("press"); });
    document.addEventListener("pointerup", function () { ring.classList.remove("press"); });
    document.documentElement.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-on"); });
    document.documentElement.addEventListener("mouseenter", function () { document.body.classList.add("cursor-on"); });
  })();

  /* ---------- Scroll handler ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      $("#site-header").classList.toggle("scrolled", window.scrollY > 20);
      spy(); timelineProgress(); ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Photo frame ---------- */
  function initFrame() {
    var cv = $("#frameCanvas"); if (!cv) return;
    var ctx = cv.getContext("2d"), S = cv.width;
    var img = null, logo = new Image(), zoom = 1, ox = 0, oy = 0, drag = null;
    logo.onload = draw; logo.src = "images/logo.png";
    function draw() {
      ctx.clearRect(0, 0, S, S);
      var g = ctx.createLinearGradient(0, 0, S, S); g.addColorStop(0, "#232c76"); g.addColorStop(1, "#0c0f24");
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
      if (img) {
        var sc = Math.max(S / img.width, S / img.height) * zoom, w = img.width * sc, h = img.height * sc;
        var mxo = Math.max(0, (w - S) / 2), myo = Math.max(0, (h - S) / 2);
        ox = Math.max(-mxo, Math.min(mxo, ox)); oy = Math.max(-myo, Math.min(myo, oy));
        ctx.drawImage(img, (S - w) / 2 + ox, (S - h) / 2 + oy, w, h);
      } else {
        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = "600 44px Manrope, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("Choose a photo to begin", S / 2, S / 2 - 60);
      }
      var bg = ctx.createLinearGradient(0, S * 0.6, 0, S); bg.addColorStop(0, "rgba(12,15,36,0)"); bg.addColorStop(0.55, "rgba(12,15,36,.85)"); bg.addColorStop(1, "rgba(12,15,36,.97)");
      ctx.fillStyle = bg; ctx.fillRect(0, S * 0.6, S, S * 0.4);
      // glowing border
      var bd = ctx.createLinearGradient(0, 0, S, S); bd.addColorStop(0, "#e8c982"); bd.addColorStop(1, "#e19a4f");
      ctx.save(); ctx.strokeStyle = bd; ctx.lineWidth = 26;
      ctx.strokeRect(13, 13, S - 26, S - 26); ctx.restore();
      // logo badge
      var cx = 128, cy = S - 150, r = 70;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
      if (logo.complete && logo.naturalWidth) {
        var k = Math.min((r * 1.5) / logo.naturalWidth, (r * 1.5) / logo.naturalHeight);
        ctx.drawImage(logo, cx - logo.naturalWidth * k / 2, cy - logo.naturalHeight * k / 2, logo.naturalWidth * k, logo.naturalHeight * k);
      }
      ctx.textAlign = "left"; ctx.fillStyle = "#fff";
      var nm = ($("#frameName").value || "").trim() || "Your name";
      ctx.font = "800 58px Manrope, sans-serif"; ctx.fillText(nm, 226, S - 160, S - 290);
      ctx.fillStyle = "#e8c982"; ctx.font = "700 30px Manrope, sans-serif"; ctx.fillText(C.short + " member", 226, S - 118, S - 290);
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = "600 28px Manrope, sans-serif"; ctx.fillText(C.motto, 226, S - 74, S - 290);
    }
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("800 58px Manrope"), document.fonts.load("600 28px Manrope")]).then(draw, draw);
    draw();
    $("#photoIn").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      var im = new Image(), url = URL.createObjectURL(f);
      im.onload = function () { img = im; ox = oy = 0; draw(); URL.revokeObjectURL(url); };
      im.src = url;
    });
    $("#frameName").addEventListener("input", draw);
    $("#zoom").addEventListener("input", function () { zoom = +this.value; draw(); });
    $("#resetPos").addEventListener("click", function () { ox = oy = 0; zoom = 1; $("#zoom").value = 1; draw(); });
    cv.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, ox: ox, oy: oy }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) {
      if (!drag) return; var k = S / cv.getBoundingClientRect().width;
      ox = drag.ox + (e.clientX - drag.x) * k; oy = drag.oy + (e.clientY - drag.y) * k; draw();
    });
    ["pointerup", "pointercancel"].forEach(function (t) { cv.addEventListener(t, function () { drag = null; }); });
    $("#dlBtn").addEventListener("click", function () {
      var m = $("#frameMsg");
      try {
        cv.toBlob(function (b) {
          if (!b) { m.className = "form-msg err"; m.textContent = "Could not create the image. Open the site through Live Server or GitHub Pages, not as a file."; return; }
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "gtcelc-frame.png"; a.click();
          m.className = "form-msg ok"; m.textContent = "Downloaded.";
        }, "image/png");
      } catch (err) { m.className = "form-msg err"; m.textContent = "Could not create the image. Open the site through Live Server or GitHub Pages, not as a file."; }
    });
  }

  /* ---------- Boot ---------- */
  renderStats(); renderPartners(); renderAbout(); renderJourney(); renderAchievements();
  renderCommittee(); renderPrevCommittees(); renderHall(); renderMagazine(); renderWhy(); renderSlider(); renderCarousel(); renderUpcoming(); renderEventsPage(); renderJoin(); initFrame();
  watchReveal();
  spy(); onScroll(); moveIndicator();
})();
