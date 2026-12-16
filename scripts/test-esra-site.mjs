import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playground = require('../dist/playground.js');
const navigator = require('../dist/navigator.js');

export function runEsraSiteTests() {
  let count = 0;

  // 1. Playground: successful bounded cycle reaches PROMOTED_CANARY
  const successTrace = playground.computeTrace('success');
  assert.equal(successTrace.steps.length, 8);
  assert.equal(successTrace.finalOutcome, 'PROMOTED_CANARY');
  assert.equal(successTrace.steps[0].joker.verdict, 'ESCALATE');
  assert.equal(successTrace.steps[6].verdict, 'PROMOTED_CANARY');
  count++;

  // 2. Playground: insufficient evidence blocks at Evaluate and denies Promote
  const insufficientTrace = playground.computeTrace('insufficient');
  assert.equal(insufficientTrace.finalOutcome, 'BLOCKED_EVIDENCE');
  assert.equal(insufficientTrace.steps[5].status, 'blocked');
  assert.equal(insufficientTrace.steps[5].verdict, 'BLOCKED_INSUFFICIENT_EVIDENCE');
  assert.equal(insufficientTrace.steps[6].verdict, 'NO_PROMOTION');
  count++;

  // 3. Playground: protected surface without human approval blocks at Align and skips Experiment
  const protectedTrace = playground.computeTrace('protected');
  assert.equal(protectedTrace.finalOutcome, 'BLOCKED_PROTECTED');
  assert.equal(protectedTrace.steps[3].status, 'blocked');
  assert.equal(protectedTrace.steps[3].verdict, 'BLOCKED_PROTECTED');
  assert.equal(protectedTrace.steps[4].status, 'bypassed');
  count++;

  // 4. Playground: protected surface WITH explicit human approval + stale revision blocks at Promote
  const staleTrace = playground.computeTrace('protected', {
    targetProtected: true,
    humanApproved: true,
    staleRevision: true
  });
  assert.equal(staleTrace.finalOutcome, 'BLOCKED_REVISION');
  assert.equal(staleTrace.steps[3].verdict, 'ALIGN_PASS');
  assert.equal(staleTrace.steps[6].verdict, 'BLOCKED_STALE_REVISION');
  count++;

  // 5. Playground: routine task bypasses at Trigger without starting strategic cycle
  const routineTrace = playground.computeTrace('routine');
  assert.equal(routineTrace.finalOutcome, 'BYPASS_ROUTINE');
  assert.equal(routineTrace.steps[1].verdict, 'BYPASS_ROUTINE');
  assert.equal(routineTrace.steps[2].status, 'bypassed');
  assert.equal(routineTrace.steps[0].joker.active, false);
  count++;

  // 6. Navigator: web-only host rejects autonomous mode
  const webAuto = navigator.evaluateIntegration({
    host: 'web-only',
    mode: 'autonomous',
    controls: {
      selectivity: 'verified',
      evaluation: 'verified',
      revision: 'verified',
      privacy: 'verified',
      adapter: 'verified',
      soak: 'verified'
    }
  });
  assert.equal(webAuto.modeSupported, false);
  assert.equal(webAuto.verdict.code, 'UNSUPPORTED_MODE');
  count++;

  // 7. Navigator: manual mode is valid, never inferior, and has no irrelevant warnings or 0/6 score
  const manualRes = navigator.evaluateIntegration({
    host: 'unknown',
    mode: 'manual',
    controls: {}
  });
  assert.equal(manualRes.verdict.code, 'MANUAL_READY');
  assert.match(manualRes.verdict.detail, /not inferior by definition/i);
  assert.equal(manualRes.blockers.length, 0);
  assert.equal(manualRes.warnings.length, 0);
  assert.equal(manualRes.requiredCount, 0);
  assert.match(manualRes.applicableSummary, /0 required gates/);
  assert.doesNotMatch(manualRes.markdownBrief, /0 \/ 6/);
  count++;

  // 8. Navigator: autonomous mode cannot average away a single missing/unknown mandatory gate (on supported host)
  const partialAuto = navigator.evaluateIntegration({
    host: 'hermes',
    mode: 'autonomous',
    controls: {
      selectivity: 'verified',
      evaluation: 'verified',
      revision: 'verified',
      privacy: 'verified',
      adapter: 'verified',
      soak: 'unknown'
    }
  });
  assert.equal(partialAuto.verdict.code, 'AUTONOMOUS_BLOCKED');
  assert.equal(partialAuto.blockers.length, 1);
  assert.equal(partialAuto.blockers[0].id, 'soak');
  assert.match(partialAuto.markdownBrief, /Autonomous mode BLOCKED/);
  assert.ok(partialAuto.unknowns.includes(partialAuto.blockers[0].title));
  count++;

  // 9. Navigator: cline pre-stop audit caveat is surfaced
  const clineRes = navigator.evaluateIntegration({
    host: 'cline',
    mode: 'tactical',
    controls: {
      selectivity: 'verified',
      privacy: 'verified',
      adapter: 'verified',
      evaluation: 'not_applicable',
      revision: 'not_applicable',
      soak: 'not_applicable'
    }
  });
  assert.equal(clineRes.verdict.code, 'TACTICAL_ELIGIBLE');
  assert.equal(clineRes.requiredCount, 3);
  assert.equal(clineRes.requiredVerifiedCount, 3);
  assert.equal(clineRes.optionalImprovements.length, 0);
  assert.match(clineRes.host.caveats, /pre-stop audit is unsupported/i);
  count++;

  // 10. Navigator: N/A cannot waive a mandatory gate
  const naMandatory = navigator.evaluateIntegration({
    host: 'codex',
    mode: 'tactical',
    controls: {
      selectivity: 'not_applicable',
      privacy: 'verified',
      adapter: 'verified'
    }
  });
  assert.equal(naMandatory.verdict.code, 'GATED_HOLD');
  assert.equal(naMandatory.blockers.length, 1);
  assert.equal(naMandatory.blockers[0].state, 'not_applicable');
  assert.match(naMandatory.blockers[0].action, /cannot waive a mandatory control/i);
  count++;

  // 11. Navigator: CLI hosts without native autonomous controller reject autonomous mode with safe alternative steps
  const codexAuto = navigator.evaluateIntegration({
    host: 'codex',
    mode: 'autonomous',
    controls: {
      selectivity: 'verified',
      evaluation: 'verified',
      revision: 'verified',
      privacy: 'verified',
      adapter: 'verified',
      soak: 'verified'
    }
  });
  assert.equal(codexAuto.modeSupported, false);
  assert.equal(codexAuto.verdict.code, 'UNSUPPORTED_MODE');
  assert.match(codexAuto.steps[0], /Do not enable/i);
  assert.match(codexAuto.markdownBrief, /Safe Alternative Steps/);
  count++;

  // 12. Navigator: all self-reported controls verified still requires independent audit and cross-host qualification
  const hermesReady = navigator.evaluateIntegration({
    host: 'hermes',
    mode: 'autonomous',
    revision: '1044a61',
    controls: {
      selectivity: 'verified',
      evaluation: 'verified',
      revision: 'verified',
      privacy: 'verified',
      adapter: 'verified',
      soak: 'verified'
    }
  });
  assert.equal(hermesReady.verdict.code, 'AUTONOMOUS_READY_FOR_GATE_AUDIT');
  assert.equal(hermesReady.scope.key, 'hermes::autonomous::1044a61');
  assert.match(hermesReady.verdict.detail, /self-reported pending independent audit/i);
  assert.match(hermesReady.markdownBrief, /a39573c/);
  assert.match(hermesReady.markdownBrief, /1044a61/);
  count++;

  // 13. Localized Playground and Navigator smoke tests across en, ru, lv
  const translations = require('../dist/translations.js');
  for (const lang of ['en', 'ru', 'lv']) {
    const cycle = translations.cycleStages[lang];
    assert.equal(cycle.stages.length, 8);
    for (const scId of ['success', 'insufficient', 'protected', 'routine']) {
      for (const overrides of [
        {},
        { targetProtected: true, humanApproved: false },
        { targetProtected: true, humanApproved: true, staleRevision: true },
        { insufficientEvidence: true }
      ]) {
        const trace = playground.computeTrace(scId, overrides, lang);
        assert.equal(trace.steps.length, 8);
        for (const step of trace.steps) {
          assert.ok(step.stage && !/\{[a-zA-Z0-9_]+\}/.test(step.accessible), `Missing template substitution in ${lang}/${scId}`);
          assert.ok(!/\{[a-zA-Z0-9_]+\}/.test(step.technical), `Missing technical substitution in ${lang}/${scId}`);
          assert.ok(step.verdictLabel && step.verdictLabel.length > 0);
        }
      }
    }
    const hosts = navigator.getHosts(lang);
    for (const hostId of Object.keys(hosts)) {
      for (const modeId of ['manual', 'tactical', 'autonomous']) {
        const res = navigator.evaluateIntegration({
          host: hostId,
          mode: modeId,
          controls: { selectivity: 'verified', privacy: 'partial', adapter: 'unknown', evaluation: 'not_applicable' },
          lang
        });
        assert.ok(res.verdict.label && !/\{[a-zA-Z0-9_]+\}/.test(res.verdict.detail));
        assert.ok(!/\{[a-zA-Z0-9_]+\}/.test(res.markdownBrief), `Unreplaced template in ${lang} brief for ${hostId}/${modeId}`);
        if (lang === 'lv') {
          assert.doesNotMatch(res.markdownBrief, /resursdator/i);
        }
      }
    }
  }
  count++;

  return count;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const passed = runEsraSiteTests();
  console.log(`Passed ${passed} deterministic playground and navigator tests.`);
}
