/* Builds the page from js/config.js */
(function () {
  'use strict';

  var W = window.WEDDING;
  if (!W) return; /* config.js has an error: the plain fallback stays visible */

  var App = window.App = {};

  /* One heart outline, shared by the ivory face (SVG) and the gold foil (canvas) */
  App.HEART = {
    d: 'M112 18C128 5 146 0 163 0C198 0 224 29 224 68C224 128 170 170 112 215C54 170 0 128 0 68C0 29 26 0 61 0C78 0 96 5 112 18Z',
    view: { x: -3, y: -3, w: 230, h: 221 }
  };

  function get(path) {
    return path.split('.').reduce(function (obj, key) {
      return obj == null ? obj : obj[key];
    }, W);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'text') node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  }

  /* Only for the fixed icon markup below, never for config text */
  function icon(paths) {
    var holder = document.createElement('span');
    holder.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths + '</svg>';
    return holder.firstChild;
  }
  var ICONS = {
    date: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    venue: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
    map: '<path d="M20 4L3.500 11l7 2.500L13 20.500z"/>',
    calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4M12 12.500v5M9.500 15h5"/>'
  };

  /* ---------- Plain text bindings ---------- */
  document.querySelectorAll('[data-text]').forEach(function (node) {
    var value = get(node.getAttribute('data-text'));
    if (value != null) node.textContent = value;
  });
  document.querySelectorAll('[data-aria]').forEach(function (node) {
    var value = get(node.getAttribute('data-aria'));
    if (value != null) node.setAttribute('aria-label', value);
  });

  /* ---------- Navigation ---------- */
  var navList = document.getElementById('navList');
  W.nav.forEach(function (item) {
    navList.appendChild(el('li', {}, [el('a', { href: '#' + item.id, text: item.label })]));
  });

  /* ---------- Scratch hearts (the foil is added by scratch.js) ---------- */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var hearts = document.getElementById('hearts');
  var v = App.HEART.view;

  W.reveal.hearts.forEach(function (item, i) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'heart-face');
    svg.setAttribute('viewBox', [v.x, v.y, v.w, v.h].join(' '));
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<defs><linearGradient id="heartIvory' + i + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#FFFBF0"/><stop offset="1" stop-color="#F6E7C3"/></linearGradient></defs>' +
      '<path d="' + App.HEART.d + '" fill="url(#heartIvory' + i + ')" stroke="#C6A15B" stroke-width="1.5"/>';

    var content = el('div', { 'class': 'heart-content' }, [
      el('span', { 'class': 'heart-label', text: item.label }),
      el('span', { 'class': 'heart-value', text: item.value })
    ]);

    var heart = el('div', { 'class': 'heart' });
    heart.appendChild(svg);
    heart.appendChild(content);
    hearts.appendChild(heart);
  });

  /* ---------- Celebrations ---------- */
  function utcStamp(iso) {
    return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  App.calendarUrl = function (ev) {
    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.name + ' | ' + W.text.celebrations.calendarTitleSuffix,
      dates: utcStamp(ev.start) + '/' + utcStamp(ev.end),
      details: ev.line + '\n' + W.text.celebrations.timeLabel + ': ' + ev.timeLabel + (ev.note ? ' ' + ev.note : ''),
      location: ev.venue,
      ctz: 'Asia/Kolkata'
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  };

  function metaRow(type, label, value, note) {
    return el('li', {}, [
      icon(ICONS[type]),
      el('span', {}, [
        el('span', { 'class': 'sr-only', text: label + ': ' }),
        el('span', { text: value + ' ' }),
        note ? el('span', { 'class': 'event-note', text: note }) : null
      ])
    ]);
  }

  function linkButton(href, iconName, label, extraClass) {
    var a = el('a', { 'class': 'btn' + (extraClass ? ' ' + extraClass : ''), href: href, target: '_blank', rel: 'noopener noreferrer' });
    a.appendChild(icon(ICONS[iconName]));
    a.appendChild(document.createTextNode(label));
    return a;
  }

  var labels = W.text.celebrations;
  var eventsBox = document.getElementById('events');

  /* Videos play (silently) only while on screen; with reduced motion the picture stays still */
  var videoWatcher = ('IntersectionObserver' in window) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { entry.target.pause(); return; }
          var playing = entry.target.play();
          if (playing && playing.catch) playing.catch(function () {});
        });
      }, { threshold: .35 })
    : null;

  /* An event shows its picture, or its video if "video" is filled in (the picture is the poster) */
  function eventVisual(ev) {
    var picture = el('img', { src: ev.image, alt: '', width: '1200', height: '900', loading: 'lazy', decoding: 'async' });
    if (!ev.video) return picture;
    var video = el('video', { poster: ev.image, preload: 'none', loop: '', muted: '', playsinline: '', 'aria-hidden': 'true' });
    video.muted = true;
    video.addEventListener('error', function () { video.replaceWith(picture); }); /* missing file: show the picture */
    video.src = ev.video;
    if (videoWatcher) videoWatcher.observe(video);
    else video.preload = 'metadata';
    return video;
  }

  W.events.forEach(function (ev) {
    var media = el('figure', { 'class': 'event-media' }, [
      eventVisual(ev),
      el('figcaption', {}, [el('h3', { text: ev.name })])
    ]);
    var meta = el('ul', { 'class': 'event-meta' }, [
      metaRow('date', labels.dateLabel, ev.dateLabel),
      metaRow('time', labels.timeLabel, ev.timeLabel, ev.note),
      metaRow('venue', labels.venueLabel, ev.venue)
    ]);
    var actions = el('div', { 'class': 'event-actions' }, [
      ev.mapsUrl ? linkButton(ev.mapsUrl, 'map', labels.maps) : null,
      linkButton(App.calendarUrl(ev), 'calendar', labels.calendar, 'btn--outline')
    ]);
    eventsBox.appendChild(el('article', { 'class': 'event-card reveal', 'data-event': ev.id }, [
      media,
      el('div', { 'class': 'event-body' }, [meta, el('p', { 'class': 'event-line', text: ev.line }), actions])
    ]));
  });

  /* ---------- Hashtag ---------- */
  var pill = document.getElementById('hashtagPill');
  W.hashtags.forEach(function (tag) {
    pill.appendChild(el('span', { text: tag }));
    pill.appendChild(document.createTextNode(' '));
  });
})();
