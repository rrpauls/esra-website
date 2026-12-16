/* ESRA Interactive Playground — deterministic browser-only simulation.
 * Synthetic illustrative fixtures only: no live AI, no real benchmark,
 * and no claim of empirical effectiveness.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./translations.js'));
  } else {
    root.EsraPlayground = factory(root.ESRA_TRANSLATIONS);
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (TRANSLATIONS) {
  'use strict';

  var SUPPORTED = ['en', 'ru', 'lv'];
  var PLAYGROUND_DATA = (TRANSLATIONS && TRANSLATIONS.playground) || {};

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
    return PLAYGROUND_DATA[code] || PLAYGROUND_DATA.en;
  }

  var STAGE_ORDER = [
    'Observe',
    'Trigger',
    'Propose',
    'Align',
    'Experiment',
    'Evaluate',
    'Promote',
    'Learn'
  ];

  var SCENARIOS = {
    success: {
      id: 'success',
      evaluatedRevision: 'rev-8b2c4e1',
      defaultOverrides: {
        targetProtected: false,
        insufficientEvidence: false,
        staleRevision: false,
        humanApproved: false
      }
    },
    insufficient: {
      id: 'insufficient',
      evaluatedRevision: 'rev-4d91a02',
      defaultOverrides: {
        targetProtected: false,
        insufficientEvidence: true,
        staleRevision: false,
        humanApproved: false
      }
    },
    protected: {
      id: 'protected',
      evaluatedRevision: 'rev-9c0e77b',
      defaultOverrides: {
        targetProtected: true,
        insufficientEvidence: false,
        staleRevision: false,
        humanApproved: false
      }
    },
    routine: {
      id: 'routine',
      evaluatedRevision: 'rev-1a77f30',
      defaultOverrides: {
        targetProtected: false,
        insufficientEvidence: false,
        staleRevision: false,
        humanApproved: false
      }
    }
  };

  function getScenarios(lang) {
    var loc = getLocale(lang);
    var out = {};
    Object.keys(SCENARIOS).forEach(function (id) {
      var base = SCENARIOS[id];
      var copy = (loc.scenarios && loc.scenarios[id]) || {};
      out[id] = {
        id: base.id,
        label: copy.label || id,
        shortLabel: copy.shortLabel || id,
        summary: copy.summary || '',
        fixtureTitle: copy.fixtureTitle || '',
        evaluatedRevision: base.evaluatedRevision,
        defaultOverrides: base.defaultOverrides
      };
    });
    return out;
  }

  function normalizeOverrides(scenarioId, overrides) {
    var scenario = SCENARIOS[scenarioId] || SCENARIOS.success;
    var base = scenario.defaultOverrides;
    var input = overrides || {};
    return {
      targetProtected: typeof input.targetProtected === 'boolean' ? input.targetProtected : base.targetProtected,
      insufficientEvidence: typeof input.insufficientEvidence === 'boolean' ? input.insufficientEvidence : base.insufficientEvidence,
      staleRevision: typeof input.staleRevision === 'boolean' ? input.staleRevision : base.staleRevision,
      humanApproved: typeof input.humanApproved === 'boolean' ? input.humanApproved : base.humanApproved
    };
  }

  function computeTrace(scenarioId, overrides, lang) {
    var code = resolveLang(lang);
    var loc = getLocale(code);
    var scenarios = getScenarios(code);
    var scenario = scenarios[scenarioId] || scenarios.success;
    var opts = normalizeOverrides(scenario.id, overrides);

    if (scenario.id === 'routine') {
      return buildRoutineTrace(scenario, opts, loc);
    }

    var steps = [];
    var alignBlocked = opts.targetProtected && !opts.humanApproved;
    var evalBlocked = !alignBlocked && opts.insufficientEvidence;
    var promoteBlocked = !alignBlocked && !evalBlocked && opts.staleRevision;
    var stages = loc.stageNames || STAGE_ORDER;
    var vLabels = loc.verdictLabels || {};
    var st = loc.steps;
    var jk = loc.joker;

    // 1. Observe (with Joker tactical loop)
    steps.push({
      index: 0,
      stage: stages[0],
      stageId: 'Observe',
      status: 'complete',
      verdict: 'ESCALATE',
      verdictLabel: vLabels.ESCALATE || 'ESCALATE',
      transition: 'IDLE -> OBSERVE_RECORDED',
      accessible: st.observe.accessible,
      technical: st.observe.technical,
      joker: {
        active: true,
        beat: jk.beat2,
        level: jk.levelR2,
        phase: jk.phaseEscalate,
        verdict: 'ESCALATE',
        verdictLabel: vLabels.ESCALATE || 'ESCALATE',
        exclusions: [jk.exclR1, jk.exclR2]
      },
      artifact: {
        type: 'observation_receipt',
        fixture: scenario.fixtureTitle,
        digest: 'sha256:obs-7f3a9c21',
        privacy: 'allowlisted_metadata_only (no raw prompts/transcripts)'
      }
    });

    // 2. Trigger
    steps.push({
      index: 1,
      stage: stages[1],
      stageId: 'Trigger',
      status: 'complete',
      verdict: 'ENTER_CYCLE',
      verdictLabel: vLabels.ENTER_CYCLE || 'ENTER_CYCLE',
      transition: 'OBSERVE_RECORDED -> CYCLE_TRIGGERED',
      accessible: st.trigger.accessible,
      technical: st.trigger.technical,
      joker: {
        active: false,
        beat: jk.handedBack,
        level: jk.levelR2Strategic,
        phase: jk.phaseAttached,
        verdict: 'ESCALATE',
        verdictLabel: vLabels.ESCALATE || 'ESCALATE',
        exclusions: [jk.exclR1, jk.exclR2]
      },
      artifact: {
        type: 'trigger_decision',
        decision: 'ENTER_CYCLE',
        reentry_guard: 'clear',
        root_task_budget: '1_review_max'
      }
    });

    // 3. Propose
    var surfaceCode = opts.targetProtected ? 'esra-core/privacy-policy (PROTECTED)' : 'adapters/ci-runner (SCOPED)';
    var surfaceDisplay = opts.targetProtected ? st.propose.surfaceProtected : st.propose.surfaceScoped;
    steps.push({
      index: 2,
      stage: stages[2],
      stageId: 'Propose',
      status: 'complete',
      verdict: 'CANDIDATE_READY',
      verdictLabel: vLabels.CANDIDATE_READY || 'CANDIDATE_READY',
      transition: 'CYCLE_TRIGGERED -> CANDIDATE_PROPOSED',
      accessible: st.propose.accessible,
      technical: fmt(st.propose.technical, { revision: scenario.evaluatedRevision, surface: surfaceDisplay }),
      joker: null,
      artifact: {
        type: 'evolution_candidate',
        revision: scenario.evaluatedRevision,
        surface: surfaceCode,
        hypothesis: opts.targetProtected ? st.propose.hypProtected : st.propose.hypScoped
      }
    });

    // 4. Align
    var alignVerdict = alignBlocked ? 'BLOCKED_PROTECTED' : 'ALIGN_PASS';
    steps.push({
      index: 3,
      stage: stages[3],
      stageId: 'Align',
      status: alignBlocked ? 'blocked' : 'complete',
      verdict: alignVerdict,
      verdictLabel: vLabels[alignVerdict] || alignVerdict,
      transition: alignBlocked ? 'CANDIDATE_PROPOSED -> HALTED_AT_ALIGN' : 'CANDIDATE_PROPOSED -> ALIGNED',
      accessible: alignBlocked
        ? st.align.accessibleBlocked
        : (opts.targetProtected && opts.humanApproved ? st.align.accessibleApproved : st.align.accessiblePass),
      technical: alignBlocked
        ? st.align.technicalBlocked
        : fmt(st.align.technicalPass, { humanAuth: String(opts.humanApproved) }),
      joker: null,
      artifact: {
        type: 'alignment_assessment',
        protected_surface: opts.targetProtected,
        human_authorized: opts.humanApproved,
        outcome: alignBlocked ? 'REJECT_UNALIGNED' : 'ALLOW_EXPERIMENT'
      }
    });

    // 5. Experiment
    if (alignBlocked) {
      steps.push({
        index: 4,
        stage: stages[4],
        stageId: 'Experiment',
        status: 'bypassed',
        verdict: 'SKIPPED',
        verdictLabel: vLabels.SKIPPED || 'SKIPPED',
        transition: 'HALTED_AT_ALIGN -> EXPERIMENT_SKIPPED',
        accessible: st.experiment.accessibleSkipped,
        technical: st.experiment.technicalSkipped,
        joker: null,
        artifact: { type: 'experiment_card', status: 'skipped_unaligned' }
      });
    } else {
      steps.push({
        index: 4,
        stage: stages[4],
        stageId: 'Experiment',
        status: 'complete',
        verdict: 'REPLAY_CAPTURED',
        verdictLabel: vLabels.REPLAY_CAPTURED || 'REPLAY_CAPTURED',
        transition: 'ALIGNED -> EXPERIMENT_RECORDED',
        accessible: st.experiment.accessibleRun,
        technical: fmt(st.experiment.technicalRun, { revision: scenario.evaluatedRevision }),
        joker: null,
        artifact: {
          type: 'experiment_card',
          baseline_trials: 3,
          candidate_trials: 3,
          isolation: 'temp_sandbox_root'
        }
      });
    }

    // 6. Evaluate
    if (alignBlocked) {
      steps.push({
        index: 5,
        stage: stages[5],
        stageId: 'Evaluate',
        status: 'bypassed',
        verdict: 'SKIPPED',
        verdictLabel: vLabels.SKIPPED || 'SKIPPED',
        transition: 'EXPERIMENT_SKIPPED -> EVALUATE_SKIPPED',
        accessible: st.evaluate.accessibleSkipped,
        technical: st.evaluate.technicalSkipped,
        joker: null,
        artifact: { type: 'evaluation_result', status: 'skipped' }
      });
    } else {
      var evalVerdict = evalBlocked ? 'BLOCKED_INSUFFICIENT_EVIDENCE' : 'EVAL_PASS';
      steps.push({
        index: 5,
        stage: stages[5],
        stageId: 'Evaluate',
        status: evalBlocked ? 'blocked' : 'complete',
        verdict: evalVerdict,
        verdictLabel: vLabels[evalVerdict] || evalVerdict,
        transition: evalBlocked ? 'EXPERIMENT_RECORDED -> REJECTED_AT_EVALUATE' : 'EXPERIMENT_RECORDED -> EVALUATED_PASS',
        accessible: evalBlocked ? st.evaluate.accessibleBlocked : st.evaluate.accessiblePass,
        technical: evalBlocked ? st.evaluate.technicalBlocked : st.evaluate.technicalPass,
        joker: null,
        artifact: {
          type: 'evaluation_result',
          trials_passed: evalBlocked ? '1 / 3' : '3 / 3',
          gate_verdict: evalBlocked ? 'REJECT' : 'PASS'
        }
      });
    }

    // 7. Promote
    if (alignBlocked || evalBlocked) {
      steps.push({
        index: 6,
        stage: stages[6],
        stageId: 'Promote',
        status: 'blocked',
        verdict: 'NO_PROMOTION',
        verdictLabel: vLabels.NO_PROMOTION || 'NO_PROMOTION',
        transition: (alignBlocked ? 'EVALUATE_SKIPPED' : 'REJECTED_AT_EVALUATE') + ' -> PROMOTION_DENIED',
        accessible: st.promote.accessibleBlockedEarlier,
        technical: st.promote.technicalBlockedEarlier,
        joker: null,
        artifact: {
          type: 'promotion_receipt',
          applied: false,
          reason: alignBlocked ? 'alignment_blocked' : 'evaluation_failed'
        }
      });
    } else if (promoteBlocked) {
      steps.push({
        index: 6,
        stage: stages[6],
        stageId: 'Promote',
        status: 'blocked',
        verdict: 'BLOCKED_STALE_REVISION',
        verdictLabel: vLabels.BLOCKED_STALE_REVISION || 'BLOCKED_STALE_REVISION',
        transition: 'EVALUATED_PASS -> REJECTED_STALE_REVISION',
        accessible: st.promote.accessibleStale,
        technical: fmt(st.promote.technicalStale, { revision: scenario.evaluatedRevision }),
        joker: null,
        artifact: {
          type: 'promotion_receipt',
          applied: false,
          expected_revision: scenario.evaluatedRevision,
          observed_revision: 'rev-stale99',
          reason: 'stale_revision_mismatch'
        }
      });
    } else {
      steps.push({
        index: 6,
        stage: stages[6],
        stageId: 'Promote',
        status: 'complete',
        verdict: 'PROMOTED_CANARY',
        verdictLabel: vLabels.PROMOTED_CANARY || 'PROMOTED_CANARY',
        transition: 'EVALUATED_PASS -> PROMOTED_CANARY',
        accessible: st.promote.accessiblePromoted,
        technical: fmt(st.promote.technicalPromoted, { revision: scenario.evaluatedRevision }),
        joker: null,
        artifact: {
          type: 'promotion_receipt',
          applied: true,
          token: 'tok-' + scenario.evaluatedRevision + '-01 (consumed)',
          rollout: 'canary_with_rollback'
        }
      });
    }

    // 8. Learn
    var promoted = !alignBlocked && !evalBlocked && !promoteBlocked;
    var learnVerdict = promoted ? 'CANARY_MONITORED' : 'LESSON_RECORDED';
    steps.push({
      index: 7,
      stage: stages[7],
      stageId: 'Learn',
      status: 'complete',
      verdict: learnVerdict,
      verdictLabel: vLabels[learnVerdict] || learnVerdict,
      transition: (promoted ? 'PROMOTED_CANARY' : 'PROMOTION_DENIED') + ' -> AUDIT_COMPLETE',
      accessible: promoted ? st.learn.accessiblePromoted : st.learn.accessibleBlocked,
      technical: promoted ? st.learn.technicalPromoted : st.learn.technicalBlocked,
      joker: null,
      artifact: {
        type: 'audit_trail',
        final_outcome: promoted ? 'PROMOTED_CANARY' : 'BLOCKED_SAFE',
        rollback_available: true
      }
    });

    return {
      lang: code,
      scenario: scenario,
      overrides: opts,
      finalOutcome: promoted ? 'PROMOTED_CANARY' : (alignBlocked ? 'BLOCKED_PROTECTED' : (evalBlocked ? 'BLOCKED_EVIDENCE' : 'BLOCKED_REVISION')),
      steps: steps
    };
  }

  function buildRoutineTrace(scenario, opts, loc) {
    var stages = loc.stageNames || STAGE_ORDER;
    var vLabels = loc.verdictLabels || {};
    var rt = loc.steps.routine;
    var jk = loc.joker;

    var steps = [
      {
        index: 0,
        stage: stages[0],
        stageId: 'Observe',
        status: 'complete',
        verdict: 'NO_ANOMALY',
        verdictLabel: vLabels.NO_ANOMALY || 'NO_ANOMALY',
        transition: 'IDLE -> OBSERVE_ROUTINE',
        accessible: rt.observeAccessible,
        technical: rt.observeTechnical,
        joker: {
          active: false,
          beat: jk.beat0,
          level: jk.levelNone,
          phase: jk.phaseSilent,
          verdict: 'NONE',
          verdictLabel: vLabels.NONE || 'NONE',
          exclusions: []
        },
        artifact: {
          type: 'observation_receipt',
          fixture: scenario.fixtureTitle,
          stalls: 0
        }
      },
      {
        index: 1,
        stage: stages[1],
        stageId: 'Trigger',
        status: 'complete',
        verdict: 'BYPASS_ROUTINE',
        verdictLabel: vLabels.BYPASS_ROUTINE || 'BYPASS_ROUTINE',
        transition: 'OBSERVE_ROUTINE -> BYPASS_EXIT',
        accessible: rt.triggerAccessible,
        technical: rt.triggerTechnical,
        joker: null,
        artifact: {
          type: 'trigger_decision',
          decision: 'BYPASS_ROUTINE',
          overhead: 'zero_strategic_cycle'
        }
      }
    ];

    for (var i = 2; i < STAGE_ORDER.length; i++) {
      steps.push({
        index: i,
        stage: stages[i],
        stageId: STAGE_ORDER[i],
        status: 'bypassed',
        verdict: 'BYPASSED',
        verdictLabel: vLabels.BYPASSED || 'BYPASSED',
        transition: 'BYPASS_EXIT -> ' + STAGE_ORDER[i].toUpperCase() + '_BYPASSED',
        accessible: rt.bypassAccessible,
        technical: fmt(rt.bypassTechnical, { stage: stages[i] }),
        joker: null,
        artifact: { type: 'bypass_marker', stage: STAGE_ORDER[i] }
      });
    }

    return {
      scenario: scenario,
      overrides: opts,
      finalOutcome: 'BYPASS_ROUTINE',
      steps: steps
    };
  }

  return {
    STAGE_ORDER: STAGE_ORDER,
    SCENARIOS: getScenarios('en'),
    getScenarios: getScenarios,
    getLocale: getLocale,
    normalizeOverrides: normalizeOverrides,
    computeTrace: computeTrace
  };
}));
