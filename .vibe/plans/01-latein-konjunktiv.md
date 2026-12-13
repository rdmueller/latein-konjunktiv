---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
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
- Geschichte (Creator): Kap. 1–2 führen Livia (16) aus #535 weiter – dort Tatsachen im Indikativ, hier Wünsche,
  Forderungen, Vermutungen; Alter, Ort und Rolle wie live in #535. Kap. 3–4 dürfen Szenen „frei nach Caesar“ nehmen.
- Moduszeichen: sim, possim, velim, nōlim, mālim haben ‑i‑ (Regel 93, ausdrücklich nennen); eam, feram regelmäßig ‑a‑.
- Deponentien draußen; ein Satz Hinweis auf hortative Deponentien (sequāmur, loquāmur) mit Link auf #535 (Creator).
- Grün #2e7d32 als Raute (Creator); Kontrast auf Weiß prüfen, Legende nennt Farbe und Form.
- Nur Fakten, die eine gelesene Quelle stützt (Creator); Potentialis der Vergangenheit und Deliberativ werden
  zusätzlich in de.wikipedia (Potentialis, Irrealis, Optativ, Hortativ) und en.wikipedia Latin syntax belegt.
- Nur Deutsch (Reflexionssprache), lateinische Beispiele mit Makrons.
- Keine Audiodateien: für Latein gibt es keine Stimme (guess).
- Kein `scope`: die App hat keine `open-task` und folgt keinem Material des Creators (structure.md, „scope“).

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
nennt nur Bitten/Fordern. Kap. 3 nimmt die Verben des Fürchtens deshalb mit auf (Creator: ja; timeō, nē … = „dass“; ut/nē nōn … = „dass nicht“; Falle nē = „dass“ eigens melden).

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

### Schwester-Apps (Live-Seiten und deren Content-Guides, gelesen am 2026-12-13)

