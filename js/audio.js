/* Background music. Browsers only allow sound after a tap, so the envelope
   tap calls App.audio.start(). */
(function () {
  'use strict';

  var W = window.WEDDING;
  var App = window.App;
  if (!W || !App) return;

  var player = document.getElementById('bgm');
  var button = document.getElementById('musicBtn');
  var enabled = !!(W.music && W.music.enabled && W.music.src);

  var userMuted = false;      /* the guest pressed mute: respect it */
  var resumeOnReturn = false; /* paused because the tab was hidden */
  var retryArmed = false;

  if (!enabled) {
    button.hidden = true;
    App.audio = { start: function () {} };
    return;
  }

  player.src = W.music.src;
  player.volume = W.music.volume; /* ignored by iPhones */

  function sync() {
    var playing = !player.paused;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? W.text.ui.musicOn : W.text.ui.musicOff);
  }

  function play() {
    var result = player.play();
    if (result && result.catch) {
      result.catch(function (error) {
        sync();
        if (error && error.name === 'NotAllowedError') armRetry();
      });
    }
  }

  /* If the browser refused, try again on the guest's next tap or key press */
  var RETRY_EVENTS = ['pointerup', 'touchend', 'keydown'];

  function retry(event) {
    if (button.contains(event.target)) return; /* the button handles itself */
    disarmRetry();
    if (!userMuted && player.paused) play();
  }
  function armRetry() {
    if (retryArmed) return;
    retryArmed = true;
    RETRY_EVENTS.forEach(function (name) { document.addEventListener(name, retry, true); });
  }
  function disarmRetry() {
    retryArmed = false;
    RETRY_EVENTS.forEach(function (name) { document.removeEventListener(name, retry, true); });
  }

  button.addEventListener('click', function () {
    disarmRetry();
    if (player.paused) {
      userMuted = false;
      play();
    } else {
      userMuted = true;
      player.pause();
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (!player.paused) {
        resumeOnReturn = true;
        player.pause();
      }
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      if (!userMuted) play();
    }
  });

  player.addEventListener('play', sync);
  player.addEventListener('pause', sync);
  player.addEventListener('error', function () { button.hidden = true; });
  sync();

  App.audio = { start: play };
})();
