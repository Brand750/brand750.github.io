(function () {
  var P = window.PROJECTS || [];
  var slug = new URLSearchParams(location.search).get('p');
  var i = P.findIndex(function (x) { return x.slug === slug; });
  var root = document.getElementById('project');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var gh = '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
  var chev = function (d) { return '<svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="' + (d < 0 ? 'M7 1 1 7l6 6' : 'm1 1 6 6-6 6') + '"/></svg>'; };

  if (i < 0) {
    document.title = 'Project not found · Brandon Nathan Haliman';
    root.innerHTML = '<div class="p-head"><h1>Project not found</h1><p>It may have moved.</p></div><div class="p-body"><a class="btn btn-primary" href="./#projects">See all projects</a></div>';
    return;
  }
  var p = P[i], nextP = P[(i + 1) % P.length];
  document.title = p.title + ' · Brandon Nathan Haliman';
  var desc = document.querySelector('meta[name="description"]'); if (desc) desc.setAttribute('content', p.short);

  var html = '<header class="p-head"><h1>' + esc(p.title) + '</h1><p>' + esc(p.meta) + '</p></header>';
  if (p.imgs) {
    var figs = '', dots = '';
    for (var k = 1; k <= p.imgs; k++) {
      var n = (k < 10 ? '0' : '') + k;
      figs += '<figure><img src="assets/img/' + p.slug + '/' + n + '.webp" alt="' + esc((p.alts && p.alts[k - 1]) || p.title) + '"' + (k > 1 ? ' loading="lazy"' : '') + '></figure>';
      dots += '<span' + (k === 1 ? ' class="on"' : '') + '></span>';
    }
    html += '<section class="gallery" aria-label="Screenshots"><div class="g-track" id="track" tabindex="0">' + figs + '</div>' +
      (p.imgs > 1 ? '<div class="g-nav"><button class="round" id="g-prev" aria-label="Previous photo">' + chev(-1) + '</button><div class="dots" id="dots" role="img" aria-label="Photo 1 of ' + p.imgs + '">' + dots + '</div><button class="round" id="g-next" aria-label="Next photo">' + chev(1) + '</button></div>' : '') +
      '</section>';
  }
  html += '<div class="p-body"><p>' + esc(p.text) + '</p><a class="btn btn-primary" href="' + p.link + '" target="_blank" rel="noopener">' + (p.git ? gh : '') + esc(p.linkLabel) + ' <span aria-hidden="true">↗</span></a></div>';
  html += '<nav class="p-next" aria-label="Next project">Next:&nbsp;<a href="project.html?p=' + nextP.slug + '">' + esc(nextP.title) + ' →</a></nav>';
  root.innerHTML = html;

  var track = document.getElementById('track');
  if (track && p.imgs > 1) {
    var prev = document.getElementById('g-prev'), next = document.getElementById('g-next'), dotsEl = document.getElementById('dots');
    var idx = function () { return Math.round(track.scrollLeft / (track.clientWidth + 16)); };
    var go = function (d) { var t = Math.max(0, Math.min(p.imgs - 1, idx() + d)); track.scrollTo({ left: t * (track.clientWidth + 16), behavior: reduce ? 'auto' : 'smooth' }); };
    var update = function () {
      var c = idx();
      dotsEl.querySelectorAll('span').forEach(function (s, j) { s.classList.toggle('on', j === c); });
      dotsEl.setAttribute('aria-label', 'Photo ' + (c + 1) + ' of ' + p.imgs);
      prev.disabled = c === 0; next.disabled = c === p.imgs - 1;
    };
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();
