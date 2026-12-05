/* Scratch-off hearts.
   All drawing uses the heart's own coordinate system (App.HEART.view), so
   strokes stay valid when the heart is resized. */
(function () {
  'use strict';

  var W = window.WEDDING;
  var App = window.App;
  if (!W || !App || !window.Path2D) return; /* without canvas the date is simply visible */

  var VIEW = App.HEART.view;
  var BRUSH = 54;                 /* about 24% of the heart's width */
  var RADIUS = BRUSH / 2;
  var SAMPLE_STEP = 9;            /* gives about 400 test points inside the heart */
  var THRESHOLD = (W.reveal.thresholdPct || 50) / 100;

  var path = new Path2D(App.HEART.d);
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Points inside the heart, used to measure how much has been scratched */
  function samplePoints() {
    var ctx = document.createElement('canvas').getContext('2d');
    var points = [];
    for (var y = SAMPLE_STEP / 2; y < 215; y += SAMPLE_STEP) {
      for (var x = SAMPLE_STEP / 2; x < 224; x += SAMPLE_STEP) {
        if (ctx.isPointInPath(path, x, y)) points.push([x, y]);
      }
    }
    return points;
  }

  function distanceToSegment(px, py, a, b) {
    var dx = b[0] - a[0];
    var dy = b[1] - a[1];
    var lengthSq = dx * dx + dy * dy;
    var t = lengthSq ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / lengthSq)) : 0;
    return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
  }

  /* Repeatable "random", so a repaint looks the same */
  function seeded(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  function star(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function paintFoil(ctx, seed) {
    ctx.globalCompositeOperation = 'source-over';

    var gold = ctx.createLinearGradient(10, 0, 214, 215);
    [[0, '#9C7A32'], [.2, '#D6B974'], [.34, '#FBEBBB'], [.5, '#C6A15B'],
     [.68, '#A9843A'], [.82, '#E9D298'], [1, '#8C6B27']].forEach(function (stop) {
      gold.addColorStop(stop[0], stop[1]);
    });
    ctx.fillStyle = gold;
    ctx.fill(path);
    ctx.strokeStyle = '#A9843A';
    ctx.lineWidth = 3;
    ctx.stroke(path);

    ctx.save();
    ctx.clip(path);

    var random = seeded(seed);
    for (var i = 0; i < 900; i++) {
      ctx.fillStyle = random() > .5
        ? 'rgba(255, 250, 226, ' + (.15 + random() * .4) + ')'
        : 'rgba(92, 66, 16, ' + (.08 + random() * .22) + ')';
      var size = .7 + random() * 1.4;
      ctx.fillRect(random() * 224, random() * 215, size, size);
    }

    var sheen = ctx.createLinearGradient(30, 20, 190, 160);
    sheen.addColorStop(.3, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(.47, 'rgba(255, 253, 240, .5)');
    sheen.addColorStop(.62, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, 224, 215);
    ctx.restore();

    /* inner rim */
    ctx.save();
    ctx.translate(112, 100);
    ctx.scale(.88, .88);
    ctx.translate(-112, -100);
    ctx.strokeStyle = 'rgba(255, 249, 228, .75)';
    ctx.lineWidth = 2;
    ctx.stroke(path);
    ctx.restore();

    ctx.fillStyle = '#FFF8E0';
    star(ctx, 112, 92, 24);
    star(ctx, 143, 70, 10);
    star(ctx, 83, 119, 8);
  }

  function erase(ctx, a, b) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = BRUSH;
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#000';
    ctx.beginPath();
    if (a[0] === b[0] && a[1] === b[1]) {
      ctx.arc(a[0], a[1], RADIUS, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
  }

  /* ---------- Sparkle burst on one shared overlay canvas ---------- */
  var overlay = document.getElementById('sparkles');
  var overlayCtx = overlay.getContext('2d');
  var particles = [];
  var frame = 0;
  var COLOURS = ['#C6A15B', '#E9C86E', '#FFF6D6', '#1F6F5A', '#A9843A'];

  function burst(x, y, count, speed) {
    if (reducedMotion.matches || !overlayCtx) return;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (!frame) {
      overlay.style.display = 'block';
      overlay.width = window.innerWidth * ratio;
      overlay.height = window.innerHeight * ratio;
      overlayCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var velocity = speed * (.35 + Math.random() * .65);
      particles.push({
        x: x, y: y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - speed * .4,
        size: 3 + Math.random() * 5,
        colour: COLOURS[i % COLOURS.length],
        born: performance.now(),
        life: 750 + Math.random() * 550,
        shape: i % 3
      });
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }

  var lastTime = 0;
  function tick(now) {
    var step = lastTime ? Math.min((now - lastTime) / 16.7, 3) : 1;
    lastTime = now;
    overlayCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles = particles.filter(function (p) { return now - p.born < p.life; });
    particles.forEach(function (p) {
      p.vy += .18 * step;
      p.vx *= Math.pow(.985, step);
      p.x += p.vx * step;
      p.y += p.vy * step;
      overlayCtx.globalAlpha = Math.max(0, 1 - Math.max(0, now - p.born) / p.life);
      overlayCtx.fillStyle = p.colour;
      if (p.shape === 0) {
        star(overlayCtx, p.x, p.y, p.size * 1.4);
      } else if (p.shape === 1) {
        overlayCtx.beginPath();
        overlayCtx.arc(p.x, p.y, p.size / 2.4, 0, Math.PI * 2);
        overlayCtx.fill();
      } else {
        overlayCtx.fillRect(p.x, p.y, p.size, p.size * .55);
      }
    });

    if (particles.length) {
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
      lastTime = 0;
      overlay.style.display = 'none';
    }
  }

  /* ---------- Hearts ---------- */
  var points = samplePoints();
  var announce = document.getElementById('dateAnnounce');
  var revealedCount = 0;
  var heartNodes = Array.prototype.slice.call(document.querySelectorAll('.heart'));

  heartNodes.forEach(function (heart, index) {
    var content = heart.querySelector('.heart-content');
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.className = 'heart-foil';
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'button');
    canvas.setAttribute('aria-label', W.text.date.scratchAria.replace('{label}', W.reveal.hearts[index].label));
    heart.appendChild(canvas);
    content.setAttribute('aria-hidden', 'true');

    var strokes = [];                       /* each stroke is a list of points */
    var cleared = new Array(points.length);
    var clearedCount = 0;
    var activePointer = null;
    var paintedWidth = 0;
    var done = false;

    function paint() {
      var width = heart.offsetWidth;        /* not affected by CSS transforms */
      if (done || !width || width === paintedWidth) return;
      paintedWidth = width;
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(width * VIEW.h / VIEW.w * ratio);
      var scale = canvas.width / VIEW.w;
      ctx.setTransform(scale, 0, 0, scale, -VIEW.x * scale, -VIEW.y * scale);
      paintFoil(ctx, 11 + index * 97);
      strokes.forEach(function (stroke) {
        for (var i = 0; i < stroke.length; i++) erase(ctx, stroke[Math.max(0, i - 1)], stroke[i]);
      });
    }

    function toHeartPoint(event) {
      var rect = canvas.getBoundingClientRect(); /* read every time: the page may have moved */
      return [
        VIEW.x + (event.clientX - rect.left) / rect.width * VIEW.w,
        VIEW.y + (event.clientY - rect.top) / rect.height * VIEW.h
      ];
    }

    function scratch(a, b) {
      erase(ctx, a, b);
      for (var i = 0; i < points.length; i++) {
        if (!cleared[i] && distanceToSegment(points[i][0], points[i][1], a, b) <= RADIUS * .92) {
          cleared[i] = true;
          clearedCount++;
        }
      }
      if (clearedCount / points.length >= THRESHOLD) reveal();
    }

    function reveal() {
      if (done) return;
      done = true;
      var hadFocus = document.activeElement === canvas;
      var rect = heart.getBoundingClientRect();

      heart.classList.add('is-revealed');
      content.removeAttribute('aria-hidden');
      canvas.tabIndex = -1;
      /* Removing the canvas also gives this area back to page scrolling */
      setTimeout(function () { canvas.remove(); }, 450);

      revealedCount++;
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, 6);
      if (navigator.vibrate) navigator.vibrate(18);

      if (revealedCount === heartNodes.length) {
        announce.textContent = W.text.date.revealed + ' ' + W.weddingDateLabel;
        setTimeout(function () {
          var box = document.getElementById('hearts').getBoundingClientRect();
          burst(box.left + box.width / 2, box.top + box.height / 2, 110, 10);
        }, 350);
      } else {
        announce.textContent = W.reveal.hearts[index].label + ': ' + W.reveal.hearts[index].value;
      }

      if (hadFocus) {
        var next = document.querySelector('.heart:not(.is-revealed) .heart-foil');
        if (next) next.focus({ preventScroll: true });
      }
    }

    canvas.addEventListener('pointerdown', function (event) {
      if (done || activePointer !== null || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      activePointer = event.pointerId;
      try { canvas.setPointerCapture(event.pointerId); } catch (e) { /* not essential */ }
      var point = toHeartPoint(event);
      strokes.push([point]);
      scratch(point, point);
    });

    canvas.addEventListener('pointermove', function (event) {
      if (done || event.pointerId !== activePointer) return;
      var stroke = strokes[strokes.length - 1];
      var point = toHeartPoint(event);
      var previous = stroke[stroke.length - 1];
      stroke.push(point);
      scratch(previous, point);
    });

    function endStroke(event) {
      if (event.pointerId === activePointer) activePointer = null;
    }
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    canvas.addEventListener('lostpointercapture', endStroke);

    /* Extra protection for older in-app browsers that ignore touch-action */
    canvas.addEventListener('touchmove', function (event) { event.preventDefault(); }, { passive: false });
    canvas.addEventListener('contextmenu', function (event) { event.preventDefault(); });

    canvas.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        reveal();
      }
    });

    paint();
    if (window.ResizeObserver) new ResizeObserver(paint).observe(heart);
    else window.addEventListener('resize', paint);
  });
})();
