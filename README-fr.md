# dsh-eval-pack

**Comparez un petit pack d'évaluation cas par cas par égalité JSON exacte et obtenez immédiatement le taux de réussite, les ID en échec et le pass@k.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![Carte outil dsh-eval-pack dans DSH Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

## Présentation

`dsh-eval-pack` est un vérificateur de packs d'évaluation et un évaluateur d'égalité JSON exacte entièrement local et déterministe pour DeepSeek Harness. Il expose quatre outils R0 en lecture seule (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) pour valider le schéma d'un pack, noter chaque cas de manière canonique, résumer le taux de réussite et calculer le `pass@k` sans biais (`1 - C(n-c, k) / C(n, k)`).

## Démarrage rapide

1. Installez `dsh-eval-pack` dans votre profil DeepSeek Harness :

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. Vérifiez le montage :

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. Exécutez l'exemple synthétique fourni ou lancez-le directement dans le chat :

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## Fonctionnalités principales

- **Validation de structure (`eval_pack_lint`)** : Contrôle `name`, `version`, la liste non vide `tasks` et l'unicité des identifiants dans `pack.json`.
- **Égalité JSON canonique (`eval_grade`)** : Trie récursivement les clés d'objets tout en préservant l'ordre des tableaux, puis compare `expected` et `actual` octet par octet.
- **Synthèse d'exécution (`eval_summary`)** : Calcule `total`, `passed`, `failed`, `pass_rate` à 6 décimales et la liste des ID en échec.
- **`pass@k` exact sans biais (`eval_pass_at_k`)** : Calcule les coefficients binomiaux en BigInt pour obtenir le `pass@k` par tâche et moyen, tout en rejetant les paramètres invalides (`k > samples`, `correct > samples`).

## Fonctionnement

![Pipeline dsh-eval-pack](docs/assets/dsh-eval-pack-flow-v5-light.svg)

Les quatre outils sont des fonctions pures R0 en lecture seule : les charges JSON sont transmises en paramètres, normalisées, évaluées et résumées en mémoire sans aucune écriture disque, requête réseau ni appel LLM.

## Commandes, outils et interface

| Outil | Type | Risque | Description |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | Outil modèle | R0 lecture seule | Valide `name`, `version`, `tasks` non vide et l'unicité des ID |
| `eval_grade` | Outil modèle | R0 lecture seule | Notation déterministe par égalité JSON canonique d'un cas |
| `eval_summary` | Outil modèle | R0 lecture seule | Résume le nombre de réussites, le taux et les ID en échec |
| `eval_pass_at_k` | Outil modèle | R0 lecture seule | Calcule le `pass@k` sans biais et la moyenne |

## Configuration

Voir [docs/configuration.md](docs/configuration.md) pour les schémas de paramètres. Ce plugin ne déclare aucune clé de configuration au niveau du plugin.

## Limites de sécurité, permissions et restrictions connues

- **Capacité déclarée** : `tools:register` uniquement ; aucune écriture fichier, aucun trafic réseau, aucun appel LLM.
- **Périmètre** : Conçu pour de petits packs d'évaluation publics ou synthétiques (≤ 1 Mo par JSON recommandé) ; n'exécute pas les modèles évalués et ne réalise pas d'évaluation floue ou par LLM.
- **Maturité** : Version alpha validée sur des jeux publics/synthétiques.

## Compatibilité

DSH `>=0.4.0-rc.1 <0.5.0-0` (compatible mode PTC par défaut `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Zéro dépendance d'exécution

## Extensions et usage avancé

- Exécutez `node samples/quickstart/run.mjs --json` dans vos scripts CI et comparez la sortie canonique avec `samples/quickstart/expected/result.json`.

## FAQ

- **Un ordre différent des clés d'objet fait-il échouer la note ?** Non, les clés sont triées récursivement ; seuls l'ordre des tableaux, la précision numérique et la casse sont stricts.
- **Le plugin exécute-t-il le modèle testé ?** Non, il se limite à valider, noter et résumer les sorties JSON fournies.
- **Une clé API est-elle requise ?** Non, l'exécution est 100 % locale et hors ligne.

## Écosystème et interopérabilité

`dsh-eval-pack` appartient à la famille de plugins PerryLink DSH et se combine avec les plugins de test et de qualité des données. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install
pnpm run check
```

Licence : [Apache-2.0](LICENSE).
