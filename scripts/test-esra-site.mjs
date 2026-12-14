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

  // 7. Navigator: manual mode is valid and never inferior
  const manualRes = navigator.evaluateIntegration({
    host: 'unknown',
    mode: 'manual',
    controls: {}
  });
  assert.equal(manualRes.verdict.code, 'MANUAL_READY');
  assert.match(manualRes.verdict.detail, /not inferior by definition/i);
  count++;

  // 8. Navigator: autonomous mode cannot average away a single missing/unknown mandatory gate
  const partialAuto = navigator.evaluateIntegration({
    host: 'codex',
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
  count++;

  // 9. Navigator: cline pre-stop audit caveat is surfaced
  const clineRes = navigator.evaluateIntegration({
    host: 'cline',
    mode: 'tactical',
    controls: {
      selectivity: 'verified',
      privacy: 'verified',
      adapter: 'verified'
    }
  });
  assert.equal(clineRes.verdict.code, 'TACTICAL_ELIGIBLE');
  assert.match(clineRes.host.caveats, /pre-stop audit is unsupported/i);
  count++;

  return count;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const passed = runEsraSiteTests();
  console.log(`Passed ${passed} deterministic playground and navigator tests.`);
}
