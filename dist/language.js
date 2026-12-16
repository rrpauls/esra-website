/* Lightweight ESRA i18n helper (no DOM scraping or MutationObserver). */
(function (root) {
  'use strict';

  var SUPPORTED = ['en', 'ru', 'lv'];

  function getLang(overrideLang) {
    if (overrideLang && SUPPORTED.indexOf(overrideLang) !== -1) {
      return overrideLang;
    }
    if (typeof document !== 'undefined' && document.documentElement) {
      var docLang = document.documentElement.lang;
      if (SUPPORTED.indexOf(docLang) !== -1) return docLang;
    }
    return 'en';
  }

  function format(template, vars) {
    if (!template) return '';
    if (!vars) return String(template);
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : '{' + key + '}';
    });
  }

  root.ESRA_I18N = {
    getLang: getLang,
    format: format
  };

  if (typeof document !== 'undefined') {
    var themeKey = 'rrpauls-theme';
    var themeMedia = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(mode, persist) {
      var valid = mode === 'light' || mode === 'dark' ? mode : 'auto';
      document.documentElement.dataset.themeMode = valid;
      if (valid === 'light' || valid === 'dark') {
        document.documentElement.dataset.theme = valid;
      } else {
        delete document.documentElement.dataset.theme;
      }
      var isDark = valid === 'dark' || (valid === 'auto' && Boolean(themeMedia && themeMedia.matches));
      if (themeMeta) themeMeta.setAttribute('content', isDark ? '#141410' : '#fdf9f0');
      var btns = document.querySelectorAll('.theme-switcher [data-theme-choice]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', String(btns[i].dataset.themeChoice === valid));
      }
      if (persist) {
        try { localStorage.setItem(themeKey, valid); } catch (e) {}
      }
    }

    function initThemeSwitcher() {
      var initial = document.documentElement.dataset.themeMode || 'auto';
      try {
        var stored = localStorage.getItem(themeKey);
        if (stored === 'auto' || stored === 'light' || stored === 'dark') {
          initial = stored;
        }
      } catch (e) {}
      applyTheme(initial, false);

      var btns = document.querySelectorAll('.theme-switcher [data-theme-choice]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          applyTheme(this.dataset.themeChoice, true);
        });
      }

      if (themeMedia) {
        var onChange = function () {
          if ((document.documentElement.dataset.themeMode || 'auto') === 'auto') {
            applyTheme('auto', false);
          }
        };
        if (themeMedia.addEventListener) themeMedia.addEventListener('change', onChange);
        else if (themeMedia.addListener) themeMedia.addListener(onChange);
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initThemeSwitcher);
    } else {
      initThemeSwitcher();
    }
  }
}(typeof globalThis !== 'undefined' ? globalThis : this));
