/* Kalsa Dermaga homepage v2: swinging KD tile, particle story, app showcase,
   hero bubbles, paper-boat path. No libraries. Homepage only. */
(function () {
  "use strict";
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function inView(el, cb, opts) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting, e); }); }, opts || { threshold: 0 }).observe(el);
  }

  /* ---------------- Hero bubbles ---------------- */
  var bub = $(".bubbles");
  if (bub && !RM) {
    for (var i = 0; i < 18; i++) {
      var b = document.createElement("i");
      b.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      b.style.setProperty("--s", (4 + Math.random() * 12).toFixed(0) + "px");
      b.style.setProperty("--t", (10 + Math.random() * 12).toFixed(1) + "s");
      b.style.setProperty("--d", (-Math.random() * 20).toFixed(1) + "s");
      bub.appendChild(b);
    }
  }

  /* ---------------- Videos: play only while on screen ---------------- */
  function lazyVideo(v) {
    inView(v, function (on) {
      if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }
  $$("video[data-auto]").forEach(lazyVideo);

  /* ---------------- "We got you" pendulum ----------------
     A real pendulum: the angle follows a sine over time. Each sweep across the
     card reveals the next product (words + background colour) on the side the
     tile has already passed, so the tile itself "wipes" the new scene in. */
  var STATES = [
    { k: "Built in Kuantan · ready for the world", q: "Whatever you run,", a: "we got you.", href: "#contact", go: "Talk to us", bg: "linear-gradient(160deg,#ffffff,#dde8f3)", fg: "#0a2540", ac: "#1a5fb4" },
    { k: "Point of sale", q: "Need a till for your outlet?", a: "Kalsa POS.", href: "kalsa-pos.html", go: "See Kalsa POS", bg: "linear-gradient(160deg,#d6336c,#9c1650)", fg: "#ffffff", ac: "#ffd6e5" },
    { k: "QR ordering", q: "Need QR ordering for a food court?", a: "ORDERje.", href: "orderje.html", go: "See ORDERje", bg: "linear-gradient(160deg,#12b886,#087f5b)", fg: "#ffffff", ac: "#d3f9e8" },
    { k: "Cashless schools", q: "Need a cashless school canteen?", a: "Kalsa Pay.", href: "kalsa-pay.html", go: "See Kalsa Pay", bg: "linear-gradient(160deg,#15aabf,#0b7285)", fg: "#ffffff", ac: "#c5f6fa" },
    { k: "Staff canteens", q: "Need staff meal cards?", a: "Kalsa Pay for Companies.", href: "kalsa-pay-companies.html", go: "For HR teams", bg: "linear-gradient(160deg,#1c3d63,#0a2540)", fg: "#ffffff", ac: "#7fe3dd" },
    { k: "Venue bookings", q: "Need online bookings for your venue?", a: "BookJe.", href: "platforms.html#bookje", go: "See BookJe", bg: "linear-gradient(160deg,#fd7e14,#d9480f)", fg: "#ffffff", ac: "#fff3bf" },
    { k: "Appointments", q: "Need appointments for your spa or salon?", a: "KDserve.", href: "platforms.html#kdserve", go: "See KDserve", bg: "linear-gradient(160deg,#7950f2,#5f3dc4)", fg: "#ffffff", ac: "#e5dbff" },
    { k: "Sports teams", q: "Need to run your team's matches?", a: "GameOn.", href: "gameon.html", go: "See GameOn", bg: "linear-gradient(160deg,#4c6ef5,#364fc7)", fg: "#ffffff", ac: "#dbe4ff" },
    { k: "Shipping", q: "Need a port call at Kuantan?", a: "Portcalls.", href: "shipping.html", go: "Shipping & landbridge", bg: "linear-gradient(160deg,#f3f0ea,#d9e2ea)", fg: "#0a2540", ac: "#0a7880" }
  ];
  (function () { /* own scope: the particle code below also uses W, H */
  var card = $(".swing-card");
  if (card) {
    var swCur = $(".sw-cur", card), swNxt = $(".sw-nxt", card), arm = $(".sw-arm", card), tile = $(".swing-tile", card);
    var link = $(".swing-link", card), dotsBox = $(".swing-dots", card);
    var swAt = 0, swOn = false, W = 0, H = 0, L = 0, PX = 0, PY = 0, A = .6;
    var PASS = 3400; /* ms per sweep, one product per sweep */
    function paint(layer, s) {
      layer.style.setProperty("--bg", s.bg); layer.style.setProperty("--fg", s.fg); layer.style.setProperty("--ac", s.ac);
      $(".swing-kicker", layer).textContent = s.k; $(".q", layer).textContent = s.q; $(".a", layer).textContent = s.a;
    }
    var dots = STATES.map(function (s, k) {
      var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", s.a.replace(/\.$/, ""));
      d.addEventListener("click", function () { settle(k); });
      dotsBox.appendChild(d); return d;
    });
    function settle(k) {
      swAt = k; var s = STATES[k];
      paint(swCur, s); paint(swNxt, STATES[(k + 1) % STATES.length]);
      card.style.setProperty("--fg", s.fg);
      link.href = s.href; link.firstChild.nodeValue = s.go + " ";
      dots.forEach(function (d, j) { d.setAttribute("aria-current", j === k ? "true" : "false"); });
    }
    function measure() {
      W = card.clientWidth; H = card.clientHeight;
      var rest = H * .56;                      /* tile passes through the headline */
      L = Math.max(H * 1.5, W * 1.45);          /* long rope from far above: a flat, even sweep */
      PX = W / 2; PY = rest - L;
      A = Math.asin(Math.min(.98, (W / 2 + 80) / L)); /* swing just past both edges */
      arm.style.left = PX + "px"; arm.style.top = PY + "px"; arm.style.setProperty("--len", L + "px");
    }
    settle(0); measure();
    window.addEventListener("resize", measure);
    if (RM) {
      card.classList.add("rm"); arm.style.transform = "rotate(0rad)";
      setInterval(function () { if (swOn) settle((swAt + 1) % STATES.length); }, 4500);
    } else {
      var t0 = null, lastPass = 0, clock = 0, prev = null;
      function step(ts) {
        if (!swOn) { prev = null; return; }
        if (prev !== null) clock += Math.min(64, ts - prev); prev = ts;
        var phi = -Math.PI / 2 + clock / PASS * Math.PI;        /* starts swAt the left extreme */
        var pass = Math.floor(clock / PASS);
        if (pass !== lastPass) { lastPass = pass; settle((swAt + 1) % STATES.length); swNxt.style.clipPath = ""; }
        var th = A * Math.sin(phi), dir = Math.cos(phi) >= 0 ? 1 : -1;
        var x = PX + L * Math.sin(th);
        arm.style.transform = "rotate(" + (-th).toFixed(4) + "rad)";
        tile.style.setProperty("--tw", (th * 9 * Math.cos(phi)).toFixed(2) + "deg");
        /* reveal the next scene on the side the tile has already swept */
        var cx = Math.max(0, Math.min(W, x));
        swNxt.style.clipPath = (pass % 2 === 0) ? "inset(0 " + (W - cx).toFixed(1) + "px 0 0)" : "inset(0 0 0 " + cx.toFixed(1) + "px)";
        requestAnimationFrame(step);
      }
      inView(card, function (on) { var was = swOn; swOn = on; if (on && !was) requestAnimationFrame(step); }, { threshold: .25 });
    }
  }
  })();

  /* ---------------- Particle story ---------------- */
  var pc = $("#pcanvas");
  if (pc && pc.getContext) {
    var ctx = pc.getContext("2d"), W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
    var mobile = window.innerWidth < 900, N = mobile ? 1700 : 2800, S = 300;
    var off = document.createElement("canvas"); off.width = off.height = S;
    var o = off.getContext("2d", { willReadFrequently: true });
    function rr(x, y, w, h, r) { o.beginPath(); o.moveTo(x + r, y); o.arcTo(x + w, y, x + w, y + h, r); o.arcTo(x + w, y + h, x, y + h, r); o.arcTo(x, y + h, x, y, r); o.arcTo(x, y, x + w, y, r); o.closePath(); }
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    /* Shapes are drawn as bold line icons; every particle sits on the lines,
       so the outline reads clearly even on a small phone screen. */
    function line(w) { o.lineWidth = w; o.lineCap = "round"; o.lineJoin = "round"; o.strokeStyle = "#fff"; }
    var DRAW = {
      ship: function () {
        line(12);
        o.beginPath(); o.moveTo(18, 168); o.lineTo(282, 168); o.lineTo(252, 222); o.lineTo(52, 222); o.closePath(); o.stroke();      /* hull */
        line(9);
        for (var c = 0; c < 4; c++) { o.strokeRect(46 + c * 40, 128, 34, 34); }                                                   /* containers */
        for (var c2 = 0; c2 < 3; c2++) { o.strokeRect(66 + c2 * 40, 90, 34, 34); }
        o.strokeRect(222, 92, 38, 70); o.beginPath(); o.moveTo(232, 92); o.lineTo(232, 66); o.lineTo(250, 66); o.lineTo(250, 92); o.stroke(); /* bridge + funnel */
        line(7);
        for (var w = 0; w < 2; w++) { o.beginPath(); for (var x = 24; x <= 276; x += 3) o.lineTo(x, 246 + w * 20 + Math.sin(x / 13 + w * 2) * 5); o.stroke(); } /* sea */
      },
      card: function () {
        line(12); rr(22, 70, 256, 162, 22); o.stroke();
        line(8); rr(52, 108, 54, 42, 8); o.stroke(); o.beginPath(); o.moveTo(52, 129); o.lineTo(106, 129); o.moveTo(79, 108); o.lineTo(79, 150); o.stroke(); /* chip */
        line(10); for (var k = 0; k < 3; k++) { o.beginPath(); o.arc(196, 140, 16 + k * 20, -0.85, 0.85); o.stroke(); }            /* contactless */
        line(9); o.beginPath(); o.moveTo(52, 196); o.lineTo(150, 196); o.moveTo(172, 196); o.lineTo(210, 196); o.stroke();
      },
      phone: function () {
        line(12); rr(84, 10, 132, 280, 28); o.stroke();
        line(8); o.beginPath(); o.moveTo(130, 32); o.lineTo(170, 32); o.stroke(); o.beginPath(); o.arc(150, 264, 7, 0, 7); o.stroke();
        var x0 = 106, y0 = 70, q = 88; line(7);
        [[x0, y0], [x0 + q - 30, y0], [x0, y0 + q - 30]].forEach(function (p) { o.strokeRect(p[0], p[1], 30, 30); o.fillRect(p[0] + 10, p[1] + 10, 10, 10); });
        seed = 5; for (var yy = 0; yy < 4; yy++) for (var xx = 0; xx < 4; xx++) if (rnd() > .45) o.fillRect(x0 + 44 + xx * 11, y0 + 44 + yy * 11, 8, 8);
        line(9); o.beginPath(); o.moveTo(108, 196); o.lineTo(192, 196); o.moveTo(108, 222); o.lineTo(166, 222); o.stroke();      /* order lines */
      },
      calendar: function () {
        line(12); rr(30, 52, 240, 214, 24); o.stroke();
        o.beginPath(); o.moveTo(30, 104); o.lineTo(270, 104); o.stroke();
        line(12); o.beginPath(); o.moveTo(92, 30); o.lineTo(92, 74); o.moveTo(208, 30); o.lineTo(208, 74); o.stroke();
        for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) if (!(r === 1 && c === 2)) o.fillRect(62 + c * 40, 130 + r * 40, 14, 14);
        line(13); o.beginPath(); o.moveTo(128, 178); o.lineTo(146, 196); o.lineTo(180, 156); o.stroke();                         /* tick */
      },
      ball: function () {
        line(12); o.beginPath(); o.arc(150, 150, 120, 0, 7); o.stroke();
        function pent(cx, cy, r, rot, fill) { o.beginPath(); for (var k = 0; k < 5; k++) { var t = rot + k * 2 * Math.PI / 5; o[k ? "lineTo" : "moveTo"](cx + r * Math.cos(t), cy + r * Math.sin(t)); } o.closePath(); fill ? o.fill() : o.stroke(); }
        pent(150, 150, 38, -Math.PI / 2, true);
        line(8);
        for (var k = 0; k < 5; k++) {
          var t = -Math.PI / 2 + k * 2 * Math.PI / 5;
          o.beginPath(); o.moveTo(150 + 38 * Math.cos(t), 150 + 38 * Math.sin(t)); o.lineTo(150 + 92 * Math.cos(t), 150 + 92 * Math.sin(t)); o.stroke();
          o.save(); o.beginPath(); o.arc(150, 150, 120, 0, 7); o.clip(); pent(150 + 118 * Math.cos(t), 150 + 118 * Math.sin(t), 30, t, true); o.restore();
        }
      },
      logo: function () { if (logoImg.complete && logoImg.naturalWidth) { var w = 290, h = w * logoImg.naturalHeight / logoImg.naturalWidth; o.drawImage(logoImg, 5, 150 - h / 2, w, h); } else DRAW.ball(); }
    };
    var logoImg = new Image(); logoImg.src = "assets/kd-logo.svg";
    var cache = {};
    function shape(name) {
      if (cache[name]) return cache[name];
      o.clearRect(0, 0, S, S); o.fillStyle = "#fff"; o.globalCompositeOperation = "source-over"; DRAW[name]();
      var d = o.getImageData(0, 0, S, S).data, pts = [];
      for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > 110) pts.push([(x - S / 2) / (S / 2), (y - S / 2) / (S / 2)]);
      for (var i = pts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pts[i]; pts[i] = pts[j]; pts[j] = t; }
      var out = []; for (var k = 0; k < N; k++) out.push(pts[k % pts.length] || [0, 0]);
      if (name !== "logo" || logoImg.complete) cache[name] = out;
      return out;
    }
    var COLORS = ["#7fe3dd", "#7fe3dd", "#3dd6d0", "#ffffff", "#ffffff", "#ffd88a", "#a5c8ff"];
    var P = [];
    for (var n = 0; n < N; n++) P.push({ x: (Math.random() - .5) * 3, y: (Math.random() - .5) * 3, z: (Math.random() - .5) * .5, tx: 0, ty: 0, tz: (Math.random() - .5) * .16, c: COLORS[(Math.random() * COLORS.length) | 0], s: .6 + Math.random() * 1.2, ph: Math.random() * 6.28 });
    var STARS = []; for (var s2 = 0; s2 < 160; s2++) STARS.push([Math.random(), Math.random(), Math.random() * 1.3 + .2, Math.random() * 6.28]);
    function setShape(name) {
      var pts = shape(name);
      for (var k = 0; k < N; k++) { P[k].tx = pts[k][0]; P[k].ty = pts[k][1]; if (!RM) { P[k].x += (Math.random() - .5) * .9; P[k].y += (Math.random() - .5) * .9; } }
    }
    function size() {
      var r = pc.getBoundingClientRect(); W = r.width; H = r.height; mobile = W < 900;
      pc.width = Math.round(W * DPR); pc.height = Math.round(H * DPR);
    }
    var mx = -9999, my = -9999, mrot = 0, running = false, current = "";
    pc.parentNode.addEventListener("pointermove", function (e) { var r = pc.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; mrot = (mx / W - .5) * .8; });
    pc.parentNode.addEventListener("pointerleave", function () { mx = my = -9999; mrot = 0; });
    function frame(t) {
      if (!running) return;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < STARS.length; i++) { var st = STARS[i]; ctx.globalAlpha = .25 + .35 * Math.abs(Math.sin(t / 1400 + st[3])); ctx.fillStyle = "#cfe3ff"; ctx.fillRect(st[0] * W, st[1] * H, st[2], st[2]); }
      var cx = mobile ? W * .5 : W * .67, cy = mobile ? H * .3 : H * .5, R = mobile ? Math.min(W * .42, H * .24) : Math.min(W * .25, H * .36);
      var ang = (RM ? 0 : Math.sin(t / 2600) * .38) + mrot, ca = Math.cos(ang), sa = Math.sin(ang), F = 2.4;
      ctx.globalCompositeOperation = "lighter";
      for (var k = 0; k < N; k++) {
        var p = P[k];
        p.x += (p.tx - p.x) * .055; p.y += (p.ty - p.y) * .055; p.z += (p.tz - p.z) * .05;
        var jx = RM ? 0 : Math.sin(t / 900 + p.ph) * .006, jy = RM ? 0 : Math.cos(t / 1100 + p.ph) * .006;
        var X = (p.x + jx) * ca + p.z * sa, Z = -(p.x + jx) * sa + p.z * ca, sc = F / (F + Z);
        var sx = cx + X * R * sc, sy = cy + (p.y + jy) * R * sc;
        var dx = sx - mx, dy = sy - my, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { var f = (1 - Math.sqrt(d2) / 80) * .04; p.x += dx / R * f; p.y += dy / R * f; }
        ctx.globalAlpha = Math.min(1, .75 + .3 * sc);
        ctx.fillStyle = p.c;
        var z = p.s * sc * (mobile ? 1.7 : 2);
        ctx.fillRect(sx, sy, z, z);
      }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    var steps = $$(".pstep"), rail = $$(".pstory-rail i");
    function activate(el) {
      var name = el.getAttribute("data-shape");
      steps.forEach(function (s, j) { var on = s === el; s.classList.toggle("on", on); if (rail[j]) rail[j].classList.toggle("on", on); });
      if (name !== current) { current = name; setShape(name); }
    }
    steps.forEach(function (s) { inView(s, function (on) { if (on) activate(s); }, { rootMargin: "-45% 0px -45% 0px" }); });
    logoImg.onload = function () { delete cache.logo; if (current === "logo") setShape("logo"); };
    size(); window.addEventListener("resize", size);
    setShape(steps.length ? steps[0].getAttribute("data-shape") : "ship"); current = steps.length ? steps[0].getAttribute("data-shape") : "ship";
    if (steps[0]) steps[0].classList.add("on"), rail[0] && rail[0].classList.add("on");
    inView($(".pstory"), function (on) { if (on && !running) { running = true; requestAnimationFrame(frame); } else if (!on) running = false; });
  }

  /* ---------------- App showcase ---------------- */
  var APPS = {
    pos: { c: "#c2255c", name: "Kalsa POS", v: "kalsa-pos", href: "kalsa-pos.html", lede: "A point of sale for outlets, cafes and small kitchens.",
      pts: ["Kitchen queue and a customer phone buzzer", "Stock, recipes and profit per dish", "E-receipts with LHDN e-invoice requests"], b: ["Profit per dish", "Order ready: buzz!", "LHDN e-invoice"] },
    orderje: { c: "#0ca678", name: "ORDERje", v: "orderje", href: "orderje.html", lede: "QR ordering for food courts and bazaars.",
      pts: ["One QR code for every outlet", "One payment for the whole order", "The customer's phone buzzes when food is ready"], b: ["Scan to order", "Pay once", "Your food is ready"] },
    pay: { c: "#0e9aa3", name: "Kalsa Pay", v: "kalsa-pay", href: "kalsa-pay.html", lede: "Cashless school canteens and bookstores.",
      pts: ["Children pay with an NFC wristband", "Parents top up and set daily limits", "Every purchase shows on the parent's phone"], b: ["Tap to pay", "Daily limit set", "Parent sees it live"] },
    bookje: { c: "#e8590c", name: "BookJe", v: "bookje", href: "platforms.html#bookje", lede: "Online booking for courts, halls, chalets and boat trips.",
      pts: ["Customers pick a slot and pay a deposit", "A calendar that prevents double booking", "Runs our own Heningan Campsite"], b: ["Slot booked", "Deposit paid", "No double booking"] },
    kdserve: { c: "#0b7285", name: "KDserve", v: "kdserve", href: "platforms.html#kdserve", lede: "Appointments and sales for spas, barbershops and salons.",
      pts: ["Staff calendars and packages", "Commission worked out for you", "Runs our own El Medina Spa"], b: ["Appointment set", "Package sold", "Commission done"] },
    gameon: { c: "#4c6ef5", name: "Pre-Match GameOn", v: "gameon", href: "gameon.html", lede: "Team management for amateur sports clubs.",
      pts: ["Players sign up by link, with a waiting list", "Positions on a pitch and cost splitting", "Club stats and man of the match voting"], b: ["Spot taken", "Cost split", "Man of the match"] }
  };
  var ICONS = [
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'
  ];
  var appsSec = $(".apps");
  if (appsSec) {
    var tabs = $$(".chips button", appsSec), copy = $(".appcopy", appsSec), vid = $(".phone video", appsSec), stage = $(".stage", appsSec), phone = $(".phone", appsSec);
    var badges = $$(".floatbadge", appsSec), cur = 0, auto = null, appsOn = false;
    function pick(k, user) {
      cur = k; var key = tabs[k].getAttribute("data-app"), d = APPS[key];
      tabs.forEach(function (t, j) { t.setAttribute("aria-selected", j === k ? "true" : "false"); t.tabIndex = j === k ? 0 : -1; });
      stage.style.setProperty("--pc", d.c);
      copy.classList.remove("swap"); void copy.offsetWidth; copy.classList.add("swap");
      $("h3", copy).textContent = d.name; $("p", copy).textContent = d.lede;
      $("ul", copy).innerHTML = d.pts.map(function (x) { return "<li>" + x + "</li>"; }).join("");
      var link = $(".applink", copy); link.href = d.href; link.firstChild.nodeValue = "See " + d.name + " ";
      vid.poster = "assets/video/" + d.v + "-poster.jpg";
      vid.innerHTML = '<source src="assets/video/' + d.v + '-loop.webm" type="video/webm"><source src="assets/video/' + d.v + '-loop.mp4" type="video/mp4">';
      vid.load(); if (appsOn && !RM) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
      badges.forEach(function (bd, j) { bd.innerHTML = "<i>" + ICONS[j] + "</i><span>" + d.b[j] + "</span>"; bd.classList.remove("swap"); void bd.offsetWidth; bd.classList.add("swap"); });
      if (user) { clearInterval(auto); auto = null; }
    }
    tabs.forEach(function (t, k) {
      t.addEventListener("click", function () { pick(k, true); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (n) { e.preventDefault(); var j = (k + n + tabs.length) % tabs.length; pick(j, true); tabs[j].focus(); }
      });
    });
    pick(0, false);
    inView(appsSec, function (on) {
      appsOn = on;
      if (on) { if (!RM) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); } if (!auto && !RM && !appsSec.dataset.touched) auto = setInterval(function () { pick((cur + 1) % tabs.length, false); }, 7000); }
      else { vid.pause(); clearInterval(auto); auto = null; }
    }, { threshold: .35 });
    appsSec.addEventListener("pointerdown", function () { appsSec.dataset.touched = "1"; clearInterval(auto); auto = null; });
    if (!RM && window.matchMedia("(hover:hover)").matches) {
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        phone.style.transform = "rotateY(" + (x * 22).toFixed(1) + "deg) rotateX(" + (-y * 16).toFixed(1) + "deg)";
      });
      stage.addEventListener("pointerleave", function () { phone.style.transform = ""; });
    }
  }

  /* ---------------- Paper boat follows the dashed route as you scroll ---------------- */
  $$(".boatpath").forEach(function (bp) {
    var path = $("path", bp), boat = $(".boat", bp); if (!path || !boat || RM) return;
    var L = path.getTotalLength(), sec = bp.parentNode, ticking = false;
    function place() {
      ticking = false;
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * .6)));
      var pt = path.getPointAtLength(p * L), pt2 = path.getPointAtLength(Math.min(L, p * L + 1));
      var a = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
      boat.setAttribute("transform", "translate(" + pt.x.toFixed(1) + " " + pt.y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(place); } }, { passive: true });
    place();
  });
})();
