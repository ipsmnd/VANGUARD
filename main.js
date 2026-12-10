/* VANGUARD – jQuery + vanilla JS
   All hero data lives in HEROES. To use your own artwork, add an `img` URL
   to a hero (e.g. img:'images/cinder.png') and it replaces the generated art. */
(function ($) {
  'use strict';

  var HEROES = [
    { id:'cinder',  name:'Cinder',  real:'Rowan Hale',  role:'Exo-suit Engineer', c1:'#ff3b3b', c2:'#ffb347', acc:'visor', glyph:'◈',
      bio:'A prodigy who builds her own armour between missions. Every suit she makes is faster, smarter and a little more reckless than the last.', stats:[88,76,98,70] },
    { id:'oracle',  name:'Oracle',  real:'Mira Voss',   role:'Keeper of the Loom', c1:'#ff7a18', c2:'#8e2de2', acc:'hood', glyph:'✦',
      bio:'She reads the threads of time and sometimes pulls one. Calm, precise, and always three futures ahead of everyone else.', stats:[92,60,95,72] },
    { id:'mossback',name:'Mossback',real:'Elias Brandt',role:'Living Bulwark', c1:'#3ddc84', c2:'#0b6e4f', acc:'bulk', glyph:'❂',
      bio:'When the scientist loses his temper, a mountain wakes up. Gentle at heart, impossible to move once he decides to stand.', stats:[85,50,70,100] },
    { id:'aegis',   name:'Aegis',   real:'Cal Mercer',  role:'Field Commander', c1:'#2f6bff', c2:'#9b1c31', acc:'helm', glyph:'★',
      bio:'The one who calls the plan and takes the first hit. Out of time, out of place, never out of ideas.', stats:[72,74,86,88] },
    { id:'veil',    name:'Veil',    real:'Nadia Orlov', role:'Reality Weaver', c1:'#ff2a6d', c2:'#7b2ff7', acc:'crown', glyph:'❈',
      bio:'Bends the odds until they snap in her favour. Nobody on the team is sure how strong she really is. She prefers it that way.', stats:[98,68,80,66] },
    { id:'wraith',  name:'Wraith',  real:'Jun Kisaragi',role:'Shadow Operative', c1:'#7a5cff', c2:'#1a1a40', acc:'mask', glyph:'◐',
      bio:'Unseen, unheard, unfinished business. Wraith handles the missions that never officially happened.', stats:[64,96,82,74] },
    { id:'tempest', name:'Tempest', real:'Bjorn Aldric',role:'Stormcaller', c1:'#00d4ff', c2:'#3a1c71', acc:'horns', glyph:'⚡',
      bio:'Thunder answers when he calls. A king in his own mind, a loyal friend in everyone else’s.', stats:[96,80,66,92] },
    { id:'sprout',  name:'Sprout',  real:'Unknown',     role:'Last Seedling', c1:'#9dff6b', c2:'#0f7a4d', acc:'leaf', glyph:'❀',
      bio:'The last seedling of a lost grove. Small, curious and weirdly protective. Say his name and he will probably answer.', stats:[55,60,40,78] }
  ];
  var STAT_NAMES = ['Power','Speed','Intellect','Durability'];
  var uid = 0;

  /* ---------- generated hero art (inline SVG) ---------- */
  function art(h) {
    if (h.img) { return '<img src="' + h.img + '" alt="' + h.name + '" style="width:100%;display:block">'; }
    var i = ++uid, g = 'g' + i, r = 'r' + i, a = '';
    var fill = 'url(#' + g + ')';
    switch (h.acc) {
      case 'visor': a = '<rect x="68" y="76" width="64" height="14" rx="7" fill="#0b0720"/><rect class="eye" x="74" y="80" width="52" height="5" rx="2.5" fill="#bff6ff"/><path d="M66 70 Q100 30 134 70 L134 60 Q100 22 66 60Z" fill="' + fill + '"/>'; break;
      case 'hood':  a = '<path d="M58 100 Q54 30 100 28 Q146 30 142 100 Q132 70 100 70 Q68 70 58 100Z" fill="' + fill + '" opacity=".95"/><ellipse cx="100" cy="88" rx="24" ry="28" fill="#0b0720"/><circle class="eye" cx="91" cy="86" r="3.4" fill="#ffe08a"/><circle class="eye" cx="109" cy="86" r="3.4" fill="#ffe08a"/>'; break;
      case 'bulk':  a = '<path d="M0 240 C0 160 40 142 100 142 C160 142 200 160 200 240Z" fill="' + fill + '"/><path d="M82 72 L118 72 L112 80 L88 80Z" fill="#0b0720" opacity=".6"/><circle class="eye" cx="89" cy="86" r="4" fill="#eaffd9"/><circle class="eye" cx="111" cy="86" r="4" fill="#eaffd9"/><path d="M84 106 Q100 114 116 106" stroke="#0b0720" stroke-width="4" fill="none" stroke-linecap="round"/>'; break;
      case 'helm':  a = '<path d="M64 84 Q64 38 100 38 Q136 38 136 84 L136 92 L64 92Z" fill="' + fill + '"/><rect x="72" y="80" width="56" height="12" rx="4" fill="#0b0720"/><rect class="eye" x="78" y="84" width="44" height="4" rx="2" fill="#d6ecff"/><text x="100" y="62" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">A</text>'; break;
      case 'crown': a = '<path d="M64 62 L76 30 L90 56 L100 22 L110 56 L124 30 L136 62Z" fill="' + fill + '"/><ellipse cx="100" cy="92" rx="26" ry="30" fill="#0b0720" opacity=".55"/><circle class="eye" cx="90" cy="88" r="3.4" fill="#ffd6ea"/><circle class="eye" cx="110" cy="88" r="3.4" fill="#ffd6ea"/>'; break;
      case 'mask':  a = '<path d="M64 80 Q100 54 136 80 L136 130 Q100 150 64 130Z" fill="#0b0720" opacity=".92"/><path class="eye" d="M76 90 L92 94 L90 98 L76 94Z M124 90 L108 94 L110 98 L124 94Z" fill="#c9bcff"/>'; break;
      case 'horns': a = '<path d="M70 62 Q40 40 36 6 Q62 26 82 48Z" fill="' + fill + '"/><path d="M130 62 Q160 40 164 6 Q138 26 118 48Z" fill="' + fill + '"/><path d="M64 78 Q100 50 136 78 L136 92 L64 92Z" fill="#0b0720" opacity=".5"/><circle class="eye" cx="90" cy="86" r="4" fill="#bff6ff"/><circle class="eye" cx="110" cy="86" r="4" fill="#bff6ff"/>'; break;
      case 'leaf':  a = '<path d="M100 48 Q80 18 96 4 Q112 22 100 48Z" fill="' + fill + '"/><path d="M100 48 Q124 24 146 30 Q132 52 100 48Z" fill="' + fill + '"/><ellipse cx="88" cy="90" rx="9" ry="12" fill="#0b0720"/><ellipse cx="112" cy="90" rx="9" ry="12" fill="#0b0720"/><circle class="eye" cx="90" cy="88" r="4" fill="#fff"/><circle class="eye" cx="114" cy="88" r="4" fill="#fff"/>'; break;
    }
    var shoulders = h.acc === 'bulk' ? '' : '<path d="M8 240 C8 168 48 146 100 146 C152 146 192 168 192 240Z" fill="' + fill + '"/>';
    return '<svg class="sil" viewBox="0 0 200 240" style="--glow:' + h.c1 + '66" role="img" aria-label="' + h.name + ' illustration">' +
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + h.c1 + '"/><stop offset="1" stop-color="' + h.c2 + '"/></linearGradient>' +
      '<radialGradient id="' + r + '"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + h.c1 + '"/><stop offset="1" stop-color="' + h.c1 + '" stop-opacity="0"/></radialGradient></defs>' +
      shoulders + '<rect x="86" y="118" width="28" height="36" rx="9" fill="' + fill + '" opacity=".85"/>' +
      '<ellipse cx="100" cy="86" rx="34" ry="42" fill="' + fill + '"/>' + a +
      '<circle cx="100" cy="196" r="26" fill="url(#' + r + ')"/>' +
      '<text x="100" y="204" text-anchor="middle" font-size="22" fill="#0b0720" font-family="sans-serif">' + h.glyph + '</text></svg>';
  }
  function theme(h) { return '--c1:' + h.c1 + ';--c2:' + h.c2; }

  /* ---------- build UI from data ---------- */
  function buildHeroStage() {
    var order = [HEROES[0], HEROES[6], HEROES[1]];
    $('#heroStage').html(order.map(function (h) { return '<div class="hs">' + art(h) + '</div>'; }).join(''));
  }
  function buildTeam() {
    var html = HEROES.map(function (h, i) {
      return '<div class="col-6 col-md-3 reveal" data-delay="' + (i % 4) * 90 + '">' +
        '<button class="hud" data-hero="' + h.id + '" style="' + theme(h) + '" aria-label="Open ' + h.name + '">' +
        '<div class="face">' + art(h) + '<span class="nm">' + h.name.toUpperCase() + '</span></div></button></div>';
    }).join('');
    $('#teamGrid').html(html);
  }
  function buildCarousel() {
    var html = HEROES.map(function (h) {
      return '<article class="car-card" data-hero="' + h.id + '" style="' + theme(h) + '" tabindex="0">' +
        '<div class="pic">' + art(h) + '</div><h4>' + h.name + '</h4><small>READ MORE &rarr;</small></article>';
    }).join('');
    $('#carousel').html(html);
  }
  function buildSpotList() {
    var html = HEROES.map(function (h, i) {
      return '<button class="spot-item" role="tab" data-i="' + i + '" style="' + theme(h) + '">' +
        '<span class="th">' + art(h) + '</span><span class="n">' + h.name + '</span></button>';
    }).join('');
    $('#spotList').html(html);
  }

  /* ---------- spotlight ---------- */
  var cur = -1, autoTimer;
  function showSpot(i) {
    if (i === cur) return; cur = i;
    var h = HEROES[i];
    $('.spot-item').removeClass('active').attr('aria-selected', 'false').eq(i).addClass('active').attr('aria-selected', 'true');
    var bars = h.stats.map(function (v, k) {
      return '<div class="bar"><span>' + STAT_NAMES[k] + '</span><div class="t"><i data-w="' + v + '"></i></div><span>' + v + '</span></div>';
    }).join('');
    $('#spot').css(theme(h)).find('.spot-main').css(theme(h));
    $('#spotText').html('<div class="swap-text"><span class="role">' + h.role + '</span><h3>' + h.name.toUpperCase() + '</h3><p class="mt-3">' + h.bio + '</p>' + bars +
      '<button class="btn btn-vg btn-sm mt-3" data-hero="' + h.id + '">Read full file</button></div>');
    $('#spotArt').html('<div class="swap-in">' + art(h) + '</div>');
    $('#spotVert').text(h.name);
    setTimeout(function () { $('#spotText .t i').each(function () { this.style.width = $(this).data('w') + '%'; }); }, 80);
    // keep the active tab visible on mobile list
    var el = $('.spot-item.active')[0], list = document.getElementById('spotList');
    if (el && list.scrollWidth > list.clientWidth) { list.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' }); }
  }
  function autoplay() { clearInterval(autoTimer); autoTimer = setInterval(function () { showSpot((cur + 1) % HEROES.length); }, 7000); }

  /* ---------- hero modal ---------- */
  function findHero(id) { return HEROES.filter(function (h) { return h.id === id; })[0]; }
  function openHero(id) {
    var h = findHero(id); if (!h) return;
    var bars = h.stats.map(function (v, k) {
      return '<div class="bar"><span>' + STAT_NAMES[k] + '</span><div class="t"><i style="width:' + v + '%"></i></div><span>' + v + '</span></div>';
    }).join('');
    $('#heroModal .modal-content').css(theme(h));
    $('#mArt').html(art(h));
    $('#mBody').html('<span class="eyebrow" style="color:' + h.c1 + '">' + h.role + '</span><h3 style="font-size:3.4rem;margin:0">' + h.name.toUpperCase() + '</h3><p class="muted mb-2">Alias: ' + h.real + '</p><p>' + h.bio + '</p>' + bars);
    bootstrap.Modal.getOrCreateInstance('#heroModal').show();
  }

  /* ---------- carousel (native scroller + buttons + keys) ---------- */
  function carStep(dir) {
    var el = document.getElementById('carousel'), card = el.querySelector('.car-card');
    el.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: 'smooth' });
  }

  /* ---------- wallpapers ---------- */
  function buildWallpapers() {
    $('#swatches').html(HEROES.map(function (h, i) {
      return '<button class="sw" role="radio" aria-label="' + h.name + '" data-i="' + i + '" style="' + theme(h) + '"></button>';
    }).join(''));
  }
  function setWallpaper(i) {
    var h = HEROES[i];
    $('.sw').removeClass('active').attr('aria-checked', 'false').eq(i).addClass('active').attr('aria-checked', 'true');
    var bg = '<div class="wp-bg" style="background:radial-gradient(circle at 50% 75%,' + h.c1 + ',' + h.c2 + ' 55%,#05030f)"></div>';
    $('#wpDesk').html(bg + '<div class="wp-fig" style="width:42%">' + art(h) + '</div>');
    $('#wpPhone').children('.wp-bg,.wp-fig').remove();
    $('#wpPhone').prepend(bg + '<div class="wp-fig">' + art(h) + '</div>');
    $('#playerArt').css({ '--accent': h.c1 }).html(art(h));
    document.documentElement.style.setProperty('--accent', h.c1);
    document.documentElement.style.setProperty('--accent2', h.c2 === '#1a1a40' ? '#7a5cff' : h.c2);
  }
  function tickClock() { var d = new Date(); $('#clock').text(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2)); }

  /* ---------- demo player ---------- */
  var playing = false, pos = 0, total = 132, pTimer;
  function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
  function renderPlayer() {
    var p = pos / total * 100;
    $('#trackFill').css('width', p + '%'); $('#trackKnob').css('left', p + '%'); $('#tNow').text(fmt(pos));
  }
  function togglePlay(force) {
    playing = typeof force === 'boolean' ? force : !playing;
    $('#player').toggleClass('playing', playing);
    $('#playBtn2').text(playing ? 'Pause teaser' : 'Play teaser');
    clearInterval(pTimer);
    if (playing) pTimer = setInterval(function () { pos += .25; if (pos >= total) { pos = 0; togglePlay(false); } renderPlayer(); }, 250);
  }

  /* ---------- quiz ---------- */
  var QUIZ = [
    { q: 'Who builds the team’s exo-suits?', a: ['Oracle', 'Cinder', 'Wraith', 'Veil'], c: 1 },
    { q: 'Which hero is the last seedling of a lost grove?', a: ['Mossback', 'Aegis', 'Sprout', 'Tempest'], c: 2 },
    { q: 'Who commands the team in the field?', a: ['Aegis', 'Veil', 'Wraith', 'Cinder'], c: 0 },
    { q: 'Whose powers answer to thunder?', a: ['Oracle', 'Tempest', 'Mossback', 'Sprout'], c: 1 }
  ];
  var qi = 0, score = 0;
  function renderQuiz() {
    if (qi >= QUIZ.length) {
      var msg = score === QUIZ.length ? 'Legendary. You are a true Vanguard.' : score >= 2 ? 'Solid recruit. Keep studying the files.' : 'Rookie. Time to re-read the team page.';
      $('#quizBody').html('<div class="text-center py-3"><div class="stat-num grad" style="font-size:5rem">' + score + '/' + QUIZ.length + '</div><p class="muted">' + msg + '</p><button class="btn btn-vg" id="quizAgain">Try again</button></div>');
      return;
    }
    var q = QUIZ[qi];
    $('#quizBody').html('<div class="quiz-prog"><i style="width:' + (qi / QUIZ.length * 100) + '%"></i></div><p class="fw-semibold">' + (qi + 1) + '. ' + q.q + '</p>' +
      q.a.map(function (t, k) { return '<button class="quiz-opt" data-k="' + k + '">' + t + '</button>'; }).join(''));
  }

  /* ---------- starfield ---------- */
  function stars() {
    var cv = document.getElementById('stars'), cx = cv.getContext('2d'), W, H, S = [], mx = 0, sy = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      var n = W < 700 ? 90 : 190; S = [];
      for (var i = 0; i < n; i++) S.push({ x: Math.random() * W, y: Math.random() * H, z: Math.random() * .9 + .1, p: Math.random() * 6 });
    }
    var shoot = null;
    function frame(t) {
      cx.clearRect(0, 0, W, H);
      for (var i = 0; i < S.length; i++) {
        var s = S[i]; s.y += s.z * .12; if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        var a = .35 + .65 * Math.abs(Math.sin(t / 900 + s.p));
        cx.globalAlpha = a * s.z; cx.fillStyle = '#fff';
        cx.beginPath(); cx.arc(s.x + mx * s.z * 12, ((s.y - sy * s.z * .15) % H + H) % H, s.z * 1.5, 0, 6.283); cx.fill();
      }
      if (!shoot && Math.random() < .004) shoot = { x: Math.random() * W, y: Math.random() * H * .4, l: 0 };
      if (shoot) {
        cx.globalAlpha = 1; var g = cx.createLinearGradient(shoot.x, shoot.y, shoot.x - 90, shoot.y - 40);
        g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(shoot.x, shoot.y); cx.lineTo(shoot.x - 90, shoot.y - 40); cx.stroke();
        shoot.x += 14; shoot.y += 6; shoot.l++; if (shoot.l > 60) shoot = null;
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); $(window).on('resize', size);
    $(document).on('mousemove', function (e) { mx = e.clientX / W - .5; });
    $(window).on('scroll', function () { sy = window.scrollY; });
    requestAnimationFrame(frame);
  }

  /* ---------- typed text ---------- */
  function typed() {
    var words = ['Eight heroes. One line.', 'Protect. Unite. Endure.', 'Assemble the Vanguard.'], w = 0, c = 0, del = false, $t = $('#typed');
    (function tick() {
      var full = words[w];
      c += del ? -1 : 1; $t.text(full.slice(0, c));
      var d = del ? 35 : 75;
      if (!del && c === full.length) { del = true; d = 1600; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 350; }
      setTimeout(tick, d);
    })();
  }

  /* ---------- counters + reveal ---------- */
  function observers() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var $el = $(e.target); setTimeout(function () { $el.addClass('in'); }, +$el.data('delay') || 0); io.unobserve(e.target);
      });
    }, { threshold: .12 });
    $('.reveal').each(function () { io.observe(this); });

    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        var $n = $(e.target), end = +$n.data('count'), suf = $n.data('suffix') || '';
        $({ v: 0 }).animate({ v: end }, { duration: 1800, easing: 'swing', step: function (v) { $n.text(Math.floor(v) + suf); }, complete: function () { $n.text(end + suf); } });
      });
    }, { threshold: .5 });
    $('[data-count]').each(function () { co.observe(this); });
  }

  /* ---------- init ---------- */
  $(function () {
    buildHeroStage(); buildTeam(); buildCarousel(); buildSpotList(); buildWallpapers();
    showSpot(0); autoplay(); setWallpaper(0); tickClock(); setInterval(tickClock, 15000);
    renderPlayer(); renderQuiz(); stars(); typed(); observers();

    // spotlight
    $('#spotList').on('click', '.spot-item', function () { showSpot(+$(this).data('i')); autoplay(); });
    $('#spot').on('mouseenter', function () { clearInterval(autoTimer); }).on('mouseleave', autoplay);
    // open hero file
    $(document).on('click', '[data-hero]', function (e) { e.preventDefault(); openHero($(this).data('hero')); });
    $(document).on('keydown', '.car-card', function (e) { if (e.key === 'Enter') openHero($(this).data('hero')); });
    // carousel
    $('#carPrev').on('click', function () { carStep(-1); });
    $('#carNext').on('click', function () { carStep(1); });
    $('#carousel').on('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); carStep(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); carStep(-1); } });
    // wallpapers
    $('#swatches').on('click', '.sw', function () { setWallpaper(+$(this).data('i')); });
    // player
    $('#playBig, #playBtn2').on('click', function () { togglePlay(); });
    $('#player').on('click', function (e) { if (playing && !$(e.target).closest('.player-bar').length) togglePlay(false); });
    $('#track').on('click', function (e) { var r = this.getBoundingClientRect(); pos = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * total; renderPlayer(); });
    // quiz
    $('#quizModal').on('show.bs.modal', function () { qi = 0; score = 0; renderQuiz(); });
    $('#quizBody').on('click', '.quiz-opt', function () {
      var k = +$(this).data('k'), ok = k === QUIZ[qi].c;
      $('.quiz-opt').prop('disabled', true).eq(QUIZ[qi].c).addClass('ok');
      if (!ok) $(this).addClass('bad'); else score++;
      setTimeout(function () { qi++; renderQuiz(); }, 900);
    }).on('click', '#quizAgain', function () { qi = 0; score = 0; renderQuiz(); });

    // tilt on cards (desktop pointers)
    if (window.matchMedia('(hover:hover)').matches) {
      $(document).on('mousemove', '.hud, .car-card, .brief-card', function (e) {
        var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        this.style.transform = 'perspective(700px) rotateY(' + x * 10 + 'deg) rotateX(' + -y * 10 + 'deg) translateY(-8px)';
      }).on('mouseleave', '.hud, .car-card, .brief-card', function () { this.style.transform = ''; });
      $(document).on('mousemove', function (e) { $('#cursorGlow').css({ left: e.clientX, top: e.clientY, opacity: 1 }); });
    }

    // scroll: navbar state, progress, back-to-top, hero parallax
    $(window).on('scroll', function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      $('#mainNav').toggleClass('scrolled', y > 40);
      $('#scrollBar').css('width', (max > 0 ? y / max * 100 : 0) + '%');
      $('#toTop').toggleClass('show', y > 600);
      if (window.innerWidth > 991) $('#heroStage').css('transform', 'translateY(' + Math.min(y * .12, 80) + 'px)');
    }).trigger('scroll');
    $('#toTop').on('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    // close mobile menu after choosing a link
    $('#navMenu .nav-link').on('click', function () { var c = bootstrap.Collapse.getInstance('#navMenu'); if (c) c.hide(); });

    $(window).on('load', function () { setTimeout(function () { $('#preloader').addClass('done'); }, 350); });
    setTimeout(function () { $('#preloader').addClass('done'); }, 2500);
  });
})(jQuery);
