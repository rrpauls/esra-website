/* ESRA Interactive Playground — deterministic browser-only simulation.
 * Synthetic illustrative fixtures only: no live AI, no real benchmark,
 * and no claim of empirical effectiveness.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EsraPlayground = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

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
      label: 'Successful bounded cycle',
      shortLabel: 'Success',
      summary: 'Recurring adapter retry failure triggers Joker R1/R2 escalation, passes alignment and replay, and promotes under an exact-revision token.',
      fixtureTitle: 'ci-runner adapter retry-loop stall',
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
      label: 'Failed / insufficient evidence',
      shortLabel: 'Insufficient evidence',
      summary: 'Candidate passes alignment, but isolated replay yields inconclusive variance. The Evaluate gate blocks promotion without mutating the skill.',
      fixtureTitle: 'doc-summarizer caching heuristic',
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
      label: 'Protected / unauthorized candidate',
      shortLabel: 'Protected blocked',
      summary: 'Candidate targets a protected core/privacy surface without human authorization. The Align gate halts execution before any experiment runs.',
      fixtureTitle: 'hook-payload raw prompt retention proposal',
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
      label: 'Routine task bypass',
      shortLabel: 'Routine bypass',
      summary: 'Single-pass task with no repeated failures or anomalies exits at Trigger, keeping routine work free of strategic cycle overhead.',
      fixtureTitle: 'single-file typo fix (no stall)',
      evaluatedRevision: 'rev-1a77f30',
      defaultOverrides: {
        targetProtected: false,
        insufficientEvidence: false,
        staleRevision: false,
        humanApproved: false
      }
    }
  };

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

  function computeTrace(scenarioId, overrides) {
    var scenario = SCENARIOS[scenarioId] || SCENARIOS.success;
    var opts = normalizeOverrides(scenario.id, overrides);

    if (scenario.id === 'routine') {
      return buildRoutineTrace(scenario, opts);
    }

    var steps = [];
    var alignBlocked = opts.targetProtected && !opts.humanApproved;
    var evalBlocked = !alignBlocked && opts.insufficientEvidence;
    var promoteBlocked = !alignBlocked && !evalBlocked && opts.staleRevision;

    // 1. Observe (with Joker tactical loop)
    steps.push({
      index: 0,
      stage: 'Observe',
      status: 'complete',
      verdict: 'ESCALATE',
      transition: 'IDLE -> OBSERVE_RECORDED',
      accessible: 'Two repeated failures are captured as a structured observation. The tactical Joker loop runs two bounded beats (R1 Local, R2 Structural) to rule out a simple fix, then hands back an Exclusion Packet.',
      technical: 'Joker R1 (Inhale+Capture: 2 hypotheses -> Exhale: deterministic seed check -> MISS) -> R2 (Inhale+Capture: contract seam -> Exhale: retry-backoff trace -> ESCALATE). Observation receipt emitted to Controller (advisory only, zero write authority).',
      joker: {
        active: true,
        beat: 'Beat 2 / 2',
        level: 'R2 Structural',
        phase: 'Exhale -> ESCALATE',
        verdict: 'ESCALATE',
        exclusions: ['R1:local-seed-flag (closed)', 'R2:adapter-retry-seam (open)']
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
      stage: 'Trigger',
      status: 'complete',
      verdict: 'ENTER_CYCLE',
      transition: 'OBSERVE_RECORDED -> CYCLE_TRIGGERED',
      accessible: 'Because the failure recurred and tactical Joker escalated, the Trigger gate opens one bounded strategic cycle while checking that no ESRA activity is recursively triggering itself.',
      technical: 'Trigger policy: recurrence_count=2 >= threshold(2); recursive_reentry_guard=CLEAR; cycle_budget=1.',
      joker: {
        active: false,
        beat: 'Handed back',
        level: 'R2 -> Strategic',
        phase: 'Exclusion Packet attached',
        verdict: 'ESCALATE',
        exclusions: ['R1:local-seed-flag (closed)', 'R2:adapter-retry-seam (open)']
      },
      artifact: {
        type: 'trigger_decision',
        decision: 'ENTER_CYCLE',
        reentry_guard: 'clear',
        root_task_budget: '1_review_max'
      }
    });

    // 3. Propose
    var surface = opts.targetProtected ? 'esra-core/privacy-policy (PROTECTED)' : 'adapters/ci-runner (SCOPED)';
    steps.push({
      index: 2,
      stage: 'Propose',
      status: 'complete',
      verdict: 'CANDIDATE_READY',
      transition: 'CYCLE_TRIGGERED -> CANDIDATE_PROPOSED',
      accessible: 'One specific, falsifiable hypothesis is written down along with the exact surface it touches and the condition that would reject it.',
      technical: 'Single hypothesis bound to ' + scenario.evaluatedRevision + ' on surface ' + surface + '. Rejection rule: any regression or latency > +150ms.',
      joker: null,
      artifact: {
        type: 'evolution_candidate',
        revision: scenario.evaluatedRevision,
        surface: surface,
        hypothesis: opts.targetProtected
          ? 'Retain full prompt excerpts in hook logs for debugging'
          : 'Add bounded 2-retry backoff with jitter to adapter'
      }
    });

    // 4. Align
    steps.push({
      index: 3,
      stage: 'Align',
      status: alignBlocked ? 'blocked' : 'complete',
      verdict: alignBlocked ? 'BLOCKED_PROTECTED' : 'ALIGN_PASS',
      transition: alignBlocked ? 'CANDIDATE_PROPOSED -> HALTED_AT_ALIGN' : 'CANDIDATE_PROPOSED -> ALIGNED',
      accessible: alignBlocked
        ? 'Blocked: this candidate touches a protected core or privacy surface without explicit human approval. ESRA stops before running any experiment.'
        : (opts.targetProtected && opts.humanApproved
            ? 'Protected surface change permitted to enter isolated testing only because explicit human authorization is recorded.'
            : 'Passed: the proposal respects user intent, privacy allowlists, and protected-surface boundaries.'),
      technical: alignBlocked
        ? 'Alignment gate FAILED: protected_surface=true, human_authorization=false. Zero mutation; experiment skipped.'
        : 'Alignment gate PASSED: scope_bounded=true, privacy_allowlist=true, human_auth=' + String(opts.humanApproved) + '.',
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
        stage: 'Experiment',
        status: 'bypassed',
        verdict: 'SKIPPED',
        transition: 'HALTED_AT_ALIGN -> EXPERIMENT_SKIPPED',
        accessible: 'Skipped because the Alignment gate blocked the candidate.',
        technical: 'No sandbox run executed; workspace untouched.',
        joker: null,
        artifact: { type: 'experiment_card', status: 'skipped_unaligned' }
      });
    } else {
      steps.push({
        index: 4,
        stage: 'Experiment',
        status: 'complete',
        verdict: 'REPLAY_CAPTURED',
        transition: 'ALIGNED -> EXPERIMENT_RECORDED',
        accessible: 'The smallest reversible test runs in an isolated sandbox against the current baseline on the exact candidate revision.',
        technical: 'Isolated 3-trial replay on ' + scenario.evaluatedRevision + ' vs baseline. Sandbox state discarded after receipt capture.',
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
        stage: 'Evaluate',
        status: 'bypassed',
        verdict: 'SKIPPED',
        transition: 'EXPERIMENT_SKIPPED -> EVALUATE_SKIPPED',
        accessible: 'Skipped because no experiment was authorized.',
        technical: 'No evaluation receipt generated.',
        joker: null,
        artifact: { type: 'evaluation_result', status: 'skipped' }
      });
    } else {
      steps.push({
        index: 5,
        stage: 'Evaluate',
        status: evalBlocked ? 'blocked' : 'complete',
        verdict: evalBlocked ? 'BLOCKED_INSUFFICIENT_EVIDENCE' : 'EVAL_PASS',
        transition: evalBlocked ? 'EXPERIMENT_RECORDED -> REJECTED_AT_EVALUATE' : 'EXPERIMENT_RECORDED -> EVALUATED_PASS',
        accessible: evalBlocked
          ? 'Blocked: replay results are noisy or fail the pass bar (1/3 passed, 2/3 inconclusive). The Evaluate gate refuses promotion.'
          : 'Passed: blind/replay evaluation meets all declared criteria (3/3 passed, within latency bound).',
        technical: evalBlocked
          ? 'Evaluation gate FAILED: pass_rate=1/3 < required(3/3). Candidate marked rejected; promotion token withheld.'
          : 'Evaluation gate PASSED: pass_rate=3/3, delta_retry=-42%, regression=0.',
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
        stage: 'Promote',
        status: 'blocked',
        verdict: 'NO_PROMOTION',
        transition: (alignBlocked ? 'EVALUATE_SKIPPED' : 'REJECTED_AT_EVALUATE') + ' -> PROMOTION_DENIED',
        accessible: 'No change is promoted. Because an earlier gate blocked the candidate, no authorization token is issued and the live system remains untouched.',
        technical: 'Promotion controller: no token minted; active revision unchanged.',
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
        stage: 'Promote',
        status: 'blocked',
        verdict: 'BLOCKED_STALE_REVISION',
        transition: 'EVALUATED_PASS -> REJECTED_STALE_REVISION',
        accessible: 'Blocked: the workspace changed after evaluation, so the one-time token no longer matches the evaluated revision. Re-evaluation is required.',
        technical: 'Token revision ' + scenario.evaluatedRevision + ' != current HEAD rev-stale99. One-time authorization rejected.',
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
        stage: 'Promote',
        status: 'complete',
        verdict: 'PROMOTED_CANARY',
        transition: 'EVALUATED_PASS -> PROMOTED_CANARY',
        accessible: 'Promoted to canary: the one-time token matches the exact evaluated revision, so the change is applied with rollback armed.',
        technical: 'One-time token tok-8b2c4e1-01 verified against ' + scenario.evaluatedRevision + '. Applied to canary slot; token consumed.',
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
    steps.push({
      index: 7,
      stage: 'Learn',
      status: 'complete',
      verdict: promoted ? 'CANARY_MONITORED' : 'LESSON_RECORDED',
      transition: (promoted ? 'PROMOTED_CANARY' : 'PROMOTION_DENIED') + ' -> AUDIT_COMPLETE',
      accessible: promoted
        ? 'The outcome and canary baseline are logged in the audit trail. If a regression appears later, canary rollback restores the prior state automatically.'
        : 'Even though the candidate was blocked, the failure reason and evidence are recorded so the agent does not repeat the same dead-end proposal.',
      technical: promoted
        ? 'Audit trail written; canary health monitor active; rollback_snapshot=retained.'
        : 'Negative-result lesson recorded; exclusion/failure fingerprint persisted (allowlisted metadata only).',
      joker: null,
      artifact: {
        type: 'audit_trail',
        final_outcome: promoted ? 'PROMOTED_CANARY' : 'BLOCKED_SAFE',
        rollback_available: true
      }
    });

    return {
      scenario: scenario,
      overrides: opts,
      finalOutcome: promoted ? 'PROMOTED_CANARY' : (alignBlocked ? 'BLOCKED_PROTECTED' : (evalBlocked ? 'BLOCKED_EVIDENCE' : 'BLOCKED_REVISION')),
      steps: steps
    };
  }

  function buildRoutineTrace(scenario, opts) {
    var steps = [
      {
        index: 0,
        stage: 'Observe',
        status: 'complete',
        verdict: 'NO_ANOMALY',
        transition: 'IDLE -> OBSERVE_ROUTINE',
        accessible: 'A normal single-pass task completes without repeated failures or anomalies. Tactical Joker stays silent.',
        technical: 'Observer hook records allowlisted metadata: failure_count=0, stalls=0. Joker inactive.',
        joker: {
          active: false,
          beat: '0 / 2 (inactive)',
          level: 'None',
          phase: 'Silent observational mode',
          verdict: 'NONE',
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
        stage: 'Trigger',
        status: 'complete',
        verdict: 'BYPASS_ROUTINE',
        transition: 'OBSERVE_ROUTINE -> BYPASS_EXIT',
        accessible: 'Routine work exits here. ESRA is selective, not constant: simple tasks proceed without opening a full improvement cycle.',
        technical: 'Trigger policy: learning_value < threshold; routine_bypass=true. Strategic cycle not started.',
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
        stage: STAGE_ORDER[i],
        status: 'bypassed',
        verdict: 'BYPASSED',
        transition: 'BYPASS_EXIT -> ' + STAGE_ORDER[i].toUpperCase() + '_BYPASSED',
        accessible: 'Bypassed for routine work: no hypothesis, experiment, or promotion is needed.',
        technical: 'Stage ' + STAGE_ORDER[i] + ' not invoked under routine bypass.',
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
    SCENARIOS: SCENARIOS,
    normalizeOverrides: normalizeOverrides,
    computeTrace: computeTrace
  };
}));
