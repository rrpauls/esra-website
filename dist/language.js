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

}(typeof globalThis !== 'undefined' ? globalThis : this));
