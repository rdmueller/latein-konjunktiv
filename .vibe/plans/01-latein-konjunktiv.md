---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: {}
---

# Plan: latein-konjunktiv, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9/10 (Latein als 2. Fremdsprache, 4./5. Lernjahr) bilden und erkennen den Konjunktiv in allen vier
Tempora, Aktiv und Passiv, und übersetzen ihn im Hauptsatz (Wille, Wunsch, Möglichkeit, Nichtwirklichkeit) und – in
einem späteren Inkrement – im Gliedsatz richtig ins Deutsche.

## Key decisions

- Archetyp `explainer` (vom Orchestrator vor dem Start gesetzt): Lernende brauchen Erklärungen mit wachsenden Bildern
  (Baukasten, Kompass, Tabelle) vor den Übungen; das ist kein Spiel und kein reiner Fragenkatalog.
- Einheiten-App `subject: latein` ohne `strand`: Die Bausteine stehen im Strang Formenlehre (Kap. 1) und Satzlehre
  (Kap. 2–4); die Karte sagt `explainerFocus: competency`.
- Erste Version = Kapitel 1–2 (8 Seiten + 2 Wiederholungsseiten); Kapitel 3–4 als `increment/gliedsaetze` nach Go.
- Konjugationsbaukasten aus #531/#535 übernehmen (MIT, gleicher Autor), neuer grüner Stein „Moduszeichen“.
- Konjunktiv-Kompass als eigenes Bild mit vier Richtungen; jede Seite von Kap. 2 füllt eine Richtung (guess: als
  Vue-Komponente ohne Eingabe oder als SVG, Entscheidung im Plan).
- Keine durchgehende Geschichte, keine erfundenen Figuren; Lehrsätze und Sätze frei nach antiken Stoffen,
  gekennzeichnet (guess: Klasse 9/10, Grammatik-Explainer wie die Schwester-Apps).
- Nur Deutsch (Reflexionssprache), lateinische Beispiele mit Makrons.
- Keine Audiodateien: für Latein gibt es keine Stimme (guess).

## Notes

### Lernlandkarte (map/latein.yaml, gelesen am 2026-12-13, unverändert)

Fach `latein`, `explainerFocus: competency` → Einheiten-App `subject: latein`. Alle 16 Bausteine: Richtstufe 9-10,
keiner ist bisher von einer App geübt.

| Kap. | id | „Ich kann …“ (Karte) | requires |
|---|---|---|---|
| 1 | `konjunktiv-praesens` | … den Konjunktiv Präsens Aktiv und Passiv an seinem Kennzeichen erkennen, zum Beispiel vocet und mittat. | passiv-praesensstamm |
| 1 | `konjunktiv-imperfekt` | … den Konjunktiv Imperfekt Aktiv und Passiv bilden und erkennen, zum Beispiel vocaret und vocaretur. | infinitiv-praesens, passiv-praesensstamm |
| 1 | `konjunktiv-perfekt` | … den Konjunktiv Perfekt Aktiv und Passiv bilden und erkennen, zum Beispiel vocaverit und vocatus sit. | passiv-perfektstamm, konjunktiv-praesens |
| 1 | `konjunktiv-plusquamperfekt` | … den Konjunktiv Plusquamperfekt Aktiv und Passiv bilden und erkennen, zum Beispiel vocavisset und vocatus esset. | infinitiv-perfekt, passiv-perfektstamm |
| 2 | `aufforderung-im-konjunktiv` | … Aufforderungen und Verbote im Konjunktiv (Hortativ, Jussiv, Prohibitiv) erkennen und übersetzen. | konjunktiv-perfekt, satzarten |
| 2 | `wunschsaetze` | … erfüllbare und unerfüllbare Wünsche mit utinam (Optativ) erkennen und übersetzen. | konj.-praesens, -imperfekt, -plusquamperfekt |
| 2 | `potentialis-und-deliberativ` | … den Potentialis („man könnte sagen“) und den Deliberativ („was soll ich tun?“) erkennen und übersetzen. | konjunktiv-perfekt |
| 2 | `irrealis` | … einen Irrealis der Gegenwart und der Vergangenheit erkennen und mit „würde“ oder „hätte“ übersetzen. | konditionalsaetze, konj.-imperfekt, -plusquamperfekt |
| 3 | `finalsatz` | … einen Finalsatz mit ut oder ne erkennen und als Absicht („damit“, „um zu“) übersetzen. | konj.-praesens, -imperfekt, hauptsatz-und-nebensatz |
| 3 | `konsekutivsatz` | … einen Konsekutivsatz mit ut oder ut non an Signalwörtern wie tam oder ita erkennen und als Folge übersetzen. | finalsatz |
| 3 | `abhaengige-begehrsaetze` | … einen ut- oder ne-Satz nach Verben des Bittens, Forderns und Fürchtens erkennen und übersetzen. | finalsatz |
| 3 | `konjunktiv-im-relativsatz` | … einen Relativsatz mit Konjunktiv erkennen und seine Sinnrichtung bestimmen, zum Beispiel final oder kausal. | relativsatz, finalsatz |
| 4 | `cum-mit-konjunktiv` | … einen cum-Satz mit Konjunktiv als temporal, kausal oder konzessiv deuten und passend übersetzen. | konj.-imperfekt, -plusquamperfekt, adverbialsaetze-indikativ |
| 4 | `indirekter-fragesatz` | … einen indirekten Fragesatz mit Konjunktiv erkennen und im Deutschen meist mit dem Indikativ übersetzen. | interrogativpronomen, konj.-perfekt, -imperfekt, -plusquamperfekt |
| 4 | `consecutio-temporum` | … mit der Zeitenfolge (consecutio temporum) bestimmen, ob ein konjunktivischer Nebensatz gleichzeitig oder vorzeitig ist. | indirekter-fragesatz, cum-mit-konjunktiv |
| 4 | `oratio-obliqua` | … eine indirekte Rede (oratio obliqua) mit AcI und Konjunktiv erkennen und in direkte Rede zurückverwandeln. | aci-vorzeitig, consecutio-temporum, reflexiv-im-aci |

