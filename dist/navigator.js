/* ESRA Integration Navigator — deterministic browser-only setup planner.
 * Grounded in rrpauls/esra and rrpauls/esra-agents.
 * All inputs, scope-isolated state, and generated briefs remain local to the browser.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./translations.js'));
  } else {
    root.EsraNavigator = factory(root.ESRA_TRANSLATIONS);
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (TRANSLATIONS) {
  'use strict';

  var SUPPORTED = ['en', 'ru', 'lv'];
  var NAV_DATA = (TRANSLATIONS && TRANSLATIONS.navigator) || {};

  function resolveLang(lang) {
    if (lang && SUPPORTED.indexOf(lang) !== -1) return lang;
    if (typeof document !== 'undefined' && document.documentElement) {
      var docLang = document.documentElement.lang;
      if (SUPPORTED.indexOf(docLang) !== -1) return docLang;
    }
    return 'en';
  }

  function fmt(template, vars) {
    if (!template) return '';
    if (!vars) return String(template);
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : '{' + key + '}';
    });
  }

  function getLocale(lang) {
    var code = resolveLang(lang);
    return NAV_DATA[code] || NAV_DATA.en;
  }

  var HOST_SPECS = {
    codex: {
      id: 'codex',
      hooks: 'runtime-dependent',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'isolated-verified', autonomous: 'unsupported' }
    },
    'claude-code': {
      id: 'claude-code',
      hooks: 'native (observational default)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'package-verified', autonomous: 'unsupported' }
    },
    hermes: {
      id: 'hermes',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      implementationSupport: { manual: 'verified', tactical: 'isolated-verified', autonomous: 'isolated-prerelease' }
    },
    antigravity: {
      id: 'antigravity',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'live-verified', autonomous: 'unsupported' }
    },
    mcode: {
      id: 'mcode',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'live-verified', autonomous: 'unsupported' }
    },
    cline: {
      id: 'cline',
      hooks: 'native (file hooks)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'live-verified', autonomous: 'unsupported' }
    },
    opencode: {
      id: 'opencode',
      hooks: 'native (v2 plugin)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: { manual: 'verified', tactical: 'live-verified', autonomous: 'unsupported' }
    },
    openclaw: {
      id: 'openclaw',
      hooks: 'native (TypeScript)',
      runtime: 'local',
      supportedModes: ['manual', 'autonomous'],
      implementationSupport: { manual: 'verified', tactical: 'unsupported', autonomous: 'isolated-prerelease' }
    },
    'web-only': {
      id: 'web-only',
      hooks: 'none',
      runtime: 'none',
      supportedModes: ['manual'],
      implementationSupport: { manual: 'package-verified', tactical: 'unsupported', autonomous: 'unsupported' }
    },
    unknown: {
      id: 'unknown',
      hooks: 'unknown',
      runtime: 'unknown',
      supportedModes: ['manual'],
      implementationSupport: { manual: 'unverified', tactical: 'unsupported', autonomous: 'unsupported' }
    }
  };

  var MODE_SPECS = {
    manual: { id: 'manual' },
    tactical: { id: 'tactical' },
    autonomous: { id: 'autonomous' }
  };

  var CONTROL_SPECS = [
    { id: 'selectivity', requiredFor: ['tactical', 'autonomous'] },
    { id: 'evaluation', requiredFor: ['autonomous'] },
    { id: 'revision', requiredFor: ['autonomous'] },
    { id: 'privacy', requiredFor: ['tactical', 'autonomous'] },
    { id: 'adapter', requiredFor: ['tactical', 'autonomous'] },
    { id: 'soak', requiredFor: ['autonomous'] }
  ];

  var CONTROL_STATES = ['ready', 'partial', 'missing'];

  function getHosts(lang) {
    var loc = getLocale(lang);
    var out = {};
    Object.keys(HOST_SPECS).forEach(function (id) {
      var spec = HOST_SPECS[id];
      var copy = (loc.hosts && loc.hosts[id]) || {};
      out[id] = {
        id: spec.id,
        name: copy.name || id,
        hooks: spec.hooks,
        hooksLabel: (loc.hookTypes && loc.hookTypes[spec.hooks]) || spec.hooks,
        runtime: spec.runtime,
        runtimeLabel: (loc.runtimes && loc.runtimes[spec.runtime]) || spec.runtime,
        supportedModes: spec.supportedModes,
        implementationSupport: spec.implementationSupport,
        verification: copy.verification || '',
        caveats: copy.caveats || '',
        steps: copy.steps || []
      };
    });
    return out;
  }

  function getModes(lang) {
    var loc = getLocale(lang);
    var out = {};
    Object.keys(MODE_SPECS).forEach(function (id) {
      var copy = (loc.modes && loc.modes[id]) || {};
      out[id] = {
        id: id,
        label: copy.label || id,
        summary: copy.summary || ''
      };
    });
    return out;
  }

  function getControls(lang) {
    var loc = getLocale(lang);
    return CONTROL_SPECS.map(function (spec) {
      var copy = (loc.controls && loc.controls[spec.id]) || {};
      return {
        id: spec.id,
        requiredFor: spec.requiredFor,
        title: copy.title || spec.id,
        question: copy.question || '',
        remediation: copy.remediation || ''
      };
    });
  }

  function buildUnsupportedSteps(host, mode, modes, loc) {
    var altLabels = host.supportedModes.map(function (m) {
      return modes[m] ? modes[m].label : m;
    }).join(', ');
    var supportStatus = (host.implementationSupport && host.implementationSupport[mode.id]) || 'unsupported';
    var supportDisplay = (loc.supportStatuses && loc.supportStatuses[supportStatus]) || supportStatus;
    var tpl = loc.templates;
    return [
      fmt(tpl.unsupportedStep1, { mode: mode.label, host: host.name, status: supportDisplay }),
      fmt(tpl.unsupportedStep2, { modes: altLabels }),
      fmt(tpl.unsupportedStep3, { baseline: host.steps[0] })
    ];
  }

  function buildRequiredEvidence(host, mode, loc) {
    var d = loc.docs;
    var docs = [
      { label: d.install, url: 'https://github.com/rrpauls/esra-agents/blob/main/INSTALL.md' },
      { label: d.verification, url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/INSTALLATION-VERIFICATION.md' },
      { label: d.spec, url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Technical_Specification.md' }
    ];
    if (mode.id === 'tactical') {
      docs.push(
        { label: d.adr0010, url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/oversight/0010-tactical-joker-loop-and-minimax-adapter.md' },
        { label: d.jokerSkill, url: 'https://github.com/rrpauls/esra-agents/blob/main/skills/esra-joker/SKILL.md' }
      );
    } else if (mode.id === 'autonomous') {
      docs.push(
        { label: d.hostGate, url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/AUTONOMOUS_HOST_GATE.md' },
        { label: d.autoProfile, url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Autonomous_Agent_Profile.md' },
        { label: d.promotionClosure, url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Promotion_Closure.md' }
      );
    } else {
      docs.push(
        { label: d.loopProtocol, url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Loop_Execution_Protocol.md' }
      );
    }
    if (host.id === 'web-only' || host.id === 'unknown') {
      docs.push({ label: d.releases, url: 'https://github.com/rrpauls/esra-agents/releases' });
    }
    return docs;
  }

  function evaluateIntegration(input) {
    var code = resolveLang(input && input.lang);
    var loc = getLocale(code);
    var hosts = getHosts(code);
    var modes = getModes(code);
    var controlList = getControls(code);

    var host = hosts[input && input.host] || hosts.unknown;
    var mode = modes[input && input.mode] || modes.manual;
    var scopeKey = host.id + '::' + mode.id;
    var rawControls = (input && input.controls) || {};

    var modeSupported = host.supportedModes.indexOf(mode.id) !== -1;
    var controls = {};
    var applicability = {};
    var blockers = [];
    var warnings = [];
    var requiredCount = 0;
    var requiredVerifiedCount = 0;

    controlList.forEach(function (c) {
      var val = rawControls[c.id];
      var state = CONTROL_STATES.indexOf(val) !== -1 ? val : 'missing';
      var isMandatory = modeSupported && c.requiredFor.indexOf(mode.id) !== -1;

      controls[c.id] = state;
      applicability[c.id] = isMandatory ? 'required' : 'not_required';

      if (isMandatory) {
        requiredCount++;
        if (state === 'ready') {
          requiredVerifiedCount++;
        } else {
          blockers.push({
            id: c.id,
            title: c.title,
            state: state,
            stateLabel: (loc.stateTags && loc.stateTags[state]) || state.toUpperCase(),
            action: c.remediation
          });
        }
      }
    });

    var modeSupportStatus = (host.implementationSupport && host.implementationSupport[mode.id]) || 'unsupported';
    var modeSupportDisplay = (loc.supportStatuses && loc.supportStatuses[modeSupportStatus]) || modeSupportStatus;
    var effectiveSteps = modeSupported ? host.steps.slice() : buildUnsupportedSteps(host, mode, modes, loc);

    if (modeSupported && mode.id === 'tactical' && (host.id === 'cline' || host.id === 'opencode')) {
      warnings.push({
        id: 'pre-stop-unsupported',
        title: loc.warnings['pre-stop-unsupported'].title,
        state: 'partial',
        stateLabel: loc.stateTags.partial,
        action: host.caveats
      });
    }
    if (modeSupported && mode.id === 'tactical' && host.id === 'claude-code') {
      warnings.push({
        id: 'live-dispatch-pending',
        title: loc.warnings['live-dispatch-pending'].title,
        state: 'unknown',
        stateLabel: loc.stateTags.unknown,
        action: host.caveats
      });
    }
    if (modeSupported && mode.id === 'autonomous') {
      warnings.push({
        id: 'cross-host-qualification',
        title: loc.warnings['cross-host-qualification'].title,
        state: 'partial',
        stateLabel: loc.stateTags.partial,
        action: loc.warnings['cross-host-qualification'].action
      });
    }

    var applicableSummary = !modeSupported
      ? fmt(loc.ui.applicableUnsupported, { host: host.name })
      : (requiredCount === 0
        ? loc.ui.applicableManual
        : fmt(loc.ui.applicableScoped, { verified: requiredVerifiedCount, total: requiredCount }));

    var verdictCode;
    if (!modeSupported) {
      verdictCode = 'UNSUPPORTED_MODE';
    } else if (mode.id === 'manual') {
      verdictCode = 'MANUAL_READY';
    } else if (mode.id === 'tactical') {
      verdictCode = blockers.length > 0 ? 'GATED_HOLD' : 'TACTICAL_ELIGIBLE';
    } else {
      verdictCode = blockers.length > 0 ? 'AUTONOMOUS_BLOCKED' : 'AUTONOMOUS_READY_FOR_GATE_AUDIT';
    }

    var supportedModeNames = host.supportedModes.map(function (m) {
      return modes[m] ? modes[m].label : m;
    }).join(', ');

    var vTemplate = loc.verdicts[verdictCode];
    var verdictLabel = vTemplate.label;
    var verdictDetail = fmt(vTemplate.detail, {
      host: host.name,
      mode: mode.label,
      modes: supportedModeNames,
      supportStatus: modeSupportDisplay,
      caveats: host.caveats
    });

    var requiredEvidence = buildRequiredEvidence(host, mode, loc);
    var br = loc.brief;
    var briefLines = [
      br.title,
      '',
      '- **' + br.host + ':** ' + host.name + ' (`' + host.id + '`)',
      '- **' + br.intendedMode + ':** ' + mode.label + ' (`' + mode.id + '`)',
      '- **' + br.verdict + ':** ' + verdictLabel + ' (`' + verdictCode + '`)',
      '',
      br.note,
      '',
      br.notesSection,
      host.caveats,
      '',
      modeSupported ? br.stepsSupported : br.stepsUnsupported,
      effectiveSteps.map(function (s, idx) { return (idx + 1) + '. ' + s; }).join('\n')
    ];

    if (blockers.length > 0) {
      briefLines.push('', br.blockersSection);
      blockers.forEach(function (b) {
        briefLines.push('- **' + b.title + '** (`' + b.stateLabel + '`): ' + b.action);
      });
    }

    if (warnings.length > 0) {
      briefLines.push('', br.warningsSection);
      warnings.forEach(function (w) {
        briefLines.push('- **' + w.title + '** (`' + w.stateLabel + '`): ' + w.action);
      });
    }

    briefLines.push(
      '',
      br.docsSection,
      requiredEvidence.map(function (e) { return '- [' + e.label + '](' + e.url + ')'; }).join('\n')
    );

    return {
      lang: code,
      scope: {
        host: host.id,
        mode: mode.id,
        key: scopeKey
      },
      host: host,
      supportedModeNames: supportedModeNames,
      mode: mode,
      modeSupported: modeSupported,
      modeSupportStatus: modeSupportStatus,
      modeSupportDisplay: modeSupportDisplay,
      controls: controls,
      applicability: applicability,
      requiredCount: requiredCount,
      requiredVerifiedCount: requiredVerifiedCount,
      applicableSummary: applicableSummary,
      verifiedCount: requiredVerifiedCount,
      steps: effectiveSteps,
      blockers: blockers,
      warnings: warnings,
      verdict: {
        code: verdictCode,
        label: verdictLabel,
        detail: verdictDetail
      },
      requiredEvidence: requiredEvidence,
      markdownBrief: briefLines.join('\n')
    };
  }

  return {
    HOSTS: getHosts('en'),
    MODES: getModes('en'),
    CONTROLS: getControls('en'),
    CONTROL_STATES: CONTROL_STATES,
    getHosts: getHosts,
    getModes: getModes,
    getControls: getControls,
    getLocale: getLocale,
    evaluateIntegration: evaluateIntegration
  };
}));
