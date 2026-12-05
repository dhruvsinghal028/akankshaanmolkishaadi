/* Countdown to WEDDING.countdown.target */
(function () {
  'use strict';

  var W = window.WEDDING;
  if (!W || !window.App) return;

  var config = W.countdown;
  var text = W.text.countdown;
  var target = Date.parse(config.target);
  var thankYouAfter = Date.parse(config.thankYouAfter);

  var grid = document.getElementById('countdownGrid');
  var message = document.getElementById('countdownMessage');
  var caption = document.getElementById('countdownCaption');
  var cells = {};
  grid.querySelectorAll('[data-unit]').forEach(function (node) {
    cells[node.getAttribute('data-unit')] = node;
  });

  caption.textContent = text.caption.replace('{date}', config.label);

  if (isNaN(target)) { /* the date in config.js is mistyped */
    grid.hidden = true;
    caption.hidden = true;
    return;
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function show(node, value) {
    if (node.textContent !== value) node.textContent = value;
  }

  var timer = 0;

  /* Always calculated from the real clock, so it cannot drift */
  function update() {
    var now = Date.now();
    var left = target - now;

    if (left <= 0) {
      var finished = !isNaN(thankYouAfter) && now >= thankYouAfter;
      grid.hidden = true;
      caption.hidden = true;
      message.hidden = false;
      show(message, finished ? text.after : text.reached);
      if (finished) clearInterval(timer);
      return;
    }

    var seconds = Math.floor(left / 1000);
    show(cells.days, String(Math.floor(seconds / 86400)));
    show(cells.hours, pad(Math.floor(seconds / 3600) % 24));
    show(cells.minutes, pad(Math.floor(seconds / 60) % 60));
    show(cells.seconds, pad(seconds % 60));
  }

  timer = setInterval(update, 1000);
  update();
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) update();
  });
})();
