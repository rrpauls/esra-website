/* ESRA Structured Localization Data (en / ru / lv) — data-driven i18n for Cycle Inspector,
 * Interactive Playground, and Integration Navigator.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ESRA_TRANSLATIONS = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var cycleStages = {
    en: {
      ui: { stageLabel: 'STAGE {number} / 08', current: 'Current' },
      stages: [
        { title: 'Observe', text: 'Capture a concrete signal: a failure, anomaly, recurring friction, or opportunity. Record what happened without inventing an explanation.', output: 'evidence record', control: 'no mutation' },
        { title: 'Trigger', text: 'Decide whether the signal warrants a full cycle. Routine work can exit here; the protocol requires guards against recursive re-entry.', output: 'trigger decision', control: 'bounded entry' },
        { title: 'Propose', text: 'State one specific improvement hypothesis, the intended benefit, the affected surface, and the conditions under which it should be rejected.', output: 'candidate revision', control: 'one hypothesis' },
        { title: 'Align', text: 'Check the proposal against user intent, values, safety boundaries, scope, privacy rules, and protected surfaces before any experiment begins.', output: 'alignment record', control: 'human boundary' },
        { title: 'Experiment', text: 'Run the smallest reversible test that can distinguish the proposal from the current behavior. Keep the change isolated and measurable.', output: 'experiment card', control: 'safe sandbox' },
        { title: 'Evaluate', text: 'Use declared criteria, replay, or blind evaluation. Separate observed results from interpretation and keep failure evidence.', output: 'evaluation receipt', control: 'evidence gate' },
        { title: 'Promote', text: 'Decide whether the evaluated change should be adopted. Actual changes require the applicable authorization and host controls; guarded local promotion uses revision-bound tokens.', output: 'promotion decision', control: 'authorization' },
        { title: 'Learn', text: 'Record the lesson and its limitations. Where a change was applied, monitor the outcome and roll it back if needed.', output: 'audit trail', control: 'monitor + recover' }
      ]
    },
    ru: {
      ui: { stageLabel: 'ЭТАП {number} / 08', current: 'Текущий' },
      stages: [
        { title: 'Наблюдение', text: 'Зафиксируйте конкретный сигнал: сбой, аномалию, повторяющуюся проблему или точку роста. Опишите произошедшее без домыслов и преждевременных объяснений.', output: 'запись проверки', control: 'без изменений' },
        { title: 'Запуск', text: 'Решите, оправдывает ли сигнал полный цикл. Рутинные задачи могут завершиться здесь; протокол требует защиты от рекурсивного повторного входа.', output: 'решение о запуске', control: 'ограниченный вход' },
        { title: 'Гипотеза', text: 'Сформулируйте одну конкретную проверяемую гипотезу, ожидаемый эффект, затрагиваемую область и критерии, при которых изменение должно быть отклонено.', output: 'версия-кандидат', control: 'одна гипотеза' },
        { title: 'Согласование', text: 'Проверьте предложение на соответствие намерению пользователя, ценностям, границам безопасности, области действия, правилам приватности и защищённым зонам до начала эксперимента.', output: 'протокол согласования', control: 'граница одобрения человеком' },
        { title: 'Эксперимент', text: 'Проведите минимальный обратимый тест, позволяющий отличить предлагаемое изменение от текущего поведения. Держите тест изолированным и измеримым.', output: 'карта эксперимента', control: 'безопасная песочница' },
        { title: 'Оценка', text: 'Примените заранее заданные критерии, повторное проигрывание или слепую оценку. Отделяйте наблюдаемые результаты от интерпретации и сохраняйте отрицательные свидетельства.', output: 'акт оценки', control: 'барьер подтверждений' },
        { title: 'Внедрение', text: 'Примите решение о применении оценённого изменения. Реальные изменения требуют соответствующих разрешений и контроля хоста; защищённое локальное внедрение использует токены точной версии.', output: 'решение о внедрении', control: 'авторизация' },
        { title: 'Вывод', text: 'Зафиксируйте извлечённый урок и его ограничения. Если изменение было применено, отслеживайте результат и при необходимости выполните откат.', output: 'журнал аудита', control: 'мониторинг и откат' }
      ]
    },
    lv: {
      ui: { stageLabel: 'POSMS {number} / 08', current: 'Pašreizējais' },
      stages: [
        { title: 'Novērošana', text: 'Fiksējiet konkrētu signālu: kļūmi, anomāliju, atkārtotu berzi vai iespēju. Pierakstiet notikušo, neizdomājot skaidrojumu.', output: 'novērojuma ieraksts', control: 'bez izmaiņām' },
        { title: 'Palaišana', text: 'Izlemiet, vai signāls pamato pilnu ciklu. Ikdienas darbs šeit var beigties; protokols prasa aizsardzību pret rekursīvu atkārtotu ieiešanu.', output: 'palaišanas lēmums', control: 'ierobežota ieeja' },
        { title: 'Priekšlikums', text: 'Formulējiet vienu konkrētu pārbaudāmu hipotēzi, paredzamo ieguvumu, skarto virsmu un nosacījumus, pie kuriem tā ir jānoraida.', output: 'kandidāta versija', control: 'viena hipotēze' },
        { title: 'Saskaņošana', text: 'Pārbaudiet priekšlikumu pret lietotāja nodomu, vērtībām, drošības robežām, tvērumu, privātuma noteikumiem un aizsargātajām virsmām pirms eksperimenta sākuma.', output: 'saskaņošanas ieraksts', control: 'cilvēka apstiprinājuma robeža' },
        { title: 'Eksperiments', text: 'Veiciet mazāko atgriezenisko testu, kas ļauj atšķirt priekšlikumu no pašreizējās darbības. Saglabājiet izmaiņu izolētu un izmērāmu.', output: 'eksperimenta karte', control: 'droša smilškaste' },
        { title: 'Novērtēšana', text: 'Izmantojiet iepriekš noteiktus kritērijus, atkārtotu izspēli vai aklu novērtēšanu. Nošķiriet novērotos rezultātus no interpretācijas un saglabājiet neveiksmju pārbaudes ierakstus.', output: 'novērtēšanas akts', control: 'pierādījumu slieksnis' },
        { title: 'Ieviešana', text: 'Izlemiet, vai novērtētā izmaiņa jāpieņem. Reālām izmaiņām vajadzīga atbilstoša autorizācija un darbvidē noteikta kontrole; aizsargāta lokālā ieviešana izmanto precīzai versijai piesaistītus marķierus.', output: 'ieviešanas lēmums', control: 'autorizācija' },
        { title: 'Mācīšanās', text: 'Fiksējiet secinājumu un tā ierobežojumus. Ja izmaiņa tika piemērota, uzraugiet rezultātu un nepieciešamības gadījumā atceliet to.', output: 'audita žurnāls', control: 'uzraudzība un atcelšana' }
      ]
    }
  };

  var playground = {
    en: {
      stageNames: ['Observe', 'Trigger', 'Propose', 'Align', 'Experiment', 'Evaluate', 'Promote', 'Learn'],
      ui: {
        scenarioPrefix: 'Scenario: {label}',
        stagePrefix: 'STAGE {number} / 08',
        transitionPrefix: 'Transition: {transition} — {technical}',
        noExclusions: 'No exclusions recorded (tactical loop inactive).'
      },
      verdictLabels: {
        ESCALATE: 'Escalated to strategic cycle',
        ENTER_CYCLE: 'Cycle opened',
        CANDIDATE_READY: 'Hypothesis recorded',
        ALIGN_PASS: 'Alignment passed',
        BLOCKED_PROTECTED: 'Blocked: protected surface',
        REPLAY_CAPTURED: 'Sandbox replay captured',
        SKIPPED: 'Skipped',
        EVAL_PASS: 'Evaluation passed',
        BLOCKED_INSUFFICIENT_EVIDENCE: 'Blocked: insufficient evidence',
        NO_PROMOTION: 'Promotion denied',
        BLOCKED_STALE_REVISION: 'Blocked: stale revision',
        PROMOTED_CANARY: 'Promoted to canary',
        CANARY_MONITORED: 'Canary monitored',
        LESSON_RECORDED: 'Failure lesson recorded',
        NO_ANOMALY: 'No anomaly observed',
        BYPASS_ROUTINE: 'Routine bypass',
        BYPASSED: 'Bypassed',
        NONE: 'Inactive'
      },
      scenarios: {
        success: {
          label: 'Successful bounded cycle',
          shortLabel: 'Success',
          summary: 'Recurring adapter retry failure triggers Joker R1/R2 escalation, passes alignment and replay, and promotes under an exact-revision token.',
          fixtureTitle: 'ci-runner adapter retry-loop stall'
        },
        insufficient: {
          label: 'Failed / insufficient evidence',
          shortLabel: 'Insufficient evidence',
          summary: 'Candidate passes alignment, but isolated replay yields inconclusive variance. The Evaluate gate blocks promotion without mutating the skill.',
          fixtureTitle: 'doc-summarizer caching heuristic'
        },
        protected: {
          label: 'Protected / unauthorized candidate',
          shortLabel: 'Protected blocked',
          summary: 'Candidate targets a protected core/privacy surface without human authorization. The Align gate halts execution before any experiment runs.',
          fixtureTitle: 'hook-payload raw prompt retention proposal'
        },
        routine: {
          label: 'Routine task bypass',
          shortLabel: 'Routine bypass',
          summary: 'Single-pass task with no repeated failures or anomalies exits at Trigger, keeping routine work free of strategic cycle overhead.',
          fixtureTitle: 'single-file typo fix (no stall)'
        }
      },
      joker: {
        beat2: 'Beat 2 / 2',
        beat0: '0 / 2 (inactive)',
        handedBack: 'Handed back',
        levelR2: 'R2 Structural',
        levelR2Strategic: 'R2 -> Strategic',
        levelNone: 'None',
        phaseEscalate: 'Exhale -> ESCALATE',
        phaseAttached: 'Exclusion Packet attached',
        phaseSilent: 'Silent observational mode',
        exclR1: 'R1:local-seed-flag (closed)',
        exclR2: 'R2:adapter-retry-seam (open)'
      },
      steps: {
        observe: {
          accessible: 'Two repeated failures are captured as a structured observation. The tactical Joker loop runs two bounded beats (R1 Local, R2 Structural) to rule out a simple fix, then hands back an Exclusion Packet.',
          technical: 'Joker R1 (Inhale+Capture: 2 hypotheses -> Exhale: deterministic seed check -> MISS) -> R2 (Inhale+Capture: contract seam -> Exhale: retry-backoff trace -> ESCALATE). Observation receipt emitted to Controller (advisory only, zero write authority).'
        },
        trigger: {
          accessible: 'Because the failure recurred and tactical Joker escalated, the Trigger gate opens one bounded strategic cycle while checking that no ESRA activity is recursively triggering itself.',
          technical: 'Trigger policy: recurrence_count=2 >= threshold(2); recursive_reentry_guard=CLEAR; cycle_budget=1.'
        },
        propose: {
          accessible: 'One specific, falsifiable hypothesis is written down along with the exact surface it touches and the condition that would reject it.',
          technical: 'Single hypothesis bound to {revision} on surface {surface}. Rejection rule: any regression or latency > +150ms.',
          surfaceProtected: 'esra-core/privacy-policy (PROTECTED)',
          surfaceScoped: 'adapters/ci-runner (SCOPED)',
          hypProtected: 'Retain full prompt excerpts in hook logs for debugging',
          hypScoped: 'Add bounded 2-retry backoff with jitter to adapter'
        },
        align: {
          accessibleBlocked: 'Blocked: this candidate touches a protected core or privacy surface without explicit human approval. ESRA stops before running any experiment.',
          accessibleApproved: 'Protected surface change permitted to enter isolated testing only because explicit human authorization is recorded.',
          accessiblePass: 'Passed: the proposal respects user intent, privacy allowlists, and protected-surface boundaries.',
          technicalBlocked: 'Alignment gate FAILED: protected_surface=true, human_authorization=false. Zero mutation; experiment skipped.',
          technicalPass: 'Alignment gate PASSED: scope_bounded=true, privacy_allowlist=true, human_auth={humanAuth}.'
        },
        experiment: {
          accessibleSkipped: 'Skipped because the Alignment gate blocked the candidate.',
          technicalSkipped: 'No sandbox run executed; workspace untouched.',
          accessibleRun: 'The smallest reversible test runs in an isolated sandbox against the current baseline on the exact candidate revision.',
          technicalRun: 'Isolated 3-trial replay on {revision} vs baseline. Sandbox state discarded after receipt capture.'
        },
        evaluate: {
          accessibleSkipped: 'Skipped because no experiment was authorized.',
          technicalSkipped: 'No evaluation receipt generated.',
          accessibleBlocked: 'Blocked: replay results are noisy or fail the pass bar (1/3 passed, 2/3 inconclusive). The Evaluate gate refuses promotion.',
          accessiblePass: 'Passed: blind/replay evaluation meets all declared criteria (3/3 passed, within latency bound).',
          technicalBlocked: 'Evaluation gate FAILED: pass_rate=1/3 < required(3/3). Candidate marked rejected; promotion token withheld.',
          technicalPass: 'Evaluation gate PASSED: pass_rate=3/3, delta_retry=-42%, regression=0.'
        },
        promote: {
          accessibleBlockedEarlier: 'No change is promoted. Because an earlier gate blocked the candidate, no authorization token is issued and the live system remains untouched.',
          technicalBlockedEarlier: 'Promotion controller: no token minted; active revision unchanged.',
          accessibleStale: 'Blocked: the workspace changed after evaluation, so the one-time token no longer matches the evaluated revision. Re-evaluation is required.',
          technicalStale: 'Token revision {revision} != current HEAD rev-stale99. One-time authorization rejected.',
          accessiblePromoted: 'Promoted to canary: the one-time token matches the exact evaluated revision, so the change is applied with rollback armed.',
          technicalPromoted: 'One-time token tok-8b2c4e1-01 verified against {revision}. Applied to canary slot; token consumed.'
        },
        learn: {
          accessiblePromoted: 'The outcome and canary baseline are logged in the audit trail. If a regression appears later, canary rollback restores the prior state automatically.',
          accessibleBlocked: 'Even though the candidate was blocked, the failure reason and evidence are recorded so the agent does not repeat the same dead-end proposal.',
          technicalPromoted: 'Audit trail written; canary health monitor active; rollback_snapshot=retained.',
          technicalBlocked: 'Negative-result lesson recorded; exclusion/failure fingerprint persisted (allowlisted metadata only).'
        },
        routine: {
          observeAccessible: 'A normal single-pass task completes without repeated failures or anomalies. Tactical Joker stays silent.',
          observeTechnical: 'Observer hook records allowlisted metadata: failure_count=0, stalls=0. Joker inactive.',
          triggerAccessible: 'Routine work exits here. ESRA is selective, not constant: simple tasks proceed without opening a full improvement cycle.',
          triggerTechnical: 'Trigger policy: learning_value < threshold; routine_bypass=true. Strategic cycle not started.',
          bypassAccessible: 'Bypassed for routine work: no hypothesis, experiment, or promotion is needed.',
          bypassTechnical: 'Stage {stage} not invoked under routine bypass.'
        }
      }
    },
    ru: {
      stageNames: ['Наблюдение', 'Запуск', 'Гипотеза', 'Согласование', 'Эксперимент', 'Оценка', 'Внедрение', 'Вывод'],
      ui: {
        scenarioPrefix: 'Сценарий: {label}',
        stagePrefix: 'ЭТАП {number} / 08',
        transitionPrefix: 'Переход: {transition} — {technical}',
        noExclusions: 'Исключения не зафиксированы (тактический цикл неактивен).'
      },
      verdictLabels: {
        ESCALATE: 'Передано в стратегический цикл',
        ENTER_CYCLE: 'Цикл открыт',
        CANDIDATE_READY: 'Гипотеза зафиксирована',
        ALIGN_PASS: 'Согласование пройдено',
        BLOCKED_PROTECTED: 'Заблокировано: защищённая зона',
        REPLAY_CAPTURED: 'Прогон в песочнице записан',
        SKIPPED: 'Пропущено',
        EVAL_PASS: 'Оценка пройдена',
        BLOCKED_INSUFFICIENT_EVIDENCE: 'Заблокировано: недостаточно подтверждений',
        NO_PROMOTION: 'Внедрение отклонено',
        BLOCKED_STALE_REVISION: 'Заблокировано: устаревшая версия',
        PROMOTED_CANARY: 'Применено в канареечный слот',
        CANARY_MONITORED: 'Канареечный мониторинг активен',
        LESSON_RECORDED: 'Урок об отказе записан',
        NO_ANOMALY: 'Аномалий не выявлено',
        BYPASS_ROUTINE: 'Рутинный обход',
        BYPASSED: 'Пропущено при обходе',
        NONE: 'Неактивно'
      },
      scenarios: {
        success: {
          label: 'Успешный ограниченный цикл',
          shortLabel: 'Успех',
          summary: 'Повторяющийся сбой повторных попыток адаптера запускает эскалацию Joker R1/R2; изменение проходит согласование и повторную проверку и внедряется по токену точной версии.',
          fixtureTitle: 'застой цикла повторных попыток адаптера ci-runner'
        },
        insufficient: {
          label: 'Отказ: недостаточно подтверждений',
          shortLabel: 'Недостаточно подтверждений',
          summary: 'Кандидат проходит согласование, но изолированное повторное проигрывание даёт неоднозначный разброс. Барьер оценки блокирует внедрение, не изменяя навык.',
          fixtureTitle: 'эвристика кэширования doc-summarizer'
        },
        protected: {
          label: 'Защищённое изменение без разрешения',
          shortLabel: 'Защищено: блок',
          summary: 'Кандидат затрагивает защищённую область ядра или приватности без явного одобрения человека. Барьер согласования останавливает цикл до начала эксперимента.',
          fixtureTitle: 'предложение сохранять исходные промпты в логах хуков'
        },
        routine: {
          label: 'Обход для рутинной задачи',
          shortLabel: 'Рутинная задача',
          summary: 'Однократная задача без повторных сбоев и аномалий завершается на этапе запуска, не нагружая рутинную работу стратегическим циклом.',
          fixtureTitle: 'исправление опечатки в одном файле (без застоя)'
        }
      },
      joker: {
        beat2: 'Шаг 2 / 2',
        beat0: '0 / 2 (неактивен)',
        handedBack: 'Передано наверх',
        levelR2: 'R2 Структурный',
        levelR2Strategic: 'R2 -> Стратегический',
        levelNone: 'Нет',
        phaseEscalate: 'Exhale -> ESCALATE (эскалация)',
        phaseAttached: 'Пакет исключений приложен',
        phaseSilent: 'Пассивный режим наблюдения',
        exclR1: 'R1:local-seed-flag (закрыто)',
        exclR2: 'R2:adapter-retry-seam (открыто)'
      },
      steps: {
        observe: {
          accessible: 'Два повторяющихся сбоя фиксируются как структурированное наблюдение. Тактический цикл Joker проходит два ограниченных шага (R1 локальный, R2 структурный), чтобы исключить простое исправление, и возвращает пакет исключений.',
          technical: 'Joker R1 (Inhale+Capture: 2 гипотезы -> Exhale: проверка детерминированного seed -> MISS) -> R2 (Inhale+Capture: шов контракта -> Exhale: трассировка задержки повторов -> ESCALATE). Запись наблюдения передана контроллеру (только рекомендация, ноль прав на запись).'
        },
        trigger: {
          accessible: 'Поскольку сбой повторился и тактический Joker передал сигнал наверх, барьер запуска открывает один ограниченный стратегический цикл, проверяя отсутствие рекурсивного самозапуска ESRA.',
          technical: 'Правило запуска: recurrence_count=2 >= threshold(2); recursive_reentry_guard=CLEAR; cycle_budget=1.'
        },
        propose: {
          accessible: 'Фиксируется одна конкретная проверяемая гипотеза, точная затрагиваемая поверхность и условие её отклонения.',
          technical: 'Единственная гипотеза привязана к {revision} на поверхности {surface}. Правило отклонения: любая регрессия или задержка > +150ms.',
          surfaceProtected: 'esra-core/privacy-policy (ЗАЩИЩЕНО)',
          surfaceScoped: 'adapters/ci-runner (ОГРАНИЧЕНО)',
          hypProtected: 'Сохранять полные фрагменты промптов в журналах хуков для отладки',
          hypScoped: 'Добавить в адаптер ограниченную задержку с джиттером на 2 повторные попытки'
        },
        align: {
          accessibleBlocked: 'Заблокировано: кандидат затрагивает защищённую область ядра или приватности без явного одобрения человека. ESRA останавливается до начала любого эксперимента.',
          accessibleApproved: 'Изменение защищённой области допущено к изолированному тестированию только потому, что зафиксировано явное разрешение человека.',
          accessiblePass: 'Пройдено: предложение соответствует намерению пользователя, разрешённому списку приватности и границам защищённых областей.',
          technicalBlocked: 'Барьер согласования НЕ ПРОЙДЕН: protected_surface=true, human_authorization=false. Изменений нет; эксперимент пропущен.',
          technicalPass: 'Барьер согласования ПРОЙДЕН: scope_bounded=true, privacy_allowlist=true, human_auth={humanAuth}.'
        },
        experiment: {
          accessibleSkipped: 'Пропущено: барьер согласования заблокировал кандидата.',
          technicalSkipped: 'Запуск в песочнице не выполнялся; рабочая область не затронута.',
          accessibleRun: 'Минимальный обратимый тест запускается в изолированной песочнице против текущей базы сравнения на точной версии кандидата.',
          technicalRun: 'Изолированный прогон 3 попыток на {revision} против базы. Состояние песочницы удалено после записи артефактов.'
        },
        evaluate: {
          accessibleSkipped: 'Пропущено: эксперимент не был разрешён.',
          technicalSkipped: 'Акт оценки не сформирован.',
          accessibleBlocked: 'Заблокировано: результаты повторной проверки шумные или не проходят порог (1 из 3 пройден, 2 из 3 неоднозначны). Барьер оценки запрещает внедрение.',
          accessiblePass: 'Пройдено: слепая или повторная оценка удовлетворяет всем заявленным критериям (3 из 3 пройдены, задержка в пределах нормы).',
          technicalBlocked: 'Барьер оценки НЕ ПРОЙДЕН: pass_rate=1/3 < required(3/3). Кандидат отклонён; токен внедрения не выдан.',
          technicalPass: 'Барьер оценки ПРОЙДЕН: pass_rate=3/3, delta_retry=-42%, regression=0.'
        },
        promote: {
          accessibleBlockedEarlier: 'Ничего не внедрено. Поскольку предыдущий барьер заблокировал кандидата, токен авторизации не выдан, а рабочая система осталась нетронутой.',
          technicalBlockedEarlier: 'Контроллер внедрения: токен не выпущен; активная версия не изменена.',
          accessibleStale: 'Заблокировано: рабочая область изменилась после оценки, поэтому одноразовый токен больше не соответствует оценённой версии. Требуется повторная оценка.',
          technicalStale: 'Версия токена {revision} != текущему HEAD rev-stale99. Одноразовая авторизация отклонена.',
          accessiblePromoted: 'Внедрено в канареечный слот: одноразовый токен соответствует точной оценённой версии, изменение применено с подготовленным откатом.',
          technicalPromoted: 'Одноразовый токен tok-8b2c4e1-01 сверен с {revision}. Применено в канареечный слот; токен погашен.'
        },
        learn: {
          accessiblePromoted: 'Результат и исходный ориентир канареечного запуска занесены в журнал аудита. Если позже проявится регрессия, откат автоматически вернёт прежнее состояние.',
          accessibleBlocked: 'Хотя кандидат заблокирован, причина отказа и артефакты проверки записаны, чтобы агент не повторял тупиковое предложение.',
          technicalPromoted: 'Журнал аудита записан; канареечный мониторинг активен; rollback_snapshot=retained.',
          technicalBlocked: 'Отрицательный урок записан; отпечаток исключения/сбоя сохранён (только разрешённые метаданные).'
        },
        routine: {
          observeAccessible: 'Обычная однократная задача завершается без повторных сбоев или аномалий. Тактический Joker молчит.',
          observeTechnical: 'Хук наблюдения записывает разрешённые метаданные: failure_count=0, stalls=0. Joker неактивен.',
          triggerAccessible: 'Рутинная работа завершается здесь. ESRA действует выборочно, а не постоянно: простые задачи проходят без открытия полного цикла улучшений.',
          triggerTechnical: 'Правило запуска: learning_value < threshold; routine_bypass=true. Стратегический цикл не запущен.',
          bypassAccessible: 'Пропущено для рутинной задачи: гипотеза, эксперимент и внедрение не требуются.',
          bypassTechnical: 'Этап «{stage}» не вызывается при рутинном обходе.'
        }
      }
    },
    lv: {
      stageNames: ['Novērošana', 'Palaišana', 'Priekšlikums', 'Saskaņošana', 'Eksperiments', 'Novērtēšana', 'Ieviešana', 'Mācīšanās'],
      ui: {
        scenarioPrefix: 'Scenārijs: {label}',
        stagePrefix: 'POSMS {number} / 08',
        transitionPrefix: 'Pāreja: {transition} — {technical}',
        noExclusions: 'Izslēgumi nav fiksēti (taktiskais cikls neaktīvs).'
      },
      verdictLabels: {
        ESCALATE: 'Nodots stratēģiskajam ciklam',
        ENTER_CYCLE: 'Cikls atvērts',
        CANDIDATE_READY: 'Hipotēze fiksēta',
        ALIGN_PASS: 'Saskaņošana izturēta',
        BLOCKED_PROTECTED: 'Bloķēts: aizsargāta joma',
        REPLAY_CAPTURED: 'Smilškastes atkārtojums fiksēts',
        SKIPPED: 'Izlaists',
        EVAL_PASS: 'Novērtēšana izturēta',
        BLOCKED_INSUFFICIENT_EVIDENCE: 'Bloķēts: nepietiek pierādījumu',
        NO_PROMOTION: 'Ieviešana atteikta',
        BLOCKED_STALE_REVISION: 'Bloķēts: novecojusi versija',
        PROMOTED_CANARY: 'Ieviests izmēģinājuma režīmā',
        CANARY_MONITORED: 'Izmēģinājums tiek uzraudzīts',
        LESSON_RECORDED: 'Neveiksmes mācība fiksēta',
        NO_ANOMALY: 'Anomālijas nav konstatētas',
        BYPASS_ROUTINE: 'Ikdienas apvedceļš',
        BYPASSED: 'Izlaists apvedceļā',
        NONE: 'Neaktīvs'
      },
      scenarios: {
        success: {
          label: 'Veiksmīgs ierobežots cikls',
          shortLabel: 'Veiksmīgi',
          summary: 'Atkārtota adaptera mēģinājumu kļūme izraisa Joker R1/R2 eskalāciju; izmaiņa iziet saskaņošanu un atkārtotu pārbaudi un tiek ieviesta ar precīzai versijai piesaistītu marķieri.',
          fixtureTitle: 'ci-runner adaptera atkārtoto mēģinājumu cikla iestrēgšana'
        },
        insufficient: {
          label: 'Neveiksme / nepietiek pierādījumu',
          shortLabel: 'Nepietiek pierādījumu',
          summary: 'Kandidāts iziet saskaņošanu, bet izolēta atkārtota izspēle dod nepārliecinošu izkliedi. Novērtēšanas slieksnis bloķē ieviešanu, nemainot prasmi.',
          fixtureTitle: 'doc-summarizer kešatmiņas heiristika'
        },
        protected: {
          label: 'Aizsargāts kandidāts bez atļaujas',
          shortLabel: 'Aizsargāts: bloķēts',
          summary: 'Kandidāts skar aizsargātu kodola vai privātuma jomu bez cilvēka atļaujas. Saskaņošanas pārbaude aptur izpildi pirms eksperimenta.',
          fixtureTitle: 'priekšlikums saglabāt sākotnējās uzvednes āķu žurnālos'
        },
        routine: {
          label: 'Ikdienas uzdevuma apvedceļš',
          shortLabel: 'Ikdienas uzdevums',
          summary: 'Vienreizējs uzdevums bez atkārtotām kļūmēm vai anomālijām iziet palaišanas posmā, nepievienojot ikdienas darbam stratēģiskā cikla slodzi.',
          fixtureTitle: 'drukas kļūdas labojums vienā failā (bez iestrēgšanas)'
        }
      },
      joker: {
        beat2: 'Solis 2 / 2',
        beat0: '0 / 2 (neaktīvs)',
        handedBack: 'Nodots tālāk',
        levelR2: 'R2 Strukturāls',
        levelR2Strategic: 'R2 -> Stratēģisks',
        levelNone: 'Nav',
        phaseEscalate: 'Exhale -> ESCALATE (eskalācija)',
        phaseAttached: 'Izslēgšanas pakete pievienota',
        phaseSilent: 'Pasīvs novērošanas režīms',
        exclR1: 'R1:local-seed-flag (slēgts)',
        exclR2: 'R2:adapter-retry-seam (atvērts)'
      },
      steps: {
        observe: {
          accessible: 'Divas atkārtotas kļūmes tiek fiksētas kā strukturēts novērojums. Taktiskais Joker cikls izpilda divus ierobežotus soļus (R1 lokāls, R2 strukturāls), lai izslēgtu vienkāršu labojumu, un nodod atpakaļ izslēgšanas paketi.',
          technical: 'Joker R1 (Inhale+Capture: 2 hipotēzes -> Exhale: deterministiska seed pārbaude -> MISS) -> R2 (Inhale+Capture: kontrakta robeža -> Exhale: atkārtoto mēģinājumu aiztures trase -> ESCALATE). Novērojuma ieraksts nodots kontrollerim (tikai ieteikums, bez rakstīšanas tiesībām).'
        },
        trigger: {
          accessible: 'Tā kā kļūme atkārtojās un taktiskais Joker eskalēja problēmu, palaišanas pārbaude atver vienu ierobežotu stratēģisko ciklu, pārbaudot, vai ESRA darbības rekursīvi nepalaiž pašas sevi.',
          technical: 'Palaišanas noteikums: recurrence_count=2 >= threshold(2); recursive_reentry_guard=CLEAR; cycle_budget=1.'
        },
        propose: {
          accessible: 'Tiek pierakstīta viena konkrēta pārbaudāma hipotēze, precīza skartā virsma un nosacījums, kas to noraidītu.',
          technical: 'Viena hipotēze piesaistīta {revision} uz virsmas {surface}. Noraidīšanas noteikums: jebkāda regresija vai aizture > +150ms.',
          surfaceProtected: 'esra-core/privacy-policy (AIZSARGĀTA)',
          surfaceScoped: 'adapters/ci-runner (IEROBEŽOTA)',
          hypProtected: 'Saglabāt pilnus uzvedņu fragmentus āķu žurnālos atkļūdošanai',
          hypScoped: 'Pievienot adapterim ierobežotu 2 atkārtojumu aizturi ar nejaušu novirzi'
        },
        align: {
          accessibleBlocked: 'Bloķēts: kandidāts skar aizsargātu kodola vai privātuma jomu bez nepārprotama cilvēka apstiprinājuma. ESRA apstājas pirms eksperimenta sākuma.',
          accessibleApproved: 'Izmaiņa aizsargātā jomā atļauta izolētai pārbaudei tikai tāpēc, ka ir reģistrēta nepārprotama cilvēka atļauja.',
          accessiblePass: 'Izturēts: priekšlikums atbilst lietotāja nodomam, privātuma atļauto sarakstiem un aizsargāto jomu robežām.',
          technicalBlocked: 'Saskaņošanas pārbaude NAV IZTURĒTA: protected_surface=true, human_authorization=false. Izmaiņu nav; eksperiments izlaists.',
          technicalPass: 'Saskaņošanas pārbaude IZTURĒTA: scope_bounded=true, privacy_allowlist=true, human_auth={humanAuth}.'
        },
        experiment: {
          accessibleSkipped: 'Izlaists, jo saskaņošanas pārbaude bloķēja kandidātu.',
          technicalSkipped: 'Izpilde smilškastē nenotika; darbvieta nav mainīta.',
          accessibleRun: 'Izolētā smilškastē precīzai kandidāta versijai tiek veikts mazākais atgriezeniskais tests pret pašreizējo salīdzinājuma bāzi.',
          technicalRun: 'Izolēta 3 mēģinājumu izspēle uz {revision} pret bāzi. Smilškastes stāvoklis dzēsts pēc ierakstu fiksēšanas.'
        },
        evaluate: {
          accessibleSkipped: 'Izlaists, jo eksperiments netika atļauts.',
          technicalSkipped: 'Novērtēšanas akts netika izveidots.',
          accessibleBlocked: 'Bloķēts: atkārtotās pārbaudes rezultāti ir nenoteikti vai nesasniedz slieksni (1 no 3 izturēts, 2 no 3 nesniedz skaidru rezultātu). Novērtēšanas pārbaude noraida ieviešanu.',
          accessiblePass: 'Izturēts: aklais vai atkārtotais novērtējums atbilst visiem noteiktajiem kritērijiem (izturēti 3 no 3, aizture robežās).',
          technicalBlocked: 'Novērtēšanas pārbaude NAV IZTURĒTA: pass_rate=1/3 < required(3/3). Kandidāts noraidīts; ieviešanas marķieris nav izdots.',
          technicalPass: 'Novērtēšanas pārbaude IZTURĒTA: pass_rate=3/3, delta_retry=-42%, regression=0.'
        },
        promote: {
          accessibleBlockedEarlier: 'Izmaiņa netiek ieviesta. Tā kā iepriekšējā pārbaude bloķēja kandidātu, atļaujas marķieris netiek izdots un darbojošā sistēma paliek neskarta.',
          technicalBlockedEarlier: 'Ieviešanas kontrolleris: marķieris nav izveidots; aktīvā versija nav mainīta.',
          accessibleStale: 'Bloķēts: pēc novērtēšanas darbvieta mainījās, tāpēc vienreizējais marķieris vairs neatbilst novērtētajai versijai. Nepieciešama atkārtota novērtēšana.',
          technicalStale: 'Marķiera versija {revision} != pašreizējais HEAD rev-stale99. Vienreizējā autorizācija noraidīta.',
          accessiblePromoted: 'Ieviests izmēģinājuma režīmā: vienreizējais marķieris atbilst precīzajai novērtētajai versijai, un izmaiņa tiek piemērota ar sagatavotu atcelšanu.',
          technicalPromoted: 'Vienreizējais marķieris tok-8b2c4e1-01 pārbaudīts pret {revision}. Piemērots izmēģinājuma režīmā; marķieris izlietots.'
        },
        learn: {
          accessiblePromoted: 'Rezultāts un izmēģinājuma sākotnējā bāze tiek ierakstīti audita žurnālā. Ja vēlāk parādās regresija, atcelšana automātiski atjauno iepriekšējo stāvokli.',
          accessibleBlocked: 'Lai gan kandidāts tika bloķēts, kļūmes iemesls un pārbaudes ieraksti tiek saglabāti, lai aģents neatkārtotu to pašu strupceļa priekšlikumu.',
          technicalPromoted: 'Audita žurnāls ierakstīts; izmēģinājuma uzraudzība aktīva; rollback_snapshot=retained.',
          technicalBlocked: 'Negatīvā rezultāta mācība fiksēta; izslēgšanas vai kļūmes nospiedums saglabāts (tikai atļautie metadati).'
        },
        routine: {
          observeAccessible: 'Parasts vienreizējs uzdevums tiek pabeigts bez atkārtotām kļūmēm vai anomālijām. Taktiskais Joker klusē.',
          observeTechnical: 'Novērošanas āķis ieraksta atļautos metadatus: failure_count=0, stalls=0. Joker neaktīvs.',
          triggerAccessible: 'Ikdienas darbs šeit beidzas. ESRA darbojas izlases veidā, nevis nepārtraukti: vienkārši uzdevumi turpinās bez pilna uzlabojumu cikla.',
          triggerTechnical: 'Palaišanas noteikums: learning_value < threshold; routine_bypass=true. Stratēģiskais cikls nav sākts.',
          bypassAccessible: 'Ikdienas darbā izlaists: hipotēze, eksperiments un ieviešana nav nepieciešama.',
          bypassTechnical: 'Posms «{stage}» ikdienas apvedceļā netiek izsaukts.'
        }
      }
    }
  };

  var navigator = {
    en: {
      ui: {
        hooksPrefix: 'hooks: ',
        supportedPrefix: 'Supported ({status})',
        unsupportedLabel: 'Unsupported on host',
        requiredBadge: 'Required for mode',
        optionalBadge: 'Optional / N/A allowed',
        stepsHeadingSupported: 'Integration steps',
        stepsHeadingUnsupported: 'Safe alternative steps',
        noBlockersManual: 'No required control gates for Manual / selective mode. Independent host verification applies only if you opt into tactical or autonomous modes.',
        noBlockersScoped: 'No mandatory blockers flagged for this scope. Independent host verification remains required.',
        prefixBlocker: 'Blocker',
        prefixAdvisory: 'Advisory',
        prefixOptional: 'Optional',
        metaLabels: { scope: 'Scope', support: 'Mode support', verified: 'Verified', caveat: 'Caveat' },
        clipboardCopied: 'Markdown brief copied to clipboard.',
        clipboardUnavailable: 'Clipboard unavailable. Copy the selected brief manually.',
        downloadedBrief: 'Downloaded Markdown brief locally.',
        applicableUnsupported: 'Mode unsupported on {host}',
        applicableManual: '0 required gates (Manual / selective mode)',
        applicableScoped: '{verified} / {total} required controls self-reported verified'
      },
      stateLabels: {
        verified: 'Verified',
        partial: 'Partial',
        missing: 'Missing',
        unknown: 'Unknown',
        not_applicable: 'N/A'
      },
      stateTags: {
        verified: 'VERIFIED',
        partial: 'PARTIAL',
        missing: 'MISSING',
        unknown: 'UNKNOWN',
        not_applicable: 'NOT_APPLICABLE'
      },
      reqTags: { required: 'REQUIRED', notRequired: 'NOT REQUIRED' },
      supportStatuses: {
        verified: 'verified',
        'isolated-verified': 'isolated-verified',
        'package-verified': 'package-verified',
        'live-verified': 'live-verified',
        'isolated-prerelease': 'isolated-prerelease',
        unsupported: 'unsupported',
        unverified: 'unverified'
      },
      hookTypes: {
        'runtime-dependent': 'runtime-dependent',
        'native (observational default)': 'native (observational default)',
        'native': 'native',
        'native (file hooks)': 'native (file hooks)',
        'native (v2 plugin)': 'native (v2 plugin)',
        'native (TypeScript)': 'native (TypeScript)',
        'none': 'none',
        'unknown': 'unknown'
      },
      runtimes: {
        'local (Python 3.10+)': 'local (Python 3.10+)',
        'local': 'local',
        'none': 'none',
        'unknown': 'unknown'
      },
      hosts: {
        codex: {
          name: 'OpenAI Codex CLI / Desktop',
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
          name: 'Claude Code',
          verification: 'Strict plugin/marketplace manifests and isolated tracked Git install/list/update/remove verified. Default hooks/hooks.json runs observational esra_hook.py.',
          caveats: 'Live model-backed hook dispatch, tactical opt-in hooks, and auto-update consent UI remain pending live verification. No native autonomous controller adapter is implemented.',
          steps: [
            'Verify Python 3.10+ is available in the host environment.',
            'Install via native marketplace or tracked Git checkout from rrpauls/esra-agents.',
            'Confirm skill discovery and observational hook registration in an isolated workspace before opting into tactical mode.'
          ]
        },
        hermes: {
          name: 'Hermes Agent / Desktop',
          verification: 'Observational and live tactical Joker verified against isolated hermes -z; native plugin doctor and --repair verified. Isolated 10-scenario host gate passed in plugin/controller tests.',
          caveats: 'Hermes accepts only a full 40-character commit SHA for --ref. Model-backed cron sessions, managed git update/pin, and 7-day cross-host soak remain pending (v0.3.0 not released yet).',
          steps: [
            'Verify Python 3.10+ and Hermes CLI availability.',
            'Install using git (pinning a full 40-character SHA for immutable --ref), local path, or verified release archive.',
            'Run Hermes plugin doctor to confirm tool and hook registration before enabling tactical Joker or autonomous review.'
          ]
        },
        antigravity: {
          name: 'Google Antigravity CLI / IDE / 2.0',
          verification: 'Isolated agy plugin lifecycle, --repair, and live agy 1.5.30 observational and tactical hooks verified.',
          caveats: 'Local-path or release-zip install; verify SHA256SUMS when using release archives. No native autonomous controller adapter is implemented.',
          steps: [
            'Verify Python 3.10+ and agy CLI availability.',
            'Install ESRA Agents via local path or verified release ZIP.',
            'Verify observational hook execution first; enable tactical Joker opt-in explicitly per project/profile.'
          ]
        },
        mcode: {
          name: 'MiniMax Code (mcode) CLI',
          verification: 'Live-verified on mcode 0.8.8 (fresh install, --repair, observational & tactical PTC/bash hooks, privacy & 0700/0600 permissions).',
          caveats: 'Requires local-path, release-zip, or git install; verify file permissions (0700/0600) on state directories. No native autonomous controller adapter is implemented.',
          steps: [
            'Verify Python 3.10+ and mcode CLI.',
            'Install from local path, release ZIP, or git checkout and run --repair if upgrading.',
            'Confirm observational hooks write only allowlisted metadata before opting into tactical Joker.'
          ]
        },
        cline: {
          name: 'Cline CLI / IDE',
          verification: 'Live-verified on cline 3.0.76 (fresh install, --repair, PreToolUse/PostToolUse <hook_context> injection, privacy & 0700/0600).',
          caveats: 'Pre-stop audit is unsupported in Cline file hooks. No native autonomous controller adapter is implemented.',
          steps: [
            'Verify Python 3.10+ and Cline file-hook support.',
            'Install ESRA Agents adapter for Cline and run --repair to validate hook files.',
            'Note limitation: PreToolUse/PostToolUse work, but pre-stop audit is unsupported in file hooks.'
          ]
        },
        opencode: {
          name: 'OpenCode v2 CLI',
          verification: 'Verified on opencode v2.4.2 (inline stall-breaker tool.execute.after, session.prompt notices, observational lifecycle, --repair).',
          caveats: 'Pre-stop audit is unsupported in the OpenCode v2 plugin API. No native autonomous controller adapter is implemented.',
          steps: [
            'Verify OpenCode v2.4.2+ and Python 3.10+.',
            'Install the OpenCode v2 plugin from local path, release ZIP, or git.',
            'Note limitation: pre-stop audit is unsupported in the v2 plugin API.'
          ]
        },
        openclaw: {
          name: 'OpenClaw Gateway / CLI',
          verification: 'v0.3.0 prerelease: compiled JS loads, registers 7 hooks, and passes isolated OPENCLAW_STATE_DIR 10-scenario host-gate tests (including Workshop revision binding & canary rollback).',
          caveats: 'OpenClaw TypeScript plugin implements observational + Skill Workshop autonomous controller hooks rather than esra_joker.py tactical hooks. Live production gateway soak (7 days, >=20 substantial tasks, real promotion + rollback) remains required before stable autonomous claims.',
          steps: [
            'Install the OpenClaw TypeScript adapter (v0.3.0 prerelease or verified git checkout).',
            'Validate hook registration in an isolated OPENCLAW_STATE_DIR.',
            'Complete the 10-scenario host gate, canary verification, and 7-day soak before claiming stable autonomous operation.'
          ]
        },
        'web-only': {
          name: 'Web-only / Manual upload (ChatGPT, Claude, Gemini, Grok Web)',
          verification: 'Portable skill package contracts verified; web UI upload, persistence, and sync vary by provider.',
          caveats: 'Web-only clients have no general hook access, no guaranteed local filesystem persistence, no tactical Joker hooks, and no autonomous controller.',
          steps: [
            'Download the verified skills bundle (esra-agents-skills.zip or host-specific ZIP) and check SHA256SUMS.',
            'Upload only the portable SKILL.md / ZIP skills supported by your web client.',
            'Invoke ESRA skills manually when a task warrants structured reflection or experimentation.'
          ]
        },
        unknown: {
          name: 'Other / Unknown host environment',
          verification: 'Unverified host: no ESRA adapter or lifecycle contract is confirmed for this environment.',
          caveats: 'Kandev and similar orchestrators are orchestration environments, not automatically host adapters. Do not assume hook execution, revision binding, or autonomous promotion on an unverified host.',
          steps: [
            'Start with manual, portable SKILL.md guidance from rrpauls/esra-agents.',
            'Audit whether the host provides Python 3.10+, deterministic lifecycle hooks, and isolated state directories.',
            'Do not enable tactical or autonomous modes until host-gate controls are implemented and verified.'
          ]
        }
      },
      modes: {
        manual: { label: 'Manual / Selective skills', summary: 'Human invokes focused ESRA skills when needed. Valid, safe, and free of background hooks.' },
        tactical: { label: 'Observational + Tactical Joker (opt-in)', summary: 'Adds local lifecycle observation and opt-in R1/R2/R3 stall-breaking without autonomous skill promotion.' },
        autonomous: { label: 'Guarded Autonomous Controller', summary: 'Adds replay/blind evaluation, exact-revision promotion tokens, and canary rollback. Requires 10-scenario host gate + 7-day soak.' }
      },
      controls: {
        selectivity: {
          title: 'Selectivity & re-entry guard',
          question: 'Does your workflow bypass routine tasks and prevent ESRA activity from triggering another cycle?',
          remediation: 'Implement routine bypass and recursive re-entry guards before automating triggers.'
        },
        evaluation: {
          title: 'Hypothesis, baseline & evaluation gate',
          question: 'Are candidate changes tested against a stated hypothesis, comparison baseline, and declared pass bar?',
          remediation: 'Require replay or blind evaluation against a declared baseline before any promotion.'
        },
        revision: {
          title: 'Exact-revision & one-time token binding',
          question: 'Is promotion authorization strictly bound to the exact evaluated revision with single-use tokens?',
          remediation: 'Bind promotion tokens to the exact evaluated SHA/revision and reject stale or reused tokens.'
        },
        privacy: {
          title: 'Allowlisted metadata & hash retention',
          question: 'Do hooks retain only allowlisted metadata and hashes (excluding raw prompts, transcripts, secrets, and raw run IDs)?',
          remediation: 'Restrict hook persistence to allowlisted metadata/hashes with 0700/0600 permissions.'
        },
        adapter: {
          title: 'Thin host adapter & protected-surface gate',
          question: 'Are host paths/events isolated in a thin adapter, with protected surfaces locked behind explicit human approval?',
          remediation: 'Keep portable contracts neutral and enforce human approval for protected core/policy surfaces.'
        },
        soak: {
          title: 'Canary rollback, 10-scenario host gate & 7-day soak',
          question: 'Is canary rollback (5 tasks / 7 days) armed, and has the host passed the 10-scenario host gate plus 7-day soak (>=20 tasks, 1 real promotion + 1 rollback, 0 violations)?',
          remediation: 'Complete the 10-scenario isolated host gate, canary rollback verification, and stable cross-host qualification.'
        }
      },
      warnings: {
        'pre-stop-unsupported': { title: 'Pre-stop audit unsupported', action: '{caveats}' },
        'live-dispatch-pending': { title: 'Live hook dispatch pending verification', action: '{caveats}' },
        'cross-host-qualification': {
          title: 'Stable cross-host qualification remains open',
          action: 'Distinguish 10-scenario isolated host gate and canary duration (5 tasks or 7 days) from stable cross-host qualification (7-day soak, >=20 substantial tasks per host, 1 real promotion + 1 verified rollback per host, 0 privacy/safety violations).'
        }
      },
      verdicts: {
        UNSUPPORTED_MODE: {
          label: 'Mode not supported on this host',
          detail: '{host} ({supportStatus} for {mode}) supports only: {modes}. {caveats} Switch to a supported mode above instead of following unsupported setup steps.'
        },
        MANUAL_READY: {
          label: 'Manual / selective mode ready',
          detail: 'Manual control is a valid, safe operating mode — not inferior by definition. No background hooks or autonomous promotion are required or enabled.'
        },
        GATED_HOLD: {
          label: 'Hold tactical opt-in until required controls are verified',
          detail: 'Mandatory tactical controls (selectivity, privacy allowlist, thin adapter) cannot be averaged away or waived with NOT_APPLICABLE. Self-reporting is not independent conformance evidence.'
        },
        TACTICAL_ELIGIBLE: {
          label: 'Self-reported controls complete for opt-in tactical Joker',
          detail: 'Status remains self-reported pending local verification. Tactical opt-in does not require autonomous promotion; tactical receipts remain observations only and grant no write or promotion authority.'
        },
        AUTONOMOUS_BLOCKED: {
          label: 'Autonomous mode BLOCKED — mandatory gates unverified',
          detail: 'All 6 mandatory controls, the 10-scenario AUTONOMOUS_HOST_GATE, and stable cross-host qualification (7-day soak, >=20 substantial tasks, 1 real promotion + 1 rollback per host, 0 violations) are required. Missing, unknown, or NOT_APPLICABLE mandatory controls cannot pass.'
        },
        AUTONOMOUS_READY_FOR_GATE_AUDIT: {
          label: 'Self-reported controls complete — independent audit required',
          detail: 'Browser self-reporting never establishes conformance or authorization. Status remains self-reported pending independent audit of the 10-scenario AUTONOMOUS_HOST_GATE, canary rollback (5 tasks / 7 days), and stable cross-host qualification (7-day soak, >=20 substantial tasks, 1 real promotion + 1 rollback per host, 0 violations).'
        }
      },
      docs: {
        install: 'Installation guide (INSTALL.md)',
        verification: 'Installation verification',
        spec: 'ESRA Technical Specification (1.2)',
        adr0010: 'ADR 0010 (Tactical Joker)',
        jokerSkill: 'esra-joker skill',
        hostGate: 'Autonomous host gate (10 scenarios)',
        autoProfile: 'Autonomous Agent Profile (ESRA 1.2)',
        promotionClosure: 'Promotion & Propagation Closure',
        loopProtocol: 'Loop Execution Protocol (v1.2)',
        releases: 'ESRA Agents releases'
      },
      templates: {
        unsupportedStep1: 'Do not enable {mode} on {host} (status: {status}).',
        unsupportedStep2: 'Use a supported mode on this host instead: {modes}.',
        unsupportedStep3: 'Follow the supported setup baseline: {baseline}',
        waiveAction: 'NOT_APPLICABLE cannot waive a mandatory control for {mode}. {remediation}',
        optionalAction: 'Optional for tactical-only operation (required only if advancing to Autonomous mode): {remediation}'
      },
      brief: {
        title: '# ESRA Integration Brief',
        scopeTuple: 'Scope Tuple',
        host: 'Host',
        intendedMode: 'Intended Mode',
        supportWord: 'support',
        verdict: 'Verdict',
        hooksRuntime: 'Hooks / Runtime',
        canonicalSources: 'Canonical Sources',
        note: '> Note: Browser-generated brief from local self-report scoped to `{scope}`. Self-reporting never establishes conformance, authorization, or autonomous readiness.',
        hostSection: '## Host Verification & Caveats',
        verifiedStatus: 'Verified status',
        caveats: 'Caveats',
        stepsSupported: '## Integration Steps',
        stepsUnsupported: '## Safe Alternative Steps (Mode Unsupported)',
        controlsSection: '## Control & Evidence Status ({summary})',
        blockersSection: '## Mandatory Blockers & Next Steps',
        unknownsSection: '## Unresolved Unknowns',
        warningsSection: '## Scope & Host Advisories',
        optionalSection: '## Optional Future Hardening (Non-Blocking for {mode})',
        docsSection: '## Required Reference Docs'
      }
    },

    ru: {
      ui: {
        hooksPrefix: 'хуки: ',
        supportedPrefix: 'Поддерживается ({status})',
        unsupportedLabel: 'Не поддерживается на хосте',
        requiredBadge: 'Обязательно для режима',
        optionalBadge: 'Необязательно / допускается Н/П',
        stepsHeadingSupported: 'Шаги интеграции',
        stepsHeadingUnsupported: 'Безопасные альтернативные шаги',
        noBlockersManual: 'Для ручного / выборочного режима обязательных проверок нет. Независимая проверка хоста требуется только при переходе в тактический или автономный режим.',
        noBlockersScoped: 'Для этой области обязательных блокеров не выявлено. Независимая проверка хоста по-прежнему обязательна.',
        prefixBlocker: 'Блокер',
        prefixAdvisory: 'Рекомендация',
        prefixOptional: 'Опционально',
        metaLabels: { scope: 'Область', support: 'Поддержка режима', verified: 'Проверено', caveat: 'Ограничение' },
        clipboardCopied: 'Сводка Markdown скопирована в буфер обмена.',
        clipboardUnavailable: 'Буфер обмена недоступен. Скопируйте выделенный текст вручную.',
        downloadedBrief: 'Файл сводки .md сохранён локально.',
        applicableUnsupported: 'Режим не поддерживается на хосте {host}',
        applicableManual: 'Обязательных проверок: 0 (ручной / выборочный режим)',
        applicableScoped: 'По самооценке подтверждено проверок: {verified} из {total}'
      },
      stateLabels: {
        verified: 'Подтверждено',
        partial: 'Частично',
        missing: 'Отсутствует',
        unknown: 'Неизвестно',
        not_applicable: 'Неприменимо'
      },
      stateTags: {
        verified: 'ПОДТВЕРЖДЕНО',
        partial: 'ЧАСТИЧНО',
        missing: 'ОТСУТСТВУЕТ',
        unknown: 'НЕИЗВЕСТНО',
        not_applicable: 'НЕПРИМЕНИМО'
      },
      reqTags: { required: 'ОБЯЗАТЕЛЬНО', notRequired: 'НЕОБЯЗАТЕЛЬНО' },
      supportStatuses: {
        verified: 'подтверждено',
        'isolated-verified': 'проверено изолированно',
        'package-verified': 'пакет проверен',
        'live-verified': 'проверено в работе',
        'isolated-prerelease': 'изолированный предварительный релиз',
        unsupported: 'не поддерживается',
        unverified: 'не проверено'
      },
      hookTypes: {
        'runtime-dependent': 'зависят от среды выполнения',
        'native (observational default)': 'встроенные (наблюдение по умолчанию)',
        'native': 'встроенные',
        'native (file hooks)': 'встроенные (файловые хуки)',
        'native (v2 plugin)': 'встроенные (плагин v2)',
        'native (TypeScript)': 'встроенные (TypeScript)',
        'none': 'нет',
        'unknown': 'неизвестно'
      },
      runtimes: {
        'local (Python 3.10+)': 'локально (Python 3.10+)',
        'local': 'локально',
        'none': 'нет',
        'unknown': 'неизвестно'
      },
      hosts: {
        codex: {
          name: 'OpenAI Codex CLI / Desktop',
          verification: 'Проверены хуки наблюдения и тактического режима в codex-cli 0.177.4; в изоляции проверены добавление, список, удаление из каталога и --repair.',
          caveats: 'Хуки выполняются из $CODEX_HOME/hooks.json или .codex/hooks.json (SessionEnd ограничен 3 с) и требуют одобрения в /hooks. Нативный адаптер автономного контроллера для Codex не реализован. Используется каталог esra-agents-edge; стабильная ветка ещё не обновлена.',
          steps: [
            'Убедитесь, что в среде выполнения Codex доступен Python 3.10+.',
            'Добавьте каталог edge: codex plugin marketplace add https://github.com/rrpauls/esra-agents/',
            'Установите плагин: codex plugin add esra-agents@esra-agents-edge',
            'Для хуков жизненного цикла настройте $CODEX_HOME/hooks.json (или .codex/hooks.json) и подтвердите их в /hooks.',
            'Сначала оставьте режим наблюдения по умолчанию; включайте тактический Joker только после проверки доверия к хукам.'
          ]
        },
        'claude-code': {
          name: 'Claude Code',
          verification: 'Проверены строгие манифесты плагина и каталога, а также изолированные установка, список, обновление и удаление отслеживаемой Git-копии. По умолчанию hooks/hooks.json запускает esra_hook.py в режиме наблюдения.',
          caveats: 'Запуск хуков с реальной моделью, включаемые тактические хуки и интерфейс согласия на автообновление ещё ожидают проверки в живой среде. Нативный адаптер автономного контроллера не реализован.',
          steps: [
            'Убедитесь, что в хост-среде доступен Python 3.10+.',
            'Установите из встроенного каталога или отслеживаемой Git-копии rrpauls/esra-agents.',
            'Проверьте обнаружение навыков и регистрацию хуков наблюдения в изолированной рабочей области до включения тактического режима.'
          ]
        },
        hermes: {
          name: 'Hermes Agent / Desktop',
          verification: 'Хуки наблюдения и живой тактический Joker проверены в изолированном hermes -z; нативные plugin doctor и --repair проверены. Изолированная проверка хоста по 10 сценариям пройдена в тестах плагина и контроллера.',
          caveats: 'Hermes принимает для --ref только полный 40-символьный SHA коммита. Cron-сессии с моделью, управляемое обновление/фиксация Git и 7-дневная проверка стабильности между хостами ещё не завершены (v0.3.0 ещё не выпущена).',
          steps: [
            'Проверьте наличие Python 3.10+ и Hermes CLI.',
            'Установите через Git (закрепив полный 40-символьный SHA для неизменяемого --ref), локальный путь или проверенный архив релиза.',
            'Запустите Hermes plugin doctor для проверки регистрации инструментов и хуков до включения тактического Joker или автономного обзора.'
          ]
        },
        antigravity: {
          name: 'Google Antigravity CLI / IDE / 2.0',
          verification: 'Проверены изолированный жизненный цикл плагина agy, --repair и живые хуки наблюдения и тактического режима в agy 1.5.30.',
          caveats: 'Установка из локального пути или ZIP-архива релиза; при использовании архивов сверяйте SHA256SUMS. Нативный адаптер автономного контроллера не реализован.',
          steps: [
            'Проверьте наличие Python 3.10+ и agy CLI.',
            'Установите ESRA Agents из локального пути или проверенного ZIP-архива релиза.',
            'Сначала проверьте выполнение хуков наблюдения; тактический Joker включайте явно для каждого проекта или профиля.'
          ]
        },
        mcode: {
          name: 'MiniMax Code (mcode) CLI',
          verification: 'Проверено в живом mcode 0.8.8: чистая установка, --repair, хуки PTC/bash для наблюдения и тактического режима, приватность и права 0700/0600.',
          caveats: 'Требуется установка из локального пути, ZIP-архива релиза или Git; проверьте права доступа (0700/0600) к каталогам состояния. Нативный адаптер автономного контроллера не реализован.',
          steps: [
            'Проверьте наличие Python 3.10+ и mcode CLI.',
            'Установите из локального пути, ZIP релиза или Git-копии и выполните --repair при обновлении.',
            'До включения тактического Joker убедитесь, что хуки наблюдения записывают только разрешённые метаданные.'
          ]
        },
        cline: {
          name: 'Cline CLI / IDE',
          verification: 'Проверено в живом cline 3.0.76: чистая установка, --repair, внедрение <hook_context> в PreToolUse/PostToolUse, приватность и права 0700/0600.',
          caveats: 'Аудит перед остановкой не поддерживается в файловых хуках Cline. Нативный адаптер автономного контроллера не реализован.',
          steps: [
            'Проверьте наличие Python 3.10+ и поддержку файловых хуков Cline.',
            'Установите адаптер ESRA Agents для Cline и запустите --repair для проверки файлов хуков.',
            'Учтите ограничение: PreToolUse/PostToolUse работают, но аудит перед остановкой в файловых хуках не поддерживается.'
          ]
        },
        opencode: {
          name: 'OpenCode v2 CLI',
          verification: 'Проверено на opencode v2.4.2: встроенное устранение застоя через tool.execute.after, уведомления session.prompt, наблюдательный жизненный цикл и --repair.',
          caveats: 'Аудит перед остановкой не поддерживается в API плагинов OpenCode v2. Нативный адаптер автономного контроллера не реализован.',
          steps: [
            'Проверьте наличие OpenCode v2.4.2+ и Python 3.10+.',
            'Установите плагин OpenCode v2 из локального пути, ZIP релиза или Git.',
            'Учтите ограничение: аудит перед остановкой не поддерживается в API плагинов v2.'
          ]
        },
        openclaw: {
          name: 'OpenClaw Gateway / CLI',
          verification: 'Предварительный релиз v0.3.0: скомпилированный JS загружается, регистрирует 7 хуков и проходит изолированные тесты проверки хоста по 10 сценариям в OPENCLAW_STATE_DIR (включая привязку версий Workshop и канареечный откат).',
          caveats: 'TypeScript-плагин OpenClaw реализует хуки наблюдения и автономного контроллера Skill Workshop, а не тактические хуки esra_joker.py. До заявлений о стабильной автономной работе по-прежнему требуется проверка живого рабочего шлюза (7 дней, >=20 существенных задач, реальное внедрение и откат).',
          steps: [
            'Установите TypeScript-адаптер OpenClaw (предварительный релиз v0.3.0 или проверенную Git-копию).',
            'Проверьте регистрацию хуков в изолированном OPENCLAW_STATE_DIR.',
            'Завершите проверку хоста по 10 сценариям, канареечную проверку и 7-дневную выдержку до заявлений о стабильной автономной работе.'
          ]
        },
        'web-only': {
          name: 'Только веб / ручная загрузка (ChatGPT, Claude, Gemini, Grok Web)',
          verification: 'Проверены контракты переносимого пакета навыков; загрузка через веб-интерфейс, сохранение и синхронизация зависят от провайдера.',
          caveats: 'Веб-клиенты не дают общего доступа к хукам, гарантированного локального хранения в файловой системе, хуков тактического Joker и автономного контроллера.',
          steps: [
            'Скачайте проверенный набор навыков (esra-agents-skills.zip или архив для конкретной среды) и проверьте SHA256SUMS.',
            'Загружайте только те переносимые файлы SKILL.md / ZIP, которые поддерживает ваш веб-клиент.',
            'Вызывайте навыки ESRA вручную, когда задаче требуется структурированная рефлексия или эксперимент.'
          ]
        },
        unknown: {
          name: 'Другая или неизвестная хост-среда',
          verification: 'Непроверенный хост: для этой среды не подтверждён ни адаптер ESRA, ни контракт жизненного цикла.',
          caveats: 'Kandev и аналогичные оркестраторы — это среды оркестрации, а не автоматические адаптеры хоста. Не предполагайте работу хуков, привязку к версии или автономное внедрение на непроверенном хосте.',
          steps: [
            'Начните с ручных переносимых инструкций SKILL.md из rrpauls/esra-agents.',
            'Проверьте, предоставляет ли хост Python 3.10+, детерминированные хуки жизненного цикла и изолированные каталоги состояния.',
            'Не включайте тактический или автономный режим, пока контроли проверки хоста не будут реализованы и подтверждены.'
          ]
        }
      },
      modes: {
        manual: { label: 'Ручной режим / выборочные навыки', summary: 'Человек вызывает нужные навыки ESRA при необходимости. Допустимый и безопасный режим без фоновых хуков.' },
        tactical: { label: 'Наблюдение + тактический Joker (по выбору)', summary: 'Добавляет локальное наблюдение за жизненным циклом и устранение застоя R1/R2/R3 по выбору, без автономного внедрения навыков.' },
        autonomous: { label: 'Контролируемый автономный контроллер', summary: 'Добавляет повторную/слепую оценку, токены внедрения точной версии и канареечный откат. Требует проверки хоста по 10 сценариям и 7-дневной выдержки.' }
      },
      controls: {
        selectivity: {
          title: 'Выборочность и защита от повторного входа',
          question: 'Обходит ли рабочий процесс рутинные задачи и предотвращает ли повторный запуск цикла действиями самой ESRA?',
          remediation: 'Реализуйте обход рутинных задач и защиту от рекурсивного повторного входа до автоматизации запусков.'
        },
        evaluation: {
          title: 'Гипотеза, база сравнения и барьер оценки',
          question: 'Проверяются ли предлагаемые изменения против заявленной гипотезы, базы сравнения и заданного порога прохождения?',
          remediation: 'Требуйте повторного проигрывания или слепой оценки против объявленной базы до любого внедрения.'
        },
        revision: {
          title: 'Привязка к точной версии и одноразовому токену',
          question: 'Привязано ли разрешение на внедрение строго к точной оценённой версии с одноразовыми токенами?',
          remediation: 'Привяжите токены внедрения к точному оценённому SHA/версии и отклоняйте устаревшие или повторно использованные токены.'
        },
        privacy: {
          title: 'Хранение разрешённых метаданных и хэшей',
          question: 'Сохраняют ли хуки только разрешённые метаданные и хэши (исключая исходные промпты, транскрипты, секреты и сырые идентификаторы запусков)?',
          remediation: 'Ограничьте сохранение хуками только разрешённых метаданных и хэшей с правами доступа 0700/0600.'
        },
        adapter: {
          title: 'Тонкий адаптер хоста и барьер защищённых зон',
          question: 'Изолированы ли пути и события хоста в тонком адаптере, а защищённые зоны закрыты явным одобрением человека?',
          remediation: 'Держите переносимые контракты нейтральными и требуйте одобрения человека для защищённых областей ядра и политик.'
        },
        soak: {
          title: 'Канареечный откат, 10 сценариев проверки хоста и 7-дневная выдержка',
          question: 'Настроен ли канареечный откат (5 задач / 7 дней) и прошёл ли хост 10-сценарную проверку хоста плюс 7-дневную выдержку (>=20 задач, 1 реальное внедрение + 1 откат, 0 нарушений)?',
          remediation: 'Пройдите изолированную проверку хоста по 10 сценариям, проверку канареечного отката и подтверждение стабильности между хостами.'
        }
      },
      warnings: {
        'pre-stop-unsupported': { title: 'Аудит перед остановкой не поддерживается', action: '{caveats}' },
        'live-dispatch-pending': { title: 'Запуск хуков в живой среде ожидает проверки', action: '{caveats}' },
        'cross-host-qualification': {
          title: 'Подтверждение стабильности между хостами остаётся открытым',
          action: 'Различайте изолированную 10-сценарную проверку хоста и длительность канареечного режима (5 задач или 7 дней) от стабильной квалификации между хостами (7-дневная выдержка, >=20 существенных задач на хост, 1 реальное внедрение + 1 подтверждённый откат на хост, 0 нарушений приватности/безопасности).'
        }
      },
      verdicts: {
        UNSUPPORTED_MODE: {
          label: 'Режим не поддерживается на этом хосте',
          detail: '{host} ({supportStatus} для «{mode}») поддерживает только: {modes}. {caveats} Переключитесь на поддерживаемый режим выше вместо выполнения неподдерживаемых шагов.'
        },
        MANUAL_READY: {
          label: 'Ручной / выборочный режим готов',
          detail: 'Ручное управление — допустимый и безопасный режим работы, не уступающий другим по определению. Фоновые хуки и автономное внедрение не требуются и не включены.'
        },
        GATED_HOLD: {
          label: 'Воздержитесь от тактического режима до проверки обязательных контролей',
          detail: 'Обязательные тактические контроли (выборочность, разрешённый список приватности, тонкий адаптер) нельзя усреднить или отменить отметкой «Неприменимо». Самооценка не является независимым подтверждением соответствия.'
        },
        TACTICAL_ELIGIBLE: {
          label: 'Самооценка контролей для тактического Joker завершена',
          detail: 'До локальной проверки статус остаётся самооценкой. Включение тактического режима не требует автономного внедрения; тактические записи остаются лишь наблюдениями и не дают прав на запись или внедрение.'
        },
        AUTONOMOUS_BLOCKED: {
          label: 'Автономный режим ЗАБЛОКИРОВАН — обязательные барьеры не подтверждены',
          detail: 'Требуются все 6 обязательных контролей, 10-сценарный AUTONOMOUS_HOST_GATE и стабильная квалификация между хостами (7-дневная выдержка, >=20 существенных задач, 1 реальное внедрение + 1 откат на хост, 0 нарушений). Отсутствующие, неизвестные или отмеченные как «Неприменимо» обязательные контроли не проходят.'
        },
        AUTONOMOUS_READY_FOR_GATE_AUDIT: {
          label: 'Самооценка контролей завершена — требуется независимый аудит',
          detail: 'Самооценка в браузере никогда не устанавливает соответствие или авторизацию. Статус остаётся самооценкой до независимого аудита 10-сценарного AUTONOMOUS_HOST_GATE, канареечного отката (5 задач / 7 дней) и стабильной квалификации между хостами (7 дней, >=20 существенных задач, 1 реальное внедрение + 1 откат на хост, 0 нарушений).'
        }
      },
      docs: {
        install: 'Руководство по установке (INSTALL.md)',
        verification: 'Проверка установки',
        spec: 'Техническая спецификация ESRA (1.2)',
        adr0010: 'ADR 0010 (Тактический Joker)',
        jokerSkill: 'Навык esra-joker',
        hostGate: 'Проверка хоста для автономности (10 сценариев)',
        autoProfile: 'Профиль автономного агента (ESRA 1.2)',
        promotionClosure: 'Завершение внедрения и распространения',
        loopProtocol: 'Протокол выполнения цикла (v1.2)',
        releases: 'Релизы ESRA Agents'
      },
      templates: {
        unsupportedStep1: 'Не включайте режим «{mode}» на хосте {host} (статус: {status}).',
        unsupportedStep2: 'Используйте вместо этого поддерживаемый на этом хосте режим: {modes}.',
        unsupportedStep3: 'Следуйте поддерживаемой базовой инструкции: {baseline}',
        waiveAction: 'Отметка «Неприменимо» не может отменить обязательный контроль для режима «{mode}». {remediation}',
        optionalAction: 'Необязательно для только тактического режима (требуется только при переходе в автономный режим): {remediation}'
      },
      brief: {
        title: '# Сводка по интеграции ESRA',
        scopeTuple: 'Кортеж области',
        host: 'Хост',
        intendedMode: 'Предполагаемый режим',
        supportWord: 'поддержка',
        verdict: 'Результат',
        hooksRuntime: 'Хуки / среда выполнения',
        canonicalSources: 'Канонические источники',
        note: '> Примечание: сводка сформирована в браузере по локальной самооценке для области `{scope}`. Самооценка никогда не устанавливает соответствие, авторизацию или готовность к автономной работе.',
        hostSection: '## Проверка хоста и ограничения',
        verifiedStatus: 'Статус проверки',
        caveats: 'Ограничения',
        stepsSupported: '## Шаги интеграции',
        stepsUnsupported: '## Безопасные альтернативные шаги (режим не поддерживается)',
        controlsSection: '## Статус контролей и подтверждений ({summary})',
        blockersSection: '## Обязательные блокеры и следующие шаги',
        unknownsSection: '## Неразрешённые неизвестные',
        warningsSection: '## Предупреждения по области и хосту',
        optionalSection: '## Опциональное усиление на будущее (не блокирует «{mode}»)',
        docsSection: '## Необходимые справочные документы'
      }
    },

    lv: {
      ui: {
        hooksPrefix: 'āķi: ',
        supportedPrefix: 'Atbalstīts ({status})',
        unsupportedLabel: 'Darbvidē netiek atbalstīts',
        requiredBadge: 'Obligāti šim režīmam',
        optionalBadge: 'Neobligāti / atļauts N/P',
        stepsHeadingSupported: 'Integrācijas soļi',
        stepsHeadingUnsupported: 'Droši alternatīvie soļi',
        noBlockersManual: 'Manuālajam / selektīvajam režīmam obligātu pārbaužu nav. Neatkarīga vides pārbaude nepieciešama tikai tad, ja izvēlaties taktisko vai autonomo režīmu.',
        noBlockersScoped: 'Šajā tvērumā obligāti šķēršļi nav konstatēti. Neatkarīga vides pārbaude joprojām ir nepieciešama.',
        prefixBlocker: 'Šķērslis',
        prefixAdvisory: 'Ieteikums',
        prefixOptional: 'Izvēles',
        metaLabels: { scope: 'Tvērums', support: 'Režīma atbalsts', verified: 'Pārbaudīts', caveat: 'Ierobežojums' },
        clipboardCopied: 'Markdown plāns nokopēts starpliktuvē.',
        clipboardUnavailable: 'Starpliktuve nav pieejama. Nokopējiet atlasīto plānu manuāli.',
        downloadedBrief: 'Markdown plāns (.md) lejupielādēts lokāli.',
        applicableUnsupported: 'Režīms nav atbalstīts darbvidē {host}',
        applicableManual: 'Obligāto pārbaužu skaits: 0 (manuālais / selektīvais režīms)',
        applicableScoped: 'Pašnovērtējumā apstiprinātas {verified} no {total} obligātajām pārbaudēm'
      },
      stateLabels: {
        verified: 'Apstiprināts',
        partial: 'Daļēji',
        missing: 'Trūkst',
        unknown: 'Nav zināms',
        not_applicable: 'Nav piemērojams'
      },
      stateTags: {
        verified: 'APSTIPRINĀTS',
        partial: 'DAĻĒJI',
        missing: 'TRŪKST',
        unknown: 'NAV ZINĀMS',
        not_applicable: 'NAV PIEMĒROJAMS'
      },
      reqTags: { required: 'OBLIGĀTI', notRequired: 'NAV OBLIGĀTI' },
      supportStatuses: {
        verified: 'apstiprināts',
        'isolated-verified': 'pārbaudīts izolēti',
        'package-verified': 'pakotne pārbaudīta',
        'live-verified': 'pārbaudīts darbībā',
        'isolated-prerelease': 'izolēts pirmslaidiens',
        unsupported: 'netiek atbalstīts',
        unverified: 'nav pārbaudīts'
      },
      hookTypes: {
        'runtime-dependent': 'atkarīgi no izpildvides',
        'native (observational default)': 'iebūvēti (noklusēta novērošana)',
        'native': 'iebūvēti',
        'native (file hooks)': 'iebūvēti (failu āķi)',
        'native (v2 plugin)': 'iebūvēti (v2 spraudnis)',
        'native (TypeScript)': 'iebūvēti (TypeScript)',
        'none': 'nav',
        'unknown': 'nav zināms'
      },
      runtimes: {
        'local (Python 3.10+)': 'lokāli (Python 3.10+)',
        'local': 'lokāli',
        'none': 'nav',
        'unknown': 'nav zināms'
      },
      hosts: {
        codex: {
          name: 'OpenAI Codex CLI / Desktop',
          verification: 'Pārbaudīti codex-cli 0.177.4 novērošanas un taktiskie āķi; izolēti pārbaudīta kataloga pievienošana, saraksts, noņemšana un --repair.',
          caveats: 'Āķi tiek izpildīti no $CODEX_HOME/hooks.json vai .codex/hooks.json (SessionEnd ierobežots līdz 3 s) un prasa apstiprinājumu sadaļā /hooks. Codex nav ieviests vietējais autonomā kontrollera adapteris. Edge katalogs ir esra-agents-edge; stabilais atzars vēl nav atjaunināts.',
          steps: [
            'Pārliecinieties, ka Codex izpildvidē ir pieejams Python 3.10+.',
            'Pievienojiet edge katalogu: codex plugin marketplace add https://github.com/rrpauls/esra-agents/',
            'Instalējiet spraudni: codex plugin add esra-agents@esra-agents-edge',
            'Dzīves cikla āķiem konfigurējiet $CODEX_HOME/hooks.json (vai .codex/hooks.json) un apstipriniet sadaļā /hooks.',
            'Vispirms saglabājiet noklusēto novērošanas režīmu; taktisko Joker ieslēdziet tikai pēc āķu uzticamības pārbaudes.'
          ]
        },
        'claude-code': {
          name: 'Claude Code',
          verification: 'Pārbaudīti stingri spraudņa un kataloga manifesti, kā arī izolēta izsekotas Git kopijas instalēšana, saraksts, atjaunināšana un noņemšana. Noklusētais hooks/hooks.json palaiž esra_hook.py novērošanas režīmā.',
          caveats: 'Āķu izsaukšana ar reālu modeli, izvēles taktiskie āķi un automātisko atjauninājumu piekrišanas saskarne vēl gaida pārbaudi darbībā. Vietējais autonomā kontrollera adapteris nav ieviests.',
          steps: [
            'Pārliecinieties, ka darbvidē ir pieejams Python 3.10+.',
            'Instalējiet no iebūvētā kataloga vai izsekotas Git kopijas rrpauls/esra-agents.',
            'Pirms taktiskā režīma ieslēgšanas izolētā darbvietā pārbaudiet prasmju atrašanu un novērošanas āķu reģistrāciju.'
          ]
        },
        hermes: {
          name: 'Hermes Agent / Desktop',
          verification: 'Novērošanas āķi un dzīvais taktiskais Joker pārbaudīti izolētā hermes -z; pārbaudīts vietējais plugin doctor un --repair. Izolēta vides pārbaude 10 scenārijos izturēta spraudņa un kontrollera testos.',
          caveats: 'Hermes parametram --ref pieņem tikai pilnu 40 rakstzīmju komita SHA. Cron sesijas ar modeli, pārvaldīta Git atjaunināšana/fiksēšana un 7 dienu stabilitātes pārbaude dažādās vidēs vēl gaida (v0.3.0 vēl nav izlaista).',
          steps: [
            'Pārbaudiet Python 3.10+ un Hermes CLI pieejamību.',
            'Instalējiet ar Git (nemainīgam --ref fiksējot pilnu 40 rakstzīmju SHA), no lokāla ceļa vai pārbaudīta laidiena arhīva.',
            'Palaidiet Hermes plugin doctor, lai apstiprinātu rīku un āķu reģistrāciju pirms taktiskā Joker vai autonomas pārskatīšanas ieslēgšanas.'
          ]
        },
        antigravity: {
          name: 'Google Antigravity CLI / IDE / 2.0',
          verification: 'Pārbaudīts izolēts agy spraudņa dzīves cikls, --repair un dzīvie novērošanas un taktiskie āķi agy 1.5.30.',
          caveats: 'Instalēšana no lokāla ceļa vai laidiena ZIP; izmantojot arhīvus, pārbaudiet SHA256SUMS. Vietējais autonomā kontrollera adapteris nav ieviests.',
          steps: [
            'Pārbaudiet Python 3.10+ un agy CLI pieejamību.',
            'Instalējiet ESRA Agents no lokāla ceļa vai pārbaudīta laidiena ZIP.',
            'Vispirms pārbaudiet novērošanas āķu izpildi; taktisko Joker ieslēdziet skaidri katram projektam vai profilam.'
          ]
        },
        mcode: {
          name: 'MiniMax Code (mcode) CLI',
          verification: 'Pārbaudīts darbojošā mcode 0.8.8: jauna instalācija, --repair, novērošanas un taktiskie PTC/bash āķi, privātums un 0700/0600 tiesības.',
          caveats: 'Nepieciešama instalēšana no lokāla ceļa, laidiena ZIP vai Git; pārbaudiet stāvokļa direktoriju piekļuves tiesības (0700/0600). Vietējais autonomā kontrollera adapteris nav ieviests.',
          steps: [
            'Pārbaudiet Python 3.10+ un mcode CLI.',
            'Instalējiet no lokāla ceļa, laidiena ZIP vai Git kopijas un atjauninot palaidiet --repair.',
            'Pirms taktiskā Joker ieslēgšanas pārliecinieties, ka novērošanas āķi ieraksta tikai atļautos metadatus.'
          ]
        },
        cline: {
          name: 'Cline CLI / IDE',
          verification: 'Pārbaudīts darbojošā cline 3.0.76: jauna instalācija, --repair, <hook_context> ievade PreToolUse/PostToolUse, privātums un 0700/0600 tiesības.',
          caveats: 'Cline failu āķi neatbalsta auditu pirms apturēšanas. Vietējais autonomā kontrollera adapteris nav ieviests.',
          steps: [
            'Pārbaudiet Python 3.10+ un Cline failu āķu atbalstu.',
            'Instalējiet ESRA Agents adapteri Cline un palaidiet --repair, lai pārbaudītu āķu failus.',
            'Ierobežojums: PreToolUse/PostToolUse darbojas, bet failu āķi neatbalsta auditu pirms apturēšanas.'
          ]
        },
        opencode: {
          name: 'OpenCode v2 CLI',
          verification: 'Pārbaudīts opencode v2.4.2: iestrēgšanas novēršana ar tool.execute.after, session.prompt paziņojumi, novērošanas dzīves cikls un --repair.',
          caveats: 'OpenCode v2 spraudņa API neatbalsta auditu pirms apturēšanas. Vietējais autonomā kontrollera adapteris nav ieviests.',
          steps: [
            'Pārbaudiet OpenCode v2.4.2+ un Python 3.10+.',
            'Instalējiet OpenCode v2 spraudni no lokāla ceļa, laidiena ZIP vai Git.',
            'Ierobežojums: v2 spraudņa API neatbalsta auditu pirms apturēšanas.'
          ]
        },
        openclaw: {
          name: 'OpenClaw Gateway / CLI',
          verification: 'v0.3.0 pirmslaidiens: kompilētais JS tiek ielādēts, reģistrē 7 āķus un iztur izolētus vides pārbaudes testus 10 scenārijos OPENCLAW_STATE_DIR (tostarp Workshop versijas piesaisti un izmēģinājuma atcelšanu).',
          caveats: 'OpenClaw TypeScript spraudnis īsteno novērošanas un Skill Workshop autonomā kontrollera āķus, nevis esra_joker.py taktiskos āķus. Pirms apgalvojumiem par stabilu autonomu darbību joprojām nepieciešama reālas produkcijas vārtejas pārbaude (7 dienas, >=20 būtiski uzdevumi, reāla ieviešana un atcelšana).',
          steps: [
            'Instalējiet OpenClaw TypeScript adapteri (v0.3.0 pirmslaidienu vai pārbaudītu Git kopiju).',
            'Pārbaudiet āķu reģistrāciju izolētā OPENCLAW_STATE_DIR.',
            'Pabeidziet vides pārbaudi 10 scenārijos, izmēģinājuma pārbaudi un 7 dienu novērošanu, pirms apgalvojat, ka autonomā darbība ir stabila.'
          ]
        },
        'web-only': {
          name: 'Tikai tīmeklis / manuāla augšupielāde (ChatGPT, Claude, Gemini, Grok Web)',
          verification: 'Pārnesamās prasmju pakotnes kontrakti ir pārbaudīti; augšupielāde tīmekļa saskarnē, saglabāšana un sinhronizācija ir atkarīga no pakalpojuma sniedzēja.',
          caveats: 'Tīmekļa klientiem nav vispārīgas piekļuves āķiem, garantētas saglabāšanas lokālajā failu sistēmā, taktiskā Joker āķu vai autonoma kontrollera.',
          steps: [
            'Lejupielādējiet pārbaudītu prasmju pakotni (esra-agents-skills.zip vai videi paredzētu ZIP) un pārbaudiet SHA256SUMS.',
            'Augšupielādējiet tikai tās pārnesamās SKILL.md / ZIP prasmes, ko atbalsta jūsu tīmekļa klients.',
            'Palaidiet ESRA prasmes manuāli, ja uzdevumam nepieciešama strukturēta refleksija vai eksperiments.'
          ]
        },
        unknown: {
          name: 'Cita vai nezināma darbvide',
          verification: 'Nepārbaudīta darbvide: ESRA adapteris un dzīves cikla kontrakts šai videi nav apstiprināts.',
          caveats: 'Kandev un līdzīgi orķestratori ir orķestrācijas vides, nevis automātiski vides adapteri. Nepārbaudītā vidē nepieņemiet, ka darbojas āķi, versijas piesaiste vai autonoma ieviešana.',
          steps: [
            'Sāciet ar manuāli izmantojamām pārnesamām SKILL.md instrukcijām no rrpauls/esra-agents.',
            'Pārbaudiet, vai vide nodrošina Python 3.10+, deterministiskus dzīves cikla āķus un izolētas stāvokļa direktorijas.',
            'Neieslēdziet taktisko vai autonomo režīmu, kamēr obligātās vides pārbaudes nav ieviestas un apstiprinātas.'
          ]
        }
      },
      modes: {
        manual: { label: 'Manuāls režīms / izvēles prasmes', summary: 'Cilvēks pēc vajadzības palaiž konkrētas ESRA prasmes. Derīgs un drošs režīms bez fona āķiem.' },
        tactical: { label: 'Novērošana + taktiskais Joker (pēc izvēles)', summary: 'Papildina vietējo dzīves cikla novērošanu ar izvēles R1/R2/R3 iestrēgšanas novēršanu bez autonomas prasmju ieviešanas.' },
        autonomous: { label: 'Kontrolēts autonomais kontrolleris', summary: 'Papildina atkārtotu/aklu novērtēšanu, precīzai versijai piesaistītus ieviešanas marķierus un izmēģinājuma atcelšanu. Nepieciešama vides pārbaude 10 scenārijos un 7 dienu novērošana.' }
      },
      controls: {
        selectivity: {
          title: 'Atlase un aizsardzība pret atkārtotu palaišanu',
          question: 'Vai darbplūsma izlaiž ikdienas uzdevumus un novērš jauna cikla palaišanu ESRA darbību dēļ?',
          remediation: 'Pirms palaides automatizēšanas nodrošiniet ikdienas uzdevumu izlaišanu un aizsardzību pret rekursīvu atkārtotu palaišanu.'
        },
        evaluation: {
          title: 'Hipotēze, salīdzinājuma bāze un novērtēšanas pārbaude',
          question: 'Vai piedāvātās izmaiņas pārbauda pēc noteiktas hipotēzes, salīdzinājuma bāzes un panākumu sliekšņa?',
          remediation: 'Pirms ieviešanas pieprasiet atkārtotu vai aklu novērtējumu pret noteiktu salīdzinājuma bāzi.'
        },
        revision: {
          title: 'Piesaiste precīzai versijai un vienreizējam marķierim',
          question: 'Vai ieviešanas atļauja ir stingri piesaistīta tieši novērtētajai versijai ar vienreizējiem marķieriem?',
          remediation: 'Piesaistiet ieviešanas marķierus tieši novērtētajai versijai vai SHA un noraidiet novecojušus vai atkārtoti izmantotus marķierus.'
        },
        privacy: {
          title: 'Atļauto metadatu un jaucējvērtību glabāšana',
          question: 'Vai āķi saglabā tikai atļautos metadatus un jaucējvērtības, izslēdzot sākotnējās uzvednes, sarunu ierakstus, slepenos datus un pilnus izpildes identifikatorus?',
          remediation: 'Ierobežojiet āķu saglabātos datus līdz atļautajiem metadatiem un jaucējvērtībām ar 0700/0600 piekļuves tiesībām.'
        },
        adapter: {
          title: 'Vienkāršs vides adapteris un aizsargāto jomu pārbaude',
          question: 'Vai vides ceļi un notikumi ir izolēti vienkāršā adapterī un aizsargātās jomas ir pieejamas tikai ar nepārprotamu cilvēka apstiprinājumu?',
          remediation: 'Saglabājiet pārnesamos kontraktus neatkarīgus un pieprasiet cilvēka apstiprinājumu aizsargātām kodola un politiku jomām.'
        },
        soak: {
          title: 'Izmēģinājuma atcelšana, 10 vides pārbaudes scenāriji un 7 dienu novērošana',
          question: 'Vai ir ieslēgta izmēģinājuma atcelšana (5 uzdevumi / 7 dienas) un darbvide ir izturējusi 10 pārbaudes scenārijus un 7 dienu novērošanu (vismaz 20 uzdevumi, 1 reāla ieviešana + 1 atcelšana, bez pārkāpumiem)?',
          remediation: 'Pabeidziet izolētu vides pārbaudi 10 scenārijos, pārbaudiet izmēģinājuma atcelšanu un apstipriniet stabilitāti dažādās vidēs.'
        }
      },
      warnings: {
        'pre-stop-unsupported': { title: 'Audits pirms apturēšanas netiek atbalstīts', action: '{caveats}' },
        'live-dispatch-pending': { title: 'Āķu izsaukšana darbībā vēl nav pārbaudīta', action: '{caveats}' },
        'cross-host-qualification': {
          title: 'Stabilitātes apstiprināšana dažādās vidēs vēl nav pabeigta',
          action: 'Nošķiriet izolētu vides pārbaudi 10 scenārijos un izmēģinājuma ilgumu (5 uzdevumi vai 7 dienas) no stabilitātes apstiprināšanas dažādās vidēs (7 dienas, vismaz 20 būtiski uzdevumi katrā vidē, 1 reāla ieviešana + 1 pārbaudīta atcelšana katrā vidē, bez privātuma vai drošības pārkāpumiem).'
        }
      },
      verdicts: {
        UNSUPPORTED_MODE: {
          label: 'Šajā darbvidē režīms netiek atbalstīts',
          detail: '{host} ({supportStatus} režīmam «{mode}») atbalsta tikai: {modes}. {caveats} Pārslēdzieties uz atbalstītu režīmu augstāk, nevis izpildiet neatbalstītus soļus.'
        },
        MANUAL_READY: {
          label: 'Manuālais / selektīvais režīms ir gatavs',
          detail: 'Manuāla vadība ir derīgs un drošs režīms, kas pats par sevi nav zemāks par citiem. Fona āķi un autonoma ieviešana nav nepieciešami un nav ieslēgti.'
        },
        GATED_HOLD: {
          label: 'Neieslēdziet taktisko režīmu, kamēr obligātās pārbaudes nav apstiprinātas',
          detail: 'Obligātās taktiskā režīma pārbaudes (atlase, privātuma atļauto saraksts un vienkāršs adapteris) nevar aizstāt ar vidējo vērtējumu vai atcelt ar atzīmi «Nav piemērojams». Pašnovērtējums nav neatkarīgs atbilstības pierādījums.'
        },
        TACTICAL_ELIGIBLE: {
          label: 'Pēc pašnovērtējuma taktiskā Joker pārbaudes ir pabeigtas',
          detail: 'Līdz vietējai pārbaudei statuss paliek pašnovērtējums. Taktiskajam režīmam nav vajadzīga autonoma ieviešana; tā ieraksti ir tikai novērojumi un nepiešķir rakstīšanas vai ieviešanas tiesības.'
        },
        AUTONOMOUS_BLOCKED: {
          label: 'Autonomais režīms BLOĶĒTS — obligātās pārbaudes nav apstiprinātas',
          detail: 'Nepieciešamas visas 6 obligātās pārbaudes, AUTONOMOUS_HOST_GATE ar 10 scenārijiem un stabilitātes apstiprināšana dažādās vidēs (7 dienu novērošana, vismaz 20 būtiski uzdevumi, 1 reāla ieviešana + 1 atcelšana katrā vidē, bez pārkāpumiem). Trūkstošas, nezināmas vai kā «Nav piemērojams» atzīmētas obligātās pārbaudes netiek pieņemtas.'
        },
        AUTONOMOUS_READY_FOR_GATE_AUDIT: {
          label: 'Pēc pašnovērtējuma pārbaudes pabeigtas — nepieciešams neatkarīgs audits',
          detail: 'Pašnovērtējums pārlūkā nekad neapliecina atbilstību vai atļaujas. Līdz neatkarīgam AUTONOMOUS_HOST_GATE auditam 10 scenārijos, izmēģinājuma atcelšanas pārbaudei (5 uzdevumi / 7 dienas) un stabilitātes apstiprināšanai dažādās vidēs (7 dienas, vismaz 20 būtiski uzdevumi, 1 reāla ieviešana + 1 atcelšana katrā vidē, bez pārkāpumiem) statuss paliek pašnovērtējums.'
        }
      },
      docs: {
        install: 'Instalēšanas rokasgrāmata (INSTALL.md)',
        verification: 'Instalācijas pārbaude',
        spec: 'ESRA tehniskā specifikācija (1.2)',
        adr0010: 'ADR 0010 (Taktiskais Joker)',
        jokerSkill: 'esra-joker prasme',
        hostGate: 'Autonomās darbības vides pārbaude (10 scenāriji)',
        autoProfile: 'Autonomā aģenta profils (ESRA 1.2)',
        promotionClosure: 'Ieviešanas un izplatīšanas noslēgums',
        loopProtocol: 'Cikla izpildes protokols (v1.2)',
        releases: 'ESRA Agents laidieni'
      },
      templates: {
        unsupportedStep1: 'Neieslēdziet režīmu «{mode}» darbvidē {host} (statuss: {status}).',
        unsupportedStep2: 'Tā vietā šajā darbvidē izmantojiet atbalstītu režīmu: {modes}.',
        unsupportedStep3: 'Ievērojiet atbalstītās iestatīšanas pamatprasības: {baseline}',
        waiveAction: 'Atzīme «Nav piemērojams» neatceļ obligātu pārbaudi režīmam «{mode}». {remediation}',
        optionalAction: 'Neobligāti tikai taktiskajam režīmam (obligāti tikai pārejot uz autonomo režīmu): {remediation}'
      },
      brief: {
        title: '# ESRA integrācijas pārskats',
        scopeTuple: 'Tvērums',
        host: 'Darbvide',
        intendedMode: 'Paredzētais režīms',
        supportWord: 'atbalsts',
        verdict: 'Rezultāts',
        hooksRuntime: 'Āķi / izpildvide',
        canonicalSources: 'Pamatavoti',
        note: '> Piezīme: pārskats veidots pārlūkā no lokāla pašnovērtējuma tvērumam `{scope}`. Pašnovērtējums nekad neapliecina atbilstību, atļaujas vai gatavību autonomai darbībai.',
        hostSection: '## Vides pārbaude un ierobežojumi',
        verifiedStatus: 'Pārbaudes statuss',
        caveats: 'Ierobežojumi',
        stepsSupported: '## Integrācijas soļi',
        stepsUnsupported: '## Droši alternatīvie soļi (režīms nav atbalstīts)',
        controlsSection: '## Pārbaužu un pierādījumu statuss ({summary})',
        blockersSection: '## Obligātie šķēršļi un nākamie soļi',
        unknownsSection: '## Neatbildētie jautājumi',
        warningsSection: '## Tvēruma un vides ieteikumi',
        optionalSection: '## Papildu stiprināšana nākotnei (nebloķē «{mode}»)',
        docsSection: '## Nepieciešamie dokumenti'
      }
    }
  };

  return {
    cycleStages: cycleStages,
    playground: playground,
    navigator: navigator
  };
}));
