/* Shared browser initialization for index and assessment pages. */
if (document.querySelector('.stage-strip')) (function () {
      const lang = window.ESRA_I18N ? window.ESRA_I18N.getLang() : 'en';
      const cycleData = (window.ESRA_TRANSLATIONS && window.ESRA_TRANSLATIONS.cycleStages[lang]) || window.ESRA_TRANSLATIONS.cycleStages.en;
      const stages = cycleData.stages;
      const list = document.querySelector('.stage-strip');
      const orbitBtns = Array.from(document.querySelectorAll('[data-orbit-stage]'));
      const buttons = [];
      let active = 0;

      function selectStage(index) {
        active = (index + stages.length) % stages.length;
        const stage = stages[active];
        buttons.forEach((button, i) => {
          button.classList.toggle('active', i === active);
          if (i === active) button.setAttribute('aria-current', 'step');
          else button.removeAttribute('aria-current');
        });
        orbitBtns.forEach((orb, i) => {
          orb.classList.toggle('is-active', i === active);
        });
        const numStr = String(active + 1).padStart(2, '0');
        document.querySelector('#termIndex').textContent = window.ESRA_I18N.format(cycleData.ui.stageLabel, { number: numStr });
        document.querySelector('#termTitle').textContent = stage.title;
        document.querySelector('#termText').textContent = stage.text;
        document.querySelector('#termOutput').textContent = stage.output;
        document.querySelector('#termControl').textContent = stage.control;
      }

      stages.forEach((stage, index) => {
        const button = document.createElement('button');
        button.className = 'stage';
        button.type = 'button';

        const head = document.createElement('span');
        head.className = 'stage-head';
        const num = document.createElement('span');
        num.className = 'stage-num';
        num.textContent = String(index + 1).padStart(2, '0');
        const curr = document.createElement('span');
        curr.className = 'stage-current';
        curr.textContent = cycleData.ui.current;
        head.append(num, curr);

        const title = document.createElement('span');
        title.className = 'stage-title';
        title.textContent = stage.title;

        button.append(head, title);
        button.addEventListener('click', () => selectStage(index));
        list.appendChild(button);
        buttons.push(button);
      });

      orbitBtns.forEach(orb => {
        orb.addEventListener('click', () => {
          const idx = Number(orb.dataset.orbitStage);
          selectStage(idx);
          const cycleEl = document.getElementById('cycle');
          if (cycleEl) cycleEl.scrollIntoView();
        });
      });

      document.querySelector('#prev').addEventListener('click', () => selectStage(active - 1));
      document.querySelector('#next').addEventListener('click', () => selectStage(active + 1));
      selectStage(0);
    }());

