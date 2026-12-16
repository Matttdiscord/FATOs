(function () {
  'use strict';

  var DATA = window.FATOS_DATA || { mods: {}, team: [], links: {}, syncedAt: '' };
  var I18N = window.FATOS_I18N || { en: {}, es: {} };
  var SUPPORTED = ['en', 'es'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'fatos-lang';
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduceMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  var body = document.body;
  var root = body.dataset.root || './';
  var page = body.dataset.page || '';
  var currentLang = DEFAULT_LANG;
  var renderedOnce = false;

  var mods = Object.keys(DATA.mods)
    .map(function (key) { return DATA.mods[key]; })
    .sort(function (a, b) { return a.order - b.order; });

  var ICONS = {
    'arrow-right': '<path d="M4 12h15M13 6l6 6-6 6"/>',
    'arrow-left': '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    'arrow-down': '<path d="M12 4v15M6 13l6 6 6-6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'check': '<path d="m5 12.5 4.5 4.5L19 7"/>',
    'download': '<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/>',
    'external': '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    'globe': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.5 3.7 5.6 3.7 9s-1.3 6.5-3.7 9c-2.4-2.5-3.7-5.6-3.7-9S9.6 5.5 12 3z"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'close': '<path d="M6 6l12 12M18 6 6 18"/>',
    'sparkles': '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.8 2.1 2.2.9-2.2.9-.8 2.1-.8-2.1-2.2-.9 2.2-.9z"/>',
    'star': '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8z"/>',
    'layers': '<path d="M12 3 3 7.5 12 12l9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    'gauge': '<path d="M4.5 17.5a8.5 8.5 0 1 1 15 0"/><path d="m12 14 4-4.5"/><circle cx="12" cy="14" r="1.6"/>',
    'image': '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5-9 9"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    'cube': '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    'sliders': '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="7.5" cy="18" r="2" fill="currentColor"/>',
    'cpu': '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    'refresh': '<path d="M20 12a8 8 0 0 1-14.2 5"/><path d="M4 12A8 8 0 0 1 18.2 7"/><path d="M18.5 3.5V7H15"/><path d="M5.5 20.5V17H9"/>',
    'activity': '<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
    'zap': '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z"/>',
    'smile': '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.4"/>',
    'leaf': '<path d="M5 19c0-9.5 5.5-14.5 14.5-14.5C19.5 14 14.5 19.5 5 19z"/><path d="M5 19c3-6 7-9 10.5-10.5"/>',
    'eye': '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'code': '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    'keyboard': '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9"/>',
    'monitor': '<rect x="3" y="4" width="18" height="12.5" rx="2.5"/><path d="M8 20.5h8M12 16.5v4"/>',
    'shield': '<path d="M12 3 5 6v5.2c0 4.4 2.9 7.6 7 9.8 4.1-2.2 7-5.4 7-9.8V6z"/><path d="m9 12 2.2 2.2L15 10.2"/>',
    'scale': '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7 2 14a3.2 3.2 0 0 0 6 0z"/><path d="M19 7l-3 7a3.2 3.2 0 0 0 6 0z"/>',
    'file': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/>',
    'lock': '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path d="M12 15v2"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    'calendar': '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    'tag': '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.1 6.1a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8.2" cy="8.2" r="1.4"/>',
    'user': '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    'users': '<circle cx="9" cy="8" r="3.5"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.8M18 14.6a5.5 5.5 0 0 1 3.2 5.4"/>',
    'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>',
    'heart': '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    'package': '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9M8 5.25l8 4.5"/>',
    'play': '<path d="M8 5.5v13l11-6.5z"/>',
    'github': '<path fill="currentColor" stroke="none" d="M12 2.2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2.2z"/>',
    'discord': '<path fill="currentColor" stroke="none" d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>'
  };

  function icon(name, extraClass) {
    var inner = ICONS[name] || '';
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function lookup(dict, key) {
    return String(key).split('.').reduce(function (acc, part) {
      return acc == null ? undefined : acc[part];
    }, dict);
  }

  function t(key, vars) {
    var value = lookup(I18N[currentLang], key);
    if (value === undefined) value = lookup(I18N[DEFAULT_LANG], key);
    if (value === undefined) return key;
    if (typeof value === 'string' && vars) {
      Object.keys(vars).forEach(function (k) {
        value = value.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return value;
  }

  function pick(obj) {
    if (!obj) return '';
    return obj[currentLang] !== undefined ? obj[currentLang] : obj[DEFAULT_LANG];
  }

  function formatNumber(n) {
    try {
      return new Intl.NumberFormat(currentLang === 'es' ? 'es-ES' : 'en-US').format(n);
    } catch (e) {
      return String(n);
    }
  }

  function formatDate(iso, options) {
    var opts = options || { day: 'numeric', month: 'short', year: 'numeric' };
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    try {
      return new Intl.DateTimeFormat(currentLang === 'es' ? 'es-ES' : 'en-US', opts).format(d);
    } catch (e) {
      return iso;
    }
  }

  function longDate(iso) {
    return formatDate(iso, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function modPath(mod, suffix) {
    return root + 'mods/' + mod.id + '.html' + (suffix || '');
  }

  function mcRange(mod) {
    if (mod.versionGroups && mod.versionGroups.length) {
      var seen = [];
      mod.versionGroups.forEach(function (group) {
        group.versions.forEach(function (v) { if (seen.indexOf(v) === -1) seen.push(v); });
      });
      var first = seen[0];
      var last = seen[seen.length - 1];
      return first === last ? first : first + ' – ' + last;
    }
    var versions = mod.gameVersions || [];
    return versions.length > 1 ? versions[0] + ' – ' + versions[versions.length - 1] : (versions[0] || '—');
  }

  function versionGroupRange(group) {
    var v = group.versions;
    return v.length > 1 ? v[0] + ' – ' + v[v.length - 1] : v[0];
  }

  function statusInfo(mod) {
    var available = mod.status === 'available';
    return {
      available: available,
      label: t(available ? 'mod.statusAvailable' : 'mod.statusUnavailable'),
      note: mod.statusNote ? pick(mod.statusNote) : ''
    };
  }

  function readInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromUrl = params.get('lang');
      if (fromUrl && SUPPORTED.indexOf(fromUrl.toLowerCase()) !== -1) return fromUrl.toLowerCase();
    } catch (e) { }
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    } catch (e) { }
    return DEFAULT_LANG;
  }

  function persistLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
  }

  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { }
  }

  function translateStatic() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-html'));
      if (typeof val === 'string') el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-title'));
      if (typeof val === 'string') el.setAttribute('title', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-content'));
      if (typeof val === 'string') el.setAttribute('content', val);
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-label'));
      if (typeof val === 'string') el.setAttribute('data-label', val);
    });
  }

  function updateLangButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
    var localeMeta = document.querySelector('meta[property="og:locale"]');
    if (localeMeta) localeMeta.setAttribute('content', currentLang === 'es' ? 'es_ES' : 'en_US');
  }

  function setLanguage(lang, options) {
    var opts = options || {};
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    translateStatic();
    updateLangButtons();

    if (opts.persist !== false) persistLang(lang);
    if (opts.updateUrl !== false) syncUrl(lang);

    renderDynamic(renderedOnce);
    renderedOnce = true;

    document.dispatchEvent(new CustomEvent('fatos:langchange', { detail: { lang: lang } }));
  }

  function statusPill(info, extraClass) {
    return '<span class="status-pill ' + (info.available ? 'status-pill--available' : 'status-pill--unavailable') + (extraClass ? ' ' + extraClass : '') + '">' +
      '<span class="status-dot" aria-hidden="true"></span>' + escapeHtml(info.label) + '</span>';
  }

  function renderProjectCard(mod, variant) {
    var loc = mod.i18n[currentLang] || mod.i18n[DEFAULT_LANG];
    var info = statusInfo(mod);
    var downloads = mod.downloads != null ? formatNumber(mod.downloads) : '—';
    var updated = formatDate(mod.updated);
    var isRow = variant === 'row';

    return '' +
      '<article class="project-card project-card--' + mod.theme + (isRow ? ' project-card--row' : '') + (info.available ? '' : ' is-pending') + ' reveal" data-reveal>' +
        '<div class="project-card__visual">' +
          '<span class="chip chip--ink project-card__tag">' + escapeHtml(loc.tags[0]) + '</span>' +
          statusPill(info, 'project-card__status') +
          '<div class="project-card__icon-wrap">' +
            '<img src="' + root + mod.icon + '" alt="" width="160" height="160" loading="lazy" decoding="async">' +
          '</div>' +
          '<span class="project-card__ghost" aria-hidden="true">' + escapeHtml(mod.name) + '</span>' +
        '</div>' +
        '<div class="project-card__body">' +
          '<div class="project-card__head">' +
            '<h3 class="project-card__name">' + escapeHtml(mod.name) + '</h3>' +
            '<span class="project-card__version">v' + escapeHtml(mod.latestVersion) + '</span>' +
          '</div>' +
          '<p class="project-card__desc">' + escapeHtml(loc.cardDescription) + '</p>' +
          (info.note ? '<p class="project-card__note">' + icon('info') + '<span>' + escapeHtml(info.note) + '</span></p>' : '') +
          '<dl class="project-stats">' +
            '<div><dt>' + escapeHtml(t('mod.downloads')) + '</dt><dd>' + escapeHtml(downloads) + '</dd></div>' +
            '<div><dt>' + escapeHtml(t('mod.mcVersionsShort')) + '</dt><dd>' + escapeHtml(mcRange(mod)) + '</dd></div>' +
            '<div><dt>' + escapeHtml(t('mod.loaders')) + '</dt><dd>' + escapeHtml(mod.loaders.join(' · ')) + '</dd></div>' +
            '<div><dt>' + escapeHtml(t('mod.updated')) + '</dt><dd>' + escapeHtml(updated) + '</dd></div>' +
          '</dl>' +
          '<div class="project-card__actions">' +
            '<a class="btn btn--primary" href="' + modPath(mod) + '">' + escapeHtml(t('home.projects.viewMod')) + icon('arrow-right') + '</a>' +
            '<a class="btn btn--ghost" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(t('home.projects.modrinth')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderStats(container) {
    var totalDownloads = mods.reduce(function (sum, m) { return sum + (m.downloads || 0); }, 0);
    var versionSet = [];
    mods.forEach(function (m) {
      (m.gameVersions || []).forEach(function (v) { if (versionSet.indexOf(v) === -1) versionSet.push(v); });
    });

    var items = [
      { value: totalDownloads, count: true, label: t('home.stats.downloads') },
      { value: mods.length, count: true, label: t('home.stats.projects') },
      { value: versionSet.length, count: true, label: t('home.stats.versions') },
      { value: null, count: false, display: t('home.stats.teamValue'), label: t('home.stats.teamLabel') }
    ];

    container.innerHTML = items.map(function (item, index) {
      var display = item.count ? formatNumber(item.value) : item.display;
      return '' +
        '<div class="stat reveal" style="--reveal-delay:' + (index * 80) + 'ms">' +
          '<div class="stat__value"' + (item.count ? ' data-count="' + item.value + '"' : '') + '>' + escapeHtml(display) + '</div>' +
          '<div class="stat__label">' + escapeHtml(item.label) + '</div>' +
        '</div>';
    }).join('');

    var note = document.querySelector('[data-render="stats-note"]');
    if (note) {
      note.innerHTML = icon('refresh') + '<span>' + escapeHtml(t('home.stats.updated', { date: longDate(DATA.syncedAt) })) + '</span>';
    }
  }

  function renderMemberCard(member) {
    var roles = (member.roles[currentLang] || member.roles[DEFAULT_LANG]).map(function (role) {
      return '<span class="chip chip--role">' + escapeHtml(role) + '</span>';
    }).join('');
    return '' +
      '<article class="member-card member-card--' + member.accent + ' reveal">' +
        '<div class="member-card__top">' +
          '<div class="avatar avatar--' + member.accent + '">' +
            '<img src="' + root + member.avatar + '" alt="' + escapeHtml(member.name) + '" width="96" height="96" loading="lazy" decoding="async">' +
          '</div>' +
          '<span class="member-card__badge">' + escapeHtml(pick(member.badge)) + '</span>' +
        '</div>' +
        '<h3 class="member-card__name">' + escapeHtml(member.name) + '</h3>' +
        '<div class="chip-row">' + roles + '</div>' +
        '<p class="member-card__bio">' + escapeHtml(pick(member.bio)) + '</p>' +
      '</article>';
  }

  function renderTeamLanes(container) {
    var lanes = t('team.lanes');
    if (!Array.isArray(lanes)) return;
    container.innerHTML = lanes.map(function (lane, index) {
      var members = lane.members.map(function (name) {
        var isAi = /\(AI\)|\(IA\)/.test(name);
        return '<span class="lane__member">' + icon(isAi ? 'sparkles' : 'user') + escapeHtml(name) + '</span>';
      }).join('');
      return '' +
        '<article class="lane reveal" style="--reveal-delay:' + (index * 90) + 'ms">' +
          '<span class="lane__num">0' + (index + 1) + '</span>' +
          '<h3 class="lane__title">' + escapeHtml(lane.title) + '</h3>' +
          '<p class="lane__desc">' + escapeHtml(lane.desc) + '</p>' +
          '<div class="lane__members">' + members + '</div>' +
        '</article>';
    }).join('');
  }

  function renderGlanceTable(container) {
    var rows = [
      { key: 'project', cell: function (mod) { return '<span class="glance__project"><img src="' + root + mod.icon + '" alt="" width="28" height="28" loading="lazy"><a href="' + modPath(mod) + '">' + escapeHtml(mod.name) + '</a></span>'; } },
      { key: 'status', cell: function (mod) { var info = statusInfo(mod); return statusPill(info) + (info.note ? '<span class="glance__note">' + escapeHtml(info.note) + '</span>' : ''); } },
      { key: 'downloads', cell: function (mod) { return mod.downloads != null ? escapeHtml(formatNumber(mod.downloads)) : '—'; } },
      { key: 'latest', cell: function (mod) { return escapeHtml(mod.latestVersion); } },
      { key: 'updated', cell: function (mod) { return escapeHtml(formatDate(mod.updated)); } },
      { key: 'minecraft', cell: function (mod) { return escapeHtml(mcRange(mod)); } },
      { key: 'loaders', cell: function (mod) { return escapeHtml(mod.loaders.join(' · ')); } },
      { key: 'env', cell: function (mod) { return escapeHtml(pick(mod.environment)); } },
      { key: 'license', cell: function (mod) { return escapeHtml(mod.license); } }
    ];

    var head = '<tr><th scope="col">' + escapeHtml(t('projects.table.project')) + '</th>' + mods.map(function (mod) {
      return '<th scope="col">' + escapeHtml(mod.name) + '</th>';
    }).join('') + '</tr>';

    var bodyRows = rows.slice(1).map(function (row) {
      var label = t('projects.table.' + row.key);
      return '<tr>' +
        '<th scope="row">' + escapeHtml(label) + '</th>' +
        mods.map(function (mod) {
          return '<td data-label="' + escapeHtml(label) + '">' + row.cell(mod) + '</td>';
        }).join('') +
      '</tr>';
    }).join('');

    container.innerHTML = '<table class="glance-table"><thead>' + head + '</thead><tbody>' + bodyRows + '</tbody></table>';

    var note = document.querySelector('[data-render="projects-note"]');
    if (note) {
      note.innerHTML = icon('refresh') + '<span>' + escapeHtml(t('projects.note', { date: longDate(DATA.syncedAt) })) + '</span>';
    }
  }

  function buildDownloadsBlock(mod, loc) {
    var info = statusInfo(mod);
    var list = Array.isArray(mod.downloadsList) ? mod.downloadsList : [];
    var html = '';

    if (list.length) {
      var rows = list.map(function (item) {
        var meta = [];
        if (item.mc) meta.push('Minecraft ' + item.mc);
        if (item.loader) meta.push(item.loader);
        if (item.file) meta.push(item.file);
        if (item.size) meta.push(item.size);
        return '' +
          '<div class="dl-row">' +
            '<div class="dl-row__info">' +
              '<span class="dl-row__label">' + escapeHtml(item.label || item.version || '') + '</span>' +
              '<span class="dl-row__meta">' + escapeHtml(meta.join(' · ')) + '</span>' +
            '</div>' +
            '<a class="btn btn--primary btn--sm" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer"' + (item.primary ? ' data-primary-download' : '') + '>' + icon('download') + escapeHtml(item.buttonLabel || t('mod.download')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
          '</div>';
      }).join('');
      html += '<div class="dl-list">' + rows + '</div>';
      html += '<p class="dl-note">' + icon('info') + '<span>' + escapeHtml(t('mod.directNote')) + '</span></p>';
    } else if (!info.available) {
      html += '' +
        '<div class="downloads-panel downloads-panel--muted">' +
          '<div class="downloads-panel__main">' +
            '<span class="downloads-panel__icon">' + icon('clock') + '</span>' +
            '<div>' +
              '<h3>' + escapeHtml(t('mod.unavailableTitle')) + '</h3>' +
              '<p>' + escapeHtml(t('mod.unavailableText')) + '</p>' +
            '</div>' +
          '</div>' +
          '<a class="btn btn--ghost" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(t('mod.viewModrinth')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
        '</div>';
    } else {
      html += '' +
        '<div class="downloads-panel">' +
          '<div class="downloads-panel__main">' +
            '<span class="downloads-panel__icon">' + icon('download') + '</span>' +
            '<div>' +
              '<h3>' + escapeHtml(t('mod.pendingTitle')) + '</h3>' +
              '<p>' + escapeHtml(t('mod.pendingText')) + '</p>' +
            '</div>' +
          '</div>' +
          '<a class="btn btn--primary" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon('download') + escapeHtml(t('mod.download')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
        '</div>';
    }

    html += '' +
      '<div class="channel-card">' +
        '<div class="channel-card__icon">' + icon('package') + '</div>' +
        '<div class="channel-card__body">' +
          '<span class="channel-card__kicker">' + escapeHtml(t('mod.downloadsOfficial')) + '</span>' +
          '<h3>Modrinth</h3>' +
          '<p>' + escapeHtml(t('mod.modrinthDesc')) + '</p>' +
        '</div>' +
        '<a class="btn ' + (list.length ? 'btn--ghost' : 'btn--primary') + '" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(info.available ? t('mod.download') : t('mod.viewModrinth')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
      '</div>';

    if (mod.github) {
      html += '' +
        '<div class="channel-card channel-card--source">' +
          '<div class="channel-card__icon">' + icon('github') + '</div>' +
          '<div class="channel-card__body">' +
            '<span class="channel-card__kicker">' + escapeHtml(t('mod.sourceKicker')) + '</span>' +
            '<h3>GitHub</h3>' +
            '<p>' + escapeHtml(t('mod.sourceDesc')) + '</p>' +
          '</div>' +
          '<a class="btn btn--lime" href="' + escapeHtml(mod.github) + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(t('mod.viewRepo')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
        '</div>';
    }

    var discordUrl = DATA.links && DATA.links.discord;
    if (discordUrl) {
      html += '' +
        '<div class="channel-card channel-card--discord">' +
          '<div class="channel-card__icon">' + icon('discord') + '</div>' +
          '<div class="channel-card__body">' +
            '<span class="channel-card__kicker">' + escapeHtml(t('mod.supportKicker')) + '</span>' +
            '<h3>Discord</h3>' +
            '<p>' + escapeHtml(t('mod.supportDesc')) + '</p>' +
          '</div>' +
          '<a class="btn btn--lime" href="' + escapeHtml(discordUrl) + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(t('mod.joinDiscord')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
        '</div>';
    }

    return html;
  }

  function buildCompatBlock(mod, loc) {
    var html = '';
    var mcChips = (mod.versionGroups || []).map(function (group) {
      return '<span class="compat-version">' + escapeHtml(versionGroupRange(group)) + '</span>';
    }).join('');

    var loaderRows = mod.loaders.map(function (loader) {
      return '<div class="compat-row"><span class="compat-row__name">' + escapeHtml(loader) + '</span>' +
        (mod.loaderVersions && mod.loaderVersions[loader] ? '<span class="compat-row__value">' + escapeHtml(mod.loaderVersions[loader]) + '</span>' : '') + '</div>';
    }).join('');

    var reqRows = (mod.requirements || []).map(function (req) {
      var name = escapeHtml(req.name);
      if (req.url) {
        name = '<a href="' + req.url + '" target="_blank" rel="noopener noreferrer">' + name + icon('arrow-up-right') + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>';
      }
      return '<li><span class="compat-req__name">' + name + '</span><span class="compat-req__note">' + escapeHtml(pick(req.note)) + '</span></li>';
    }).join('');

    html += '<div class="compat-grid">' +
      '<div class="compat-card">' +
        '<div class="compat-card__head">' + icon('cube') + '<span>' + escapeHtml(t('mod.compatMc')) + '</span></div>' +
        '<div class="compat-card__value">' + escapeHtml(mcRange(mod)) + '</div>' +
        '<div class="compat-version-row">' + mcChips + '</div>' +
        '<p class="compat-card__hint">' + escapeHtml(t('mod.versionsCount', { n: formatNumber((mod.gameVersions || []).length) })) + '</p>' +
      '</div>' +
      '<div class="compat-card">' +
        '<div class="compat-card__head">' + icon('package') + '<span>' + escapeHtml(t('mod.loaders')) + '</span></div>' +
        '<div class="compat-loaders">' + loaderRows + '</div>' +
      '</div>' +
      '<div class="compat-card">' +
        '<div class="compat-card__head">' + icon('shield') + '<span>' + escapeHtml(t('mod.compatRequires')) + '</span></div>' +
        '<ul class="compat-reqs">' + reqRows + '</ul>' +
      '</div>' +
      '<div class="compat-card">' +
        '<div class="compat-card__head">' + icon('monitor') + '<span>' + escapeHtml(t('mod.environment')) + '</span></div>' +
        '<p class="compat-card__text">' + escapeHtml(pick(mod.environment)) + '</p>' +
        '<div class="compat-license"><span>' + escapeHtml(t('mod.license')) + '</span><strong>' + escapeHtml(mod.license) + '</strong></div>' +
      '</div>' +
    '</div>';

    if (mod.optional && mod.optional.length) {
      html += '<div class="compat-optional">' +
        '<h3>' + escapeHtml(t('mod.compatOptional')) + '</h3>' +
        '<div class="chip-row">' + mod.optional.map(function (name) { return '<span class="chip chip--soft">' + escapeHtml(name) + '</span>'; }).join('') + '</div>' +
        '<p>' + escapeHtml(t('mod.compatOptionalNote')) + '</p>' +
      '</div>';
    }

    if (loc.compatNotes && loc.compatNotes.length) {
      html += '<div class="compat-notes">' +
        '<h3>' + escapeHtml(t('mod.compatNotesTitle')) + '</h3>' +
        '<ul class="ticks">' + loc.compatNotes.map(function (note) { return '<li>' + icon('check') + '<span>' + escapeHtml(note) + '</span></li>'; }).join('') + '</ul>' +
      '</div>';
    }

    if (mod.controls && mod.controls.length) {
      html += '<div class="controls-card">' +
        '<div class="controls-card__head">' + icon('keyboard') + '<h3>' + escapeHtml(t('mod.controlsTitle')) + '</h3></div>' +
        '<ul class="controls-list">' + mod.controls.map(function (control) {
          return '<li><kbd>' + escapeHtml(control.key) + '</kbd><span>' + escapeHtml(pick(control.action)) + '</span></li>';
        }).join('') + '</ul>' +
        '<p class="controls-card__note">' + escapeHtml(loc.controlsNote || '') + '</p>' +
      '</div>';
    }

    return html;
  }

  function buildChangelog(mod, loc) {
    return '<ol class="changelog">' + loc.changelog.map(function (entry, index) {
      var typeKey = entry.type === 'beta' ? 'mod.typeBeta' : entry.type === 'update' ? 'mod.typeUpdate' : 'mod.typeRelease';
      return '' +
        '<li class="changelog__item reveal' + (index === 0 ? ' is-latest' : '') + '" style="--reveal-delay:' + Math.min(index * 60, 240) + 'ms">' +
          '<span class="changelog__marker" aria-hidden="true"></span>' +
          '<div class="changelog__card">' +
            '<div class="changelog__top">' +
              '<div class="changelog__heading">' +
                '<span class="changelog__version">' + escapeHtml(entry.version) + '</span>' +
                '<span class="badge badge--' + entry.type + '">' + escapeHtml(t(typeKey)) + '</span>' +
                (index === 0 ? '<span class="badge badge--latest">' + escapeHtml(t('mod.latestBadge')) + '</span>' : '') +
              '</div>' +
              '<time class="changelog__date" datetime="' + escapeHtml(entry.date) + '">' + icon('calendar') + escapeHtml(entry.dateText || formatDate(entry.date)) + '</time>' +
            '</div>' +
            '<h3 class="changelog__title">' + escapeHtml(entry.title) + '</h3>' +
            '<ul class="ticks">' + entry.items.map(function (item) { return '<li>' + icon('check') + '<span>' + escapeHtml(item) + '</span></li>'; }).join('') + '</ul>' +
          '</div>' +
        '</li>';
    }).join('') + '</ol>';
  }

  function renderModPage(container, mod) {
    var loc = mod.i18n[currentLang] || mod.i18n[DEFAULT_LANG];
    var info = statusInfo(mod);
    var downloads = mod.downloads != null ? formatNumber(mod.downloads) : '—';
    var latest = loc.latest;
    var tags = loc.tags.map(function (tag) { return '<span class="chip chip--soft">' + escapeHtml(tag) + '</span>'; }).join('');
    var index = mods.indexOf(mod);
    var next = mods[(index + 1) % mods.length];
    var prev = mods[(index - 1 + mods.length) % mods.length];

    var profilesHtml = '';
    if (loc.profiles) {
      var p = loc.profiles;
      profilesHtml = '' +
        '<div class="profiles-block">' +
          '<div class="profiles-block__head">' +
            '<h3>' + escapeHtml(p.title) + '</h3>' +
            '<p>' + escapeHtml(p.lead) + '</p>' +
          '</div>' +
          '<div class="profile-grid">' +
            p.items.map(function (item) {
              return '<div class="profile-tile"><span class="profile-tile__ram">' + escapeHtml(item.ram) + '</span><span class="profile-tile__name">' + escapeHtml(item.name) + '</span></div>';
            }).join('') +
          '</div>' +
          '<div class="profile-auto">' +
            '<span class="profile-auto__icon">' + icon('sparkles') + '</span>' +
            '<span class="profile-auto__label">' + escapeHtml(p.autoLabel) + '</span>' +
            '<span class="profile-auto__text">' + escapeHtml(t('mod.profilesAutoText')) + '</span>' +
          '</div>' +
        '</div>';
    }

    var whatsNewHtml = '' +
      '<div class="whatsnew-card">' +
        '<div class="whatsnew-card__icon">' + icon('sparkles') + '</div>' +
        '<div class="whatsnew-card__body">' +
          '<span class="whatsnew-card__kicker">' + escapeHtml(t('mod.whatsNewEyebrow')) + ' · ' + escapeHtml(latest.dateText) + '</span>' +
          '<h3>' + escapeHtml(t('mod.whatsNewTitle', { version: latest.version })) + '</h3>' +
          '<p class="whatsnew-card__lead">' + escapeHtml(latest.title) + '</p>' +
          '<ul class="ticks">' + latest.items.map(function (item) { return '<li>' + icon('check') + '<span>' + escapeHtml(item) + '</span></li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>';

    var openSourceHtml = '';
    if (loc.openSource && mod.github) {
      var os = loc.openSource;
      openSourceHtml = '' +
        '<section class="mod-section" id="open-source">' +
          '<header class="section-head">' +
            '<span class="eyebrow">' + escapeHtml(t('mod.openSourceEyebrow')) + '</span>' +
            '<h2>' + escapeHtml(os.title) + '</h2>' +
          '</header>' +
          '<div class="opensource-card">' +
            '<div class="opensource-card__copy">' +
              '<span class="opensource-card__badge">' + icon('github') + escapeHtml(t('mod.openSourceBadge')) + '</span>' +
              '<p class="opensource-card__lead">' + escapeHtml(os.lead) + '</p>' +
              '<ul class="ticks ticks--light ticks--cols">' +
                os.points.map(function (point) {
                  return '<li>' + icon('check') + '<span><strong>' + escapeHtml(point.title) + '.</strong> ' + escapeHtml(point.text) + '</span></li>';
                }).join('') +
              '</ul>' +
              '<div class="btn-row">' +
                '<a class="btn btn--lime" href="' + escapeHtml(mod.github) + '" target="_blank" rel="noopener noreferrer">' + icon('github') + escapeHtml(os.ctaGithub) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
                '<a class="btn btn--outline-light" href="' + escapeHtml(mod.github) + '#readme" target="_blank" rel="noopener noreferrer">' + icon('file') + escapeHtml(os.ctaReadme) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
              '</div>' +
            '</div>' +
            '<div class="opensource-card__code">' +
              '<div class="opensource-card__code-head">' +
                '<span class="opensource-card__kicker">' + escapeHtml(t('mod.openSourceCodeLabel')) + '</span>' +
                '<span class="opensource-card__file">' + icon('file') + escapeHtml(os.codeTitle) + '</span>' +
              '</div>' +
              '<pre tabindex="0"><code>' + escapeHtml((mod.openSourceCode || []).join('\n')) + '</code></pre>' +
              '<p class="opensource-card__note">' + escapeHtml(os.bonesNote) + '</p>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    var galleryHtml = '';
    if (loc.gallery && loc.gallery.length) {
      galleryHtml = '' +
        '<section class="mod-section" id="gallery">' +
          '<header class="section-head">' +
            '<span class="eyebrow">' + escapeHtml(t('mod.galleryEyebrow')) + '</span>' +
            '<h2>' + escapeHtml(t('mod.galleryTitle')) + '</h2>' +
          '</header>' +
          '<div class="gallery">' +
            loc.gallery.map(function (item, i) {
              return '<button type="button" class="gallery__item' + (item.wide ? ' gallery__item--wide' : '') + '" data-lightbox="' + i + '" aria-label="' + escapeHtml(t('mod.galleryOpen')) + ': ' + escapeHtml(item.caption) + '">' +
                '<img src="' + root + item.src + '" alt="' + escapeHtml(item.caption) + '" loading="lazy" decoding="async">' +
                '<span class="gallery__zoom">' + icon('eye') + '</span>' +
                '<span class="gallery__caption">' + escapeHtml(item.caption) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>';
    }

    var featureCards = loc.features.map(function (feature, i) {
      return '<article class="feature-card reveal" style="--reveal-delay:' + Math.min(i * 50, 200) + 'ms">' +
        '<span class="feature-card__icon">' + icon(feature.icon) + '</span>' +
        '<h3>' + escapeHtml(feature.title) + '</h3>' +
        '<p>' + escapeHtml(feature.text) + '</p>' +
      '</article>';
    }).join('');

    var prevLabel = t('mod.prevProject');
    var nextLabel = t('mod.nextProject');

    container.innerHTML = '' +
      '<article class="mod-article mod-theme--' + mod.theme + '" data-mod="' + mod.id + '">' +
        '<header class="mod-hero">' +
          '<div class="container">' +
            '<nav class="breadcrumb" aria-label="' + escapeHtml(t('nav.breadcrumb')) + '">' +
              '<a href="' + root + 'index.html">' + escapeHtml(t('mod.breadcrumbHome')) + '</a>' + icon('chevron-right') +
              '<a href="' + root + 'projects.html">' + escapeHtml(t('mod.breadcrumbProjects')) + '</a>' + icon('chevron-right') +
              '<span aria-current="page">' + escapeHtml(mod.name) + '</span>' +
            '</nav>' +
            '<div class="mod-hero__grid">' +
              '<div class="mod-hero__icon">' +
                '<span class="mod-hero__blob" aria-hidden="true"></span>' +
                '<img src="' + root + mod.icon + '" alt="" width="200" height="200" decoding="async">' +
              '</div>' +
              '<div class="mod-hero__copy">' +
                '<div class="mod-hero__badges">' + statusPill(info) + tags + '</div>' +
                '<h1 class="mod-hero__title">' + escapeHtml(mod.name) + '</h1>' +
                '<p class="mod-hero__tagline">' + escapeHtml(loc.tagline) + '</p>' +
                '<p class="lead">' + escapeHtml(loc.about[0]) + '</p>' +
                '<div class="btn-row">' +
                  '<a class="btn btn--primary" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon(info.available ? 'download' : 'external') + escapeHtml(info.available ? t('mod.download') : t('mod.viewModrinth')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
                  (mod.github ? '<a class="btn btn--ghost" href="' + escapeHtml(mod.github) + '" target="_blank" rel="noopener noreferrer">' + icon('github') + escapeHtml(t('mod.viewGithub')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' : '') +
                  '<a class="btn btn--ghost" href="#downloads">' + icon('arrow-down') + escapeHtml(t('mod.seeDownloads')) + '</a>' +
                '</div>' +
                (info.note ? '<p class="mod-hero__note">' + icon('info') + '<span>' + escapeHtml(info.note) + '</span></p>' : '') +
              '</div>' +
            '</div>' +
            '<dl class="mod-hero__stats">' +
              '<div><dt>' + escapeHtml(t('mod.downloads')) + '</dt><dd>' + escapeHtml(downloads) + '</dd></div>' +
              '<div><dt>' + escapeHtml(t('mod.latest')) + '</dt><dd>' + escapeHtml(mod.latestVersion) + '</dd></div>' +
              '<div><dt>' + escapeHtml(t('mod.updated')) + '</dt><dd>' + escapeHtml(formatDate(mod.updated)) + '</dd></div>' +
              '<div><dt>' + escapeHtml(t('mod.mcVersionsShort')) + '</dt><dd>' + escapeHtml(mcRange(mod)) + '</dd></div>' +
            '</dl>' +
          '</div>' +
        '</header>' +

        '<div class="container mod-layout">' +
          '<div class="mod-main">' +
            '<section class="mod-section" id="overview">' +
              '<header class="section-head">' +
                '<span class="eyebrow">' + escapeHtml(t('mod.aboutEyebrow')) + '</span>' +
                '<h2>' + escapeHtml(t('mod.aboutTitle', { name: mod.name })) + '</h2>' +
              '</header>' +
              '<div class="prose">' + loc.about.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('') + '</div>' +
              profilesHtml +
              whatsNewHtml +
            '</section>' +

            '<section class="mod-section" id="features">' +
              '<header class="section-head">' +
                '<span class="eyebrow">' + escapeHtml(t('mod.featuresEyebrow')) + '</span>' +
                '<h2>' + escapeHtml(t('mod.featuresTitle', { name: mod.name })) + '</h2>' +
              '</header>' +
              '<div class="feature-grid">' + featureCards + '</div>' +
            '</section>' +

            openSourceHtml +

            galleryHtml +

            '<section class="mod-section" id="downloads">' +
              '<header class="section-head">' +
                '<span class="eyebrow">' + escapeHtml(t('mod.downloadsEyebrow')) + '</span>' +
                '<h2>' + escapeHtml(t('mod.downloadsTitle', { name: mod.name })) + '</h2>' +
              '</header>' +
              buildDownloadsBlock(mod, loc) +
            '</section>' +

            '<section class="mod-section" id="compatibility">' +
              '<header class="section-head">' +
                '<span class="eyebrow">' + escapeHtml(t('mod.compatEyebrow')) + '</span>' +
                '<h2>' + escapeHtml(t('mod.compatTitle')) + '</h2>' +
              '</header>' +
              buildCompatBlock(mod, loc) +
            '</section>' +

            '<section class="mod-section" id="versions">' +
              '<header class="section-head">' +
                '<span class="eyebrow">' + escapeHtml(t('mod.versionsEyebrow')) + '</span>' +
                '<h2>' + escapeHtml(t('mod.versionsTitle')) + '</h2>' +
                '<p class="lead">' + escapeHtml(t('mod.versionsLead')) + '</p>' +
              '</header>' +
              buildChangelog(mod, loc) +
              '<p class="data-note">' + icon('refresh') + '<span>' + escapeHtml(t('mod.dataNote', { date: longDate(DATA.syncedAt) })) + '</span></p>' +
            '</section>' +
          '</div>' +

          '<aside class="mod-aside">' +
            '<div class="facts-card">' +
              '<h2 class="facts-card__title">' + escapeHtml(t('mod.factsTitle')) + '</h2>' +
              '<dl class="facts-list">' +
                '<div><dt>' + escapeHtml(t('mod.status')) + '</dt><dd>' + statusPill(info) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.downloads')) + '</dt><dd>' + escapeHtml(downloads) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.latest')) + '</dt><dd>' + escapeHtml(mod.latestVersion) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.updated')) + '</dt><dd>' + escapeHtml(formatDate(mod.updated)) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.published')) + '</dt><dd>' + escapeHtml(formatDate(mod.firstPublished)) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.loaders')) + '</dt><dd>' + escapeHtml(mod.loaders.join(' · ')) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.mcVersions')) + '</dt><dd>' + escapeHtml(mcRange(mod)) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.environment')) + '</dt><dd>' + escapeHtml(pick(mod.environment)) + '</dd></div>' +
                '<div><dt>' + escapeHtml(t('mod.license')) + '</dt><dd>' + escapeHtml(mod.license) + '</dd></div>' +
              '</dl>' +
              '<div class="facts-card__actions">' +
                '<a class="btn btn--primary btn--block" href="' + mod.modrinth + '" target="_blank" rel="noopener noreferrer">' + icon('external') + escapeHtml(t('mod.viewModrinth')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' +
                (mod.github ? '<a class="btn btn--ghost btn--block" href="' + escapeHtml(mod.github) + '" target="_blank" rel="noopener noreferrer">' + icon('github') + escapeHtml(t('mod.viewGithub')) + '<span class="sr-only"> ' + escapeHtml(t('common.newTab')) + '</span></a>' : '') +
                '<a class="btn btn--ghost btn--block" href="#versions">' + icon('clock') + escapeHtml(t('mod.jumpVersions')) + '</a>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +

        '<nav class="container pager" aria-label="' + escapeHtml(t('mod.breadcrumbProjects')) + '">' +
          '<a class="pager__link pager__link--prev" href="' + modPath(prev) + '">' +
            '<span class="pager__dir">' + icon('arrow-left') + escapeHtml(prevLabel) + '</span>' +
            '<span class="pager__name">' + escapeHtml(prev.name) + '</span>' +
          '</a>' +
          '<a class="pager__all" href="' + root + 'projects.html">' + icon('layers') + escapeHtml(t('mod.allProjects')) + '</a>' +
          '<a class="pager__link pager__link--next" href="' + modPath(next) + '">' +
            '<span class="pager__dir">' + escapeHtml(nextLabel) + icon('arrow-right') + '</span>' +
            '<span class="pager__name">' + escapeHtml(next.name) + '</span>' +
          '</a>' +
        '</nav>' +
      '</article>';

    setupLightbox(container, loc.gallery || []);
  }

  function renderDynamic(immediate) {
    var homeProjects = document.querySelector('[data-render="home-projects"]');
    if (homeProjects) homeProjects.innerHTML = mods.map(function (mod) { return renderProjectCard(mod, 'card'); }).join('');

    var projectsList = document.querySelector('[data-render="projects-list"]');
    if (projectsList) projectsList.innerHTML = mods.map(function (mod) { return renderProjectCard(mod, 'row'); }).join('');

    var stats = document.querySelector('[data-render="stats"]');
    if (stats) renderStats(stats);

    var glance = document.querySelector('[data-render="glance-table"]');
    if (glance) renderGlanceTable(glance);

    var homeTeam = document.querySelector('[data-render="home-team"]');
    if (homeTeam) homeTeam.innerHTML = DATA.team.map(renderMemberCard).join('');

    var teamCards = document.querySelector('[data-render="team-members"]');
    if (teamCards) teamCards.innerHTML = DATA.team.map(renderMemberCard).join('');

    var lanes = document.querySelector('[data-render="team-lanes"]');
    if (lanes) renderTeamLanes(lanes);

    var modRoot = document.getElementById('mod-page');
    if (modRoot) {
      var modId = body.dataset.mod || modRoot.dataset.mod;
      var mod = DATA.mods[modId];
      if (mod) renderModPage(modRoot, mod);
    }

    if (immediate) markRenderedVisible();
    observeReveals();
  }

  function markRenderedVisible() {
    document.querySelectorAll('[data-render] .reveal, #mod-page .reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      el.dataset.counted = '1';
    });
  }

  var revealObserver = null;

  function animateCount(el) {
    var target = Number(el.getAttribute('data-count'));
    if (!isFinite(target) || el.dataset.counted === '1') return;
    if (!reduceMotion.matches) {
      if (!el.closest('.reveal') || !el.closest('.reveal').classList.contains('is-visible')) return;
    }
    el.dataset.counted = '1';
    if (reduceMotion.matches) { el.textContent = formatNumber(target); return; }
    var start = null;
    var duration = 1400;
    function step(now) {
      if (start === null) start = now;
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
      else el.textContent = formatNumber(target);
    }
    window.requestAnimationFrame(step);
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
      document.querySelectorAll('[data-count]').forEach(function (el) { el.dataset.counted = '1'; });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        var counter = el.matches('[data-count]') ? el : el.querySelector('[data-count]');
        if (counter) {
          window.setTimeout(function () { animateCount(counter); }, reduceMotion.matches ? 0 : 220);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -36px 0px' });

    if (reduceMotion.matches) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
      document.querySelectorAll('[data-count]').forEach(function (el) { el.dataset.counted = '1'; });
      return;
    }
    observeReveals();
  }

  function observeReveals() {
    if (!revealObserver || reduceMotion.matches) return;
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      if (el.dataset.observed === '1') return;
      el.dataset.observed = '1';
      revealObserver.observe(el);
    });
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var toggle = header.querySelector('[data-nav-toggle]');
    var nav = header.querySelector('#primary-nav');
    if (!toggle || !nav) return;

    toggle.innerHTML = icon('menu');
    toggle.setAttribute('aria-label', t('nav.openMenu'));

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', t(open ? 'nav.closeMenu' : 'nav.openMenu'));
      toggle.innerHTML = icon(open ? 'close' : 'menu');
    }

    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('click', function (event) {
      if (!header.classList.contains('nav-open')) return;
      var path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      if (path.indexOf(header) !== -1 || header.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 940 && header.classList.contains('nav-open')) setOpen(false);
    });

    document.addEventListener('fatos:langchange', function () {
      toggle.setAttribute('aria-label', t(header.classList.contains('nav-open') ? 'nav.closeMenu' : 'nav.openMenu'));
    });
  }

  function initLanguageSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang-btn');
        if (lang === currentLang) return;
        setLanguage(lang);
      });
    });
  }

  function setupLightbox(scope, gallery) {
    var dialog = document.querySelector('[data-lightbox-dialog]');
    if (!dialog || !gallery.length) return;
    if (dialog.dataset.bound === '1') {
      dialog._gallery = gallery;
      return;
    }
    dialog.dataset.bound = '1';
    dialog._gallery = gallery;

    var img = dialog.querySelector('[data-lightbox-img]');
    var caption = dialog.querySelector('[data-lightbox-caption]');
    var counter = dialog.querySelector('[data-lightbox-count]');
    var closeBtn = dialog.querySelector('[data-lightbox-close]');
    var prevBtn = dialog.querySelector('[data-lightbox-prev]');
    var nextBtn = dialog.querySelector('[data-lightbox-next]');
    var current = 0;

    function renderSlide() {
      var items = dialog._gallery || [];
      if (!items.length) return;
      current = (current + items.length) % items.length;
      var item = items[current];
      img.src = root + item.src;
      img.alt = item.caption;
      caption.textContent = item.caption;
      counter.textContent = t('mod.galleryCount', { n: current + 1, total: items.length });
      var multiple = items.length > 1;
      prevBtn.hidden = !multiple;
      nextBtn.hidden = !multiple;
    }

    function open(index) {
      current = index;
      renderSlide();
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      document.documentElement.classList.add('lightbox-open');
      closeBtn.focus();
    }

    function close() {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else { dialog.removeAttribute('open'); onClosed(); }
    }

    function onClosed() {
      document.documentElement.classList.remove('lightbox-open');
    }

    scope.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-lightbox]');
      if (!trigger) return;
      open(Number(trigger.getAttribute('data-lightbox')) || 0);
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { current -= 1; renderSlide(); });
    nextBtn.addEventListener('click', function () { current += 1; renderSlide(); });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) close();
    });
    dialog.addEventListener('close', onClosed);
    document.addEventListener('keydown', function (event) {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') { current -= 1; renderSlide(); }
      else if (event.key === 'ArrowRight') { current += 1; renderSlide(); }
    });

    document.addEventListener('fatos:langchange', function () {
      closeBtn.setAttribute('aria-label', t('mod.galleryClose'));
      prevBtn.setAttribute('aria-label', t('mod.galleryPrev'));
      nextBtn.setAttribute('aria-label', t('mod.galleryNext'));
      if (dialog.open) renderSlide();
    });
  }

  function init() {
    currentLang = readInitialLang();
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);

    initHeader();
    initLanguageSwitch();
    setLanguage(currentLang, { persist: true, updateUrl: true });

    initReveal();

    if (reduceMotionQuery && reduceMotionQuery.addEventListener) {
      reduceMotionQuery.addEventListener('change', function () {
        if (reduceMotionQuery.matches) {
          document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
          observeReveals();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
