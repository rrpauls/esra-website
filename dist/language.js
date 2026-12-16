(() => {
  'use strict';
  const supported = ['en', 'ru', 'lv'];
  const names = { en: 'English', ru: 'Русский', lv: 'Latviešu' };
  const dictionary = window.ESRA_TRANSLATIONS || {};
  const normalize = value => String(value || '').replace(/\s+/g, ' ').trim();
  const pageLang = supported.includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
  let language = pageLang;
  const originals = new WeakMap();
  const originalAttrs = new WeakMap();
  const sourceTitle = document.title;

  function pageFor(code) {
    const path = location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname;
    const base = path.replace(/\.(ru|lv)(?=\.html$)/, '');
    return base.replace(/\.html$/, code === 'en' ? '.html' : `.${code}.html`) + location.search + location.hash;
  }

  function t(value) {
    const source = normalize(value);
    return language === 'en' ? source : ((dictionary[language] || {})[source] || source);
  }

  function translateList(value) {
    return String(value || '').split(/,\s+/).map(item => t(item)).join(', ');
  }

  function dynamic(value) {
    const raw = String(value || '');
    const lead = (raw.match(/^\s*/) || [''])[0];
    const trail = (raw.match(/\s*$/) || [''])[0];
    const source = normalize(raw);
    const wrap = translated => lead + translated + trail;
    if (language === 'en') return raw;
    const exact = t(source);
    if (exact !== source) return wrap(exact);
    let match;
    if ((match = source.match(/^(\d{2})\s+(.+)$/))) return wrap(match[1] + ' ' + t(match[2]));
    if ((match = source.match(/^STAGE (\d{2} \/ 08)$/))) return wrap(t('STAGE {number}').replace('{number}', match[1]));
    if ((match = source.match(/^Scenario: (.+)$/))) return wrap(t('Scenario: {name}').replace('{name}', t(match[1])));
    if ((match = source.match(/^Transition: (.+)$/))) return wrap(t('Transition: {value}').replace('{value}', t(match[1])));
    if ((match = source.match(/^(\d+)\s*\/\s*(\d+) required controls self-reported verified$/))) {
      return wrap(t('{verified} / {total} required controls self-reported verified').replace('{verified}', match[1]).replace('{total}', match[2]));
    }
    if ((match = source.match(/^Mode unsupported on (.+)$/))) {
      return wrap(t('Mode unsupported on {host}').replace('{host}', t(match[1])));
    }
    if ((match = source.match(/^Do not enable (.+) on (.+) \(status: ([^)]+)\)\.$/))) {
      return wrap(t('Do not enable {mode} on {host} (status: {status}).')
        .replace('{mode}', t(match[1]))
        .replace('{host}', t(match[2]))
        .replace('{status}', t(match[3])));
    }
    if ((match = source.match(/^Use a supported mode on this host instead: (.+)\.$/))) {
      return wrap(t('Use a supported mode on this host instead: {modes}.').replace('{modes}', translateList(match[1])));
    }
    if ((match = source.match(/^Follow the supported setup baseline: (.+)$/))) {
      return wrap(t('Follow the supported setup baseline: {baseline}').replace('{baseline}', t(match[1])));
    }
    if ((match = source.match(/^(.+?) \(unsupported for ([^)]+)\) supports only: ([^.]+)\. (.+) Switch to a supported mode above instead of following unsupported setup steps\.$/))) {
      return wrap(t('{host} (unsupported for {mode}) supports only: {modes}. {caveats} Switch to a supported mode above instead of following unsupported setup steps.')
        .replace('{host}', t(match[1]))
        .replace('{mode}', t(match[2]))
        .replace('{modes}', translateList(match[3]))
        .replace('{caveats}', translateProse(match[4])));
    }
    if ((match = source.match(/^Scope: (.+)$/))) {
      const scopeTemplate = t('Scope: {scope} · Support ({mode}): {support}. Verified status: {verification} Caveat: {caveat}');
      const parts = match[1].match(/^([^ ]+) · Support \(([^)]+)\): ([^.]+)\. Verified status: (.+?) Caveat: (.+)$/);
      if (parts) return wrap(scopeTemplate.replace('{scope}', parts[1]).replace('{mode}', parts[2]).replace('{support}', t(parts[3])).replace('{verification}', t(parts[4])).replace('{caveat}', t(parts[5])));
      return wrap(t('Scope: {value}').replace('{value}', match[1]));
    }
    return wrap(translateProse(source));
  }

  function translateProse(source) {
    const exact = t(source);
    if (exact !== source) return exact;
    return source.split(/(;\s*|\.\s+)/).map((part, idx, arr) => {
      if (/^(;\s*|\.\s+)$/.test(part)) return part;
      const direct = t(part);
      if (direct !== part) return direct;
      const waive = part.match(/^NOT_APPLICABLE cannot waive a mandatory control for (.+)$/);
      if (waive) return t('NOT_APPLICABLE cannot waive a mandatory control for') + ' ' + t(waive[1]);
      if (arr[idx + 1] && arr[idx + 1].startsWith('.')) {
        const withDot = t(part + '.');
        if (withDot !== part + '.') return withDot.replace(/\.$/, '');
      }
      return part;
    }).join('');
  }

  function translate(root = document.body) {
    if (language === 'en') {
      document.documentElement.lang = 'en';
      document.title = sourceTitle;
      switcher.querySelectorAll('button').forEach(button => {
        const active = button.dataset.language === 'en';
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|OPTION|PRE|CODE)$/.test(parent.tagName) || parent.closest('pre, code, .language-switcher, .material-symbols-outlined, svg')) continue;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const source = originals.get(node);
      const trimmed = source.trim();
      if (!trimmed) continue;
      const translated = dynamic(trimmed);
      node.nodeValue = source.replace(trimmed, translated);
    }
    document.querySelectorAll('[placeholder],[aria-label],[title],[alt],meta[name="description"]').forEach(el => {
      for (const attr of ['placeholder', 'aria-label', 'title', 'alt', 'content']) {
        if (!el.hasAttribute(attr)) continue;
        let values = originalAttrs.get(el); if (!values) { values = {}; originalAttrs.set(el, values); }
        if (!(attr in values)) values[attr] = el.getAttribute(attr);
        el.setAttribute(attr, t(values[attr]));
      }
    });
    document.documentElement.lang = language;
    document.title = t(sourceTitle);
    switcher.querySelectorAll('button').forEach(button => {
      const active = button.dataset.language === language;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function setLanguage(next) {
    if (!supported.includes(next) || next === pageLang) return;
    try { localStorage.setItem('esra-language', next); } catch {}
    location.href = pageFor(next);
  }

  function translateUnknownList(text) {
    const knownTitles = [
      'Selectivity & re-entry guard',
      'Hypothesis, baseline & evaluation gate',
      'Exact-revision & one-time token binding',
      'Allowlisted metadata & hash retention',
      'Thin host adapter & protected-surface gate',
      'Canary rollback, 10-scenario host gate & 7-day soak'
    ];
    let remaining = text;
    const found = [];
    while (remaining.length) {
      const hit = knownTitles.find(title => remaining.startsWith(title));
      if (hit) {
        found.push(t(hit));
        remaining = remaining.slice(hit.length).replace(/^,\s*/, '');
      } else {
        const commaIdx = remaining.indexOf(', ');
        if (commaIdx === -1) { found.push(t(remaining)); break; }
        found.push(t(remaining.slice(0, commaIdx)));
        remaining = remaining.slice(commaIdx + 2);
      }
    }
    return found.join(', ');
  }

  function translateMarkdownValue(value) {
    const exact = dynamic(value);
    if (exact !== value) return exact;
    return value.split(/(`[^`]*`|https?:\/\/[^\s)]+)/g).map(part => {
      if (!part || part.startsWith('`') || /^https?:\/\//.test(part)) return part;
      const sup = part.match(/^(\s*—\s*)support(:\s*)$/);
      if (sup) return sup[1] + t('support') + sup[2];
      const paren = part.match(/^(\s*)(.*?)(\s*\(\s*)$/);
      if (paren && paren[2]) return paren[1] + dynamic(paren[2]) + paren[3];
      return dynamic(part);
    }).join('');
  }

  function translateMarkdown(markdown) {
    if (language === 'en') return markdown;
    let inUnknowns = false;
    return String(markdown).split('\n').map(line => {
      let match;
      if ((match = line.match(/^## Control & Evidence Status \((.*)\)$/))) {
        inUnknowns = false;
        return '## ' + t('Control & Evidence Status ({value})').replace('{value}', dynamic(match[1]));
      }
      if ((match = line.match(/^## Optional Future Hardening \(Non-Blocking for (.*)\)$/))) {
        inUnknowns = false;
        return '## ' + t('Optional Future Hardening (Non-Blocking for {mode})').replace('{mode}', t(match[1]));
      }
      if ((match = line.match(/^(#{1,6}\s+)(.+)$/))) {
        inUnknowns = match[2] === 'Unresolved Unknowns';
        return match[1] + dynamic(match[2]);
      }
      if (inUnknowns && (match = line.match(/^(-\s+)(.+)$/))) {
        return match[1] + translateUnknownList(match[2]);
      }
      if ((match = line.match(/^> Note: Browser-generated brief from local self-report scoped to `([^`]+)`\. Self-reporting never establishes conformance, authorization, or autonomous readiness\.$/))) {
        return '> ' + t('Note: Browser-generated brief from local self-report scoped to {scope}. Self-reporting never establishes conformance, authorization, or autonomous readiness.')
          .replace('{scope}', '`' + match[1] + '`');
      }
      // Bold title with backtick state: - **Title** (`STATE`): action
      if ((match = line.match(/^(\s*-\s+\*\*)([^*]+)(\*\*\s+\(`)([^`]+)(`\):\s*)(.*)$/))) {
        return match[1] + dynamic(match[2]) + match[3] + match[4] + match[5] + translateMarkdownValue(match[6]);
      }
      // Bold label with colon inside: - **Label:** value
      if ((match = line.match(/^(\s*-\s+\*\*)([^*:]+:)(\*\*\s*)(.*)$/))) {
        return match[1] + t(match[2]) + match[3] + translateMarkdownValue(match[4]);
      }
      // Bold label with colon outside: - **Label**: value
      if ((match = line.match(/^(\s*-\s+\*\*)([^*]+)(\*\*:\s*)(.*)$/))) {
        return match[1] + t(match[2] + ':').replace(/:$/, '') + match[3] + translateMarkdownValue(match[4]);
      }
      // Control status line: - `id` (title) [REQ]: **STATE**
      if ((match = line.match(/^(\s*-\s+`)([^`]+)(`\s+\()([^)]*)(\)\s+\[)([^\]]+)(\]:\s+\*\*)([^*]+)(\*\*)$/))) {
        return match[1] + match[2] + match[3] + dynamic(match[4]) + match[5] + t(match[6]) + match[7] + t(match[8]) + match[9];
      }
      // Reference link: - [label](url)
      if ((match = line.match(/^(\s*-\s+\[)([^\]]+)(\]\()([^)]+)(\))$/))) {
        return match[1] + t(match[2]) + match[3] + match[4] + match[5];
      }
      // Numbered steps
      if ((match = line.match(/^(\s*\d+\.\s+)(.*)$/))) {
        return match[1] + translateMarkdownValue(match[2]);
      }
      if (!line.trim()) {
        inUnknowns = false;
        return line;
      }
      const exact = dynamic(line);
      if (exact !== line) return exact;
      return translateMarkdownValue(line);
    }).join('\n');
  }

  const switcher = document.createElement('div');
  switcher.className = 'language-switcher';
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', 'Language');
  for (const code of supported) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.language = code;
    button.textContent = code.toUpperCase();
    button.setAttribute('aria-label', names[code]);
    button.addEventListener('click', () => setLanguage(code));
    switcher.append(button);
  }
  const nav = document.querySelector('nav');
  if (nav) nav.append(switcher);
  window.ESRA_I18N = { t, dynamic, translateMarkdown, get language() { return language; }, setLanguage };
  translate();
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === Node.ELEMENT_NODE) translate(node);
    else if (node.nodeType === Node.TEXT_NODE) translate(node.parentElement);
  }))).observe(document.body, { childList: true, subtree: true });
})();
