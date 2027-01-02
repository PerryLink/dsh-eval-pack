# dsh-eval-pack

**Vergleiche ein kleines Eval-Pack Fall für Fall per exakter JSON-Gleichheit und erhalte sofort Bestehensquote, fehlgeschlagene IDs und pass@k.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-eval-pack Tool-Ergebniskarte in der DSH Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

## Überblick

`dsh-eval-pack` ist ein rein lokaler, deterministischer Eval-Pack-Linter und Exakt-JSON-Grader für DeepSeek Harness. Er stellt vier R0-Nur-Lese-Tools (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) bereit, um Pack-Schemas zu prüfen, Fälle kanonisch zu bewerten, Bestehensquoten zusammenzufassen und unverzerrtes `pass@k` (`1 - C(n-c, k) / C(n, k)`) zu berechnen.

## Schnellstart

1. `dsh-eval-pack` im DeepSeek-Harness-Profil installieren:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. Einbindung prüfen:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. Mitgeliefertes synthetisches Beispiel ausführen oder direkt im Chat testen:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## Kernfunktionen

- **Strukturprüfung (`eval_pack_lint`)**: Validiert `name`, `version`, nicht-leere `tasks` und eindeutige Task-IDs in `pack.json`.
- **Kanonische JSON-Gleichheit (`eval_grade`)**: Sortiert Objektschlüssel rekursiv bei unveränderter Array-Reihenfolge und vergleicht `expected` und `actual` bytegenau.
- **Lauf-Zusammenfassung (`eval_summary`)**: Berechnet `total`, `passed`, `failed`, `pass_rate` (6 Nachkommastellen) und die Liste fehlgeschlagener Task-IDs.
- **Exaktes unverzerrtes `pass@k` (`eval_pass_at_k`)**: Nutzt BigInt-Binomialkoeffizienten pro Task und im Mittel und lehnt ungültige Eingaben (`k > samples`, `correct > samples`) explizit ab.

## Funktionsweise

![dsh-eval-pack Pipeline-Diagramm](docs/assets/dsh-eval-pack-flow-v5-light.svg)

Alle vier Tools sind reine R0-Nur-Lese-Funktionen: JSON-Daten werden über Argumente übergeben, im Speicher normalisiert, bewertet und zusammengefasst — ohne Dateischreibvorgänge, Netzwerkzugriffe oder LLM-Aufrufe.

## Befehle, Werkzeuge & Oberfläche

| Werkzeug | Typ | Risiko | Beschreibung |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | Modell-Tool | R0 Nur-Lesen | Prüft `name`, `version`, nicht-leere `tasks` und eindeutige Task-IDs |
| `eval_grade` | Modell-Tool | R0 Nur-Lesen | Deterministische kanonische JSON-Gleichheitsbewertung für einen Fall |
| `eval_summary` | Modell-Tool | R0 Nur-Lesen | Fasst Bestehensanzahl, Quote und fehlgeschlagene IDs zusammen |
| `eval_pass_at_k` | Modell-Tool | R0 Nur-Lesen | Berechnet unverzerrtes `pass@k` und den Mittelwert |

## Konfiguration

Parameter-Schemas stehen in [docs/configuration.md](docs/configuration.md). Dieses Plugin deklariert keine Plugin-Konfigurationsschlüssel.

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Deklarierte Fähigkeit**: Ausschließlich `tools:register`; kein Dateischreiben, kein Netzwerkverkehr, keine LLM-Aufrufe.
- **Einsatzbereich**: Gedacht für kleine öffentliche oder synthetische strukturierte Eval-Packs (empfohlen ≤ 1 MB pro JSON); führt keine Zielmodelle aus und macht kein Fuzzy- oder LLM-as-Judge-Grading.
- **Reifegrad**: Alpha-Status, validiert an öffentlichen/synthetischen Fixtures.

## Kompatibilität

DSH `>=0.4.0-rc.1 <0.5.0-0` (kompatibel mit `0.4.1-alpha.1` PTC-Standardmodus) · Node `^24.22.3 || >=26.13.1` · Keine Laufzeitabhängigkeiten

## Erweiterungen & fortgeschrittene Nutzung

- In CI-Skripten `node samples/quickstart/run.mjs --json` ausführen und gegen `samples/quickstart/expected/result.json` vergleichen.

## FAQ

- **Führt eine abweichende Reihenfolge von Objektschlüsseln zum Fehlschlag?** Nein, Objektschlüssel werden rekursiv sortiert; Array-Reihenfolge, numerische Genauigkeit und Groß-/Kleinschreibung werden strikt geprüft.
- **Führt das Plugin das zu testende Modell aus?** Nein, es prüft, bewertet und fasst ausschließlich bereitgestellte JSON-Ausgaben zusammen.
- **Wird ein API-Schlüssel benötigt?** Nein, es läuft zu 100 % lokal und offline.

## Ökosystem & Interoperabilität

`dsh-eval-pack` gehört zur PerryLink-DSH-Plugin-Familie und ergänzt Test- und Datenqualitäts-Plugins für Regressionsprüfungen. Gesamtkatalog unter [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm install
pnpm run check
```

Lizenz: [Apache-2.0](LICENSE).
