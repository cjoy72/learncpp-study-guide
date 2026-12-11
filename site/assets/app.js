/* LearnCPP Study Guide — progress, plan, search, navigation. Progress lives in localStorage. */
(function () {
  'use strict';
  var C = window.COURSE;
  var ROOT = document.body.dataset.root || '';
  var KEY = 'lcpp-progress';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // ------------------------------------------------------------ state
  function load() {
    var s;
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
    s.lessons = s.lessons || {};
    if (!s.seeded) {
      (C.baseline || []).forEach(function (id) {
        if (!s.lessons[id]) s.lessons[id] = { read: true, code: true, ex: true };
      });
      s.seeded = true;
    }
    if (!s.planStart) s.planStart = isoDate(new Date());
    return s;
  }
  var state = load();
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  save();

  function isDone(id) { return !!(state.lessons[id] && state.lessons[id].read); }
  function setField(id, field, val) {
    var l = state.lessons[id] || (state.lessons[id] = {});
    l[field] = val;
    if (field === 'read' && val) l.at = Date.now();
    save();
    render();
  }
  function doneCount(ids) { return ids.filter(isDone).length; }
  function url(id) { return ROOT + id + '.html'; }
  function pct(a, b) { return b ? Math.round((a / b) * 1000) / 10 : 0; }
  function fmtPct(a, b) { var p = pct(a, b); return (p % 1 ? p.toFixed(1) : p) + '%'; }

  // ------------------------------------------------------------ dates & plan
  function isoDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function todayIndex() { // 0-based plan day for today (may be <0 or >= days)
    var start = parseDate(state.planStart), now = new Date();
    now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((now - start) / 86400000);
  }
  function dayLessons(day) { return C.order.slice(day.from - 1, day.to); }
  function dayOf(id) {
    var n = C.lessons[id].n;
    for (var i = 0; i < C.plan.length; i++) if (n >= C.plan[i].from && n <= C.plan[i].to) return C.plan[i];
    return null;
  }
  function planStatus() {
    var idx = todayIndex(), days = C.plan.length;
    if (!days) return null;
    var done = doneCount(C.order);
    var dueBy = idx <= 0 ? 0 : C.plan[Math.min(idx, days) - 1].to; // lessons that should be done before today
    return { idx: idx, done: done, dueBy: dueBy, diff: done - dueBy };
  }

  // ------------------------------------------------------------ render
  function render() {
    var total = C.total, done = doneCount(C.order);
    $$('[data-overall-count]').forEach(function (el) { el.textContent = done; });
    $$('[data-overall-pct]').forEach(function (el) { el.textContent = fmtPct(done, total); });
    $$('[data-overall-bar]').forEach(function (el) { el.style.width = pct(done, total) + '%'; el.classList.toggle('full', done === total); });
    $$('[data-ring]').forEach(function (el) { el.style.strokeDashoffset = 326.7 * (1 - done / total); });

    C.chapters.forEach(function (ch) {
      var d = doneCount(ch.lessons), n = ch.lessons.length, full = d === n;
      $$('[data-chapter-bar="' + ch.dir + '"]').forEach(function (el) { el.style.width = pct(d, n) + '%'; el.classList.toggle('full', full); });
      $$('[data-chapter-count="' + ch.dir + '"]').forEach(function (el) { el.textContent = d + ' / ' + n; });
      $$('[data-chapter-pct="' + ch.dir + '"]').forEach(function (el) { el.textContent = d ? (full ? '✓' : d + '/' + n) : ''; el.classList.toggle('full', full); });
      $$('[data-chapter-card="' + ch.dir + '"]').forEach(function (el) { el.classList.toggle('full', full); });
      $$('[data-chapter-continue="' + ch.dir + '"]').forEach(function (el) {
        var next = ch.lessons.filter(function (id) { return !isDone(id); })[0];
        if (full) { el.textContent = 'Chapter complete ✓ — review'; el.href = url(ch.lessons[0]); }
        else if (d) { el.textContent = 'Continue: ' + C.lessons[next].t; el.href = url(next); }
      });
    });

    $$('[data-lesson]').forEach(function (el) {
      if (el.tagName === 'BODY' || el.tagName === 'ARTICLE') return;
      var target = el.tagName === 'A' ? el.parentNode : el;
      target.classList.toggle('is-done', isDone(el.dataset.lesson));
    });

    renderContinue();
    renderLesson();
    renderToday();
    renderPlan();
  }

  function nextUp() {
    var last = state.last && C.lessons[state.last] ? state.last : null;
    if (last && !isDone(last)) return last;
    var start = last ? C.order.indexOf(last) : 0;
    for (var i = 0; i < C.order.length; i++) {
      var id = C.order[(start + i) % C.order.length];
      if (!isDone(id)) return id;
    }
    return null;
  }
  function renderContinue() {
    var el = $('[data-continue]');
    if (!el) return;
    var id = nextUp();
    if (!id) { el.textContent = 'Course complete 🎉'; el.href = ROOT + 'plan.html'; return; }
    if (doneCount(C.order) || state.last) { el.textContent = 'Continue: ' + C.lessons[id].num + ' ' + C.lessons[id].name; }
    el.href = url(id);
  }

  function renderLesson() {
    var id = document.body.dataset.lesson;
    if (!id) return;
    var l = state.lessons[id] || {};
    $$('[data-status-card] input').forEach(function (inp) { inp.checked = !!l[inp.dataset.field]; });
    var card = $('[data-status-card]');
    if (card) card.classList.toggle('done', !!l.read);
    var btn = $('[data-done-btn]');
    if (btn) {
      btn.classList.toggle('is-done', !!l.read);
      btn.textContent = l.read ? 'Done ✓' : 'Mark as done';
    }
    var day = dayOf(id), dayEl = $('[data-plan-day]');
    if (day && dayEl) {
      var idx = todayIndex() + 1;
      dayEl.textContent = '📅 Plan day ' + day.day + (idx === day.day ? ' (today)' : '');
    }
  }

  function renderToday() {
    var box = $('[data-today]');
    if (!box || !C.plan.length) return;
    var st = planStatus(), idx = st.idx, html;
    if (idx < 0) {
      html = '<h2>Your plan starts ' + parseDate(state.planStart).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }) + '</h2><p class="today-sub"><a href="' + ROOT + 'plan.html">Change the start date</a></p>';
    } else if (idx >= C.plan.length) {
      var left = C.total - st.done;
      html = '<h2>' + (left ? 'Plan period is over: ' + left + ' lessons left' : 'All done! 🎉') + '</h2><p class="today-sub"><a href="' + ROOT + 'plan.html">Pick a new start date</a> to make a fresh schedule.</p>';
    } else {
      var day = C.plan[idx], ids = dayLessons(day), d = doneCount(ids);
      var status = st.diff >= 0 ? (st.diff > 0 ? st.diff + ' lessons ahead of plan' : 'on track') : (-st.diff) + ' lessons behind plan';
      html = '<h2>Today · Day ' + day.day + ' of ' + C.plan.length + ': ' + esc(day.label) + '</h2>' +
        '<p class="today-sub">' + d + ' of ' + ids.length + ' done today · ' + status + '</p>' +
        '<ul class="today-list">' + ids.map(function (id) {
          return '<li><a href="' + url(id) + '" class="' + (isDone(id) ? 'is-done' : '') + '">' + esc(C.lessons[id].num || C.lessons[id].t) + '</a></li>';
        }).join('') + '</ul>' +
        '<div class="bar"><span style="width:' + pct(d, ids.length) + '%" class="' + (d === ids.length ? 'full' : '') + '"></span></div>';
    }
    box.innerHTML = html;
    box.hidden = false;
  }

  function renderPlan() {
    var list = $('[data-plan-days]');
    if (!list) return;
    var input = $('[data-plan-start]');
    if (input && document.activeElement !== input) input.value = state.planStart;
    var st = planStatus(), idx = st.idx;
    var stEl = $('[data-plan-status]');
    if (stEl) {
      stEl.className = 'plan-status';
      if (idx < 0) stEl.textContent = 'Starts in ' + (-idx) + ' day' + (idx === -1 ? '' : 's');
      else if (st.diff < 0) { stEl.textContent = (-st.diff) + ' lessons behind'; stEl.classList.add('behind'); }
      else if (st.diff > 0) { stEl.textContent = st.diff + ' lessons ahead'; stEl.classList.add('ahead'); }
      else stEl.textContent = st.done === C.total ? 'Finished 🎉' : 'On track';
    }
    var start = parseDate(state.planStart);
    list.innerHTML = C.plan.map(function (day, i) {
      var ids = dayLessons(day), d = doneCount(ids), date = new Date(start.getTime());
      date.setDate(date.getDate() + i);
      var first = ids.filter(function (id) { return !isDone(id); })[0] || ids[0];
      var cls = 'plan-day-card' + (i === idx ? ' today' : '') + (d === ids.length ? ' complete' : '');
      return '<li class="' + cls + '">' +
        '<div class="plan-day-num">' + date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + '<strong>Day ' + day.day + '</strong></div>' +
        '<div><div class="plan-day-label"><a href="' + url(first) + '">' + esc(day.label) + '</a></div>' +
        '<div class="plan-day-sub">Lessons ' + day.from + '–' + day.to + ' · ' + ids.length + ' lessons' + (i === idx ? ' · today' : '') + '</div></div>' +
        '<div><div class="bar"><span style="width:' + pct(d, ids.length) + '%" class="' + (d === ids.length ? 'full' : '') + '"></span></div><div class="plan-day-count">' + d + ' / ' + ids.length + '</div></div>' +
        '</li>';
    }).join('');
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ------------------------------------------------------------ events
  var lessonId = document.body.dataset.lesson;
  if (lessonId) {
    state.last = lessonId;
    save();
    $$('[data-status-card] input').forEach(function (inp) {
      inp.addEventListener('change', function () { setField(lessonId, inp.dataset.field, inp.checked); });
    });
    var btn = $('[data-done-btn]');
    if (btn) btn.addEventListener('click', function () {
      var now = !isDone(lessonId);
      setField(lessonId, 'read', now);
      var next = $('[data-key-next]');
      if (now && next) next.focus();
    });
  }

  var startInput = $('[data-plan-start]');
  if (startInput) startInput.addEventListener('change', function () {
    if (startInput.value) { state.planStart = startInput.value; save(); render(); }
  });

  // export / import / reset
  var exp = $('[data-export]');
  if (exp) exp.addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'learncpp-progress-' + isoDate(new Date()) + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  var imp = $('[data-import]');
  if (imp) imp.addEventListener('change', function () {
    var f = imp.files[0];
    if (!f) return;
    f.text().then(function (txt) {
      var s = JSON.parse(txt);
      if (!s || typeof s.lessons !== 'object') throw new Error('bad file');
      state = s; state.seeded = true; save(); render();
      flash(exp, 'Imported ✓');
    }).catch(function () { flash(exp, 'Import failed: not a progress file'); });
    imp.value = '';
  });
  var reset = $('[data-reset]');
  if (reset) reset.addEventListener('click', function () {
    if (reset.dataset.armed) {
      state = { lessons: {}, seeded: true, planStart: isoDate(new Date()) };
      save(); render();
      reset.textContent = 'Reset all'; delete reset.dataset.armed;
    } else {
      reset.dataset.armed = '1'; reset.textContent = 'Click again to erase all progress';
      setTimeout(function () { if (reset.dataset.armed) { reset.textContent = 'Reset all'; delete reset.dataset.armed; } }, 4000);
    }
  });
  function flash(el, msg) {
    if (!el) return;
    var old = el.textContent; el.textContent = msg;
    setTimeout(function () { el.textContent = old; }, 2500);
  }

  // copy buttons
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy');
    if (!b) return;
    var code = b.closest('.code').querySelector('code').innerText;
    navigator.clipboard.writeText(code).then(function () {
      b.textContent = 'Copied ✓';
      setTimeout(function () { b.textContent = 'Copy'; }, 1500);
    });
  });

  // theme
  $('.theme').addEventListener('click', function () {
    var cur = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('lcpp-theme', next);
  });

  // sidebar
  $$('.nav-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.closest('.nav-ch'), ul = $('.nav-lessons', li);
      if (!ul.children.length) {
        var ch = C.chapters.filter(function (c) { return c.dir === li.dataset.chapter; })[0];
        ul.innerHTML = ch.lessons.map(function (id) {
          var l = C.lessons[id];
          return '<li class="' + (isDone(id) ? 'is-done' : '') + '"><a href="' + url(id) + '" data-lesson="' + id + '"><span class="tick" aria-hidden="true"></span><span class="ln">' + esc(l.num) + '</span> ' + esc(l.name) + '</a></li>';
        }).join('');
      }
      li.classList.toggle('open');
      b.setAttribute('aria-expanded', li.classList.contains('open'));
    });
  });
  var cur = $('.sidebar [aria-current]');
  if (cur) cur.scrollIntoView({ block: 'center' });
  var menu = $('.menu'), scrim = $('.scrim');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    menu.setAttribute('aria-expanded', open);
    scrim.hidden = !open;
  }
  menu.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  scrim.addEventListener('click', function () { setNav(false); });

  // keyboard: ← → for previous/next, / for search
  var search = $('#search'), results = $('#search-results');
  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); search.focus(); return; }
    if (typing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft') { var p = $('[data-key-prev]'); if (p) location.href = p.href; }
    if (e.key === 'ArrowRight') { var n = $('[data-key-next]'); if (n) location.href = n.href; }
    if (e.key === 'Escape') setNav(false);
  });

  // ------------------------------------------------------------ search
  var index = null, loading = null, sel = -1, timer = null;
  function loadIndex() {
    if (index || loading) return loading;
    loading = fetch(ROOT + 'assets/search.json').then(function (r) { return r.json(); }).then(function (data) {
      index = data.map(function (d) { d.tl = d.t.toLowerCase(); d.xl = d.x.toLowerCase(); return d; });
      return index;
    });
    return loading;
  }
  function doSearch(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { results.hidden = true; return; }
    var hits = [];
    index.forEach(function (d) {
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], inTitle = d.tl.indexOf(t) !== -1, pos = d.xl.indexOf(t);
        if (!inTitle && pos === -1) return;
        if (inTitle) score += 10;
        if (pos !== -1) score += Math.min(5, d.xl.split(t).length - 1);
      }
      hits.push({ d: d, s: score });
    });
    hits.sort(function (a, b) { return b.s - a.s || C.lessons[a.d.id].n - C.lessons[b.d.id].n; });
    hits = hits.slice(0, 30);
    sel = -1;
    if (!hits.length) { results.innerHTML = '<div class="sr-empty">No lessons match “' + esc(q) + '”.</div>'; results.hidden = false; return; }
    var re = new RegExp('(' + terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    results.innerHTML = hits.map(function (h) {
      var d = h.d, pos = -1;
      for (var i = 0; i < terms.length && pos === -1; i++) pos = d.xl.indexOf(terms[i]);
      var snip = '';
      if (pos !== -1) {
        var s = Math.max(0, pos - 60);
        snip = (s ? '…' : '') + d.x.slice(s, pos + 110) + '…';
      }
      return '<a role="option" href="' + url(d.id) + '"><div class="sr-title">' + esc(d.t).replace(re, '<mark>$1</mark>') +
        (C.exam.indexOf(d.id) !== -1 ? ' <span class="pill exam-pill">exam</span>' : '') + '</div><div class="sr-ch">' + esc(d.c) + '</div>' +
        (snip ? '<div class="sr-snip">' + esc(snip).replace(re, '<mark>$1</mark>') + '</div>' : '') + '</a>';
    }).join('');
    results.hidden = false;
  }
  search.addEventListener('focus', loadIndex);
  search.addEventListener('input', function () {
    clearTimeout(timer);
    var q = search.value.trim();
    timer = setTimeout(function () {
      if (!q) { results.hidden = true; return; }
      loadIndex().then(function () { if (search.value.trim() === q) doSearch(q); });
    }, 120);
  });
  search.addEventListener('keydown', function (e) {
    var items = $$('a', results);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return;
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(function (a, i) { a.setAttribute('aria-selected', i === sel); });
      items[sel].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      var target = items[sel] || items[0];
      if (target) location.href = target.href;
    } else if (e.key === 'Escape') {
      results.hidden = true; search.blur();
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-wrap')) results.hidden = true;
  });

  render();
})();