if (document.getElementById('simScenarios')) (function () {
      const api = window.EsraPlayground;
      if (!api) return;
      const lang = window.ESRA_I18N ? window.ESRA_I18N.getLang() : 'en';
      const fmt = window.ESRA_I18N ? window.ESRA_I18N.format : (s => s);
      const loc = api.getLocale(lang);
      const scenarios = api.getScenarios(lang);
      const get = id => document.getElementById(id);
      const scenariosEl = get('simScenarios');
      const trackEl = get('simTrack');
      const optProtected = get('optProtected');
      const optInsufficient = get('optInsufficient');
      const optStale = get('optStale');
      const optHuman = get('optHumanApproved');
      const toggleInputs = [optProtected, optInsufficient, optStale, optHuman];
      const routineNote = document.createElement('p');
      routineNote.id = 'simRoutineNote';
      routineNote.className = 'sim-routine-note';
      routineNote.setAttribute('aria-live', 'polite');
      routineNote.hidden = true;
      get('simScenarios').parentNode.insertBefore(routineNote, get('simScenarios').nextSibling);

      let currentScenario = 'success';
      let currentStep = 0;

      function badgeClass(status, verdict) {
        if (status === 'blocked' || String(verdict).indexOf('BLOCK') !== -1 || verdict === 'NO_PROMOTION') return 'sim-badge blocked';
        if (status === 'bypassed' || String(verdict).indexOf('BYPASS') !== -1 || verdict === 'SKIPPED') return 'sim-badge bypass';
        if (status === 'complete') return 'sim-badge ok';
        return 'sim-badge';
      }

      function readOverrides() {
        return {
          targetProtected: optProtected.checked,
          insufficientEvidence: optInsufficient.checked,
          staleRevision: optStale.checked,
          humanApproved: optHuman.checked
        };
      }

      function applyDefaultOverrides(scenarioId) {
        const defaults = scenarios[scenarioId].defaultOverrides;
        optProtected.checked = defaults.targetProtected;
        optInsufficient.checked = defaults.insufficientEvidence;
        optStale.checked = defaults.staleRevision;
        optHuman.checked = defaults.humanApproved;
        const routine = scenarioId === 'routine';
        toggleInputs.forEach(el => {
          el.disabled = routine;
          el.closest('.sim-toggle').classList.toggle('is-not-applicable', routine);
        });
        routineNote.hidden = !routine;
        routineNote.textContent = routine
          ? ({
              en: 'Not applicable: routine bypass exits at Trigger; these gate overrides do not change the result.',
              ru: 'Не применимо: рутинный обход завершается на этапе запуска; эти переключатели не изменяют результат.',
              lv: 'Nav piemērojami: ikdienas apvedceļš beidzas palaišanas posmā; šie pārslēgumi rezultātu nemaina.'
            })[lang]
          : '';
      }

      function render() {
        const trace = api.computeTrace(currentScenario, readOverrides(), lang);
        if (currentStep >= trace.steps.length) currentStep = trace.steps.length - 1;
        if (currentStep < 0) currentStep = 0;

        Array.from(scenariosEl.children).forEach(btn => {
          const active = btn.dataset.scenario === currentScenario;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        trackEl.replaceChildren();
        trace.steps.forEach((step, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sim-step' + (idx === currentStep ? ' active' : '');
          if (idx === currentStep) btn.setAttribute('aria-current', 'step');

          const left = document.createElement('span');
          left.className = 'sim-step-name';
          left.textContent = String(idx + 1).padStart(2, '0') + '  ' + step.stage;

          const badge = document.createElement('span');
          badge.className = badgeClass(step.status, step.verdict);
          badge.textContent = step.verdict;
          badge.title = step.verdictLabel;

          btn.append(left, badge);
          btn.addEventListener('click', () => {
            currentStep = idx;
            render();
          });
          trackEl.append(btn);
        });

        const step = trace.steps[currentStep];
        get('simScenarioTitle').textContent = fmt(loc.ui.scenarioPrefix, { label: trace.scenario.label });
        get('simStepIndex').textContent = fmt(loc.ui.stagePrefix, { number: String(currentStep + 1).padStart(2, '0') });
        get('simStageTitle').textContent = step.stage;
        get('simVerdictBadge').className = badgeClass(step.status, step.verdict);
        get('simVerdictBadge').textContent = step.verdict;
        get('simVerdictSub').textContent = step.verdictLabel;
        get('simAccessible').textContent = step.accessible;
        get('simTechnical').textContent = fmt(loc.ui.transitionPrefix, { transition: step.transition, technical: step.technical });
        get('simArtifact').textContent = JSON.stringify(step.artifact, null, 2);

        const joker = step.joker || trace.steps[0].joker;
        get('jokerVerdict').className = badgeClass(joker.active ? 'active' : 'complete', joker.verdict);
        get('jokerVerdict').textContent = joker.verdict;
        get('jokerVerdictSub').textContent = joker.verdictLabel;
        get('jokerBeat').textContent = joker.beat;
        get('jokerLevel').textContent = joker.level;
        get('jokerPhase').textContent = joker.phase;
        const exclEl = get('jokerExclusions');
        exclEl.replaceChildren();
        if (joker.exclusions && joker.exclusions.length) {
          joker.exclusions.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            exclEl.append(li);
          });
        } else {
          const li = document.createElement('li');
          li.textContent = loc.ui.noExclusions;
          exclEl.append(li);
        }

        const logEl = get('simLog');
        logEl.replaceChildren();
        trace.steps.slice(0, currentStep + 1).forEach(s => {
          const li = document.createElement('li');
          li.textContent = s.stage + ': ' + s.transition + ' [' + s.verdict + ']';
          logEl.append(li);
        });
      }

      Object.keys(scenarios).forEach(id => {
        const sc = scenarios[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sim-tab';
        btn.dataset.scenario = id;
        btn.textContent = sc.shortLabel;
        btn.addEventListener('click', () => {
          currentScenario = id;
          currentStep = 0;
          applyDefaultOverrides(id);
          render();
        });
        scenariosEl.append(btn);
      });

      [optProtected, optInsufficient, optStale, optHuman].forEach(el => {
        el.addEventListener('change', render);
      });

      get('simPrev').addEventListener('click', () => {
        currentStep = (currentStep - 1 + 8) % 8;
        render();
      });
      get('simNext').addEventListener('click', () => {
        currentStep = (currentStep + 1) % 8;
        render();
      });
      get('simRunGate').addEventListener('click', () => {
        const trace = api.computeTrace(currentScenario, readOverrides(), lang);
        const firstBlocked = trace.steps.findIndex(s => s.status === 'blocked');
        const firstBypass = trace.steps.findIndex(s => s.verdict === 'BYPASS_ROUTINE');
        currentStep = firstBlocked !== -1 ? firstBlocked : (firstBypass !== -1 ? firstBypass : trace.steps.length - 1);
        render();
      });
      get('simReset').addEventListener('click', () => {
        currentStep = 0;
        applyDefaultOverrides(currentScenario);
        render();
      });

      applyDefaultOverrides(currentScenario);
      render();
    }());

if (document.getElementById('hostSelect')) (function () {
      const api = window.EsraNavigator;
      if (!api) return;
      const lang = window.ESRA_I18N ? window.ESRA_I18N.getLang() : 'en';
      const fmt = window.ESRA_I18N ? window.ESRA_I18N.format : (s => s);
      const loc = api.getLocale(lang);
      const hosts = api.getHosts(lang);
      const modes = api.getModes(lang);
      const controls = api.getControls(lang);

      const get = id => document.getElementById(id);
      const hostSelect = get('hostSelect');
      const modeList = get('modeList');
      const controlsList = get('controlsList');
      const prereqNote = get('prereqNote');
      const prereqPrompt = get('prereqPrompt');

      let selectedMode = 'manual';
      let controlStates = {};
      const scopeEvidence = {};
      const controlCards = {};
      const controlReqBadges = {};
      const modeSupportTags = {};

      function defaultControlStates() {
        const next = {};
        controls.forEach(c => { next[c.id] = 'missing'; });
        return next;
      }

      function getScopeKey() {
        return hostSelect.value + '::' + selectedMode;
      }

      function syncControlRadios() {
        controls.forEach(c => {
          const val = controlStates[c.id] || 'missing';
          const radio = controlsList.querySelector('input[name="ctrl-' + c.id + '"][value="' + val + '"]');
          if (radio) radio.checked = true;
        });
      }

      let activeScopeKey = '';

      function switchScope() {
        if (activeScopeKey) {
          scopeEvidence[activeScopeKey] = Object.assign({}, controlStates);
        }
        const nextKey = getScopeKey();
        activeScopeKey = nextKey;
        controlStates = scopeEvidence[nextKey]
          ? Object.assign({}, scopeEvidence[nextKey])
          : defaultControlStates();
        syncControlRadios();
        render();
      }

      controlStates = defaultControlStates();

      Object.keys(hosts).forEach(id => {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = hosts[id].name;
        hostSelect.append(opt);
      });

      activeScopeKey = getScopeKey();

      Object.keys(modes).forEach(id => {
        const m = modes[id];
        const label = document.createElement('label');
        label.className = 'mode-card';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'mode';
        radio.value = id;
        radio.checked = id === selectedMode;
        radio.addEventListener('change', () => {
          selectedMode = id;
          switchScope();
        });
        const title = document.createElement('strong');
        title.textContent = m.label;
        const small = document.createElement('small');
        small.textContent = m.summary;
        const tag = document.createElement('span');
        tag.className = 'mode-support-tag';
        modeSupportTags[id] = tag;
        label.append(radio, title, small, tag);
        modeList.append(label);
      });

      controls.forEach(c => {
        const card = document.createElement('div');
        card.className = 'control-card';
        controlCards[c.id] = card;
        const head = document.createElement('div');
        head.className = 'control-head';
        const h3 = document.createElement('h3');
        h3.textContent = c.title;
        const reqBadge = document.createElement('span');
        reqBadge.className = 'control-req';
        controlReqBadges[c.id] = reqBadge;
        head.append(h3, reqBadge);

        const p = document.createElement('p');
        p.textContent = c.question;
        const pills = document.createElement('div');
        pills.className = 'state-pills';
        pills.setAttribute('role', 'radiogroup');
        pills.setAttribute('aria-label', c.title);

        api.CONTROL_STATES.forEach(st => {
          const lbl = document.createElement('label');
          lbl.className = 'state-pill';
          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = 'ctrl-' + c.id;
          radio.value = st;
          radio.checked = controlStates[c.id] === st;
          radio.addEventListener('change', () => {
            controlStates[c.id] = st;
            scopeEvidence[activeScopeKey] = Object.assign({}, controlStates);
            render();
          });
          const span = document.createElement('span');
          span.textContent = loc.stateLabels[st];
          lbl.append(radio, span);
          pills.append(lbl);
        });

        card.append(head, p, pills);
        controlsList.append(card);
      });

      function renderHostMeta(result) {
        const metaEl = get('hostMeta');
        const labels = loc.ui.metaLabels;
        const rows = [
          [labels.supportedModes, result.supportedModeNames],
          [labels.notes, result.host.caveats]
        ];
        const dl = document.createElement('dl');
        dl.className = 'host-meta-list';
        rows.forEach(([k, v]) => {
          const row = document.createElement('div');
          row.className = 'host-meta-row';
          const dt = document.createElement('dt');
          dt.textContent = k;
          const dd = document.createElement('dd');
          dd.textContent = v;
          row.append(dt, dd);
          dl.append(row);
        });
        metaEl.replaceChildren(dl);
      }

      function render() {
        const result = api.evaluateIntegration({
          host: hostSelect.value,
          mode: selectedMode,
          controls: controlStates,
          lang: lang
        });

        get('hostHooksLabel').textContent = loc.ui.hooksPrefix + result.host.hooksLabel;
        renderHostMeta(result);

        Object.keys(modes).forEach(mId => {
          const tag = modeSupportTags[mId];
          const supported = result.host.supportedModes.indexOf(mId) !== -1;
          tag.textContent = supported ? loc.ui.modeSupportedTag : loc.ui.modeUnsupportedTag;
          tag.className = 'mode-support-tag ' + (supported ? 'supported' : 'unsupported');
        });

        get('modeSupportLabel').textContent = result.modeSupported
          ? fmt(loc.ui.supportedPrefix, { status: result.modeSupportDisplay })
          : loc.ui.unsupportedLabel;
        get('verifiedSummary').textContent = result.applicableSummary;
        get('ledgerMeta').textContent = result.applicableSummary;

        if (selectedMode === 'manual') {
          prereqPrompt.hidden = true;
          prereqNote.hidden = false;
          prereqNote.className = 'prereq-note';
          prereqNote.textContent = loc.ui.manualPrereqNote;
          controlsList.hidden = true;
        } else if (!result.modeSupported) {
          prereqPrompt.hidden = true;
          prereqNote.hidden = false;
          prereqNote.className = 'prereq-note unsupported';
          prereqNote.textContent = loc.ui.unsupportedPrereqNote;
          controlsList.hidden = true;
        } else {
          prereqPrompt.hidden = false;
          prereqNote.hidden = true;
          controlsList.hidden = false;
          controls.forEach(c => {
            const isReq = result.applicability[c.id] === 'required';
            controlCards[c.id].hidden = !isReq;
            const badge = controlReqBadges[c.id];
            badge.textContent = loc.ui.requiredBadge;
            badge.className = 'control-req required';
          });
        }

        const box = get('verdictBox');
        const code = result.verdict.code;
        box.className = 'verdict-box ' + (
          code === 'AUTONOMOUS_BLOCKED' || code === 'UNSUPPORTED_MODE' ? 'blocked' :
          code === 'GATED_HOLD' ? 'warn' : 'ok'
        );
        get('verdictLabel').textContent = result.verdict.label;
        get('verdictDetail').textContent = result.verdict.detail;

        get('stepsHeading').textContent = result.modeSupported ? loc.ui.stepsHeadingSupported : loc.ui.stepsHeadingUnsupported;
        const stepsEl = get('stepsList');
        stepsEl.replaceChildren();
        result.steps.forEach(step => {
          const li = document.createElement('li');
          li.textContent = step;
          stepsEl.append(li);
        });

        const blockersEl = get('blockersList');
        blockersEl.replaceChildren();
        if (result.blockers.length === 0 && result.warnings.length === 0) {
          const li = document.createElement('li');
          li.textContent = result.mode.id === 'manual' ? loc.ui.noBlockersManual : loc.ui.noBlockersScoped;
          blockersEl.append(li);
        } else {
          result.blockers.forEach(b => {
            const li = document.createElement('li');
            li.textContent = '[' + loc.ui.prefixBlocker + ' · ' + b.stateLabel + '] ' + b.title + ': ' + b.action;
            blockersEl.append(li);
          });
          result.warnings.forEach(w => {
            const li = document.createElement('li');
            li.textContent = '[' + loc.ui.prefixAdvisory + ' · ' + w.stateLabel + '] ' + w.title + ': ' + w.action;
            blockersEl.append(li);
          });
        }

        const docsEl = get('docsList');
        docsEl.replaceChildren();
        result.requiredEvidence.forEach(doc => {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = doc.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = doc.label + ' ↗';
          li.append(a);
          docsEl.append(li);
        });

        get('briefPreview').value = result.markdownBrief;
        get('briefPreview').hidden = true;
        get('navFeedback').textContent = '';
      }

      hostSelect.addEventListener('change', switchScope);

      get('copyBrief').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(get('briefPreview').value);
          get('navFeedback').textContent = loc.ui.clipboardCopied;
        } catch {
          get('briefPreview').hidden = false;
          get('briefPreview').focus();
          get('briefPreview').select();
          get('navFeedback').textContent = loc.ui.clipboardUnavailable;
        }
      });

      get('downloadBrief').addEventListener('click', () => {
        const blob = new Blob([get('briefPreview').value], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'esra-setup-plan-' + hostSelect.value + '.md';
        document.body.append(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        get('navFeedback').textContent = loc.ui.downloadedBrief;
      });

      get('resetNav').addEventListener('click', () => {
        Object.keys(scopeEvidence).forEach(k => { delete scopeEvidence[k]; });
        hostSelect.value = 'codex';
        selectedMode = 'manual';
        const manualRadio = modeList.querySelector('input[value="manual"]');
        if (manualRadio) manualRadio.checked = true;
        activeScopeKey = getScopeKey();
        controlStates = defaultControlStates();
        syncControlRadios();
        render();
      });

      render();
    }());
