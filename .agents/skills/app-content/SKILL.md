---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Latein: Der Konjunktiv – Formen und Gebrauch (lernapps/apps#536). Einheiten-App `subject: latein` (no `strand`),
explainer, German only. First version: chapters `moduszeichen` and `kompass`; chapters 3–4 come as increment
`increment/gliedsaetze`.

## Curriculum

- Latein als 2. Fremdsprache, Gymnasium, Klasse 9/10 (4. und 5. Lernjahr), Richtstufe 9-10 of the learning map.
- No Lehrplan needed: the learning map `map/latein.yaml` of lernapps/apps gives competencies and order (its comments
  cite HE, BY, NW). The map stays unchanged; remarks on it go to the creator.
- Sister apps the learners know (links, not repeated): #531 latein-konjugation (Konjugationsbaukasten, Futur),
  #535 latein-passiv (Passiv, PPP, Deponentien), #532 latein-saetze (Satzbild, Konditionalsätze Realis),
  #534 latein-satz-im-satz (AcI).

## Competencies

Chapter `moduszeichen` „Das Moduszeichen“:

- `das-brauchst-du` – recap: `latein/passiv-praesensstamm`, `latein/passiv-perfektstamm`, `latein/infinitiv-praesens`,
  `latein/infinitiv-perfekt`.
- `konjunktiv-praesens` – „Ich kann den Konjunktiv Präsens Aktiv und Passiv an seinem Kennzeichen erkennen, zum
  Beispiel vocet und mittat.“
- `konjunktiv-imperfekt` – „Ich kann den Konjunktiv Imperfekt Aktiv und Passiv bilden und erkennen, zum Beispiel
  vocaret und vocaretur.“
- `konjunktiv-perfekt` – „Ich kann den Konjunktiv Perfekt Aktiv und Passiv bilden und erkennen, zum Beispiel
  vocaverit und vocatus sit.“
- `konjunktiv-plusquamperfekt` – „Ich kann den Konjunktiv Plusquamperfekt Aktiv und Passiv bilden und erkennen, zum
  Beispiel vocavisset und vocatus esset.“

Chapter `kompass` „Wollen, wünschen, vermuten“:

- `das-brauchst-du` – recap: `latein/satzarten`, `latein/konditionalsaetze`.
- `aufforderung-im-konjunktiv` – „Ich kann Aufforderungen und Verbote im Konjunktiv (Hortativ, Jussiv, Prohibitiv)
  erkennen und übersetzen.“
- `wunschsaetze` – „Ich kann erfüllbare und unerfüllbare Wünsche mit utinam (Optativ) erkennen und übersetzen.“
- `potentialis-und-deliberativ` – „Ich kann den Potentialis („man könnte sagen“) und den Deliberativ („was soll ich
  tun?“) erkennen und übersetzen.“
- `irrealis` – „Ich kann einen Irrealis der Gegenwart und der Vergangenheit erkennen und mit „würde“ oder „hätte“
  übersetzen.“

Later (increment): chapter 3 (recap `hauptsatz-und-nebensatz`, `relativsatz`; `finalsatz`, `konsekutivsatz`,
`abhaengige-begehrsaetze` incl. verbs of fearing – timeō, nē … „dass“, ut/nē nōn … „dass nicht“, the trap
nē = „dass“ gets its own message – and `konjunktiv-im-relativsatz`); chapter 4 (recap `adverbialsaetze-indikativ`,
`interrogativpronomen`, `aci-vorzeitig`, `reflexiv-im-aci`; `cum-mit-konjunktiv`, `indirekter-fragesatz`,
`consecutio-temporum`, `oratio-obliqua`).

Pages and exercise ids as built (file `src/<chapter>/<page>.yaml`):

| Page | Exercises (in order) |
|---|---|
| `moduszeichen/das-brauchst-du` | self-test only |
| `moduszeichen/konjunktiv-praesens` | `praesens-einstieg`, `praesens-erkennen`, `praesens-zuordnen`, `praesens-futur-oder-konjunktiv`, `praesens-zerlegen` (Baukasten), `praesens-bilden`, `praesens-umbauen` |
| `moduszeichen/konjunktiv-imperfekt` | `imperfekt-einstieg`, `imperfekt-erkennen`, `imperfekt-zuordnen`, `imperfekt-bauen` (Baukasten), `imperfekt-bilden`, `imperfekt-umbauen` |
| `moduszeichen/konjunktiv-perfekt` | `perfekt-einstieg`, `perfekt-erkennen`, `perfekt-passiv-tabelle`, `perfekt-zerlegen` (Baukasten), `perfekt-bilden`, `perfekt-umbauen` |
| `moduszeichen/konjunktiv-plusquamperfekt` | `plusquamperfekt-einstieg`, `plusquamperfekt-ordnen`, `plusquamperfekt-zuordnen`, `plusquamperfekt-bauen` (Baukasten), `plusquamperfekt-bilden`, `plusquamperfekt-umbauen` (all four tenses); section `rueckblick` |
| `kompass/das-brauchst-du` | self-test only |
| `kompass/aufforderung-im-konjunktiv` | `wille-einstieg`, `wille-zuordnen`, `wille-auswaehlen`, `wille-uebersetzen`, `wille-verbot-bilden` |
| `kompass/wunschsaetze` | `wunsch-einstieg`, `wunsch-zuordnen`, `wunsch-zeit`, `wunsch-uebersetzen`, `wunsch-bilden` |
| `kompass/potentialis-und-deliberativ` | `moeglichkeit-einstieg`, `moeglichkeit-frage`, `moeglichkeit-uebersetzung`, `moeglichkeit-zuordnen`, `moeglichkeit-uebersetzen` |
| `kompass/irrealis` | `irrealis-einstieg`, `irrealis-zuordnen`, `irrealis-zeit`, `irrealis-uebersetzen`, `irrealis-umbauen`; section `rueckblick` |

Not in the app on purpose (no read source supports it, creator's rule): Potentialis der Vergangenheit (Konj. Impf.,
„man hätte … können“), Deliberativ der Vergangenheit; timeō ut / nē nōn still needs a source before chapter 3.

## Content structure

- A learning page has the sections, in this order (ids fixed, titles per page):
  1. `einstieg` – scene with Livia (2–3 sentences), „Nach dieser Seite kannst du … Du brauchst dafür …“, one task
     that the page answers later (not solvable from the title or everyday knowledge).
  2. `baukasten` (chapter 1) or `kompass` (chapter 2) – the growing figure, a table of at most 2 columns, a `note`
     „Merke“ with the traps.
  3. `woerter` „Wörter für die Übungen“ – a `vocabulary` block.
  4. `uebungen` „Übungen“ – at least 4 exercises, easy → hard, varied mix; ends with a text „Als Nächstes …“.
  5. Last page of a chapter: `rueckblick` „Rückblick“ with the full figure.
- Recap page `das-brauchst-du` „Das brauchst du hier“: no scene, no figure, names each recap competency with its
  „Ich kann …“, at most 2 exercises.
- Story: Livia (16, invented, introduced in #535 with the same words as in `src/app.yaml` `intro`: she writes the
  day's news on a board at the forum of „einer römischen Stadt“; no city, no date). There she wrote facts
  (Indikativ); here notes with forms she does not know (chapter 1), then demands, wishes, guesses and unreal things
  (chapter 2) reach her board. Marcus (17, lives in her street, #535) appears only as „Mārcus“ in sentences. The
  Redner of #535 (invented, „bewirbt sich um ein Amt in der Stadt“) speaks on `aufforderung-im-konjunktiv`. Other
  people in sentences: puer, māter, amīcus, cīvēs – never another name. Chapters 3–4 may use scenes „frei nach
  Caesar“, marked as such.
- Address: „du“. Words to read ≤ 350 per page.

## Terminology

- From #531: Konjugationsbaukasten, Stein, Stamm, Perfektstamm, Bindevokal, Tempuszeichen, Personalendung,
  Infinitivendung. From #535: Passivendung, PPP, Form von esse. From #532: Satzbild, Kern, Baustein, andocken.
- New here: **Moduszeichen** (the green stone), **Konjunktiv-Kompass** with the directions **Wille, Wunsch,
  Möglichkeit, Nichtwirklichkeit**, **Consecutio-Tabelle** (chapters 3–4).
- Latin terms: Indikativ, Konjunktiv, Hortativ (once: „auch Adhortativ“), Jussiv, Prohibitiv, Optativ, Potentialis,
  Deliberativ, Irrealis. Explain each before first use.
- Notation: stones in prose with U+2011 (‑e‑, ‑rē‑, ‑eri‑, ‑issē‑); a split form with a bar: `laud|e|t`.
- Macrons on all Latin words; writing tasks have `accents: ok` and say „Längenzeichen musst du nicht schreiben“;
  `mistakes` there without macrons. German names without macrons (Livia).
- Never „‑e‑ heißt immer Konjunktiv“; Konjunktiv ≠ deutscher Konjunktiv.

## Exercise patterns

- **Form bestimmen**: `matching` form ↔ Bestimmung, or `single-choice` among forms of the same kind; traps
  (regam = Futur I und Konj. Präs.; regēs ↔ regās; monēs ↔ laudēs; Futur II ↔ Konj. Perf.) as options.
- **Falle prüfen**: `true-false` with `hint`; the explanation names both readings of an ambiguous form.
- **Form bilden**: `language-task` mode `write` with `cue` („laudāre · 3. Person Singular · Konj. Präs. Passiv“),
  or mode `table` with gaps; `accents: ok`.
- **Umbauen**: `language-task` `write`, cue = indicative form + „→ Konjunktiv“.
- **Steine trennen / bauen**: component `Baukasten` (modes `zerlegen`, `bauen`) as an extra exercise (does not count
  as the page's required exercise).
- **Richtung bestimmen** (chapter 2): `single-choice` or `matching` sentence ↔ Kompass direction.
- **Übersetzen**: `language-task` la → de, mode `write` (every equivalent German version written out, guarded by
  `examples`) or mode `choice` (German gap, wrong options ungrammatical or clearly wrong).
- **Formen einer Reihe**: `language-task` mode `table` with gaps (e.g. `perfekt-passiv-tabelle`), never directly
  under a table of the same forms.
- **Tempora ordnen**: `ordering` of four subjunctive forms of one verb by tense (`plusquamperfekt-ordnen`).
- **Mehrdeutige Formen**: `multiple-choice` „Welche Formen können … sein?“ (`praesens-futur-oder-konjunktiv`).
- **Zeit bestimmen** (chapter 2): `true-false` with `hint` on the tense shift (`wunsch-zeit`) or `single-choice`
  Gegenwart/Vergangenheit/Zukunft (`irrealis-zeit`).
- **Umbauen im Satz** (chapter 2): `language-task` `write` la, cue = indicative sentence + target type
  (`wunsch-bilden`, `irrealis-umbauen`, `wille-verbot-bilden`).
- Position of the right option varies over the app; feedback: one sentence of rule + one question, never the solution.

## Figures

- **Baukasten** (taken over from rdmueller/latein-passiv, commit 0ba8b19e74bc26ec7ca849dc53736dd16d3615a1, MIT, same
  author; there from #531): SVGs `src/images/baukasten-*.svg`, drawn by `node scripts/baukasten.ts` from
  `src/data/steine.yaml` (the only data file in `src/`; it feeds the component); component `src/components/Baukasten.vue` (+ `.ts`, `.test.ts`). Stones have colour and
  shape. New record `modus` „Moduszeichen“: green `#2e7d32` (contrast with white text 5.1:1), form `raute` drawn as a
  stone with slanted edges on both sides (parallelogram); legend „Moduszeichen (grün, schräge Kanten)“. Figure
  function `vergleich` draws two columns (Indikativ → Konjunktiv) with an arrow per row. Each figure shows the indicative row above the
  subjunctive row with the German meaning below.
- Figure functions in `scripts/baukasten.ts`: `vergleich` (two columns with arrow, width ≤ 560; Präsens,
  Imperfekt) and `paare` (stacked pairs, form with its meaning beside it; Perfekt, Plusquamperfekt) for forms too
  wide for two columns at 360 px.
- **Konjunktiv-Kompass**: SVGs `src/images/kompass-{wille,wunsch,moeglichkeit,voll}.svg`, drawn by
  `node scripts/kompass.ts` from `scripts/data/kompass.yaml` (script data outside `src/`; per direction `richtung`
  and three lines `z1`–`z3`: Fachwort, Tempora, German pattern). Learnt direction: green solid frame, light green
  fill; open: grey dashed; the new one has a black „neu“ badge; the legend names all three. Boxes for the learnt
  directions below the compass. One figure per chapter-2 page, in section `kompass`.
- **Consecutio-Tabelle**: data prepared in `scripts/data/consecutio.yaml` (not shown yet; chapters 3–4 make two
  `table` blocks of two columns from it).
- Every figure: caption says what to look at, `alt` says what it shows, licence CC BY 4.0 „eigene Zeichnung“,
  font ≥ 24 px at 360 px.

## Sources

- Learning map `map/latein.yaml` (lernapps/apps).
- de.wikipedia „Consecutio temporum“ (CC BY-SA 4.0; „Belege fehlen“), „Lateinische Grammatik“, and the Latin
  sections of „Adhortativ“, „Jussiv“, „Prohibitiv“, „Optativ“, „Potentialis“, „Deliberativ“, „Irrealis“ (only the
  German analogy); en.wikipedia „Latin conjugation“, „Latin syntax“ (The subjunctive mood), „Latin conditional
  clauses“ (Unreal conditions: Konj. Impf. = present, Konj. Plqpf. = past). All CC BY-SA 4.0, read 2026-12-13.
  Facts taken, no sentences; the app's Latin sentences are own Lehrsätze. `src/app.yaml` `sources` lists them.
- Only facts a read source supports go into the app.
- Lemmas with vowel lengths checked in Wiktionary (list below, filled while writing).

### Lemmas (checked in en.wiktionary, headword templates, 2026-12-13)

laudō, laudāre · moneō, monēre · regō, regere, rēxī, rēctum · audiō, audīre · capiō, capere, cēpī, captum ·
vocō, vocāre, vocāvī, vocātum · nūntiō, nūntiāre · teneō, tenēre, tenuī, tentum · mittō, mittere, mīsī, missum ·
dīcō, dīcere, dīxī, dictum · scrībō, scrībere, scrīpsī, scrīptum · veniō, venīre, vēnī, ventum ·
faciō, facere, fēcī, factum · sum, esse · possum, posse · volō, velle · nōlō, nōlle · mālō, mālle · eō, īre ·
ferō, ferre · amō, amāre · dūcō, dūcere · videō, vidēre, vīdī, vīsum · legō, legere, lēgī, lēctum ·
dormiō, dormīre, dormīvī, dormītum · clāmō, clāmāre · maneō, manēre, mānsī, mānsum · crēdō, crēdere, crēdidī,
crēditum · pugnō, pugnāre · servō, servāre · exspectō, exspectāre · timeō, timēre, timuī · taceō, tacēre, tacuī,
tacitum · discēdō, discēdere, discessī, discessum · labōrō, labōrāre · dēspērō, dēspērāre · adsum, adesse, adfuī ·
gaudeō, gaudēre, gāvīsus sum · respondeō, respondēre, respondī, respōnsum · cīvis · urbs · amīcus · puer · māter ·
laetus · fēlīx · nēmō · hīc · Mārcus · Līvia.

## Adding a chapter or round

1. Read the competencies of the chapter in the map; recap page `<chapter>/das-brauchst-du` for each `requires` the app
   does not practise.
2. Add the chapter to `src/app.yaml` `chapters`, write `src/<chapter>/chapter.yaml` and one page per competency
   (`competencies: [<id>]`), sections as in „Content structure“.
3. Figures: new Kompass/Baukasten states via the scripts and data files; Consecutio-Tabelle from
   `scripts/data/consecutio.yaml` (two tables of 2 columns: after Haupttempus / after Nebentempus).
4. Exercises from the patterns above; check lemma lengths.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (today:
   two per learning page, steps of three; only exercises solvable without the page's word list and glosses, rule 96).
6. `node scripts/baukasten.ts`, `node scripts/kompass.ts`, `npx vp build`, `npx --no -- lernapps check`; commit.

## Rules learned from mistakes

Taken over from the content guide of latein-passiv (same Baukasten, same author):

- A `bauen` slot whose choice mixes kinds gets a neutral `platz`; never a slot with only one stone.
- Rules, Merke and text refer to the form, never „always“ when the page has counter-examples.
- An exercise's solution appears in no other exercise of the same page, nor in the Einstieg, the Merke or the
  explanation's table.
- Latin writing tasks: `form: { accents: ok, case: ok, punctuation: ok }` (with `case: hint` the runtime also says
  „Achte auf die Akzente“).
- No claim of completeness without a source („vier wichtige“, not „die vier“).
- Each figure (Livia, Marcus) has one role; another person in a sentence has another name.

From the checks of this app (page `konjunktiv-praesens`):

- „Futur I = Konj. Präs. in der 1. Sg.“ only for the consonantal, i- and mixed conjugation (and ferre: feram); never
  general (subject check 1.1).
- Every Latin word on a page has its meaning there (velle, nōlle, mālle, posse, capere) (subject check 1.1).
- The opening task names exactly as many notes/items as it shows (learner check 1.1).
- The figure shows every conjugation an exercise asks (mixed: capi|a|t) and the 1. Sg. ‑m (learner check 1.1).
- Short or long Moduszeichen: say the rule (short before final ‑m, ‑r, ‑t and before ‑nt) (learner check 1.1).
- `zerlegen` tasks say that the stones are grey on purpose (learner check 1.1).
- Every writing item has a mistake for the unchanged form, and true-false is not used for „kann … sein“ questions
  (guessable); use multiple-choice „Welche Formen können … sein?“ (both checks 1.1).
- Keep tasks and messages under 350 words per page: short `info`, one-sentence `explanation`, 3–4 items per
  writing task (lernapps check).
