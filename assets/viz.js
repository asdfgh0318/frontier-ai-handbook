/* Frontier AI Handbook: viz.js
 * A small toolkit for click-and-drag explanations. No dependencies.
 * Everything hangs off window.Viz. Worked examples: examples/viz-demo.html.
 *
 *   Viz.figure(target, opts)     frame: stage + controls + readout + caption
 *   Viz.state(obj)               reactive state; assigning a field schedules a redraw
 *   Viz.canvas(stage, opts)      canvas sized to its container, devicePixelRatio aware
 *   Viz.plot(canvas, opts)       data coordinates: grid, axes, lines, arrows, heat, contours
 *   Viz.pointer(canvas, opts)    hover, click and drag in data coordinates
 *   Viz.slider/stepper/toggle/select/button   controls bound to state
 *   Viz.loop(opts), Viz.playbar  animation with play / pause / step / reset
 *   Viz.matrix(parent, M, opts)  a bracketed matrix (or vector) in HTML, optionally editable
 *   Viz.heatmap(canvas, M, opts) a matrix drawn as coloured cells, with hit testing
 *   Viz.scale                    sequential, diverging and linear scales
 *   Viz.tooltip(stage)           a tooltip that follows the pointer
 *   Viz.svg(stage, opts), Viz.s  SVG setup and element helper
 */
