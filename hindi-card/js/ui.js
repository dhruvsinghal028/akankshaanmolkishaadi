/* Navigation, scroll reveal, share, copy hashtag, petals */
(function () {
  'use strict';

  var W = window.WEDDING;
  var App = window.App;
  if (!W || !App) return;

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Toast ---------- */
  var toastBox = document.getElementById('toast');
  var toastTimer = 0;
  function toast(message) {
    clearTimeout(toastTimer);
    toastBox.textContent = message;
    toastBox.classList.add('is-visible');
    toastTimer = setTimeout(function () { toastBox.classList.remove('is-visible'); }, 3000);
  }

  /* ---------- Header and menu ---------- */
  var header = document.getElementById('siteHeader');
  var menuButton = document.getElementById('menuBtn');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
  var sections = W.nav.map(function (item) { return document.getElementById(item.id); });

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });

  var scrollQueued = false;
  function onScroll() {
    scrollQueued = false;
    header.classList.toggle('is-solid', window.scrollY > 8);

    /* The active link is the last section whose top has passed 40% of the screen */
    var line = window.innerHeight * .4;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section && section.getBoundingClientRect().top <= line) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + current.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- Scroll reveal (starts after the envelope opens) ---------- */
  function startReveal() {
    var targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = Math.min(order++ * 90, 540) + 'ms';
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    targets.forEach(function (node) { observer.observe(node); });
  }

  /* ---------- Falling petals ---------- */
  function startPetals() {
    if (!W.effects || !W.effects.petals || reducedMotion.matches) return;
    var layer = document.getElementById('petals');
    var colours = ['#E3CB93', '#C6A15B', '#E8B7A6', '#8DB5A3'];
    for (var i = 0; i < 10; i++) {
      var petal = document.createElement('span');
      var size = 9 + Math.random() * 9;
      var duration = 11 + Math.random() * 10;
      petal.className = 'petal';
      petal.style.left = (i * 10 + Math.random() * 8) + '%';
      petal.style.width = size + 'px';
      petal.style.height = (size * .72) + 'px';
      petal.style.background = colours[i % colours.length];
      petal.style.animationDuration = duration + 's';
      petal.style.animationDelay = (Math.random() * duration) + 's';
      petal.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
      petal.style.setProperty('--spin', (Math.random() * 540 - 270) + 'deg');
      layer.appendChild(petal);
    }
  }

  App.onOpen = function () {
    startReveal();
    startPetals();
    onScroll();
  };

  /* ---------- Share ---------- */
  function shareUrl() {
    return W.siteUrl || window.location.href.split('#')[0];
  }

  function openWhatsApp() {
    var url = 'https://wa.me/?text=' + encodeURIComponent(W.text.ui.shareText + '\n' + shareUrl());
    var opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url; /* pop-up blocked or in-app browser */
  }

  document.getElementById('shareBtn').addEventListener('click', function () {
    if (!navigator.share) {
      openWhatsApp();
      return;
    }
    navigator.share({ title: W.text.ui.shareTitle, text: W.text.ui.shareText, url: shareUrl() })
      .catch(function (error) {
        if (!error || error.name !== 'AbortError') openWhatsApp();
      });
  });

  /* ---------- Copy hashtag ---------- */
  function legacyCopy(value) {
    var area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }

  var pill = document.getElementById('hashtagPill');
  pill.addEventListener('click', function () {
    var value = W.hashtags.join(' ');
    function finish(ok) {
      toast(ok ? W.text.hashtag.copied : W.text.hashtag.copyFailed);
      pill.focus({ preventScroll: true });
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        function () { finish(true); },
        function () { finish(legacyCopy(value)); }
      );
    } else {
      finish(legacyCopy(value));
    }
  });
})();
