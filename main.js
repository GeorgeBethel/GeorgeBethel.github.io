(function () {
  var root = document.documentElement;

  /* Light / dark toggle (remembers the choice when the browser allows it) */
  var tbtn = document.getElementById('theme-toggle');
  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function syncLabel() { tbtn.textContent = current() === 'dark' ? 'Light mode' : 'Dark mode'; }
  tbtn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncLabel();
  });
  syncLabel();

  /* Bio tabs */
  var tabs = document.querySelectorAll('#bio-tabs button');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) {
        var on = x === b;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });

  /* Placeholder when an image file has not been added yet */
  document.querySelectorAll('.thumb img').forEach(function (img) {
    function miss() { if (img.parentElement) img.parentElement.classList.add('noimg'); }
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss);
  });

  function ytSrc(id) { return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0'; }

  /* Research demo carousel */
  var car = document.querySelector('[data-carousel]');
  if (car) {
    var slides = Array.prototype.slice.call(car.querySelectorAll('.slide'));
    var topics = car.querySelector('.demo-topics');
    var pos = car.querySelector('.demo-position');
    var idx = 0;
    var originals = slides.map(function (s) { return s.querySelector('.media').innerHTML; });

    function resetMedia(i) { slides[i].querySelector('.media').innerHTML = originals[i]; wire(i); }
    function wire(i) {
      var s = slides[i], m = s.querySelector('.media'), btn = m.querySelector('.bigplay');
      var img = m.querySelector('img');
      if (img) { img.addEventListener('error', function () { m.classList.add('noimg'); }); if (img.complete && img.naturalWidth === 0) m.classList.add('noimg'); }
      if (!btn) return;
      btn.addEventListener('click', function () {
        var yt = s.getAttribute('data-youtube'), file = s.getAttribute('data-video'), label = btn.getAttribute('aria-label');
        if (yt) {
          m.innerHTML = '';
          var f = document.createElement('iframe');
          f.src = ytSrc(yt); f.title = label; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
          m.appendChild(f);
        } else if (file) {
          var poster = img ? img.getAttribute('src') : '';
          m.innerHTML = '';
          var v = document.createElement('video');
          v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = 'metadata';
          if (poster) v.poster = poster;
          v.src = file;
          v.addEventListener('error', function () { m.innerHTML = '<p style="padding:24px;text-align:center;color:#555">Video not found. Add the file ' + file + ' to the repository.</p>'; });
          m.appendChild(v);
        }
      });
    }
    slides.forEach(function (s, i) { wire(i); });

    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = s.getAttribute('data-topic');
      b.addEventListener('click', function () { show(i); });
      topics.appendChild(b);
    });
    function show(i) {
      resetMedia(idx);
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === idx); });
      Array.prototype.forEach.call(topics.children, function (b, k) { b.setAttribute('aria-selected', k === idx ? 'true' : 'false'); });
      pos.textContent = (idx + 1) + ' / ' + slides.length;
    }
    car.querySelector('.demo-prev').addEventListener('click', function () { show(idx - 1); });
    car.querySelector('.demo-next').addEventListener('click', function () { show(idx + 1); });
    show(0);
  }

  /* Project list: image or title opens the video in a pop-up player */
  var dlg = document.getElementById('player');
  var stage = document.getElementById('stage');
  var label = document.getElementById('player-title');
  function openPlayer(item) {
    var tEl = item.querySelector('h3 a') || item.querySelector('h3');
    var title = tEl.textContent;
    var yt = item.getAttribute('data-youtube');
    var file = item.getAttribute('data-video');
    var poster = item.querySelector('.thumb img');
    label.textContent = title;
    stage.innerHTML = '';
    if (yt) {
      var f = document.createElement('iframe');
      f.src = ytSrc(yt); f.title = title;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      stage.appendChild(f);
    } else if (file) {
      var v = document.createElement('video');
      v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = 'metadata';
      if (poster && poster.getAttribute('src')) v.poster = poster.getAttribute('src');
      v.src = file;
      v.addEventListener('error', function () {
        stage.innerHTML = '<p class="msg">Video not found. Add the file <b>' + file + '</b> to the repository.</p>';
      });
      stage.appendChild(v);
    }
    if (typeof dlg.showModal === 'function') dlg.showModal();
  }
  // Any item that has a video ID or file gets the video behaviour automatically.
  document.querySelectorAll('.item').forEach(function (item) {
    if (item.getAttribute('data-youtube') || item.getAttribute('data-video')) item.classList.add('has-video');
  });
  document.querySelectorAll('.item.has-video').forEach(function (item) {
    item.querySelectorAll('.thumb, h3 a, .watch').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); openPlayer(item); });
    });
  });
  document.getElementById('player-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { stage.innerHTML = ''; });
})();