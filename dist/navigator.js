/* ESRA Integration Navigator — deterministic browser-only planner.
 * Grounded in rrpauls/esra (f92ab2b) and rrpauls/esra-agents (1044a61).
 * All inputs and generated briefs remain local to the browser.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EsraNavigator = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var HOSTS = {
    codex: {
      id: 'codex',
      name: 'OpenAI Codex CLI / Desktop',
      hooks: 'runtime-dependent',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'codex-cli 0.177.4 observational & tactical hooks verified; isolated marketplace add/list/remove and --repair verified.',
      caveats: 'Hooks execute from $CODEX_HOME/hooks.json or .codex/hooks.json (SessionEnd capped at 3s) and require /hooks approval. Edge catalog is esra-agents-edge; stable branch not yet promoted.',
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
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Strict plugin/marketplace manifests and isolated tracked Git install/list/update/remove verified.',
      caveats: 'Live model-backed hook dispatch and auto-update consent UI remain pending verification.',
      steps: [
        'Verify Python 3.10+ is available in the host environment.',
        'Install via native marketplace or tracked Git checkout from rrpauls/esra-agents.',
        'Confirm skill discovery and hook registration in an isolated workspace before enabling tactical mode.'
      ]
    },
    hermes: {
      id: 'hermes',
      name: 'Hermes Agent / Desktop',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Observational and live tactical Joker verified against isolated hermes -z; native plugin doctor and --repair verified.',
      caveats: 'Hermes accepts only a full 40-character commit SHA for --ref. Model-backed cron sessions and managed git update/pin remain pending.',
      steps: [
        'Verify Python 3.10+ and Hermes CLI availability.',
        'Install using git (pinning a full 40-character SHA for immutable --ref), local path, or verified release archive.',
        'Run Hermes plugin doctor to confirm tool and hook registration before enabling tactical Joker.'
      ]
    },
    antigravity: {
      id: 'antigravity',
      name: 'Google Antigravity CLI / IDE / 2.0',
      hooks: 'native',
      runtime: 'local (Python 3.10+)',
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Isolated agy plugin lifecycle, --repair, and live agy 1.5.30 observational and tactical hooks verified.',
      caveats: 'Local-path or release-zip install; verify SHA256SUMS when using release archives.',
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
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Live-verified on mcode 0.8.8 (fresh install, --repair, observational & tactical PTC/bash hooks, privacy & 0700/0600 permissions).',
      caveats: 'Requires local-path, release-zip, or git install; verify file permissions (0700/0600) on state directories.',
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
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Live-verified on cline 3.0.76 (fresh install, --repair, PreToolUse/PostToolUse <hook_context> injection, privacy & 0700/0600).',
      caveats: 'Pre-stop audit is unsupported in Cline file hooks.',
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
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'Verified on opencode v2.4.2 (inline stall-breaker tool.execute.after, session.prompt notices, observational lifecycle, --repair).',
      caveats: 'Pre-stop audit is unsupported in the OpenCode v2 plugin API.',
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
      supportedModes: ['manual', 'tactical', 'autonomous'],
      verification: 'v0.3.0 prerelease: compiled JS loads, registers 7 hooks, and passes isolated OPENCLAW_STATE_DIR host-gate tests (including Workshop revision binding & canary rollback).',
      caveats: 'Live production gateway soak (7 days) remains required before stable autonomous claims.',
      steps: [
        'Install the OpenClaw TypeScript adapter (v0.3.0 prerelease or verified git checkout).',
        'Validate hook registration in an isolated OPENCLAW_STATE_DIR.',
        'Complete the 7-day soak and host-gate checklist before enabling autonomous promotion.'
      ]
    },
    'web-only': {
      id: 'web-only',
      name: 'Web-only / Manual upload (ChatGPT, Claude, Gemini, Grok Web)',
      hooks: 'none',
      runtime: 'none',
      supportedModes: ['manual'],
      verification: 'Portable skill package contracts verified; web UI upload, persistence, and sync vary by provider.',
      caveats: 'Web-only clients have no local Python hooks, no filesystem persistence, no tactical Joker hooks, and no autonomous controller.',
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
      verification: 'Unverified host: no ESRA adapter or lifecycle contract is confirmed for this environment.',
      caveats: 'Do not assume hook execution, revision binding, or autonomous promotion on an unverified host.',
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
      summary: 'Adds replay/blind evaluation, exact-revision promotion tokens, and canary rollback. Requires full host gate + 7-day soak.'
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
      title: 'Canary rollback & 7-day host soak',
      question: 'Is canary rollback armed and has the host completed the AUTONOMOUS_HOST_GATE checklist and 7-day soak?',
      requiredFor: ['autonomous'],
      remediation: 'Complete isolated host-gate tests, canary rollback verification, and a 7-day soak.'
    }
  ];

  var CONTROL_STATES = ['verified', 'partial', 'missing', 'unknown'];

  function evaluateIntegration(input) {
    var host = HOSTS[input && input.host] || HOSTS.unknown;
    var mode = MODES[input && input.mode] || MODES.manual;
    var rawControls = (input && input.controls) || {};

    var controls = {};
    CONTROLS.forEach(function (c) {
      var val = rawControls[c.id];
      controls[c.id] = CONTROL_STATES.indexOf(val) !== -1 ? val : 'unknown';
    });

    var modeSupported = host.supportedModes.indexOf(mode.id) !== -1;
    var blockers = [];
    var warnings = [];
    var verifiedCount = 0;

    CONTROLS.forEach(function (c) {
      var state = controls[c.id];
      if (state === 'verified') verifiedCount++;
      var isMandatory = c.requiredFor.indexOf(mode.id) !== -1;
      if (isMandatory && state !== 'verified') {
        blockers.push({
          id: c.id,
          title: c.title,
          state: state,
          action: c.remediation
        });
      } else if (!isMandatory && (state === 'missing' || state === 'unknown')) {
        warnings.push({
          id: c.id,
          title: c.title,
          state: state,
          action: c.remediation
        });
      }
    });

    var verdictCode;
    var verdictLabel;
    var verdictDetail;

    if (!modeSupported) {
      verdictCode = 'UNSUPPORTED_MODE';
      verdictLabel = 'Mode not supported on this host';
      verdictDetail = host.name + ' supports only: ' + host.supportedModes.join(', ') + '. Switch to Manual mode or choose a host with local hook/runtime support.';
    } else if (mode.id === 'manual') {
      verdictCode = 'MANUAL_READY';
      verdictLabel = 'Manual / selective mode ready';
      verdictDetail = 'Manual control is a valid, safe operating mode — not inferior by definition. No background hooks or autonomous promotion are enabled.';
    } else if (mode.id === 'tactical') {
      if (blockers.length > 0) {
        verdictCode = 'GATED_HOLD';
        verdictLabel = 'Hold tactical opt-in until controls are verified';
        verdictDetail = 'Mandatory tactical controls (privacy allowlist, selectivity, thin adapter) cannot be averaged away. Self-reporting is not conformance evidence.';
      } else {
        verdictCode = 'TACTICAL_ELIGIBLE';
        verdictLabel = 'Eligible for opt-in tactical Joker';
        verdictDetail = 'Proceed with explicit opt-in and local verification. Tactical receipts remain observations only and grant no promotion authority.';
      }
    } else {
      // autonomous
      if (blockers.length > 0) {
        verdictCode = 'AUTONOMOUS_BLOCKED';
        verdictLabel = 'Autonomous mode BLOCKED — mandatory gates unverified';
        verdictDetail = 'All six mandatory controls, AUTONOMOUS_HOST_GATE verification, and a 7-day soak are required. Missing or unknown controls cannot be averaged away.';
      } else {
        verdictCode = 'AUTONOMOUS_READY_FOR_GATE_AUDIT';
        verdictLabel = 'Self-reported controls complete — independent audit required';
        verdictDetail = 'Browser self-reporting never establishes conformance or authorization. Confirm AUTONOMOUS_HOST_GATE.md evidence and 7-day soak logs in your repo.';
      }
    }

    var requiredEvidence = [
      { label: 'Installation guide (INSTALL.md)', url: 'https://github.com/rrpauls/esra-agents/blob/main/INSTALL.md' },
      { label: 'Installation verification', url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/INSTALLATION-VERIFICATION.md' },
      { label: 'Autonomous host gate', url: 'https://github.com/rrpauls/esra-agents/blob/main/docs/AUTONOMOUS_HOST_GATE.md' },
      { label: 'Autonomous Agent Profile (ESRA 1.2)', url: 'https://github.com/rrpauls/esra/blob/main/docs/ESRA_Autonomous_Agent_Profile.md' }
    ];

    var briefLines = [
      '# ESRA Integration Brief',
      '',
      '- **Host:** ' + host.name + ' (`' + host.id + '`)',
      '- **Intended Mode:** ' + mode.label + ' (`' + mode.id + '`)',
      '- **Verdict:** ' + verdictLabel + ' (`' + verdictCode + '`)',
      '- **Hooks / Runtime:** ' + host.hooks + ' / ' + host.runtime,
      '- **Canonical Sources:** `rrpauls/esra` (`f92ab2b`), `rrpauls/esra-agents` (`1044a61`)',
      '',
      '> Note: Browser-generated brief from local self-report. Self-reporting never establishes conformance, authorization, or autonomous readiness.',
      '',
      '## Host Verification & Caveats',
      '- **Verified status:** ' + host.verification,
      '- **Caveats:** ' + host.caveats,
      '',
      '## Integration Steps',
      host.steps.map(function (s, idx) { return (idx + 1) + '. ' + s; }).join('\n'),
      '',
      '## Control & Evidence Status (' + verifiedCount + ' / ' + CONTROLS.length + ' self-reported verified)',
      CONTROLS.map(function (c) {
        return '- `' + c.id + '` (' + c.title + '): **' + controls[c.id].toUpperCase() + '**';
      }).join('\n')
    ];

    if (blockers.length > 0) {
      briefLines.push('', '## Mandatory Blockers');
      blockers.forEach(function (b) {
        briefLines.push('- **' + b.title + '** (`' + b.state + '`): ' + b.action);
      });
    }

    if (warnings.length > 0) {
      briefLines.push('', '## Additional Hardening Notes');
      warnings.forEach(function (w) {
        briefLines.push('- **' + w.title + '** (`' + w.state + '`): ' + w.action);
      });
    }

    briefLines.push(
      '',
      '## Required Reference Docs',
      requiredEvidence.map(function (e) { return '- [' + e.label + '](' + e.url + ')'; }).join('\n')
    );

    return {
      host: host,
      mode: mode,
      modeSupported: modeSupported,
      controls: controls,
      verifiedCount: verifiedCount,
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
    HOSTS: HOSTS,
    MODES: MODES,
    CONTROLS: CONTROLS,
    CONTROL_STATES: CONTROL_STATES,
    evaluateIntegration: evaluateIntegration
  };
}));
