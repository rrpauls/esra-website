(function (root) {
  'use strict';

  var themeKey = 'rrpauls-theme';
  var themeMedia = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(mode, persist) {
    var valid = mode === 'light' || mode === 'dark' ? mode : 'auto';
    document.documentElement.dataset.themeMode = valid;
    if (valid === 'light' || valid === 'dark') {
      document.documentElement.dataset.theme = valid;
    } else {
      delete document.documentElement.dataset.theme;
    }
    var isDark = valid === 'dark' || (valid === 'auto' && Boolean(themeMedia && themeMedia.matches));
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#141410' : '#fdf9f0');
    var buttons = document.querySelectorAll('.theme-switcher [data-theme-choice]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].dataset.themeChoice === valid));
    }
    if (persist) {
      try { localStorage.setItem(themeKey, valid); } catch (e) {}
    }
  }

  try {
    var stored = localStorage.getItem(themeKey);
    applyTheme(stored === 'light' || stored === 'dark' ? stored : 'auto', false);
  } catch (e) {
    applyTheme('auto', false);
  }

  function initThemeSwitcher() {
    var buttons = document.querySelectorAll('.theme-switcher [data-theme-choice]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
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
}(typeof globalThis !== 'undefined' ? globalThis : this));