(function () {
  'use strict';
  var Viz = {};
  var SVGNS = 'http://www.w3.org/2000/svg';

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function resolve(target) {
    var e = typeof target === 'string' ? document.querySelector(target) : target;
    if (!e) throw new Error('Viz: target not found: ' + target);
    return e;
  }
  Viz.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  Viz.lerp = function (a, b, t) { return a + (b - a) * t; };
  Viz.fmt = function (v, digits) {
    if (typeof v !== 'number' || !isFinite(v)) return String(v);
    var d = digits == null ? 2 : digits;
    var s = v.toFixed(d);
    return (parseFloat(s) === 0 ? (0).toFixed(d) : s).replace('-', '−');
  };

  // ---- theme -----------------------------------------------------------------
  var themeCache = null;
  document.addEventListener('handbook:theme', function () { themeCache = null; });
  function cssVar(style, name, fallback) { return (style.getPropertyValue(name) || '').trim() || fallback; }
  // Colours for canvas drawing, read from the page's CSS variables.
  Viz.theme = function () {
    if (themeCache) return themeCache;
    var s = getComputedStyle(document.documentElement);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeCache = {
      dark: dark,
      ink: cssVar(s, '--ink', dark ? '#e8e6e1' : '#1c1b19'),
      muted: cssVar(s, '--muted', '#777'),
      grid: cssVar(s, '--viz-grid', dark ? '#2c2f36' : '#e4e1d9'),
      axis: cssVar(s, '--viz-axis', dark ? '#70757f' : '#8b877d'),
      surface: cssVar(s, '--surface', dark ? '#1d2026' : '#ffffff'),
      accent: cssVar(s, '--track', '#257de0'),
      // categorical series, fixed order: use series[0] first, then [1], ...
      series: dark ? ['#338ced', '#e76624', '#00a888', '#d28e05'] : ['#257de0', '#f47230', '#00b894', '#f2a600'],
      font: cssVar(s, '--font-ui', 'system-ui, sans-serif'),
      mono: cssVar(s, '--font-mono', 'monospace')
    };
    return themeCache;
  };

  // ---- colour scales -----------------------------------------------------------
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function ramp(stops) {
    var rgb = stops.map(hex);
    return function (t) {
      t = Viz.clamp(isFinite(t) ? t : 0, 0, 1) * (rgb.length - 1);
      var i = Math.min(rgb.length - 2, Math.floor(t)), f = t - i, a = rgb[i], b = rgb[i + 1];
      return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')';
    };
  }
  var SEQ = ['#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e'];
  var seqLight = ramp(SEQ), seqDark = ramp(['#16233a'].concat(SEQ.slice().reverse().slice(1)));
  var divLight = ramp(['#1757ac', '#6aabf1', '#efefef', '#f09a9a', '#c9302f']);
  var divDark = ramp(['#519ced', '#1f4f8f', '#383838', '#8f2f30', '#eb6263']);
  Viz.scale = {
    // magnitude: t in [0, 1]. One hue; the low end recedes into the page.
    sequential: function (t) { return (Viz.theme().dark ? seqDark : seqLight)(t); },
    // polarity: t in [-1, 1]. Blue for negative, red for positive, neutral grey at 0.
    diverging: function (t) { return (Viz.theme().dark ? divDark : divLight)((Viz.clamp(t, -1, 1) + 1) / 2); },
    // linear map from a domain to a range: Viz.scale.linear([0, 10], [0, 1])(5) === 0.5
    linear: function (domain, range) {
      var d0 = domain[0], d1 = domain[1], r0 = range ? range[0] : 0, r1 = range ? range[1] : 1;
      var f = function (v) { return d1 === d0 ? r0 : r0 + (v - d0) / (d1 - d0) * (r1 - r0); };
      f.invert = function (r) { return r1 === r0 ? d0 : d0 + (r - r0) / (r1 - r0) * (d1 - d0); };
      return f;
    },
    ramp: ramp
  };
  // Ink that stays readable on top of a scale colour.
  Viz.inkOn = function (color) {
    var m = /rgb\((\d+),\s*(\d+),\s*(\d+)\)/.exec(color), c = m ? [+m[1], +m[2], +m[3]] : hex(color);
    return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) > 150 ? '#16181c' : '#ffffff';
  };

  // ---- figure frame --------------------------------------------------------------
  // Viz.figure('#id', {title, caption}) -> {root, stage, controls, readout}
  Viz.figure = function (target, opts) {
    opts = opts || {};
    var root = resolve(target);
    root.classList.add('viz');
    var caption = opts.caption || root.getAttribute('data-caption');
    root.textContent = '';
    var f = { root: root };
    if (opts.title) root.appendChild(h('div', 'viz-title', opts.title));
    f.stage = root.appendChild(h('div', 'viz-stage'));
    f.readout = root.appendChild(h('div', 'viz-readout'));
    f.readout.setAttribute('aria-live', 'polite');
    f.controls = root.appendChild(h('div', 'viz-controls'));
    if (caption) root.appendChild(h(root.tagName === 'FIGURE' ? 'figcaption' : 'div', 'viz-caption', caption));
    return f;
  };

  // ---- reactive state ---------------------------------------------------------------
  // var s = Viz.state({lr: 0.1});  s.$on(draw);  s.lr = 0.2  -> draw runs on the next frame.
  Viz.state = function (initial) {
    var listeners = [], queued = false, data = {};
    for (var k in initial) data[k] = initial[k];
    function flush() { queued = false; listeners.slice().forEach(function (fn) { fn(proxy); }); }
    var api = {
      $on: function (fn) { listeners.push(fn); return proxy; },
      $set: function (patch) { for (var k in patch) proxy[k] = patch[k]; return proxy; },
      $touch: function () { if (!queued) { queued = true; requestAnimationFrame(flush); } }
    };
    var proxy = new Proxy(data, {
      get: function (t, k) { return k in api ? api[k] : t[k]; },
      set: function (t, k, v) {
        if (t[k] !== v) { t[k] = v; api.$touch(); }
        return true;
      }
    });
    return proxy;
  };

  // ---- canvas ---------------------------------------------------------------------------
  // Viz.canvas(stage, {height: 320, draw(c)})  or  {aspect: 1}  (height = width / aspect)
  // c.w and c.h are CSS pixels; the backing store is scaled by devicePixelRatio for you.
  Viz.canvas = function (stage, opts) {
    opts = opts || {};
    stage = resolve(stage);
    var canvas = document.createElement('canvas');
    canvas.className = 'viz-canvas';
    if (opts.label) { canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', opts.label); }
    stage.appendChild(canvas);
    var c = { canvas: canvas, ctx: canvas.getContext('2d'), stage: stage, w: 0, h: 0, dpr: 1 };
    var pending = false, drawFn = opts.draw || null;
    // assigning c.draw = function (c) {...} schedules the first paint
    Object.defineProperty(c, 'draw', {
      get: function () { return drawFn; },
      set: function (fn) { drawFn = fn; c.redraw(); }
    });
    function size() {
      var w = Math.max(120, Math.floor(stage.clientWidth));
      var hgt = opts.aspect ? Math.round(w / opts.aspect) : (opts.height || 320);
      if (opts.maxHeight) hgt = Math.min(hgt, opts.maxHeight);
      var dpr = window.devicePixelRatio || 1;
      if (w === c.w && hgt === c.h && dpr === c.dpr) return;
      c.w = w; c.h = hgt; c.dpr = dpr;
      canvas.style.height = hgt + 'px';
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(hgt * dpr);
    }
    function paint() {
      pending = false;
      size();
      c.ctx.setTransform(c.dpr, 0, 0, c.dpr, 0, 0);
      c.ctx.clearRect(0, 0, c.w, c.h);
      if (c.draw) c.draw(c);
    }
    c.redraw = function () { if (!pending) { pending = true; requestAnimationFrame(paint); } };
    c.drawNow = paint;
    if (window.ResizeObserver) new ResizeObserver(c.redraw).observe(stage);
    else window.addEventListener('resize', c.redraw);
    document.addEventListener('handbook:theme', c.redraw);
    paint();
    return c;
  };

  // ---- plot: data coordinates on a canvas --------------------------------------------------
  // var p = Viz.plot(c, {x: [-3, 3], y: [-2, 2], equal: true, pad: 28});
  // With equal: true one data unit is the same number of pixels on both axes.
  Viz.plot = function (c, opts) {
    opts = opts || {};
    var p = { c: c, x: (opts.x || [-1, 1]).slice(), y: (opts.y || [-1, 1]).slice() };
    var pad = opts.pad == null ? 8 : opts.pad;
    if (typeof pad === 'number') pad = { l: pad, r: pad, t: pad, b: pad };
    function box() {
      var b = { l: pad.l, t: pad.t, w: c.w - pad.l - pad.r, h: c.h - pad.t - pad.b };
      var x0 = p.x[0], x1 = p.x[1], y0 = p.y[0], y1 = p.y[1];
      if (opts.equal) {
        var s = Math.min(b.w / (x1 - x0), b.h / (y1 - y0));
        var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        x0 = cx - b.w / s / 2; x1 = cx + b.w / s / 2; y0 = cy - b.h / s / 2; y1 = cy + b.h / s / 2;
      }
      b.x0 = x0; b.x1 = x1; b.y0 = y0; b.y1 = y1;
      return b;
    }
    p.box = box;
    p.X = function (x) { var b = box(); return b.l + (x - b.x0) / (b.x1 - b.x0) * b.w; };
    p.Y = function (y) { var b = box(); return b.t + (1 - (y - b.y0) / (b.y1 - b.y0)) * b.h; };
    p.inv = function (px, py) {
      var b = box();
      return [b.x0 + (px - b.l) / b.w * (b.x1 - b.x0), b.y0 + (1 - (py - b.t) / b.h) * (b.y1 - b.y0)];
    };
    // visible data range (differs from opts.x / opts.y when equal: true)
    p.range = function () { var b = box(); return { x: [b.x0, b.x1], y: [b.y0, b.y1] }; };

    function niceStep(span, target) {
      var raw = span / Math.max(1, target), mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
      return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * mag;
    }
    function ticks(lo, hi, step) {
      var out = [], v = Math.ceil(lo / step - 1e-9) * step;
      for (; v <= hi + 1e-9; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : v);
      return out;
    }
    // The y axis gets its own step unless the plot is equal-scaled or the caller fixed one step
    // for both axes (o.step); o.yStep sets it alone. One shared step drew hundreds of lines on a
    // plot whose y range is far larger than its x range.
    function yStepFor(o, b, xstep) {
      if (o.yStep) return o.yStep;
      if (o.step || opts.equal) return xstep;
      return niceStep(b.y1 - b.y0, b.h / 44);
    }
    p.grid = function (o) {
      o = o || {};
      var t = Viz.theme(), ctx = c.ctx, b = box();
      var step = o.step || niceStep(b.x1 - b.x0, b.w / 60), ystep = yStepFor(o, b, step);
      ctx.save(); ctx.strokeStyle = o.color || t.grid; ctx.lineWidth = 1; ctx.beginPath();
      ticks(b.x0, b.x1, step).forEach(function (v) { var x = Math.round(p.X(v)) + 0.5; ctx.moveTo(x, b.t); ctx.lineTo(x, b.t + b.h); });
      ticks(b.y0, b.y1, ystep).forEach(function (v) { var y = Math.round(p.Y(v)) + 0.5; ctx.moveTo(b.l, y); ctx.lineTo(b.l + b.w, y); });
      ctx.stroke(); ctx.restore();
      return p;
    };
    // axes through the origin when it is visible, otherwise along the bottom / left edge
    p.axes = function (o) {
      o = o || {};
      var t = Viz.theme(), ctx = c.ctx, b = box();
      var step = o.step || niceStep(b.x1 - b.x0, b.w / 60), ystep = yStepFor(o, b, step);
      var ax = Viz.clamp(p.Y(0), b.t, b.t + b.h), ay = Viz.clamp(p.X(0), b.l, b.l + b.w);
      ctx.save(); ctx.strokeStyle = t.axis; ctx.fillStyle = t.muted; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.moveTo(b.l, Math.round(ax) + 0.5); ctx.lineTo(b.l + b.w, Math.round(ax) + 0.5);
      ctx.moveTo(Math.round(ay) + 0.5, b.t); ctx.lineTo(Math.round(ay) + 0.5, b.t + b.h); ctx.stroke();
      if (o.ticks !== false) {
        ctx.font = '11px ' + t.font; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        var dec = step < 1 ? Math.min(4, Math.ceil(-Math.log10(step))) : 0;
        ticks(b.x0, b.x1, step).forEach(function (v) { if (v !== 0) ctx.fillText(Viz.fmt(v, dec), p.X(v), Math.min(ax + 4, b.t + b.h - 12)); });
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        var ydec = ystep < 1 ? Math.min(4, Math.ceil(-Math.log10(ystep))) : 0;
        ticks(b.y0, b.y1, ystep).forEach(function (v) { if (v !== 0) ctx.fillText(Viz.fmt(v, ydec), Math.max(ay - 5, b.l + 22), p.Y(v)); });
      }
      ctx.font = 'italic 13px ' + t.font; ctx.fillStyle = t.ink;
      if (o.xLabel) { ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(o.xLabel, b.l + b.w - 4, ax - 4); }
      if (o.yLabel) { ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(o.yLabel, ay + 6, b.t + 2); }
      ctx.restore();
      return p;
    };
    function style(o, def) {
      var ctx = c.ctx;
      ctx.strokeStyle = o.color || def; ctx.lineWidth = o.width || 2;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.setLineDash(o.dash || []); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    }
    // p.line([[x, y], ...], {color, width, dash, alpha})
    p.line = function (pts, o) {
      o = o || {};
      if (pts.length < 2) return p;
      var ctx = c.ctx; ctx.save(); style(o, Viz.theme().accent); ctx.beginPath();
      pts.forEach(function (q, i) { if (i) ctx.lineTo(p.X(q[0]), p.Y(q[1])); else ctx.moveTo(p.X(q[0]), p.Y(q[1])); });
      ctx.stroke(); ctx.restore();
      return p;
    };
    // p.fn(x => Math.sin(x), {color})  draws y = f(x) across the visible range
    p.fn = function (f, o) {
      var b = box(), pts = [], n = Math.max(2, Math.round(b.w / 2));
      for (var i = 0; i <= n; i++) { var x = b.x0 + (b.x1 - b.x0) * i / n, y = f(x); if (isFinite(y)) pts.push([x, y]); }
      return p.line(pts, o);
    };
    p.poly = function (pts, o) {
      o = o || {};
      var ctx = c.ctx; ctx.save(); ctx.beginPath();
      pts.forEach(function (q, i) { if (i) ctx.lineTo(p.X(q[0]), p.Y(q[1])); else ctx.moveTo(p.X(q[0]), p.Y(q[1])); });
      ctx.closePath();
      if (o.fill) { ctx.globalAlpha = o.fillAlpha == null ? 0.25 : o.fillAlpha; ctx.fillStyle = o.fill; ctx.fill(); }
      if (o.color) { style(o, o.color); ctx.stroke(); }
      ctx.restore();
      return p;
    };
    // p.dot(x, y, {r, color, ring: true, label})   ring draws a surface-coloured halo
    p.dot = function (x, y, o) {
      o = o || {};
      var t = Viz.theme(), ctx = c.ctx, r = o.r || 5, px = p.X(x), py = p.Y(y);
      ctx.save();
      if (o.ring !== false) { ctx.beginPath(); ctx.arc(px, py, r + 2, 0, 6.2832); ctx.fillStyle = t.surface; ctx.fill(); }
      ctx.beginPath(); ctx.arc(px, py, r, 0, 6.2832);
      // hollow: true draws an outline only. Use it for the reader's own prediction, beside the solid actual value.
      if (o.hollow) { ctx.fillStyle = t.surface; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = o.color || t.ink; ctx.stroke(); }
      else { ctx.fillStyle = o.color || t.accent; ctx.fill(); }
      ctx.restore();
      if (o.label) p.text(x, y, o.label, { dx: r + 6, dy: -r - 4 });
      return p;
    };
    // p.arrow(x0, y0, x1, y1, {color, width, label})  a vector from (x0, y0) to (x1, y1)
    p.arrow = function (x0, y0, x1, y1, o) {
      o = o || {};
      var ctx = c.ctx, ax = p.X(x0), ay = p.Y(y0), bx = p.X(x1), by = p.Y(y1);
      var len = Math.hypot(bx - ax, by - ay);
      ctx.save(); style(o, Viz.theme().accent); ctx.fillStyle = ctx.strokeStyle;
      if (len > 0.5) {
        var ux = (bx - ax) / len, uy = (by - ay) / len, head = Math.min(o.head || 10, len);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx - ux * head * 0.8, by - uy * head * 0.8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by);
        ctx.lineTo(bx - ux * head - uy * head * 0.45, by - uy * head + ux * head * 0.45);
        ctx.lineTo(bx - ux * head + uy * head * 0.45, by - uy * head - ux * head * 0.45);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      if (o.label) p.text(x1, y1, o.label, { dx: 10, dy: -12, size: 15, bold: true, color: o.labelColor });
      return p;
    };
    // p.text(x, y, 'label', {dx, dy, align, color, size, italic})   text uses the ink colour by default
    p.text = function (x, y, str, o) {
      o = o || {};
      var t = Viz.theme(), ctx = c.ctx;
      ctx.save();
      ctx.font = (o.italic ? 'italic ' : '') + (o.bold ? '600 ' : '') + (o.size || 13) + 'px ' + (o.mono ? t.mono : t.font);
      ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.baseline || 'middle';
      var px = p.X(x) + (o.dx || 0), py = p.Y(y) + (o.dy || 0);
      if (o.halo !== false) { ctx.lineWidth = 3; ctx.strokeStyle = t.surface; ctx.lineJoin = 'round'; ctx.strokeText(str, px, py); }
      ctx.fillStyle = o.color || t.ink; ctx.fillText(str, px, py);
      ctx.restore();
      return p;
    };
    // p.heat((x, y) => value, {domain: [lo, hi], scale, res})  fills the plot area with a scalar field
    p.heat = function (f, o) {
      o = o || {};
      var ctx = c.ctx, b = box(), res = o.res || 6, scale = o.scale || Viz.scale.sequential;
      var d = o.domain || [0, 1], nx = Math.ceil(b.w / res), ny = Math.ceil(b.h / res);
      ctx.save(); ctx.beginPath(); ctx.rect(b.l, b.t, b.w, b.h); ctx.clip();
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var q = p.inv(b.l + (i + 0.5) * res, b.t + (j + 0.5) * res);
        var v = f(q[0], q[1]);
        ctx.fillStyle = scale(o.transform ? o.transform(v) : (v - d[0]) / (d[1] - d[0]));
        ctx.fillRect(b.l + i * res, b.t + j * res, res + 0.5, res + 0.5);
      }
      ctx.restore();
      return p;
    };
    // p.contour((x, y) => value, [levels], {color, width, res})  level curves by marching squares
    p.contour = function (f, levels, o) {
      o = o || {};
      var ctx = c.ctx, b = box(), res = o.res || 8;
      var nx = Math.ceil(b.w / res) + 1, ny = Math.ceil(b.h / res) + 1, v = [];
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var q = p.inv(b.l + i * res, b.t + j * res); v.push(f(q[0], q[1]));
      }
      ctx.save(); ctx.beginPath(); ctx.rect(b.l, b.t, b.w, b.h); ctx.clip();
      style(o, Viz.theme().axis); ctx.lineWidth = o.width || 1; if (o.alpha == null) ctx.globalAlpha = 0.55;
      ctx.beginPath();
      levels.forEach(function (L) {
        for (var j = 0; j < ny - 1; j++) for (var i = 0; i < nx - 1; i++) {
          var a = v[j * nx + i], bb = v[j * nx + i + 1], cc = v[(j + 1) * nx + i + 1], d = v[(j + 1) * nx + i];
          var x = b.l + i * res, y = b.t + j * res, pts = [];
          if ((a < L) !== (bb < L)) pts.push([x + res * (L - a) / (bb - a), y]);
          if ((bb < L) !== (cc < L)) pts.push([x + res, y + res * (L - bb) / (cc - bb)]);
          if ((d < L) !== (cc < L)) pts.push([x + res * (L - d) / (cc - d), y + res]);
          if ((a < L) !== (d < L)) pts.push([x, y + res * (L - a) / (d - a)]);
          for (var k = 0; k + 1 < pts.length; k += 2) { ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(pts[k + 1][0], pts[k + 1][1]); }
        }
      });
      ctx.stroke(); ctx.restore();
      return p;
    };
    return p;
  };

  // ---- pointer: hover, click, drag ----------------------------------------------------------
  // Viz.pointer(c, {plot, hit(x, y, px, py) -> handle|null, drag(handle, x, y), move(x, y, px, py), leave(), click(x, y)})
  // x, y are data coordinates when a plot is given, otherwise CSS pixels. Works with mouse, pen and touch.
  Viz.pointer = function (c, o) {
    var canvas = c.canvas, active = null, moved = false;
    function pos(e) {
      var r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      var q = o.plot ? o.plot.inv(px, py) : [px, py];
      return { x: q[0], y: q[1], px: px, py: py };
    }
    if (o.hit) canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', function (e) {
      var q = pos(e); moved = false;
      active = o.hit ? o.hit(q.x, q.y, q.px, q.py) : null;
      if (active != null) { canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'pointer'; e.preventDefault(); }
    });
    canvas.addEventListener('pointermove', function (e) {
      var q = pos(e);
      if (active != null) { moved = true; if (o.drag) o.drag(active, q.x, q.y, q.px, q.py); return; }
      if (o.hit) canvas.style.cursor = o.hit(q.x, q.y, q.px, q.py) != null ? 'pointer' : (o.click ? 'crosshair' : '');
      if (o.move) o.move(q.x, q.y, q.px, q.py);
    });
    function up(e) {
      var q = pos(e);
      if (active != null) { active = null; canvas.style.cursor = ''; if (o.drop) o.drop(); }
      else if (o.click && e.type === 'pointerup') o.click(q.x, q.y, q.px, q.py);
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', function () { if (o.leave) o.leave(); });
  };
  // Nearest handle within `radius` CSS pixels. handles: [{id, x, y}] in data coordinates.
  Viz.nearest = function (plot, handles, px, py, radius) {
    var best = null, bd = (radius || 18);
    handles.forEach(function (hd) {
      var d = Math.hypot(plot.X(hd.x) - px, plot.Y(hd.y) - py);
      if (d < bd) { bd = d; best = hd.id; }
    });
    return best;
  };

  // ---- controls ------------------------------------------------------------------------------
  var uid = 0;
  function control(parent, label) {
    var wrap = h('div', 'viz-control');
    var id = 'viz-c' + (++uid);
    var lab = h('label', 'viz-label', label || ''); lab.setAttribute('for', id);
    wrap.appendChild(lab);
    resolve(parent).appendChild(wrap);
    return { wrap: wrap, label: lab, id: id };
  }
  // Viz.slider(f.controls, {label, min, max, step, state, key, format})
  Viz.slider = function (parent, o) {
    var ct = control(parent, o.label);
    var input = h('input'); input.type = 'range'; input.id = ct.id;
    input.min = o.min; input.max = o.max; input.step = o.step || 'any';
    var out = h('output', 'viz-value');
    // whole-number sliders read "96", not "96.00"
    var whole = [o.min, o.max, o.step].every(function (v) { return typeof v === 'number' && v === Math.round(v); });
    var format = o.format || function (v) { return Viz.fmt(v, whole ? 0 : 2); };
    function show() { input.value = o.state[o.key]; out.textContent = format(o.state[o.key]); }
    input.addEventListener('input', function () { o.state[o.key] = parseFloat(input.value); out.textContent = format(o.state[o.key]); });
    o.state.$on(show);
    ct.wrap.appendChild(input); ct.wrap.appendChild(out); show();
    return input;
  };
  // Viz.stepper(f.controls, {label, min, max, step, state, key, format})   [-] 3 [+]
  Viz.stepper = function (parent, o) {
    var ct = control(parent, o.label);
    var step = o.step || 1, format = o.format || String;
    var box = h('span', 'viz-stepper');
    var minus = h('button', 'viz-btn', '−'), plus = h('button', 'viz-btn', '+'), out = h('output', 'viz-value');
    minus.type = plus.type = 'button';
    minus.setAttribute('aria-label', 'Decrease ' + (o.label || '')); plus.setAttribute('aria-label', 'Increase ' + (o.label || ''));
    function show() {
      var v = o.state[o.key]; out.textContent = format(v);
      minus.disabled = o.min != null && v <= o.min; plus.disabled = o.max != null && v >= o.max;
    }
    function bump(d) {
      var v = o.state[o.key] + d;
      if (o.min != null) v = Math.max(o.min, v);
      if (o.max != null) v = Math.min(o.max, v);
      o.state[o.key] = v; show();
    }
    minus.addEventListener('click', function () { bump(-step); });
    plus.addEventListener('click', function () { bump(step); });
    o.state.$on(show);
    box.appendChild(minus); box.appendChild(out); box.appendChild(plus);
    ct.wrap.appendChild(box); show();
    return box;
  };
  // Viz.toggle(f.controls, {label, state, key})
  Viz.toggle = function (parent, o) {
    var ct = control(parent, '');
    var input = h('input'); input.type = 'checkbox'; input.id = ct.id;
    ct.wrap.classList.add('viz-check');
    ct.label.textContent = o.label; ct.wrap.insertBefore(input, ct.label);
    function show() { input.checked = !!o.state[o.key]; }
    input.addEventListener('change', function () { o.state[o.key] = input.checked; });
    o.state.$on(show); show();
    return input;
  };
  // Viz.select(f.controls, {label, options: ['a', 'b'] or [{value, label}], state, key})
  Viz.select = function (parent, o) {
    var ct = control(parent, o.label);
    var sel = h('select'); sel.id = ct.id;
    o.options.forEach(function (op) {
      var opt = h('option', null, typeof op === 'object' ? op.label : op);
      opt.value = typeof op === 'object' ? op.value : op; sel.appendChild(opt);
    });
    function show() { sel.value = o.state[o.key]; }
    sel.addEventListener('change', function () { o.state[o.key] = sel.value; });
    o.state.$on(show);
    ct.wrap.appendChild(sel); show();
    return sel;
  };
  // Viz.button(f.controls, 'Reset', () => {...})
  Viz.button = function (parent, label, onClick) {
    var b = h('button', 'viz-btn', label); b.type = 'button';
    b.addEventListener('click', onClick);
    resolve(parent).appendChild(b);
    return b;
  };

  // ---- animation loop ----------------------------------------------------------------------------
  // var loop = Viz.loop({tick(dt) { ...advance the model one step... }, interval: 60});
  // tick is called once per `interval` milliseconds while playing (every frame when interval is 0),
  // and once per loop.step(). Return false from tick to stop. The loop never starts by itself.
  Viz.loop = function (o) {
    var loop = { playing: false }, raf = 0, last = 0, acc = 0, listeners = [];
    var interval = o.interval || 0;
    function emit() { listeners.forEach(function (fn) { fn(loop.playing); }); }
    function frame(now) {
      if (!loop.playing) return;
      var dt = Math.min(100, now - last); last = now; acc += dt;
      var go = true;
      if (!interval) go = o.tick(dt / 1000) !== false;
      else { var n = 0; while (acc >= interval && go && n++ < 8) { acc -= interval; go = o.tick(interval / 1000) !== false; } }
      if (go) raf = requestAnimationFrame(frame); else loop.pause();
    }
    loop.play = function () {
      if (loop.playing) return;
      loop.playing = true; last = performance.now(); acc = 0; raf = requestAnimationFrame(frame); emit();
    };
    loop.pause = function () { if (!loop.playing) return; loop.playing = false; cancelAnimationFrame(raf); emit(); };
    loop.toggle = function () { if (loop.playing) loop.pause(); else loop.play(); };
    loop.step = function () { loop.pause(); o.tick((interval || 16) / 1000); };
    loop.onChange = function (fn) { listeners.push(fn); };
    document.addEventListener('visibilitychange', function () { if (document.hidden) loop.pause(); });
    return loop;
  };
  // Viz.playbar(f.controls, loop, {reset() {...}})   Play/Pause, Step, Reset
  Viz.playbar = function (parent, loop, o) {
    o = o || {};
    var bar = h('div', 'viz-playbar');
    var play = Viz.button(bar, '▶ Play', loop.toggle);
    play.classList.add('viz-btn-primary');
    Viz.button(bar, 'Step', loop.step);
    if (o.reset) Viz.button(bar, 'Reset', function () { loop.pause(); o.reset(); });
    loop.onChange(function (playing) { play.textContent = playing ? '⏸ Pause' : '▶ Play'; });
    resolve(parent).appendChild(bar);
    return bar;
  };

  // ---- matrix / vector in HTML ---------------------------------------------------------------------
  // var m = Viz.matrix(parent, [[1, 0], [0, 1]], {label: 'A =', digits: 2, editable: true, onChange(M) {}});
  // m.set(newRows). A vector is a matrix with one column: Viz.matrix(parent, [[1], [2]]).
  // opts.color(value, i, j) may return a background colour for a cell.
  Viz.matrix = function (parent, M, o) {
    o = o || {};
    var wrap = h('span', 'viz-matrix-wrap');
    if (o.label) wrap.appendChild(h('span', 'viz-matrix-label', o.label));
    var grid = h('span', 'viz-matrix');
    wrap.appendChild(grid);
    resolve(parent).appendChild(wrap);
    var api = { el: wrap, rows: M };
    function render() {
      var rows = api.rows, cols = rows[0].length;
      grid.textContent = '';
      grid.style.gridTemplateColumns = 'repeat(' + cols + ', auto)';
      rows.forEach(function (row, i) {
        row.forEach(function (v, j) {
          var cell;
          if (o.editable) {
            cell = h('input', 'viz-cell'); cell.type = 'number'; cell.step = o.step || 0.1; cell.value = +(+v).toFixed(o.digits == null ? 2 : o.digits);
            cell.setAttribute('aria-label', 'row ' + (i + 1) + ', column ' + (j + 1));
            cell.addEventListener('input', function () {
              var n = parseFloat(cell.value); if (!isFinite(n)) return;
              api.rows[i][j] = n; if (o.onChange) o.onChange(api.rows, i, j);
            });
          } else {
            cell = h('span', 'viz-cell', typeof v === 'number' ? Viz.fmt(v, o.digits == null ? 2 : o.digits) : v);
          }
          if (o.color) { var bg = o.color(v, i, j); if (bg) { cell.style.background = bg; cell.style.color = Viz.inkOn(bg); } }
          grid.appendChild(cell);
        });
      });
    }
    api.set = function (rows) {
      api.rows = rows;
      // while a cell is being typed in, do not rebuild the inputs under the cursor
      if (o.editable && grid.contains(document.activeElement)) {
        var cells = grid.querySelectorAll('input'), cols = rows[0].length;
        cells.forEach(function (cell, k) {
          if (cell !== document.activeElement) cell.value = +(+rows[Math.floor(k / cols)][k % cols]).toFixed(o.digits == null ? 2 : o.digits);
        });
      } else render();
    };
    render();
    return api;
  };

  // ---- heatmap of a matrix -------------------------------------------------------------------------------
  // var hm = Viz.heatmap(c, M, {domain: [0, 1], scale, rowLabels, colLabels, values: true, gap: 2});
  // Call inside draw(c). hm.hit(px, py) -> {i, j, value} or null, for tooltips.
  Viz.heatmap = function (c, M, o) {
    o = o || {};
    var t = Viz.theme(), ctx = c.ctx, rows = M.length, cols = M[0].length;
    var left = o.rowLabels ? (o.labelWidth || 56) : 2, top = o.colLabels ? 22 : 2;
    var x0 = (o.x || 0) + left, y0 = (o.y || 0) + top;
    var w = (o.w || c.w) - left - 2, hgt = (o.h || c.h) - top - 2;
    var size = o.square === false ? null : Math.min(w / cols, hgt / rows);
    var cw = size || w / cols, ch = size || hgt / rows, gap = o.gap == null ? 2 : o.gap;
    var d = o.domain || [0, 1], scale = o.scale || Viz.scale.sequential;
    var norm = o.scale === Viz.scale.diverging
      ? function (v) { return v / Math.max(Math.abs(d[0]), Math.abs(d[1])); }
      : function (v) { return (v - d[0]) / (d[1] - d[0]); };
    ctx.save();
    ctx.font = Math.max(9, Math.min(13, ch * 0.38)) + 'px ' + t.mono; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      var col = scale(norm(M[i][j]));
      ctx.fillStyle = col; ctx.fillRect(x0 + j * cw, y0 + i * ch, cw - gap, ch - gap);
      if (o.values && cw > 30 && ch > 16) { ctx.fillStyle = Viz.inkOn(col); ctx.fillText(Viz.fmt(M[i][j], o.digits == null ? 2 : o.digits), x0 + j * cw + (cw - gap) / 2, y0 + i * ch + (ch - gap) / 2); }
    }
    if (o.highlight) {
      ctx.strokeStyle = t.ink; ctx.lineWidth = 2;
      ctx.strokeRect(x0 + o.highlight.j * cw - 1, y0 + o.highlight.i * ch - 1, cw - gap + 2, ch - gap + 2);
    }
    ctx.fillStyle = t.muted; ctx.font = '11px ' + t.font;
    if (o.colLabels) o.colLabels.forEach(function (s, j) { ctx.fillText(s, x0 + j * cw + (cw - gap) / 2, y0 - 11); });
    if (o.rowLabels) { ctx.textAlign = 'right'; o.rowLabels.forEach(function (s, i) { ctx.fillText(s, x0 - 8, y0 + i * ch + (ch - gap) / 2); }); }
    ctx.restore();
    return {
      width: left + cols * cw, height: top + rows * ch,
      hit: function (px, py) {
        var j = Math.floor((px - x0) / cw), i = Math.floor((py - y0) / ch);
        return (i >= 0 && i < rows && j >= 0 && j < cols) ? { i: i, j: j, value: M[i][j] } : null;
      }
    };
  };
  // A legend strip for a scale: Viz.legend(parent, {scale, domain: [lo, hi], label})
  Viz.legend = function (parent, o) {
    var wrap = h('div', 'viz-legend');
    var d = o.domain || [0, 1], div = o.scale === Viz.scale.diverging;
    var bar = h('span', 'viz-legend-bar');
    function paint() {
      var stops = [];
      for (var i = 0; i <= 10; i++) stops.push((o.scale || Viz.scale.sequential)(div ? i / 5 - 1 : i / 10));
      bar.style.background = 'linear-gradient(to right,' + stops.join(',') + ')';
    }
    paint(); document.addEventListener('handbook:theme', paint);
    if (o.label) wrap.appendChild(h('span', 'viz-legend-label', o.label));
    wrap.appendChild(h('span', 'viz-legend-tick', Viz.fmt(d[0], o.digits == null ? 1 : o.digits)));
    wrap.appendChild(bar);
    wrap.appendChild(h('span', 'viz-legend-tick', Viz.fmt(d[1], o.digits == null ? 1 : o.digits)));
    resolve(parent).appendChild(wrap);
    return wrap;
  };

  // ---- tooltip ---------------------------------------------------------------------------------------------
  // var tip = Viz.tooltip(f.stage);  tip.show(px, py, 'text' | [['label', 'value'], ...]);  tip.hide();
  Viz.tooltip = function (stage) {
    stage = resolve(stage);
    var tip = h('div', 'viz-tooltip'); tip.setAttribute('role', 'status'); tip.hidden = true;
    stage.appendChild(tip);
    return {
      el: tip,
      show: function (px, py, content) {
        tip.textContent = '';
        if (Array.isArray(content)) content.forEach(function (row) {
          var line = h('div', 'viz-tooltip-row');
          line.appendChild(h('span', 'viz-tooltip-key', row[0])); line.appendChild(h('span', 'viz-tooltip-val', row[1]));
          tip.appendChild(line);
        }); else tip.textContent = content;
        tip.hidden = false;
        var w = tip.offsetWidth, hgt = tip.offsetHeight, sw = stage.clientWidth;
        var x = px + 14, y = py - hgt - 10;
        if (x + w > sw - 4) x = px - w - 14;
        if (x < 4) x = 4;
        if (y < 4) y = py + 16;
        tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
      },
      hide: function () { tip.hidden = true; }
    };
  };

  // ---- SVG ---------------------------------------------------------------------------------------------------
  // var svg = Viz.svg(f.stage, {width: 600, height: 300});   scales with the container, keeps its aspect
  // Viz.s('circle', {cx: 10, cy: 10, r: 4, fill: 'currentColor'}, svg)
  Viz.s = function (tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k]; else if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  };
  Viz.svg = function (stage, o) {
    o = o || {};
    var w = o.width || 600, hgt = o.height || 300;
    var svg = Viz.s('svg', { viewBox: '0 0 ' + w + ' ' + hgt, class: 'viz-svg', role: 'img', 'aria-label': o.label || null }, resolve(stage));
    svg.style.maxHeight = (o.maxHeight || hgt) + 'px';
    return svg;
  };

  window.Viz = Viz;
})();
