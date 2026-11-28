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

  /* ---------------- "We got you" swing ---------------- */
  var LINES = [
    { q: "Need a till for your outlet?", a: "Kalsa POS.", href: "kalsa-pos.html", go: "See Kalsa POS" },
    { q: "Need QR ordering for a food court?", a: "ORDERje.", href: "orderje.html", go: "See ORDERje" },
    { q: "Need a cashless school canteen?", a: "Kalsa Pay.", href: "kalsa-pay.html", go: "See Kalsa Pay" },
    { q: "Need staff meal cards?", a: "Kalsa Pay for Companies.", href: "kalsa-pay-companies.html", go: "For HR teams" },
    { q: "Need online bookings for your venue?", a: "BookJe.", href: "platforms.html#bookje", go: "See BookJe" },
    { q: "Need appointments for your spa or salon?", a: "KDserve.", href: "platforms.html#kdserve", go: "See KDserve" },
    { q: "Need to run your futsal team?", a: "GameOn.", href: "gameon.html", go: "See GameOn" },
    { q: "Need a port call at Kuantan?", a: "Portcalls.", href: "shipping.html", go: "Shipping & landbridge" },
    { q: "Whatever you run,", a: "we got you.", href: "#contact", go: "Talk to us" }
  ];
  var sw = $(".swing-card");
  if (sw) {
    var line = $(".swing-line", sw), q = $(".q", sw), a = $(".a", sw), go = $(".swing-link", sw), dotsBox = $(".swing-dots", sw);
    var idx = LINES.length - 1, dir = 1, timer = null, visible = false;
    var dots = LINES.map(function (l, k) {
      var d = document.createElement("button");
      d.type = "button"; d.setAttribute("aria-label", l.a.replace(/\.$/, ""));
      d.addEventListener("click", function () { show(k, 1); restart(); });
      dotsBox.appendChild(d); return d;
    });
    function show(k, d) {
      idx = k; var l = LINES[k];
      line.classList.remove("wipe-l", "wipe-r"); void line.offsetWidth;
      q.textContent = l.q; a.textContent = l.a; go.href = l.href; go.firstChild.nodeValue = l.go + " ";
      if (!RM) line.classList.add(d > 0 ? "wipe-r" : "wipe-l");
      dots.forEach(function (x, j) { x.setAttribute("aria-current", j === k ? "true" : "false"); });
    }
    /* The arm swings 3.2s each way; swap the words as the tile crosses the middle. */
    var HALF = 3200;
    function tick() { if (visible) { dir = -dir; show((idx + 1) % LINES.length, dir); } }
    function restart() {
      clearInterval(timer);
      var arm = $(".swing-arm", sw);
      if (arm && !RM) { arm.style.animation = "none"; void arm.offsetWidth; arm.style.animation = ""; dir = 1; }
      timer = setInterval(tick, RM ? 4000 : HALF);
    }
    show(idx, 1);
    inView(sw, function (on) { visible = on; }, { threshold: 0.3 });
    if (!RM) setTimeout(function () { tick(); restart(); }, HALF / 2); else restart();
  }

  /* ---------------- Particle story ---------------- */
  var pc = $("#pcanvas");
  if (pc && pc.getContext) {
    var ctx = pc.getContext("2d"), W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
    var mobile = window.innerWidth < 900, N = mobile ? 1200 : 2400, S = 300;
    var off = document.createElement("canvas"); off.width = off.height = S;
    var o = off.getContext("2d", { willReadFrequently: true });
    function rr(x, y, w, h, r) { o.beginPath(); o.moveTo(x + r, y); o.arcTo(x + w, y, x + w, y + h, r); o.arcTo(x + w, y + h, x, y + h, r); o.arcTo(x, y + h, x, y, r); o.arcTo(x, y, x + w, y, r); o.closePath(); }
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var DRAW = {
      ship: function () {
        o.beginPath(); o.moveTo(14, 182); o.lineTo(286, 182); o.lineTo(256, 232); o.lineTo(44, 232); o.closePath(); o.fill();
        for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) o.fillRect(52 + c * 34, 122 + r * 20, 30, 16);
        o.fillRect(226, 96, 40, 86); o.fillRect(238, 72, 14, 24);
        o.lineWidth = 4; o.strokeStyle = "#fff";
        for (var w = 0; w < 3; w++) { o.beginPath(); for (var x = 20; x <= 280; x += 4) o.lineTo(x, 252 + w * 14 + Math.sin(x / 14 + w) * 4); o.stroke(); }
      },
      card: function () {
        rr(30, 74, 240, 152, 18); o.fill();
        o.globalCompositeOperation = "destination-out";
        rr(58, 112, 46, 36, 6); o.fill();
        o.lineWidth = 9; o.lineCap = "round";
        for (var k = 0; k < 3; k++) { o.beginPath(); o.arc(196, 150, 18 + k * 18, -0.75, 0.75); o.stroke(); }
        o.fillRect(58, 184, 120, 10);
        o.globalCompositeOperation = "source-over";
        rr(64, 118, 34, 24, 4); o.fill();
      },
      phone: function () {
        rr(88, 14, 124, 272, 24); o.fill();
        o.globalCompositeOperation = "destination-out"; rr(98, 40, 104, 220, 10); o.fill();
        o.globalCompositeOperation = "source-over";
        var m = 10, x0 = 106, y0 = 104, cs = 88 / m; seed = 11;
        for (var yy = 0; yy < m; yy++) for (var xx = 0; xx < m; xx++) if (rnd() > 0.5) o.fillRect(x0 + xx * cs, y0 + yy * cs, cs - 1, cs - 1);
        [[x0, y0], [x0 + 88 - 26, y0], [x0, y0 + 88 - 26]].forEach(function (p) {
          o.clearRect(p[0] - 2, p[1] - 2, 30, 30); o.fillRect(p[0], p[1], 26, 26); o.clearRect(p[0] + 5, p[1] + 5, 16, 16); o.fillRect(p[0] + 9, p[1] + 9, 8, 8);
        });
        o.fillRect(120, 218, 60, 14);
      },
      calendar: function () {
        rr(36, 58, 228, 196, 20); o.fill();
        o.globalCompositeOperation = "destination-out";
        for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) rr(52 + c * 34, 118 + r * 32, 28, 26, 5), o.fill();
        o.globalCompositeOperation = "source-over";
        rr(86, 36, 16, 42, 6); o.fill(); rr(198, 36, 16, 42, 6); o.fill();
        o.lineWidth = 7; o.lineCap = "round"; o.lineJoin = "round"; o.strokeStyle = "#fff";
        o.beginPath(); o.moveTo(124, 192); o.lineTo(134, 204); o.lineTo(150, 182); o.stroke();
      },
      ball: function () {
        o.beginPath(); o.arc(150, 150, 118, 0, Math.PI * 2); o.fill();
        o.globalCompositeOperation = "destination-out";
        function pent(cx, cy, r, rot) { o.beginPath(); for (var k = 0; k < 5; k++) { var t = rot + k * 2 * Math.PI / 5; o[k ? "lineTo" : "moveTo"](cx + r * Math.cos(t), cy + r * Math.sin(t)); } o.closePath(); o.fill(); }
        pent(150, 150, 34, -Math.PI / 2);
        o.lineWidth = 6;
        for (var k = 0; k < 5; k++) {
          var t = -Math.PI / 2 + k * 2 * Math.PI / 5;
          o.beginPath(); o.moveTo(150 + 34 * Math.cos(t), 150 + 34 * Math.sin(t)); o.lineTo(150 + 84 * Math.cos(t), 150 + 84 * Math.sin(t)); o.stroke();
          pent(150 + 104 * Math.cos(t), 150 + 104 * Math.sin(t), 26, t + Math.PI);
        }
        o.globalCompositeOperation = "source-over";
      },
      logo: function () { if (logoImg.complete && logoImg.naturalWidth) { var w = 280, h = w * logoImg.naturalHeight / logoImg.naturalWidth; o.drawImage(logoImg, 10, 150 - h / 2, w, h); } else DRAW.ball(); }
    };
    var logoImg = new Image(); logoImg.src = "assets/kd-logo.svg";
    var cache = {};
    function shape(name) {
      if (cache[name]) return cache[name];
      o.clearRect(0, 0, S, S); o.fillStyle = "#fff"; o.globalCompositeOperation = "source-over"; DRAW[name]();
      var d = o.getImageData(0, 0, S, S).data, fill = [], edge = [];
      function on(x, y) { return x >= 0 && y >= 0 && x < S && y < S && d[(y * S + x) * 4 + 3] > 120; }
      for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) if (on(x, y)) {
        var pt = [(x - S / 2) / (S / 2), (y - S / 2) / (S / 2)];
        if (!on(x - 2, y) || !on(x + 2, y) || !on(x, y - 2) || !on(x, y + 2)) edge.push(pt); else if ((x & 3) === 0 && (y & 3) === 0) fill.push(pt);
      }
      function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      shuf(edge); shuf(fill);
      /* Most particles trace the outline so the shape reads clearly; the rest fill it in lightly. */
      var ne = Math.round(N * .72), out = [];
      for (var k = 0; k < N; k++) out.push(k < ne ? (edge[k % edge.length] || [0, 0]) : (fill[k % (fill.length || 1)] || edge[k % edge.length] || [0, 0]));
      if (name !== "logo" || logoImg.complete) cache[name] = out;
      return out;
    }
    var COLORS = ["#7fe3dd", "#3dd6d0", "#f5b83d", "#ffd88a", "#4c8dff", "#a5c8ff", "#ffffff"];
    var P = [];
    for (var n = 0; n < N; n++) P.push({ x: (Math.random() - .5) * 3, y: (Math.random() - .5) * 3, z: (Math.random() - .5) * .5, tx: 0, ty: 0, tz: (Math.random() - .5) * .32, c: COLORS[(Math.random() * COLORS.length) | 0], s: .6 + Math.random() * 1.2, ph: Math.random() * 6.28 });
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
      var cx = mobile ? W * .5 : W * .66, cy = mobile ? H * .34 : H * .5, R = mobile ? Math.min(W * .4, H * .26) : Math.min(W * .26, H * .36);
      var ang = (RM ? 0 : Math.sin(t / 2600) * .55) + mrot, ca = Math.cos(ang), sa = Math.sin(ang), F = 2.4;
      ctx.globalCompositeOperation = "lighter";
      for (var k = 0; k < N; k++) {
        var p = P[k];
        p.x += (p.tx - p.x) * .055; p.y += (p.ty - p.y) * .055; p.z += (p.tz - p.z) * .05;
        var jx = RM ? 0 : Math.sin(t / 900 + p.ph) * .006, jy = RM ? 0 : Math.cos(t / 1100 + p.ph) * .006;
        var X = (p.x + jx) * ca + p.z * sa, Z = -(p.x + jx) * sa + p.z * ca, sc = F / (F + Z);
        var sx = cx + X * R * sc, sy = cy + (p.y + jy) * R * sc;
        var dx = sx - mx, dy = sy - my, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { var f = (1 - Math.sqrt(d2) / 80) * .04; p.x += dx / R * f; p.y += dy / R * f; }
        ctx.globalAlpha = Math.min(1, .62 + .35 * sc);
        ctx.fillStyle = p.c;
        var z = p.s * sc * (mobile ? 1 : 1.25);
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
