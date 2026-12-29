/* Horizon — client behaviour: theme, language, table of contents, search. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ------------------------------------------------------------- theme */
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.dataset.theme;
      if (!current) {
        current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      var next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('horizon-theme', next); } catch (e) {}
    });
  }

  /* ---------------------------------------------------------- language */
  var langSwitch = document.getElementById('lang-switch');
  if (langSwitch) {
    langSwitch.addEventListener('change', function () {
      if (langSwitch.value) window.location.href = langSwitch.value;
    });
  }

  /* ---------------------------------------------------- table of contents */
  var sidebar = document.getElementById('sidebar');
  var tocOpen = document.getElementById('toc-open');
  var tocClose = document.getElementById('toc-close');
  var scrim = document.getElementById('scrim');

  function openSheet() {
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    if (scrim) scrim.hidden = false;
  }

  function closeSheet() {
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    if (scrim) scrim.hidden = true;
  }

  if (tocOpen) tocOpen.addEventListener('click', openSheet);
  if (tocClose) tocClose.addEventListener('click', closeSheet);
  if (scrim) scrim.addEventListener('click', closeSheet);

  if (sidebar) {
    sidebar.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link && window.matchMedia('(max-width: 1080px)').matches) closeSheet();
    });
  }

  // Highlight the entry whose target is currently nearest the top of the viewport.
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc__item a, .toc__section a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byTarget = new Map();
    tocLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      if (id) byTarget.set(id, link);
    });

    var visible = new Set();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });

        var active = null;
        for (var i = 0; i < tocLinks.length; i++) {
          var id = tocLinks[i].getAttribute('href').slice(1);
          if (visible.has(id)) { active = tocLinks[i]; break; }
        }
        if (!active) return;

        tocLinks.forEach(function (link) { link.classList.remove('is-active'); });
        active.classList.add('is-active');

        var list = active.closest('.toc__list');
        if (list && active.offsetParent) {
          var top = active.offsetTop - list.offsetTop;
          if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 40) {
            list.scrollTo({ top: Math.max(0, top - list.clientHeight / 2), behavior: 'smooth' });
          }
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    );

    byTarget.forEach(function (link, id) {
      var target = document.getElementById(id);
      if (target) observer.observe(target);
    });
  }

  /* ------------------------------------------------------------- search */
  var searchBox = document.getElementById('search');
  var searchOpen = document.getElementById('search-open');
  var searchClose = document.getElementById('search-close');
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');

  var indexPromise = null;
  var activeIndex = -1;
  var currentHits = [];

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch('/search-index.json')
        .then(function (response) { return response.ok ? response.json() : []; })
        .catch(function () { return []; });
    }
    return indexPromise;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function highlight(text, terms) {
    var safe = escapeHtml(text);
    terms.forEach(function (term) {
      if (!term) return;
      var pattern = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      safe = safe.replace(pattern, '<mark>$1</mark>');
    });
    return safe;
  }

  function renderHits(hits, terms, query) {
    if (!searchResults) return;
    var ui = searchBox.dataset;
    activeIndex = -1;
    currentHits = hits;

    if (!query) {
      searchResults.innerHTML = '<p class="search__meta">' + escapeHtml(ui.hint || '') + '</p>';
      return;
    }
    if (!hits.length) {
      searchResults.innerHTML = '<p class="search__meta">' + escapeHtml(ui.empty || '') + '</p>';
      return;
    }

    var html = '<p class="search__meta">' + hits.length + ' ' + escapeHtml(ui.results || '') + '</p>';
    hits.forEach(function (hit, i) {
      html +=
        '<a class="search__hit" data-i="' + i + '" href="' + escapeHtml(hit.u + '#' + hit.a) + '">' +
        '<span class="search__hit-top"><span class="search__hit-date">' + escapeHtml(hit.d) + '</span>' +
        (hit.s != null ? '<span class="score score--' + tier(hit.s) + '"><span class="score__value">' + hit.s + '</span></span>' : '') +
        '</span>' +
        '<span class="search__hit-title">' + highlight(hit.t || '', terms) + '</span>' +
        '<span class="search__hit-excerpt">' + highlight(hit.x || '', terms) + '</span>' +
        '</a>';
    });
    searchResults.innerHTML = html;
  }

  function tier(score) {
    if (score >= 9) return 'high';
    if (score >= 7) return 'good';
    if (score >= 5) return 'mid';
    return 'low';
  }

  function runSearch(query) {
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { renderHits([], [], ''); return; }

    loadIndex().then(function (entries) {
      var lang = root.getAttribute('lang');
      var hits = [];
      entries.forEach(function (entry) {
        if (entry.l && lang && entry.l !== lang) return;
        var title = (entry.t || '').toLowerCase();
        var body = (entry.x || '').toLowerCase();
        var matches = terms.every(function (term) {
          return title.indexOf(term) !== -1 || body.indexOf(term) !== -1;
        });
        if (!matches) return;
        var rank = terms.reduce(function (sum, term) {
          return sum + (title.indexOf(term) !== -1 ? 2 : 0) + (body.indexOf(term) !== -1 ? 1 : 0);
        }, 0);
        hits.push({ entry: entry, rank: rank });
      });

      hits.sort(function (a, b) {
        if (b.rank !== a.rank) return b.rank - a.rank;
        return a.entry.d < b.entry.d ? 1 : -1;
      });

      renderHits(hits.slice(0, 40).map(function (hit) { return hit.entry; }), terms, query);
    });
  }

  function openSearch() {
    if (!searchBox) return;
    searchBox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (searchInput) {
      searchInput.value = '';
      renderHits([], [], '');
      searchInput.focus();
    }
  }

  function closeSearch() {
    if (!searchBox) return;
    searchBox.hidden = true;
    document.body.style.overflow = '';
  }

  function moveActive(delta) {
    var nodes = searchResults ? searchResults.querySelectorAll('.search__hit') : [];
    if (!nodes.length) return;
    if (activeIndex >= 0) nodes[activeIndex].classList.remove('is-active');
    activeIndex = (activeIndex + delta + nodes.length) % nodes.length;
    nodes[activeIndex].classList.add('is-active');
    nodes[activeIndex].scrollIntoView({ block: 'nearest' });
  }

  if (searchOpen) searchOpen.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchBox) {
    searchBox.addEventListener('click', function (event) {
      if (event.target === searchBox) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { runSearch(searchInput.value.trim()); });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') { event.preventDefault(); moveActive(1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); moveActive(-1); }
      else if (event.key === 'Enter' && activeIndex >= 0 && currentHits[activeIndex]) {
        event.preventDefault();
        window.location.href = currentHits[activeIndex].u + '#' + currentHits[activeIndex].a;
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (searchBox && !searchBox.hidden) closeSearch();
      else closeSheet();
      return;
    }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName || '');
    if (typing) return;
    if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault();
      openSearch();
    }
  });
})();
