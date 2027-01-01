// Hero — a dark, curving gallery corridor (CSS 3D, no libraries).
// The viewer walks slowly along a curved hall; case-study screens hang on
// both walls under small picture lights, with a lit cove line overhead
// and a glossy floor that reflects the frames.
(function () {
  var root = document.getElementById('hero-gallery');
  if (!root) return;

  // Grouped by company, hung in this order along the walls
  var W = 16 / 9, M = 480 / 1024, C = 390 / 844;
  var works = [
    { src: 'assets/hero/revel-fleet.webp', ar: W, label: 'Revel' },
    { src: 'assets/hero/revel-detail.webp', ar: W, label: 'Revel' },
    { src: 'assets/hero/sk-projects.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-grid.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-sharing.webp', ar: W, label: 'Screenkey' },
    { src: 'assets/hero/sk-mobile.webp', ar: M, label: 'Screenkey' },
    { src: 'assets/hero/kino-web.webp', ar: W, label: 'KINO' },
    { src: 'assets/hero/kino-hub.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-discover.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-watch.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/kino-ai.webp', ar: M, label: 'KINO' },
    { src: 'assets/hero/odk-home.webp', ar: 1200 / 670, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-detail.webp', ar: W, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-mobile.webp', ar: 480 / 1039, label: 'Ondemand Korea' },
    { src: 'assets/hero/odk-mobile-detail.webp', ar: 480 / 1039, label: 'Ondemand Korea' }
    // Chuokam screens hidden for now (user comment 2027-01-01); uncomment to hang them again:
    // { src: 'assets/hero/ck-cam-layout.webp', ar: C, label: 'Chuokam' },
    // { src: 'assets/hero/ck-pick.webp', ar: C, label: 'Chuokam' },
    // { src: 'assets/hero/ck-reveal.webp', ar: C, label: 'Chuokam' },
    // { src: 'assets/hero/ck-edit.webp', ar: C, label: 'Chuokam' }
  ];
  var phones = works.filter(function (w) { return w.ar < 1; });

  var stage = el('div', 'hall-stage', root);
  var ring = el('div', 'hall-ring', stage);
  el('div', 'hall-floor-gloss', root);
  el('div', 'hall-scrim', root);

  var items = []; // {node, angle (deg), wall: 'out'|'in'}
  var cfg = {};

  function el(tag, cls, parent) {
    var n = document.createElement(tag);
    n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }

  function build() {
    ring.innerHTML = '';
    items = [];
    var vw = root.clientWidth, vh = root.clientHeight;
    var small = vw < 900;
    cfg.Ro = small ? 1100 : 1700;          // outer wall radius
    cfg.Ri = small ? 640 : 980;            // inner wall radius
    cfg.Rc = cfg.Ro - (small ? 260 : 440); // walking line, nearer the outer wall
    cfg.wallH = small ? 620 : Math.max(760, vh * 1.05);
    cfg.frameH = small ? 150 : Math.min(260, vh * 0.29);
    cfg.eyeY = small ? -10 : -cfg.wallH * 0.04;

    // floor and ceiling: annulus discs between the two walls
    var D = cfg.Ro * 2 + 40, inner = (cfg.Ri / (cfg.Ro + 20) * 50).toFixed(2), mid = (cfg.Rc / (cfg.Ro + 20) * 50).toFixed(2);
    var floor = el('div', 'hall-plane hall-floor', ring);
    var ceil = el('div', 'hall-plane hall-ceiling', ring);
    [floor, ceil].forEach(function (p) {
      p.style.width = D + 'px'; p.style.height = D + 'px';
      p.style.setProperty('--ri', inner + '%');
      p.style.setProperty('--rc', mid + '%');
    });
    floor.style.transform = 'translate(-50%, -50%) translateY(' + (cfg.wallH / 2) + 'px) rotateX(90deg)';
    ceil.style.transform = 'translate(-50%, -50%) translateY(' + (-cfg.wallH / 2) + 'px) rotateX(-90deg)';

    // wall panels
    [['out', cfg.Ro, 84], ['in', cfg.Ri, 60]].forEach(function (w) {
      var side = w[0], R = w[1], n = w[2];
      var segW = (2 * Math.PI * R) / n + 2;
      for (var i = 0; i < n; i++) {
        var p = el('div', 'hall-wall hall-wall--' + side, ring);
        p.style.width = segW + 'px';
        p.style.height = cfg.wallH + 'px';
        var a = (i / n) * 360;
        place(p, a, R, side);
        items.push({ node: p, angle: a, wall: side });
      }
    });

    // frames — outer wall: every screen once, grouped by company;
    // inner wall: the phone screens, same grouping, offset
    hangSpaced('out', cfg.Ro, works, -84);
    hangSpaced('in', cfg.Ri, phones, -75);
  }

  function hangSpaced(side, R, list, offset) {
    var gap = cfg.frameH * 0.35, groupGap = cfg.frameH * 0.9;
    var widths = list.map(function (w) { var h = w.ar < 1 ? cfg.frameH * 1.3 : cfg.frameH; return (h - 22) * w.ar + 22; });
    var total = 0;
    list.forEach(function (w, i) { total += widths[i] + (i && list[i - 1].label !== w.label ? groupGap : gap); });
    total += groupGap;
    var circ = 2 * Math.PI * (R - 6);
    var reps = Math.max(1, Math.floor(circ / total));
    var seq = []; for (var r = 0; r < reps; r++) seq = seq.concat(list);
    list = seq;
    widths = list.map(function (w) { var h = w.ar < 1 ? cfg.frameH * 1.3 : cfg.frameH; return (h - 22) * w.ar + 22; });
    var scale = circ / (total * reps), acc = 0;
    list.forEach(function (w, i) {
      if (i) acc += (list[i - 1].label !== w.label ? groupGap : gap) * scale;
      var mid = acc + widths[i] / 2;
      acc += widths[i];
      hangOne(side, R, w, offset + (mid / (R - 6)) * 180 / Math.PI);
    });
  }

  function hang(side, R, list, offset) {
    var step = 360 / list.length;
    list.forEach(function (w, i) { hangOne(side, R, w, offset + i * step); });
  }

  function hangOne(side, R, w, a) {
    {
      var f = el('figure', 'hall-frame hall-frame--' + side + (w.ar < 1 ? ' is-tall' : ''), ring);
      var h = w.ar < 1 ? cfg.frameH * 1.3 : cfg.frameH;
      var PAD = 22; // 10px padding + 1px border on each side (border-box)
      f.style.width = ((h - PAD) * w.ar + PAD) + 'px';
      f.style.height = h + 'px';
      var img = el('img', '', f);
      img.src = w.src; img.alt = ''; img.decoding = 'async';
      el('span', 'hall-light', f);
      var cap = el('figcaption', '', f); cap.textContent = w.label;
      // a flat frame on a curved wall: pull it off the wall by its sagitta
      // so the edges don't sink behind the wall and look cropped
      var fw = parseFloat(f.style.width), sag = (fw * fw) / (8 * R);
      place(f, a, side === 'in' ? R + sag + 8 : R - sag - 8, side);
      items.push({ node: f, angle: a, wall: side });
    }
  }

  // Outer wall faces the ring centre; inner wall faces outward.
  function place(node, angle, R, side) {
    node.style.transform = 'translate(-50%, -50%) rotateY(' + angle + 'deg) translateZ(' + (-R) + 'px)' +
      (side === 'in' ? ' rotateY(180deg)' : '');
  }

  // ---------- motion ----------
  var walk = 0, tx = 0, ty = 0, px = 0, py = 0;
  window.addEventListener('pointermove', function (e) {
    var r = root.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  }, { passive: true });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = true, last = performance.now();
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) { last = performance.now(); requestAnimationFrame(tick); }
    }).observe(root);
  }

  function tick(now) {
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!reduce) walk += dt * 4.5; // degrees of arc per second
    px += (tx - px) * Math.min(1, dt * 2.5);
    py += (ty - py) * Math.min(1, dt * 2.5);

    // Camera sits on the walking line at angle -90° (right of centre),
    // looking along the tangent so the hall curves away to the left.
    var spin = -walk;
    ring.style.transform =
      'rotateX(' + (py * 1.5) + 'deg) rotateY(' + (-9 + px * -5) + 'deg) ' +
      'translate3d(' + (-cfg.Rc) + 'px,' + cfg.eyeY + 'px, 0) rotateY(' + spin + 'deg)';

    // cull what is behind the viewer or too far around the bend
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var rel = ((it.angle + spin + 90) % 360 + 540) % 360 - 180; // 0 = beside camera
      var lim = it.node.classList.contains('hall-frame') ? 95 : (it.wall === 'out' ? 200 : 95);
      var show = rel > (it.node.classList.contains('hall-frame') ? -10 : (it.wall === 'out' ? -32 : -32)) && rel < lim;
      if (it.shown !== show) { it.node.style.visibility = show ? 'visible' : 'hidden'; it.shown = show; }
    }
    if (visible && !reduce) requestAnimationFrame(tick);
  }

  var lastW = 0;
  function onResize() {
    var w = root.clientWidth;
    if (Math.abs(w - lastW) < 40) return;
    lastW = w; build(); tick(performance.now());
  }
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(root); else window.addEventListener('resize', onResize);
  onResize();
  requestAnimationFrame(tick);
})();
