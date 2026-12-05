/* Tap-to-open envelope. This script runs last. */
(function () {
  'use strict';

  var W = window.WEDDING;
  var App = window.App;
  /* If anything above failed, leave __inviteReady unset: the fallback appears */
  if (!W || !App || !App.onOpen || !App.audio) return;

  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var envelope = document.getElementById('envelope');
  var behind = [
    document.getElementById('siteHeader'),
    document.getElementById('main'),
    document.querySelector('.fabs')
  ];

  var hash = window.location.hash;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  root.classList.add('is-locked');
  behind.forEach(function (node) { node.inert = true; });

  function finish() {
    intro.classList.add('is-done');
    root.classList.remove('is-locked');
    behind.forEach(function (node) { node.inert = false; });

    var target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo(0, 0);

    document.getElementById('main').focus({ preventScroll: true });
    App.onOpen();
    setTimeout(function () { intro.remove(); }, 700);
  }

  var opened = false;
  envelope.addEventListener('click', function () {
    if (opened) return;
    opened = true;
    /* Must be called directly in the tap, with no delay before it */
    App.audio.start();
    envelope.classList.add('is-open');
    var quick = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(finish, quick ? 250 : 2300);
  });

  window.__inviteReady = true;
})();