Die Reihenfolge im Issue folgt `requires`; kein Neuschnitt nötig. Auffällig für Kap. 3: Das „Ich kann“ von
`abhaengige-begehrsaetze` nennt auch Verben des Fürchtens (timeō nē = „dass“, nē nōn/ut = „dass nicht“); der Auftrag
nennt nur Bitten/Fordern. Kap. 3 nimmt die Verben des Fürchtens deshalb mit auf.

### Quellen (geöffnet am 2026-12-13; Fakten übernommen, keine Sätze)

- Lernlandkarte Latein: https://github.com/lernapps/apps/blob/main/map/latein.yaml (verified).
- https://de.wikipedia.org/wiki/Consecutio_temporum (CC BY-SA 4.0, verified; Banner „Belege fehlen“): Haupt-/Nebentempus;
  gleichzeitig Konj. Präs./Impf., vorzeitig Konj. Perf./Plqpf., nachzeitig -ūrus sim/essem v. a. im indirekten
  Fragesatz, sonst oft Konj. Präs./Impf.; Konsekutivsätze oft frei im Tempus.
- https://de.wikipedia.org/wiki/Lateinische_Grammatik (CC BY-SA 4.0, teilweise gelesen): Moduszeichen -e-/-a-,
  -rē-, -eri-, -issē-; Optativ, Adhortativ, Jussiv; Prohibitiv nē + Konj. Perf. oder nōlī + Inf.
- https://en.wikipedia.org/wiki/Latin_conjugation (CC BY-SA, verified): Formentabellen amem/videam/dūcam/audiam,
  amārem, amāverim, amāvissem, amātus sim/essem; sim, possim, velim, nōlim, mālim, eam, feram.
- https://en.wikipedia.org/wiki/Latin_tenses, https://en.wikipedia.org/wiki/Latin_syntax (CC BY-SA, nur Zusammenfassung
  gelesen → **nicht geprüft**): Irrealis Impf. = Gegenwart, Plqpf. = Vergangenheit; Potentialis mit Verneinung nōn.
- **Nicht geprüft / Abweichungen:** Potentialis der Vergangenheit, Deliberativ und Verben des Fürchtens in keiner
  gelesenen deutschen Quelle belegt; Fachwort „Hortativ“ (Karte, BY) vs. „Adhortativ“ (HE, Wikipedia) – die App nimmt
  „Hortativ“ wie die Karte und nennt „Adhortativ“ einmal. Nachzeitigkeit -ūrus sim/essem: Auftrag nennt sie allgemein,
  Wikipedia v. a. für indirekte Fragen → Kap. 4 sagt „vor allem im indirekten Fragesatz“. Lemmalängen prüfe ich in Code
  in Wiktionary.

### Wie Lernende üben (Muster aus lernapps-exercise-patterns, Fremdsprachen)

- **Formen erkennen** (Kap. 1): Form bestimmen – `single-choice`/`multiple-choice` mit Formen derselben Art
  (laudēs/monēs/regēs), `matching` Form ↔ Bestimmung, `true-false` mit `hint` zu den Verwechslungsfallen.
- **Formen bilden** (Kap. 1): `language-task` mode `write` mit `cue` („laudāre · 3. Sg. · Konj. Impf. Passiv“) und
  mode `table` (Formenreihe mit Lücken); Indikativ ↔ Konjunktiv umbauen als `write` mit Ausgangsform als `cue`.
  Immer `accents: ok`, `mistakes` ohne Makron.
