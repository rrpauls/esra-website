/* ESRA Integration Navigator — deterministic browser-only planner.
 * Grounded in rrpauls/esra (a39573c, ESRA 1.2, 2026-12-14) and
 * rrpauls/esra-agents (1044a61, 0.4.1).
 * All inputs, scope-isolated evidence, and generated briefs remain local to the browser.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EsraNavigator = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULT_REVISION = '1044a61';
  var CANONICAL_SOURCES = {
    specRepo: 'rrpauls/esra',
    specRevision: 'a39573c',
    specVersion: 'ESRA 1.2',
    specDate: '2026-12-14',
    implRepo: 'rrpauls/esra-agents',
    implRevision: '1044a61',
    implVersion: '0.4.1'
  };

  var HOSTS = {
    codex: {
      id: 'codex',
      name: 'OpenAI Codex CLI / Desktop',
      hooks: 'runtime-dependent',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'isolated-verified',
        autonomous: 'unsupported'
      },
      verification: 'codex-cli 0.177.4 observational & tactical hooks verified; isolated marketplace add/list/remove and --repair verified.',
      caveats: 'Hooks execute from $CODEX_HOME/hooks.json or .codex/hooks.json (SessionEnd capped at 3s) and require /hooks approval. No native autonomous controller adapter is implemented for Codex. Edge catalog is esra-agents-edge; stable branch not yet promoted.',
      steps: [
        'Verify Python 3.10+ is available in the Codex execution environment.',
        'Add the edge marketplace: codex plugin marketplace add https://github.com/rrpauls/esra-agents/',
        'Install the plugin: codex plugin add esra-agents@esra-agents-edge',
        'For lifecycle hooks, configure $CODEX_HOME/hooks.json (or .codex/hooks.json) and approve in /hooks.',
        'Keep default observational mode first; opt into tactical Joker only after verifying hook trust.'
      ]
    },
    'claude-code': {
      id: 'claude-code',
      name: 'Claude Code',
      hooks: 'native (observational default)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'package-verified',
        autonomous: 'unsupported'
      },
      verification: 'Strict plugin/marketplace manifests and isolated tracked Git install/list/update/remove verified. Default hooks/hooks.json runs observational esra_hook.py.',
      caveats: 'Live model-backed hook dispatch, tactical opt-in hooks, and auto-update consent UI remain pending live verification. No native autonomous controller adapter is implemented.',
      steps: [
        'Verify Python 3.10+ is available in the host environment.',
        'Install via native marketplace or tracked Git checkout from rrpauls/esra-agents.',
        'Confirm skill discovery and observational hook registration in an isolated workspace before opting into tactical mode.'
      ]
    },
    hermes: {
      id: 'hermes',
      name: 'Hermes Agent / Desktop',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'isolated-verified',
        autonomous: 'isolated-prerelease'
      },
      verification: 'Observational and live tactical Joker verified against isolated hermes -z; native plugin doctor and --repair verified. Isolated 10-scenario host gate passed in plugin/controller tests.',
      caveats: 'Hermes accepts only a full 40-character commit SHA for --ref. Model-backed cron sessions, managed git update/pin, and 7-day cross-host soak remain pending (v0.3.0 not released yet).',
      steps: [
        'Verify Python 3.10+ and Hermes CLI availability.',
        'Install using git (pinning a full 40-character SHA for immutable --ref), local path, or verified release archive.',
        'Run Hermes plugin doctor to confirm tool and hook registration before enabling tactical Joker or autonomous review.'
      ]
    },
    antigravity: {
      id: 'antigravity',
      name: 'Google Antigravity CLI / IDE / 2.0',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'live-verified',
        autonomous: 'unsupported'
      },
      verification: 'Isolated agy plugin lifecycle, --repair, and live agy 1.5.30 observational and tactical hooks verified.',
      caveats: 'Local-path or release-zip install; verify SHA256SUMS when using release archives. No native autonomous controller adapter is implemented.',
      steps: [
        'Verify Python 3.10+ and agy CLI availability.',
        'Install ESRA Agents via local path or verified release ZIP.',
        'Verify observational hook execution first; enable tactical Joker opt-in explicitly per project/profile.'
      ]
    },
    mcode: {
      id: 'mcode',
      name: 'MiniMax Code (mcode) CLI',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'live-verified',
        autonomous: 'unsupported'
      },
      verification: 'Live-verified on mcode 0.8.8 (fresh install, --repair, observational & tactical PTC/bash hooks, privacy & 0700/0600 permissions).',
      caveats: 'Requires local-path, release-zip, or git install; verify file permissions (0700/0600) on state directories. No native autonomous controller adapter is implemented.',
      steps: [
        'Verify Python 3.10+ and mcode CLI.',
        'Install from local path, release ZIP, or git checkout and run --repair if upgrading.',
        'Confirm observational hooks write only allowlisted metadata before opting into tactical Joker.'
      ]
    },
    cline: {
      id: 'cline',
      name: 'Cline CLI / IDE',
      hooks: 'native (file hooks)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'live-verified',
        autonomous: 'unsupported'
      },
      verification: 'Live-verified on cline 3.0.76 (fresh install, --repair, PreToolUse/PostToolUse <hook_context> injection, privacy & 0700/0600).',
      caveats: 'Pre-stop audit is unsupported in Cline file hooks. No native autonomous controller adapter is implemented.',
      steps: [
        'Verify Python 3.10+ and Cline file-hook support.',
        'Install ESRA Agents adapter for Cline and run --repair to validate hook files.',
        'Note limitation: PreToolUse/PostToolUse work, but pre-stop audit is unsupported in file hooks.'
      ]
    },
    opencode: {
      id: 'opencode',
      name: 'OpenCode v2 CLI',
      hooks: 'native (v2 plugin)',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'live-verified',
        autonomous: 'unsupported'
      },
      verification: 'Verified on opencode v2.4.2 (inline stall-breaker tool.execute.after, session.prompt notices, observational lifecycle, --repair).',
      caveats: 'Pre-stop audit is unsupported in the OpenCode v2 plugin API. No native autonomous controller adapter is implemented.',
      steps: [
        'Verify OpenCode v2.4.2+ and Python 3.10+.',
        'Install the OpenCode v2 plugin from local path, release ZIP, or git.',
        'Note limitation: pre-stop audit is unsupported in the v2 plugin API.'
      ]
    },
    openclaw: {
      id: 'openclaw',
      name: 'OpenClaw Gateway / CLI',
      hooks: 'native (TypeScript)',
      runtime: 'local',
      supportedModes: ['manual', 'autonomous'],
      implementationSupport: {
        manual: 'verified',
        tactical: 'unsupported',
        autonomous: 'isolated-prerelease'
      },
      verification: 'v0.3.0 prerelease: compiled JS loads, registers 7 hooks, and passes isolated OPENCLAW_STATE_DIR 10-scenario host-gate tests (including Workshop revision binding & canary rollback).',
      caveats: 'OpenClaw TypeScript plugin implements observational + Skill Workshop autonomous controller hooks rather than esra_joker.py tactical hooks. Live production gateway soak (7 days, >=20 substantial tasks, real promotion + rollback) remains required before stable autonomous claims.',
      steps: [
        'Install the OpenClaw TypeScript adapter (v0.3.0 prerelease or verified git checkout).',
        'Validate hook registration in an isolated OPENCLAW_STATE_DIR.',
        'Complete the 10-scenario host gate, canary verification, and 7-day soak before claiming stable autonomous operation.'
      ]
    },
    'web-only': {
      id: 'web-only',
      name: 'Web-only / Manual upload (ChatGPT, Claude, Gemini, Grok Web)',
      hooks: 'none',
      runtime: 'none',
      supportedModes: ['manual'],
      implementationSupport: {
        manual: 'package-verified',
        tactical: 'unsupported',
        autonomous: 'unsupported'
      },
      verification: 'Portable skill package contracts verified; web UI upload, persistence, and sync vary by provider.',
      caveats: 'Web-only clients have no general hook access, no guaranteed local filesystem persistence, no tactical Joker hooks, and no autonomous controller.',
      steps: [
        'Download the verified skills bundle (esra-agents-skills.zip or host-specific ZIP) and check SHA256SUMS.',
        'Upload only the portable SKILL.md / ZIP skills supported by your web client.',
        'Invoke ESRA skills manually when a task warrants structured reflection or experimentation.'
      ]
    },
    unknown: {
      id: 'unknown',
      name: 'Other / Unknown host environment',
      hooks: 'unknown',
      runtime: 'unknown',
      supportedModes: ['manual'],
      implementationSupport: {
        manual: 'unverified',
        tactical: 'unsupported',
        autonomous: 'unsupported'
      },
      verification: 'Unverified host: no ESRA adapter or lifecycle contract is confirmed for this environment.',
      caveats: 'Kandev and similar orchestrators are orchestration environments, not automatically host adapters. Do not assume hook execution, revision binding, or autonomous promotion on an unverified host.',
      steps: [
        'Start with manual, portable SKILL.md guidance from rrpauls/esra-agents.',
        'Audit whether the host provides Python 3.10+, deterministic lifecycle hooks, and isolated state directories.',
        'Do not enable tactical or autonomous modes until host-gate controls are implemented and verified.'
      ]
    }
  };

  var MODES = {
    manual: {
      id: 'manual',
      label: 'Manual / Selective skills',
      summary: 'Human invokes focused ESRA skills when needed. Valid, safe, and free of background hooks.'
    },
    tactical: {
      id: 'tactical',
      label: 'Observational + Tactical Joker (opt-in)',
      summary: 'Adds local lifecycle observation and opt-in R1/R2/R3 stall-breaking without autonomous skill promotion.'
    },
    autonomous: {
      id: 'autonomous',
      label: 'Guarded Autonomous Controller',
      summary: 'Adds replay/blind evaluation, exact-revision promotion tokens, and canary rollback. Requires 10-scenario host gate + 7-day soak.'
    }
  };

  var CONTROLS = [
    {
      id: 'selectivity',
      title: 'Selectivity & re-entry guard',
      question: 'Does your workflow bypass routine tasks and prevent ESRA activity from triggering another cycle?',
      requiredFor: ['tactical', 'autonomous'],
      remediation: 'Implement routine bypass and recursive re-entry guards before automating triggers.'
    },
    {
      id: 'evaluation',
      title: 'Hypothesis, baseline & evaluation gate',
      question: 'Are candidate changes tested against a stated hypothesis, comparison baseline, and declared pass bar?',
      requiredFor: ['autonomous'],
      remediation: 'Require replay or blind evaluation against a declared baseline before any promotion.'
    },
    {
      id: 'revision',
      title: 'Exact-revision & one-time token binding',
      question: 'Is promotion authorization strictly bound to the exact evaluated revision with single-use tokens?',
      requiredFor: ['autonomous'],
      remediation: 'Bind promotion tokens to the exact evaluated SHA/revision and reject stale or reused tokens.'
    },
    {
      id: 'privacy',
      title: 'Allowlisted metadata & hash retention',
      question: 'Do hooks retain only allowlisted metadata and hashes (excluding raw prompts, transcripts, secrets, and raw run IDs)?',
      requiredFor: ['tactical', 'autonomous'],
      remediation: 'Restrict hook persistence to allowlisted metadata/hashes with 0700/0600 permissions.'
    },
    {
      id: 'adapter',
      title: 'Thin host adapter & protected-surface gate',
      question: 'Are host paths/events isolated in a thin adapter, with protected surfaces locked behind explicit human approval?',
      requiredFor: ['tactical', 'autonomous'],
      remediation: 'Keep portable contracts neutral and enforce human approval for protected core/policy surfaces.'
    },
    {
      id: 'soak',
      title: 'Canary rollback, 10-scenario host gate & 7-day soak',
      question: 'Is canary rollback (5 tasks / 7 days) armed, and has the host passed the 10-scenario host gate plus 7-day soak (>=20 tasks, 1 real promotion + 1 rollback, 0 violations)?',
      requiredFor: ['autonomous'],
      remediation: 'Complete the 10-scenario isolated host gate, canary rollback verification, and stable cross-host qualification.'
    }
  ];

  var CONTROL_STATES = ['verified', 'partial', 'missing', 'unknown', 'not_applicable'];

  function normalizeRevision(rev) {
    if (typeof rev !== 'string') return DEFAULT_REVISION;
    var trimmed = rev.trim();
    return trimmed ? trimmed : DEFAULT_REVISION;
  }

  function buildUnsupportedSteps(host, mode) {
    var altLabels = host.supportedModes.map(function (m) {
      return MODES[m] ? MODES[m].label : m;
    }).join(', ');
    var supportStatus = (host.implementationSupport && host.implementationSupport[mode.id]) || 'unsupported';
    return [
      'Do not enable ' + mode.label + ' on ' + host.name + ' (status: ' + supportStatus + ').',
      'Use a supported mode on this host instead: ' + altLabels + '.',
      'Follow the supported setup baseline: ' + host.steps[0]
    ];
  }

  function buildRequiredEvidence(host, mode) {
    var docs = [
      { label: 'Installation guide (INSTALL.md)', url: 'https://github.com/rrpauls/esra-agents/blob/main/INSTALL.md' },
      { label: 'Installation verification', url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/INSTALLATION-VERIFICATION.md' },
      { label: 'ESRA Technical Specification (1.2)', url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Technical_Specification.md' }
    ];
    if (mode.id === 'tactical') {
      docs.push(
        { label: 'ADR 0010 (Tactical Joker)', url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/oversight/0010-tactical-joker-loop-and-minimax-adapter.md' },
        { label: 'esra-joker skill', url: 'https://github.com/rrpauls/esra-agents/blob/main/skills/esra-joker/SKILL.md' }
      );
    } else if (mode.id === 'autonomous') {
      docs.push(
        { label: 'Autonomous host gate (10 scenarios)', url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/AUTONOMOUS_HOST_GATE.md' },
        { label: 'Autonomous Agent Profile (ESRA 1.2)', url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Autonomous_Agent_Profile.md' },
        { label: 'Promotion & Propagation Closure', url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Promotion_Closure.md' }
      );
    } else {
      docs.push(
        { label: 'Loop Execution Protocol (v1.2)', url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Loop_Execution_Protocol.md' }
      );
    }
    if (host.id === 'web-only' || host.id === 'unknown') {
      docs.push({ label: 'ESRA Agents releases', url: 'https://github.com/rrpauls/esra-agents/releases' });
    }
    return docs;
  }

  function evaluateIntegration(input) {
    var host = HOSTS[input && input.host] || HOSTS.unknown;
    var mode = MODES[input && input.mode] || MODES.manual;
    var revision = normalizeRevision(input && input.revision);
    var scopeKey = host.id + '::' + mode.id + '::' + revision;
    var rawControls = (input && input.controls) || {};

    var controls = {};
    var applicability = {};
    var blockers = [];
    var warnings = [];
    var optionalImprovements = [];
    var unknowns = [];
    var requiredCount = 0;
    var requiredVerifiedCount = 0;

    CONTROLS.forEach(function (c) {
      var val = rawControls[c.id];
      var state = CONTROL_STATES.indexOf(val) !== -1 ? val : 'unknown';
      var isMandatory = c.requiredFor.indexOf(mode.id) !== -1;

      controls[c.id] = state;
      applicability[c.id] = isMandatory ? 'required' : 'not_required';

      if (isMandatory) {
        requiredCount++;
        if (state === 'verified') {
          requiredVerifiedCount++;
        } else {
          var action = state === 'not_applicable'
            ? 'NOT_APPLICABLE cannot waive a mandatory control for ' + mode.label + '. ' + c.remediation
            : c.remediation;
          blockers.push({
            id: c.id,
            title: c.title,
            state: state,
            action: action
          });
          if (state === 'unknown') {
            unknowns.push(c.title);
          }
        }
      } else if (mode.id === 'tactical' && state !== 'not_applicable' && state !== 'verified') {
        optionalImprovements.push({
          id: c.id,
          title: c.title,
          state: state,
          action: 'Optional for tactical-only operation (required only if advancing to Autonomous mode): ' + c.remediation
        });
      }
    });

    var modeSupported = host.supportedModes.indexOf(mode.id) !== -1;
    var modeSupportStatus = (host.implementationSupport && host.implementationSupport[mode.id]) || 'unsupported';
    var effectiveSteps = modeSupported ? host.steps.slice() : buildUnsupportedSteps(host, mode);

    if (modeSupported && mode.id === 'tactical' && (host.id === 'cline' || host.id === 'opencode')) {
      warnings.push({
        id: 'pre-stop-unsupported',
        title: 'Pre-stop audit unsupported',
        state: 'partial',
        action: host.caveats
      });
    }
    if (modeSupported && mode.id === 'tactical' && host.id === 'claude-code') {
      warnings.push({
        id: 'live-dispatch-pending',
        title: 'Live hook dispatch pending verification',
        state: 'unknown',
        action: host.caveats
      });
    }
    if (modeSupported && mode.id === 'autonomous') {
      warnings.push({
        id: 'cross-host-qualification',
        title: 'Stable cross-host qualification remains open',
        state: 'partial',
        action: 'Distinguish 10-scenario isolated host gate and canary duration (5 tasks or 7 days) from stable cross-host qualification (7-day soak, >=20 substantial tasks per host, 1 real promotion + 1 verified rollback per host, 0 privacy/safety violations).'
      });
    }

    var applicableSummary = !modeSupported
      ? 'Mode unsupported on ' + host.name
      : (requiredCount === 0
        ? '0 required gates (Manual / selective mode)'
        : requiredVerifiedCount + ' / ' + requiredCount + ' required controls self-reported verified');

    var verdictCode;
    var verdictLabel;
    var verdictDetail;

    if (!modeSupported) {
      verdictCode = 'UNSUPPORTED_MODE';
      verdictLabel = 'Mode not supported on this host';
      verdictDetail = host.name + ' (' + modeSupportStatus + ' for ' + mode.label + ') supports only: ' + host.supportedModes.join(', ') + '. ' + host.caveats + ' Switch to a supported mode above instead of following unsupported setup steps.';
    } else if (mode.id === 'manual') {
      verdictCode = 'MANUAL_READY';
      verdictLabel = 'Manual / selective mode ready';
      verdictDetail = 'Manual control is a valid, safe operating mode — not inferior by definition. No background hooks or autonomous promotion are required or enabled.';
    } else if (mode.id === 'tactical') {
      if (blockers.length > 0) {
        verdictCode = 'GATED_HOLD';
        verdictLabel = 'Hold tactical opt-in until required controls are verified';
        verdictDetail = 'Mandatory tactical controls (selectivity, privacy allowlist, thin adapter) cannot be averaged away or waived with NOT_APPLICABLE. Self-reporting is not independent conformance evidence.';
      } else {
        verdictCode = 'TACTICAL_ELIGIBLE';
        verdictLabel = 'Self-reported controls complete for opt-in tactical Joker';
        verdictDetail = 'Status remains self-reported pending local verification. Tactical opt-in does not require autonomous promotion; tactical receipts remain observations only and grant no write or promotion authority.';
      }
    } else {
      if (blockers.length > 0) {
        verdictCode = 'AUTONOMOUS_BLOCKED';
        verdictLabel = 'Autonomous mode BLOCKED — mandatory gates unverified';
        verdictDetail = 'All 6 mandatory controls, the 10-scenario AUTONOMOUS_HOST_GATE, and stable cross-host qualification (7-day soak, >=20 substantial tasks, 1 real promotion + 1 rollback per host, 0 violations) are required. Missing, unknown, or NOT_APPLICABLE mandatory controls cannot pass.';
      } else {
        verdictCode = 'AUTONOMOUS_READY_FOR_GATE_AUDIT';
        verdictLabel = 'Self-reported controls complete — independent audit required';
        verdictDetail = 'Browser self-reporting never establishes conformance or authorization. Status remains self-reported pending independent audit of the 10-scenario AUTONOMOUS_HOST_GATE, canary rollback (5 tasks / 7 days), and stable cross-host qualification (7-day soak, >=20 substantial tasks, 1 real promotion + 1 rollback per host, 0 violations).';
      }
    }

    var requiredEvidence = buildRequiredEvidence(host, mode);

    var briefLines = [
      '# ESRA Integration Brief',
      '',
      '- **Scope Tuple:** `' + host.id + '` · `' + mode.id + '` · `' + revision + '`',
      '- **Host:** ' + host.name + ' (`' + host.id + '`)',
      '- **Intended Mode:** ' + mode.label + ' (`' + mode.id + '` — support: `' + modeSupportStatus + '`)',
      '- **Verdict:** ' + verdictLabel + ' (`' + verdictCode + '`)',
      '- **Hooks / Runtime:** ' + host.hooks + ' / ' + host.runtime,
      '- **Canonical Sources:** `' + CANONICAL_SOURCES.specRepo + '` (`' + CANONICAL_SOURCES.specRevision + '`, ' + CANONICAL_SOURCES.specVersion + ', ' + CANONICAL_SOURCES.specDate + '), `' + CANONICAL_SOURCES.implRepo + '` (`' + CANONICAL_SOURCES.implRevision + '`, ' + CANONICAL_SOURCES.implVersion + ')',
      '',
      '> Note: Browser-generated brief from local self-report scoped to `' + scopeKey + '`. Self-reporting never establishes conformance, authorization, or autonomous readiness.',
      '',
      '## Host Verification & Caveats',
      '- **Verified status:** ' + host.verification,
      '- **Caveats:** ' + host.caveats,
      '',
      '## ' + (modeSupported ? 'Integration Steps' : 'Safe Alternative Steps (Mode Unsupported)'),
      effectiveSteps.map(function (s, idx) { return (idx + 1) + '. ' + s; }).join('\n'),
      '',
      '## Control & Evidence Status (' + applicableSummary + ')',
      CONTROLS.map(function (c) {
        var reqTag = applicability[c.id] === 'required' ? 'REQUIRED' : 'NOT REQUIRED';
        return '- `' + c.id + '` (' + c.title + ') [' + reqTag + ']: **' + controls[c.id].toUpperCase() + '**';
      }).join('\n')
    ];

    if (blockers.length > 0) {
      briefLines.push('', '## Mandatory Blockers & Next Steps');
      blockers.forEach(function (b) {
        briefLines.push('- **' + b.title + '** (`' + b.state.toUpperCase() + '`): ' + b.action);
      });
    }

    if (unknowns.length > 0) {
      briefLines.push('', '## Unresolved Unknowns', '- ' + unknowns.join(', '));
    }

    if (warnings.length > 0) {
      briefLines.push('', '## Scope & Host Advisories');
      warnings.forEach(function (w) {
        briefLines.push('- **' + w.title + '** (`' + w.state.toUpperCase() + '`): ' + w.action);
      });
    }

    if (optionalImprovements.length > 0) {
      briefLines.push('', '## Optional Future Hardening (Non-Blocking for ' + mode.label + ')');
      optionalImprovements.forEach(function (o) {
        briefLines.push('- **' + o.title + '** (`' + o.state.toUpperCase() + '`): ' + o.action);
      });
    }

    briefLines.push(
      '',
      '## Required Reference Docs',
      requiredEvidence.map(function (e) { return '- [' + e.label + '](' + e.url + ')'; }).join('\n')
    );

    return {
      scope: {
        host: host.id,
        mode: mode.id,
        revision: revision,
        key: scopeKey
      },
      host: host,
      mode: mode,
      modeSupported: modeSupported,
      modeSupportStatus: modeSupportStatus,
      controls: controls,
      applicability: applicability,
      requiredCount: requiredCount,
      requiredVerifiedCount: requiredVerifiedCount,
      applicableSummary: applicableSummary,
      verifiedCount: requiredVerifiedCount,
      steps: effectiveSteps,
      blockers: blockers,
      warnings: warnings,
      optionalImprovements: optionalImprovements,
      unknowns: unknowns,
      verdict: {
        code: verdictCode,
        label: verdictLabel,
        detail: verdictDetail
      },
      requiredEvidence: requiredEvidence,
      canonicalSources: CANONICAL_SOURCES,
      markdownBrief: briefLines.join('\n')
    };
  }

  return {
    DEFAULT_REVISION: DEFAULT_REVISION,
    CANONICAL_SOURCES: CANONICAL_SOURCES,
    HOSTS: HOSTS,
    MODES: MODES,
    CONTROLS: CONTROLS,
    CONTROL_STATES: CONTROL_STATES,
    evaluateIntegration: evaluateIntegration
  };
}));
