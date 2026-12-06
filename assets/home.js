(function () {
  var P = window.PROJECTS || [];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Typing line in the hero
  var typedEl = document.getElementById('typed');
  if (typedEl) {
    var roles = ['AR Developer', 'Game Developer', 'iOS Developer'];
    if (reduce) { typedEl.textContent = 'AR & Game Developer'; }
    else {
      var r = 0, text = roles[0], phase = 'hold';
      var tick = function () {
        var word = roles[r], delay = 85;
        if (phase === 'hold') { phase = 'del'; delay = 45; }
        else if (phase === 'del') {
          if (text.length) { text = text.slice(0, -1); delay = 45; }
          else { phase = 'type'; r = (r + 1) % roles.length; delay = 250; }
        } else if (text.length < word.length) { text = word.slice(0, text.length + 1); }
        else { phase = 'hold'; delay = 1600; }
        typedEl.textContent = text;
        setTimeout(tick, delay);
      };
      setTimeout(tick, 1600);
    }
  }

  // Project grid with filters
  var grid = document.getElementById('bento');
  var more = document.getElementById('more');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function slots(n) {
    var s = [];
    if (n === 1) return [['1 / span 4', '1 / span 2', 'big']];
    if (n < 1) return s;
    s.push(['1 / span 2', '1 / span 2', 'big']);
    if (n === 2) s.push(['3 / span 2', '1 / span 2', 'big']);
    else if (n === 3) s.push(['3 / span 2', '1', 'wide'], ['3 / span 2', '2', 'wide']);
    else s.push(['3 / span 2', '1', 'wide'], ['3', '2', 'small'], ['4', '2', 'small']);
    var i = s.length, row = 3, flip = false;
    while (i < n) {
      var left = n - i, rw = String(row);
      if (left >= 3) {
        if (!flip) s.push(['1', rw, 'small'], ['2', rw, 'small'], ['3 / span 2', rw, 'wide']);
        else s.push(['1 / span 2', rw, 'wide'], ['3', rw, 'small'], ['4', rw, 'small']);
        i += 3;
      } else if (left === 2) { s.push(['1 / span 2', rw, 'wide'], ['3 / span 2', rw, 'wide']); i += 2; }
      else { s.push(['1 / span 4', rw, 'wide']); i += 1; }
      row += 1; flip = !flip;
    }
    return s;
  }

  function tileImg(p) {
    if (p.tile) return 'assets/img/' + p.tile;
    if (p.imgs) return 'assets/img/' + p.slug + '/01.webp';
    return '';
  }

  function render(filter) {
    var list = filter === 'all' ? P.filter(function (p) { return p.featured; }) : P.filter(function (p) { return p.cats.indexOf(filter) >= 0; });
    var sl = slots(list.length);
    grid.innerHTML = list.map(function (p, i) {
      var v = sl[i][2], img = tileImg(p);
      return '<a class="tile ' + v + (i === 0 ? ' first' : '') + '" href="project.html?p=' + p.slug + '" style="grid-column:' + sl[i][0] + ';grid-row:' + sl[i][1] + '">' +
        '<span class="media">' + (img ? '<img src="' + img + '" alt="" loading="lazy">' : '<span class="cover" aria-hidden="true">' + esc(p.title) + '</span>') + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + '</span>' +
        '<span class="cap"><span class="cat">' + esc(p.meta) + '</span><span class="title">' + esc(p.title) + '</span>' +
        '<span class="desc">' + esc(p.short) + '</span><span class="stack">' + esc(p.stack) + '</span></span></a>';
    }).join('');
    if (more) more.hidden = filter !== 'all';
    document.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === filter ? 'true' : 'false'); });
  }
  if (grid) {
    document.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { render(b.dataset.filter); }); });
    render('all');
  }

  // More projects rail
  var rail = document.getElementById('rail');
  if (rail) {
    rail.innerHTML = P.filter(function (p) { return !p.featured; }).map(function (p) {
      return '<a class="card" href="project.html?p=' + p.slug + '" aria-label="Learn more about ' + esc(p.title) + '">' +
        (p.icon ? '<img src="assets/img/icons/' + p.icon + '.webp" alt="" width="64" height="64" loading="lazy">' : '') +
        '<h4>' + esc(p.title) + '</h4><p>' + esc(p.short) + '</p>' +
        '<span class="foot"><span>' + esc(p.meta) + '</span><span>Learn more ›</span></span></a>';
    }).join('');
    var prev = document.getElementById('rail-prev'), next = document.getElementById('rail-next');
    var step = function () { var c = rail.querySelector('.card'); return c ? c.getBoundingClientRect().width + 20 : 340; };
    var update = function () { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