- **Bausteine zerlegen**: Konjugationsbaukasten als Bild (Komponente aus #531/#535, grüner Stein neu); ggf.
  Baukasten-Übung (Steine in Reihenfolge) als `ordering`.
- **Gebrauch bestimmen** (Kap. 2): Satz → Kompass-Richtung (`single-choice`, `matching`), Tempus → erfüllbar/unerfüllbar,
  Gegenwart/Vergangenheit (`single-choice`).
- **Übersetzen** (Kap. 2): `language-task` mode `choice` (deutsche Lücke: „Lasst uns …“, „hätte … können“) und mode
  `write` Latein → Deutsch mit allen gleichwertigen Übersetzungen ausgeschrieben; deutsche Ablenker ungrammatisch
  oder eindeutig falsch.
- Jede Seite: Einstiegsaufgabe → Erklärung mit wachsendem Bild → `vocabulary`-Block → ≥ 4 Übungen leicht → schwer,
  wechselnde Mischung.

### Wiederholungsseiten (`recap`)

- Kap. 1 „Das brauchst du hier“: `latein/passiv-praesensstamm`, `latein/passiv-perfektstamm` (#535),
  `latein/infinitiv-praesens`, `latein/infinitiv-perfekt`.
- Kap. 2 „Das brauchst du hier“: `latein/satzarten`, `latein/konditionalsaetze` (#532).
- Kap. 3 (später): `latein/hauptsatz-und-nebensatz`, `latein/relativsatz`.
- Kap. 4 (später): `latein/adverbialsaetze-indikativ`, `latein/interrogativpronomen`, `latein/aci-vorzeitig`,
  `latein/reflexiv-im-aci`.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [ ] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [ ] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [ ] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [ ] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

### Answers

- Goal: „Ich weiß, dass der Konjunktiv eine Handlung als gewollt, gewünscht, möglich oder nicht wirklich zeigt oder
  von einer Subjunktion verlangt wird. Ich kann ihn bilden, erkennen und im Haupt- und Gliedsatz richtig übersetzen.“
- Learners: „Lernende: Klasse 9/10.“ „Latein ist die 2. Fremdsprache; 9-10 = 4. und 5. Lernjahr. Reflexionssprache
  Deutsch.“ Vorwissen: Konjugation (#531), Passiv (#535), Gliedsätze im Indikativ (#532), AcI (#534).
- Model and focus: „Der Konjugationsbaukasten von #531 (mit der Passiv-Erweiterung von #535) bekommt einen neuen grünen
  Stein, das Moduszeichen … Ein Konjunktiv-Kompass mit vier Richtungen … Eine Consecutio-Tabelle für Gliedsätze, die
  Kapitel für Kapitel wächst. Jede Übersetzung wird am Deutschen geprüft.“
- Hurdles: „Verwechslungsfallen ausdrücklich zeigen, nie ‚-e- heißt immer Konjunktiv‘: regam, audiam, capiam (1. Sg.)
  sind Futur I und Konj. Präs.; regēs (Futur) ↔ regās (Konj.); monēs ↔ laudēs; Konj. Perf. und Futur II
  unterscheiden sich nur in der 1. Sg.“ „Konjunktiv im Gliedsatz meist mit deutschem Indikativ … Konjunktiv ≠
  deutscher Konjunktiv.“
- Content: „Texte: eigene Lehrsätze oder frei nach antiken Stoffen (gekennzeichnet); Caesar-Stellen im Original sind
  gemeinfrei, Übersetzungen eigene. Wortschatz der Schwester-Apps, sonst Glosse.“ Inhalt schreibt der Builder.
- Amount: „Erste Version = Kapitel 1–2. Kapitel 3–4 als increment/gliedsaetze, erst nach meinem Go.“ „4 Kapitel · 16
  Bausteine.“
- Languages: „Reflexionssprache Deutsch.“ (Deutsch, lateinische Beispiele.)
- Look and feel: fixed by the archetype.
- Terms: „Begriffe der Schwester-Apps übernehmen … Konjugationsbaukasten von #531: Stein, Stamm, Perfektstamm,
  Bindevokal, Tempuszeichen, Personalendung; #535: eigene Form für die Passiv-Endung, PPP.“ Neu: „Moduszeichen“,
  „Konjunktiv-Kompass“ (Wille, Wunsch, Möglichkeit, Nichtwirklichkeit), „Consecutio-Tabelle“.
- Finding the app: (guess) Konjunktiv Latein, Moduszeichen, Hortativ, Optativ, Potentialis, Irrealis, Finalsatz,
  cum mit Konjunktiv, consecutio temporum, oratio obliqua.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