- Baukasten (#531/#535): statische SVGs, erzeugt von `scripts/baukasten.ts` aus `src/data/steine.yaml`; Steine mit
  Farbe **und** Form (Stamm blau Rechteck, Perfektstamm dunkelblau gestreift, Bindevokal grau Keil, Tempuszeichen orange
  Sechseck, Personalendung lila Kerbe, Infinitivendung Spitze, Passivendung rot Zacken, PPP braun Fahne, Form von esse
  weißes Oval). Übungskomponente `Baukasten.vue` (Modi `zerlegen`, `bauen`, neutrale Steine ohne Farbe). Guide von #531:
  „#536 a green `modus` stone: a new record, no code change.“ Schreibweise: `laudā|tur`, Stein mit U+2011 (‑ba‑).
- Seitenaufbau: Einstieg (Szene + „Nach dieser Seite kannst du … Du brauchst dafür …“ + eine Aufgabe) → Erklärung mit
  Bild, Tabelle ≤ 2 Spalten, Merke → „Wörter für die Übungen“ → „Übungen“ (≥ 4, endet mit „Als Nächstes …“) →
  Kapitelende „Rückblick“. Wiederholungsseite „Das brauchst du hier“ ohne Bild und Setting.
- Satzbild (#532): Kern, Baustein, andocken; Bedingungssatz dockt als adverbiale Bestimmung an („Unter welcher
  Bedingung?“); Realis: beide Prädikate im Indikativ, sī „wenn, falls“, nisi „wenn nicht“.
- Figuren: #531 Tullia (11), Lucius (9), Großvater; #535 Livia (16, schreibt Nachrichten auf eine Tafel am Forum),
  Marcus (17); #532 Claudia (11), Titus (12).

### Seiten und Kapitel (erste Version)

Kapitel `moduszeichen` „Das Moduszeichen“ – der grüne Stein:

1. `das-brauchst-du` – recap: passiv-praesensstamm, passiv-perfektstamm, infinitiv-praesens, infinitiv-perfekt.
2. `konjunktiv-praesens` – -e-/-a-, Passiv (laudētur, regātur), Ausnahmen mit ‑i‑: sim, possim, velim, nōlim, mālim;
   eam, feram regelmäßig; Fallen regam/audiam/capiam (Futur I = Konj.), regēs ↔ regās, monēs ↔ laudēs. Was „Konjunktiv“ heißt, nur
   als Ausblick (Bedeutung → Kap. 2).
3. `konjunktiv-imperfekt` – Infinitiv Präsens + Endung (‑rē‑): laudārem, essem, possem, vellem, īrem, ferrem;
   laudārētur. Falle: laudāre (Infinitiv) ↔ laudārem.
4. `konjunktiv-perfekt` – Perfektstamm + ‑eri‑ (laudāverim); PPP + sim (laudātus sit); Falle: Futur II nur in der
   1. Sg. verschieden (‑erō/‑erim).
5. `konjunktiv-plusquamperfekt` – Infinitiv Perfekt + Endung (‑issē‑): laudāvissem; laudātus esset; Indikativ ↔
   Konjunktiv umbauen in allen vier Tempora; Rückblick: der Baukasten mit allen grünen Steinen.

Kapitel `kompass` „Wollen, wünschen, vermuten“ – der Konjunktiv-Kompass:

6. `das-brauchst-du` – recap: satzarten, konditionalsaetze.
7. `aufforderung-im-konjunktiv` – Richtung Wille: Hortativ (1. Pl., „Lasst uns …“), Jussiv (3. P., „Er soll …“),
   Prohibitiv nē + Konj. Perf. („Tu das nicht!“), nōlī/nōlīte + Inf.
8. `wunschsaetze` – Richtung Wunsch: utinam (nē), Präs./Perf. erfüllbar („Hoffentlich …“), Impf./Plqpf. unerfüllbar
   („Wenn … doch …!“ Gegenwart/Vergangenheit).
9. `potentialis-und-deliberativ` – Richtung Möglichkeit: Potentialis Gegenwart Konj. Präs./Perf. („dürfte, könnte“),
   Vergangenheit Konj. Impf. („man hätte … können“), Verneinung nōn; Deliberativ („Was soll ich tun?“).
10. `irrealis` – Richtung Nichtwirklichkeit: sī/nisi + Konj. Impf. = Gegenwart, Konj. Plqpf. = Vergangenheit;
    Tempusverschiebung ausdrücklich; baut auf dem Satzbild von #532 auf. Rückblick: der volle Kompass.

Später (`increment/gliedsaetze`): Kap. 3 `ut-ne-qui` (recap hauptsatz-und-nebensatz, relativsatz; finalsatz,
konsekutivsatz, abhaengige-begehrsaetze, konjunktiv-im-relativsatz), Kap. 4 `cum-frage-rede` (recap
adverbialsaetze-indikativ, interrogativpronomen, aci-vorzeitig, reflexiv-im-aci; cum-mit-konjunktiv,
indirekter-fragesatz, consecutio-temporum, oratio-obliqua). Die Consecutio-Tabelle steht schon jetzt als Datendatei
an (zwei Tabellen à 2 Spalten: nach Haupttempus / nach Nebentempus), damit Kap. 3–4 sie füllen.

Vorausgesetzt, nicht geübt (Link oder recap): Konjugationsklassen und Lernformen (#531), Futur I/II (#531),
Passivendungen und PPP (#535), Satzarten und Bedingungssätze (#532), deutscher Konjunktiv II (Deutschunterricht).

### Wie Lernende hinkommen (herleiten) und welche Fehlvorstellung das Feedback fängt

- konjunktiv-praesens: vergleichen Indikativ/Konjunktiv-Paare im Baukasten und finden den neuen Stein selbst; Feedback
  fängt „‑e‑ heißt immer Konjunktiv“ (monēs, regēs) und „regam ist nur Futur“.
- konjunktiv-imperfekt: bauen aus dem Infinitiv, den sie kennen, die Form selbst; fängt die Verwechslung mit dem
  Infinitiv (laudāre ↔ laudārem) und vergessenes ‑rē‑ bei esse/posse (essem, nicht *esarem).
- konjunktiv-perfekt: leiten aus Perfektstamm + ‑eri‑ ab; fängt Futur II ↔ Konj. Perf. (nur 1. Sg. eindeutig) und
  „laudātus est“ statt „sit“.
- konjunktiv-plusquamperfekt: leiten aus dem Infinitiv Perfekt ab (wie beim Impf. aus dem Inf. Präs.); fängt
  Indikativ Plqpf. (‑era‑) ↔ Konjunktiv (‑issē‑).
- aufforderung-im-konjunktiv: ordnen Person → Übersetzungsmuster zu; fängt „Konjunktiv = würde“ und „nē + Imperativ“.
- wunschsaetze: bestimmen am Tempus erfüllbar/unerfüllbar; fängt „Impf. = Vergangenheit“.
- potentialis-und-deliberativ: unterscheiden Frage nach dem Sollen vs. Aussage über Möglichkeit; fängt „Perfekt = Vergangenheit“
  beim Potentialis.
- irrealis: vergleichen Realis (Satzbild #532) und Irrealis desselben Satzes; fängt die Tempusverschiebung (Impf. als
  Vergangenheit übersetzt).

### Umfang

- Deponentien: draußen; ein Satz mit Link auf #535 bei hortativen Formen (sequāmur, loquāmur).
- Drin: alle vier Konjunktiv-Tempora Aktiv und Passiv der a-, e-, i-, konsonantischen und gemischten Konjugation,
  dazu esse, posse, velle, nōlle, mālle, īre, ferre; Konjunktiv im Hauptsatz (vier Kompass-Richtungen).
- Später (Inkrement): Gliedsätze im Konjunktiv bis zur Oratio obliqua.
- Draußen: Deponentien im Konjunktiv (nur einzelne Formen ohne eigene Erklärung, guess), Futur-Konjunktiv (gibt es
  nicht; nur ‑ūrus sim/essem in Kap. 4), Gliedsätze im Indikativ (#532), AcI (#534), Passivformen an sich (#535) –
  verlinken statt erklären; keine Audio-Dateien (keine Stimme für Latein).
- Sprachen: Deutsch; lateinische Beispiele mit Makrons, Schreibaufgaben ohne Makronpflicht (`accents: ok`).

- Nachrecherche (2026-12-13, Rohtext gelesen, CC BY-SA 4.0): de.wikipedia **Optativ** (Abschnitt Latein: Präs./Perf.
  erfüllbar, Impf./Plqpf. unerfüllbar; utinam kann/muss), **Adhortativ** (Cantēmus! Eāmus!; 1. Pl.), **Jussiv**
  (Adiuvet „Er soll helfen“), **Prohibitiv** (nē + Konj. Perf., nōlī + Inf.), **Potentialis** (Gegenwart: Konj.
  Präs./Perf., dīxerit „man könnte sagen“), **Deliberativ** (Quid faciam? Konj. Präs.), **Irrealis** (nur dt. Analogie);
  en.wikipedia **Latin syntax** „The subjunctive mood“ (Potentialis Verneinung nōn; Optativ Verneinung nē; Irrealis
  der Vergangenheit mit Plqpf.; nē nach Verben des Fürchtens ohne „nicht“).
- **Nicht belegt → kommt nicht hinein (Creator-Regel):** Potentialis der Vergangenheit mit Konj. Impf. („man hätte
  … können“), Deliberativ der Vergangenheit, Irrealis der Gegenwart mit lateinischem Beispiel (nur dt. Analogie +
  gemischtes en-Beispiel; Kap.-2-Seite stützt sich auf Karte + Analogie, Creator wird gefragt), timeō ut/nē nōn
  (Kap. 3, später nachrecherchieren). Meldung an den Creator.

### Prüfungen in Code (was gefunden und behoben wurde)

- Musterseite, Lernenden-Check: Einstieg „zwei Zettel“ bei drei Optionen; gemischte Konj. und 1. Sg. fehlten im Bild;
  e/ē-Länge unerklärt; Zuordnung per Ausschluss lösbar; Umbau-Fehler ohne Meldung; graue Steine unerklärt; Trenn-Tasten
  22 px → 24 px. Fachprüfung: Merke zu allgemein (Futur = Konj. nur kons./i-/gemischt), feram auch Futur I, fehlende
  Bedeutungen, vocāvisse ohne Makron, est→sit stand in der Tabelle, true-false zu raten.
- Fachprüfung aller Seiten: crēdiderit mit zwei Lesarten (Futur II) ersetzt; „Quid labōrēmus?“ (quid = warum)
  ersetzt; „utinam immer“ → „in der Regel“; Irrealis „beide“ → „meist beide“; Imperfekt-Regel ohne Deponentien;
  Bilder mit „er würde …“ → neutrale Bezeichnung; Vorlösungen auf derselben Seite entfernt; fehlende deutsche
  Varianten ergänzt; zwei true-false durch single-choice ersetzt; nōlīte + Inf. geübt; Kontrast Wunsch/Irrealis als
  letzte Zuordnung; Zeichenschreibung ‑erī‑, ‑erā‑, ‑bā‑ vereinheitlicht.
- Regeln 97–99 des Creators: Fachbegriffe deutsch zuerst (Aufforderung an uns (Hortativ) …, Aussageweise (Modus),
  Wirklichkeits-/Möglichkeitsform), Hortativ-Beispiel Eāmus (Sonderfall īre) → Cantēmus, „Adhortativ“ aus der Tabelle in
  einen eigenen Satz.
- Lernenden-Check der ganzen App: Marcus im Intro eingeführt; „Kapitel 1/2“ → Kapitelnamen; Deponentien kurz
  erklärt; Imperfekt-Tabelle wieder mit esse/posse/īre; Wörterliste Plqpf. ergänzt; Livia nicht mehr in eigener
  Wunsch-/Irrealis-Szene in 3. Person; Lizenz-Plakette überdeckte Kompass-Legende; Bildbeschriftung abgeschnitten.
- Laufzeit-Funde (nicht änderbar): Intro doppelt auf Start und „Worum geht es?“; recap-Links zeigen ids; Baukasten
  startet bei zufälliger Aufgabennummer; lange Antwort im Eingabefeld abgeschnitten; Tutor-Markdown „Merke: Merke:“
  und „.:“ nach Tabellentiteln.
- Hinweis: Während des Ganz-App-Checks habe ich das Build einmal getauscht (Regelverstoß); der Prüfer hat alle Seiten
  auf dem letzten Build neu gelesen.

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
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Recherche und Plan: ja, mit diesen Punkten. Geschichte: Kap. 1–2 mit Livia (16) aus #535 weiterführen. Suchwörter: deine Liste plus Konjunktiv Präsens, Konjunktiv Imperfekt, Prohibitiv, Deliberativ, Latein 9. Klasse.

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
- Finding the app: „deine Liste plus ‚Konjunktiv Präsens‘, ‚Konjunktiv Imperfekt‘, ‚Prohibitiv‘, ‚Deliberativ‘, ‚Latein 9. Klasse‘“ – Liste: Konjunktiv Latein, Moduszeichen, Hortativ, Optativ, Potentialis, Irrealis, Finalsatz,
  cum mit Konjunktiv, consecutio temporum, oratio obliqua.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Recherche und Plan: ja, mit diesen Punkten. … Danach: Go für Code mit der Musterseite (Konjunktiv Präsens).

### Content method

**Abbildungen**
- *Baukasten* (aus #531/#535 übernommen, MIT): `src/data/steine.yaml` bekommt den Datensatz `modus` „Moduszeichen“,
  grün (#2e7d32) und Raute (Farbe **und** Form; Legende „Moduszeichen (grün, Raute)“). `scripts/baukasten.ts` zeichnet
  daraus die SVGs (`src/images/baukasten-*.svg`), je Seite ein Bild Indikativ über Konjunktiv. Lernhandlung: Lernende
  vergleichen die beiden Reihen und finden den Stein, der neu ist; danach zerlegen und bauen sie selbst.
- *Baukasten-Übung* `Baukasten.vue` (aus #531/#535, Modi `zerlegen` und `bauen`, neutrale Steine): Grund für eine
  Komponente – Trennen einer Form in Steine kann kein Block prüfen. Prüft die Trennstellen bzw. die Wahl je Slot;
  kann nicht prüfen, ob Lernende den Stein benennen können (dafür matching/single-choice).
- *Konjunktiv-Kompass*: SVG aus `scripts/kompass.ts` und `src/data/kompass.yaml` (vier Richtungen: Wille, Wunsch,
  Möglichkeit, Nichtwirklichkeit; je Richtung Fachwort, Tempora, deutsches Muster). Jede Seite von Kap. 2 zeigt den
  Kompass mit den bisher gefüllten Richtungen (gefüllt: grüner Rahmen durchgezogen; leer: grau gestrichelt). Kein
  Zustand, keine Eingabe → kein Vue nötig (`prefer-built-in-block`). Lernhandlung: Satz lesen → Richtung bestimmen →
  Übersetzungsmuster wählen.
- *Consecutio-Tabelle*: `src/data/consecutio.yaml` angelegt, erst in Kap. 3–4 gezeigt (zwei `table`-Blöcke à 2
  Spalten, damit 360 px reichen).

**Muster**
- Erkennen: matching Form ↔ Bestimmung; single-choice aus Formen gleicher Art; true-false mit hint (Fallen).
- Bilden: language-task `write` mit `cue`, `table` mit Lücken; `accents: ok`, Aufgabentext sagt „Längenzeichen musst
  du nicht schreiben“, `mistakes` ohne Makron.
- Umbauen Ind. ↔ Konj.: language-task `write`, cue = Ausgangsform + Ziel.
- Gebrauch bestimmen: single-choice/matching Satz ↔ Kompass-Richtung.
- Übersetzen la → de: language-task `write` (alle gleichwertigen Fassungen ausgeschrieben, `examples`) und `choice`
  (deutsche Lücke, ungrammatische Ablenker).
- Baukasten `zerlegen`/`bauen` als Zusatz (zählt nicht als Pflichtübung).

**Wörter**: Wortschatz der Schwester-Apps (#531 Lernformen, #535), sonst Glosse im `vocabulary`-Block; jedes Lemma mit
Längen in Wiktionary geprüft und im Content-Guide gelistet. Kein Hören/Sprechen: keine Stimme für Latein.

**Sätze**: Lehrsätze oder „frei nach …“ (gekennzeichnet); Originale (Caesar, Catull, Cicero) nur wörtlich mit
Stellenangabe und Textausgabe, Übersetzung eigen.

**Seiten (Einstieg · Wechsel · Belohnung · Szene)**
1. das-brauchst-du (Kap. 1): Wiederholung, keine Szene, ≤ 2 Selbsttests.
2. konjunktiv-praesens: Einstieg Satzpaar Ind./Konj. „welcher Stein ist neu?“ · Bild → Tabelle → zerlegen → schreiben ·
   „Du erkennst den grünen Stein“ · Szene: Livia (16) – neben Tatsachen kommen auf ihre Tafel jetzt Wünsche und Forderungen.
3. konjunktiv-imperfekt: Einstieg „aus welchem Teil ist laudārem gebaut?“ (Inf. bekannt) · Bild → bauen → Tabelle ·
   eigene Formen essem/possem · Szene weiter.
4. konjunktiv-perfekt: Einstieg Futur II vs. Konj. Perf. nebeneinander, „wo unterscheiden sie sich?“ · Bild → Fallen ·
   „du trennst zwei Zwillingsformen“.
5. konjunktiv-plusquamperfekt: Einstieg Plqpf. Ind. ‑era‑ vs. ‑issē‑ · bauen → umbauen in allen Tempora · Rückblick:
   alle vier grünen Steine.
6. das-brauchst-du (Kap. 2): Wiederholung Satzarten, Realis.
7. aufforderung-im-konjunktiv: Einstieg Satz mit Konj. → „Befehl oder Aussage?“ · Kompass (Wille) · Person → Muster ·
   Szene: Livia, Forderungen auf der Tafel.
8. wunschsaetze: Einstieg zwei utinam-Sätze, Tempus vergleichen · Kompass (Wunsch) · erfüllbar/unerfüllbar.
9. potentialis-und-deliberativ: Einstieg „Quid faciam?“ – Frage nach Fakt oder nach dem Sollen? · Kompass
   (Möglichkeit).
10. irrealis: Einstieg Realis-Satz aus #532 umgebaut · Satzbild + Kompass (Nichtwirklichkeit) · Tempusverschiebung ·
    Rückblick: voller Kompass.

**Ein späteres Kapitel anbauen**: neue Seite mit `competencies`, Kompass bleibt, Consecutio-Tabelle aus
`consecutio.yaml` wächst um Zeilen; Recap-Seite am Kapitelanfang.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Baukasten aus latein-passiv übernehmen (steine.yaml mit grünem Stein modus, scripts/baukasten.ts, Baukasten.vue mit Test), Kompass-Script und kompass.yaml anlegen; Musterseite moduszeichen/konjunktiv-praesens mit Wiederholungsseite moduszeichen/das-brauchst-du bauen – zeigt Einstieg, Baukasten-Bild Indikativ über Konjunktiv, Fallen, Wörter, mind. 4 Übungen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die anderen Seiten dürfen diesem Muster folgen. Grüner Stein als Parallelogramm: einverstanden. Irrealis der Gegenwart: ja, belegt mit en.wikipedia Latin conditional clauses.
- [x] Seite moduszeichen/konjunktiv-imperfekt – zeigt Konj. Impf. aus Infinitiv + Endung, Aktiv und Passiv, eigene Formen
- [x] Seite moduszeichen/konjunktiv-perfekt – zeigt -eri- und PPP + sim, Falle Futur II
- [x] Seite moduszeichen/konjunktiv-plusquamperfekt – zeigt -issē- und PPP + essem, Umbauen in allen Tempora, Rückblick Baukasten
- [x] Kapitel kompass – Wiederholungsseite kompass/das-brauchst-du und Seite kompass/aufforderung-im-konjunktiv mit Kompass Richtung Wille
- [x] Seite kompass/wunschsaetze – zeigt utinam, erfüllbar und unerfüllbar, Kompass Richtung Wunsch
- [x] Seite kompass/potentialis-und-deliberativ – zeigt Potentialis und Deliberativ, Kompass Richtung Möglichkeit
- [x] Seite kompass/irrealis – zeigt Irrealis mit Tempusverschiebung auf dem Satzbild, voller Kompass im Rückblick; consecutio.yaml für Kap. 3–4 anlegen
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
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

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Latein: Der Konjunktiv – Formen und Gebrauch"
subject: latein
grades: [9, 10]
summary: >-
  Mit Livia und ihrer Nachrichtentafel lernst du den lateinischen Konjunktiv: Im Konjugationsbaukasten baust du ihn
  mit dem grünen Moduszeichen in allen vier Tempora, im Aktiv und Passiv. Mit dem Konjunktiv-Kompass übersetzt du
  ihn im Hauptsatz: Aufforderung und Verbot, Wunsch mit utinam, vorsichtige Aussage, Überlegungsfrage und
  Nichtwirklichkeit (Irrealis).
url: https://rdmueller.github.io/latein-konjunktiv/
keywords:
  - Konjunktiv Latein
  - Konjunktiv Präsens
  - Konjunktiv Imperfekt
  - Moduszeichen
  - Hortativ
  - Prohibitiv
  - Optativ
  - Potentialis
  - Deliberativ
  - Irrealis
  - Latein 9. Klasse
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-konjunktiv
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

(`commit` folgt nach dem Veröffentlichen. Finalsatz, cum mit Konjunktiv, consecutio temporum, oratio obliqua
kommen mit `increment/gliedsaetze` in die Suchwörter.)

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
