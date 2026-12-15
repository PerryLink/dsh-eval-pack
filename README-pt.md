<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-eval-pack: a chamada eval_grade expandida na interface web do DeepSeek Harness, com os argumentos de entrada e o relatório de saída real">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>eval_grade</code> — os documentos JSON actual e expected de case-02 como entrada (diferem apenas na string de valor 0.01) e o veredicto de uma linha <code>grade fail</code> que a ferramenta realmente devolveu como saída. A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-eval-pack

**Compare um pacote de avaliação pequeno caso a caso com igualdade JSON exata e receba na hora a taxa de aprovação, os ids com falha e o pass@k.**

Um conjunto de ferramentas de pontuação totalmente local para o DeepSeek Harness: lint da estrutura do pacote, nota determinística por igualdade JSON, resumo de uma execução e estimativa não enviesada de pass@k — as quatro ferramentas são somente leitura, sem rede, sem chamada a modelo e sem upload.

Última verificação: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[Instalar](#instalação-em-três-passos) · [Configuração](#configuração) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.1--rc.3%20%3C0.4.0%20%7C%7C%20%3E%3D0.2.3--0%20%3C0.3.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilidade)
[![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0%20%3C25-339933?style=flat-square&labelColor=2B3245)](#compatibilidade)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-eval-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

```sh
dsh plugin --profile <profile> add dsh-eval-pack
```

</div>

<sub>Plugin da comunidade, não afiliado ao DeepSeek. Repositório canônico: <https://github.com/PerryLink/dsh-eval-pack> (o Gitee é um espelho). Estado: alpha · verificado apenas com dados públicos/sintéticos · não GA — sem dados ou evidências de clientes, sem promessa de produção.</sub>

## O que é

Ele faz uma coisa só: compara um pacote de avaliação pequeno caso a caso com igualdade JSON exata e devolve a taxa de aprovação, os ids com falha e o pass@k. `eval_pack_lint` confere o pacote (`name`, `version`, ids de tarefa únicos), `eval_grade` pontua por igualdade JSON canônica, `eval_summary` condensa uma execução em taxa de aprovação e lista de falhas, e `eval_pass_at_k` estima `1 - C(n-c, k) / C(n, k)`. As quatro ferramentas são funções puras e totalmente somente leitura: não gravam arquivos, não usam a rede e não chamam modelo; as entradas são lidas pela sessão e passadas como argumentos, e os arquivos originais não são tocados.

- **Adequado para**: revisar a taxa de aprovação de um pacote pequeno (3–50 casos) em que se exige igualdade JSON determinística e não se aceita correspondência difusa.
- **Não adequado para**: cenários que exigem chamada a modelo, pontuação subjetiva ou um benchmark real — este pacote só pontua e resume; nunca executa o sistema sob teste.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-flow-v5-light.svg" width="100%" alt="Estrutura do dsh-eval-pack: 01 o portão do pacote — eval_pack_lint verifica name, version, tasks não vazio e ids únicos, e qualquer falha lança erro; 02 a bancada par a par — expected de cases e actual de run.json ficam em lados opostos e, depois de canonicalizados, se encontram em uma única comparação byte a byte: case-02 falha porque 12.35 e 12.34 diferem em um caractere, case-03 passa porque chaves fora de ordem ordenam para o mesmo texto; 03 as leituras — eval_summary dá 2/3, 0.666667 e a falha case-02, e eval_pass_at_k dá a média pass@3 0.9 com 1 − C(n−c,k)/C(n,k); tudo é somente leitura: sem gravação de arquivos, sem rede e sem chamada a modelo">
</picture>

## Instalação em três passos

1. **Instalar** (escolha um canal):

   ```sh
   # canal npm (recomendado; versões publicadas)
   dsh plugin --profile <profile> add dsh-eval-pack
   # canal git (main mais recente; equivalente a git+https://github.com/PerryLink/dsh-eval-pack.git)
   dsh plugin --profile <profile> add github:PerryLink/dsh-eval-pack
   # canal tarball: pnpm pack neste repo, depois
   dsh plugin --profile <profile> add ./dsh-eval-pack-<version>.tgz
   ```

2. **Configuração mínima** (o comando de instalação já aplica o bundle patch; perfis escritos à mão colam esta única linha):

   ```yaml
   - insert:
       - id: dsh-eval-pack
         name: dsh-eval-pack
   ```

   O plugin não tem chaves de configuração próprias; tudo o que é ajustável está nos argumentos das ferramentas — ver «Configuração».

3. **Verificar se monta**:

   ```sh
   dsh --profile <profile> --dump-config | grep dsh-eval-pack
   ```

   O repo inclui uma amostra sintética. `lib/` é artefato de build e não é versionado, então compile primeiro (deve terminar com `quickstart ok`):

   ```sh
   pnpm install --frozen-lockfile && pnpm build
   node samples/quickstart/run.mjs --check
   ```

   Dentro de uma sessão também basta pedir — prompt de demonstração publicado em `package.json` como `dsh.demo.prompt`:

   ```text
   我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？
   ```

**Desinstalar**: `dsh plugin --profile <profile> remove dsh-eval-pack` (ou remova a linha do patch do perfil).

<details>
<summary>Instalar pelo mercado do DSH Desktop</summary>

Todos os plugins PerryLink estão no mercado embutido do DSH Desktop: **Market → Sources → Add source → cole** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ selecione**. A instalação continua exigindo a verificação de identidade npm do mercado e a sua confirmação.

</details>

## Capacidades principais

- **Lint da estrutura do pacote** — `eval_pack_lint` confere `name`, `version`, `tasks` não vazio e unicidade dos ids de tarefa, devolvendo `ok` mais um array de códigos de erro; não executa nenhuma avaliação.
- **Nota JSON determinística** — `eval_grade` primeiro canoniza os dois lados (chaves de objeto ordenadas, arrays na ordem original) e compara as serializações byte a byte: a ordem das chaves não importa, enquanto a ordem dos arrays, a precisão numérica e as maiúsculas das strings são comparadas como estão.
- **Resumo de uma execução** — `eval_summary` informa `total`, `passed`, `failed`, `pass_rate` (seis casas decimais) e os ids de tarefa com falha, usando a mesma régua de pontuação.
- **pass@k não enviesado** — `eval_pass_at_k` calcula `1 - C(n-c, k) / C(n, k)` com binomiais exatos via BigInt e devolve o `pass_at_k` por tarefa mais a média; `k > samples` e `correct > samples` falham em voz alta.
- **Totalmente local e somente leitura** — as quatro ferramentas são marcadas **R0**: sem gravação de arquivos, sem mudança de configuração, sem chamadas HTTP / DNS / WebSocket no código e sem chamada a modelo.

### Superfície de ferramentas

Os nomes das ferramentas são uma API estável; as quatro são R0 somente leitura. Os nomes usam apenas letras ASCII, dígitos e sublinhados, e seguem a validação `^[a-zA-Z0-9_-]+$` do provedor sobre `tools[].name`.

| Ferramenta | Propósito | Risco |
|---|---|---|
| `eval_pack_lint` | Validar `name` / `version` / `tasks` não vazio e ids de tarefa únicos | R0 somente leitura |
| `eval_grade` | Nota determinística por igualdade JSON de uma tarefa | R0 somente leitura |
| `eval_summary` | Resumir uma execução: aprovados, taxa de aprovação, ids com falha | R0 somente leitura |
| `eval_pass_at_k` | pass@k não enviesado e sua média a partir das contagens de amostragem | R0 somente leitura |

### Entrada e saída

Entrada:

- `pack.json`: `name`, `version` e `tasks` (lista de ids de tarefa); `tasks` não pode estar vazio e cada id deve ser único.
- Um JSON por caso: `id`, `prompt`, `expected`; a nota olha apenas `expected` e o `actual` do resultado da execução.
- `run.json`: os resultados de uma execução em `results[].actual`, mais as entradas `sampling[]` (`samples` / `correct`) usadas pelo pass@k.
- A amostra incluída está em `samples/quickstart/input/`: três JSON de caso e um resultado de execução, muito abaixo de 500 KB no total. Não há limite rígido de tamanho; mantenha cada JSON ≤1 MB — a amostra é só o conjunto mínimo reproduzível.

Saída:

- Resumo no terminal: se o lint passou, o pass/fail de cada caso, a taxa de aprovação com os ids com falha, e pass@1 mais pass@3.
- Nenhum arquivo é gravado; quando precisar de registro, redirecione a saída de `--json` para um arquivo seu.

### Exemplos

A amostra de início rápido (sintética, incluída no pacote; rode `pnpm build` antes):

```sh
node samples/quickstart/run.mjs          # resumo legível
node samples/quickstart/run.mjs --json   # resultado canônico — origem do gabarito expected/result.json
node samples/quickstart/run.mjs --check  # recalcula e compara com o gabarito, termina com quickstart ok
```

Saída real da execução (`docs/assets/quickstart.log`, execução de 2026-11-02):

```text
$ node samples/quickstart/run.mjs
dsh-eval-pack quickstart - synthetic eval pack (not a benchmark)
pack synthetic-invoice-basics@1.0.0: lint ok, 3 tasks
grades: case-01 pass, case-02 fail, case-03 pass
summary: 2/3 passed (0.666667), failures: case-02
pass@1 mean 0.633333; pass@3 mean 0.9
```

![Saída real da execução do quickstart do dsh-eval-pack](https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/quickstart.png)

*Amostra sintética → gabarito `samples/quickstart/expected/result.json`; o comando, o horário e os hashes de saída estão em `screenshots.json` (`run_at` 2026-11-02T22:15:29+08:00, `output_sha256` começando por `2ba7ea50…`).*

![Saída real da execução do quickstart do dsh-eval-pack](https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-demo.gif)

*Mockup ilustrativo: quadros animados renderizados a partir da saída real do comando neste repositório (não é uma captura de tela).*

Aceitação pública/sintética: repita `node scripts/acceptance.mjs`; as linhas estão em `ACCEPTANCE.csv` (aqui as colunas `script` e `evidence_sha256` são omitidas):

| req_id | metric | threshold | actual | pass | source | counted |
|---|---|---|---|---|---|---|
| EVAL-A01 | valid pack accepted | 1/1 | true | true | public/synthetic | false |
| EVAL-A02 | duplicate task ids rejected | 1/1 | true | true | public/synthetic | false |
| EVAL-A03 | deterministic grade | 1/1 | true | true | public/synthetic | false |
| EVAL-A04 | canonical grading ignores key order | 1/1 | true | true | public/synthetic | false |
| EVAL-A05 | array order still matters | 1/1 | true | true | public/synthetic | false |
| EVAL-A06 | run summary pass rate | 1/1 | true | true | public/synthetic | false |
| EVAL-A07 | pass@k estimator | 1/1 | true | true | public/synthetic | false |
| PS1-QS01 | quickstart 样例与金标一致 | 1/1 | 1 | true | synthetic/quickstart | true |

*As linhas EVAL são verificações de fixture pública/sintética (`counted=false`); PS1-QS01 é uma reprodução local da amostra incluída (`counted=true`). Nenhuma é execução de cliente e nenhuma saída é inventada.*

## Configuração

Este plugin não tem chaves `Config` do Schemastery — `cordis.patch.yml` apenas `insert` de uma linha (ver «Instalação em três passos»), então não há chave de plugin para sobrescrever. Tudo o que é ajustável está nos argumentos das ferramentas e nos campos do JSON de entrada:

| Entrada | Campos | Significado |
|---|---|---|
| `pack.json` | `name` / `version` / `tasks[].id` | Identidade do pacote e lista de ids de tarefa; `tasks` não pode estar vazio e os ids devem ser únicos |
| `cases/<id>.json` | `id` / `prompt` / `expected` | Prompt e resposta gabarito de cada caso; a nota usa apenas `expected` e o `actual` do resultado |
| `run.json` | `results[].id` / `results[].actual` | Saídas reais de uma execução, alinhadas aos casos por `id` |
| `run.json` | `sampling[].task_id` / `samples` / `correct` | Contagens de amostragem para o pass@k; exige `0 ≤ correct ≤ samples` |

Argumentos das ferramentas (todos obrigatórios; valores inválidos falham em voz alta):

| Argumento | Ferramenta | Restrição | Significado |
|---|---|---|---|
| `pack` | `eval_pack_lint` | um objeto JSON | O objeto do pacote completo |
| `actual` / `expected` | `eval_grade` | qualquer JSON | Os dois lados da comparação canônica |
| `results[]` | `eval_summary` | cada item com `id` / `actual` / `expected` | Resultados por caso de uma execução |
| `k` / `tasks[]` | `eval_pass_at_k` | `1 ≤ k ≤ samples`; `0 ≤ correct ≤ samples` | Estatística de amostragem e o `k` do pass@k |

> Regra de pontuação: a ordem das chaves não importa, a dos arrays importa, e os números devem ser exatamente iguais; `pass_rate` e `pass_at_k` são arredondados em seis casas decimais (`0.666667`).

## FAQ

<details>
<summary>Não instala — e agora?</summary>

Confirme DSH `>=0.2.1-rc.3 <0.4.0 || >=0.2.3-0 <0.3.0-0` e Node `>=24.9.0 <25`, depois tente de novo com um `DSH_HOME` novo; os passos completos estão em [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

</details>

<details>
<summary>Dois JSON parecem iguais, por que o caso falhou?</summary>

A nota canoniza primeiro: a ordem das chaves de objeto não importa, mas a ordem dos arrays, a precisão numérica e as maiúsculas das strings são comparadas como estão — `12.34` e `12.35` não são iguais, e `[1, 2]` e `[2, 1]` também não.

</details>

<details>
<summary>Como o pass@k é calculado?</summary>

Pelo estimador não enviesado `1 - C(n-c, k) / C(n, k)`, em que `n` é o número de amostras por tarefa e `c` o de amostras corretas; os binomiais são exatos via BigInt. `k` não pode passar de `n` e `correct` não pode passar de `samples`; caso contrário a chamada falha com `E_EVAL_K` / `E_EVAL_CORRECT`.

</details>

<details>
<summary>Dá para processar meu conjunto de avaliação real?</summary>

Roda localmente, mas o pacote é alpha e verificado apenas com pacotes públicos/sintéticos — não é conclusão de benchmark. Anonimize os dados reais antes de usar e mantenha um revisor humano.

</details>

<details>
<summary>Faz chamadas de rede ou invoca um modelo?</summary>

Não. Lint, nota e resumo rodam na sua máquina: as quatro ferramentas são funções puras, o código não contém chamadas HTTP / DNS / WebSocket e nenhum modelo é chamado.

</details>

## Limites de segurança

- **Somente leitura.** As quatro ferramentas só devolvem objetos: não gravam arquivos, não mudam configuração e não alteram o JSON de entrada. Quando precisar de registro, redirecione o valor devolvido ou a saída de `--json` para um arquivo seu.
- **Sem rede, sem chamada a modelo.** A menos que uma ferramenta diga explicitamente, não há chamada de rede nem de modelo; `src/core/harness.ts` contém apenas funções puras, e a entrada e a saída ficam locais.
- **Nota determinística.** Serialização canônica mais comparação byte a byte: a mesma entrada sempre dá o mesmo veredicto — sem aleatoriedade nem variância de modelo.
- **Falhas em voz alta.** Entrada inválida (pacote sem `name` / `version`, `tasks` vazio, ids de tarefa duplicados, contagem de amostragem não inteira positiva, `correct > samples`, `k > samples`) lança erro na chamada, no formato uniforme `<o que aconteceu>（E_XXX）｜下一步：<ação>`. Os nove códigos, com sintoma/causa/ação, estão em [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
- **Sem runner.** Apenas pontua e resume: sem chamada a modelo, sem rodar benchmark e sem suposições sobre o sistema sob teste.

## Permissões e dados

- **Lê**: o JSON do pacote, os JSON de caso e o JSON de resultado que você indicar (lidos pela sessão e passados como argumentos); nenhum outro diretório.
- **Escreve**: nada (as quatro ferramentas são somente leitura e não gravam arquivo algum).
- **Rede**: não (sem chamadas HTTP / DNS / WebSocket no código).
- **Sistemas externos**: nenhum (sem chamada a modelo, sem conexão a plataformas de avaliação, sem upload).
- **Fronteira de dados**: verificado apenas com amostras públicas/sintéticas; sem dados ou evidências de clientes.

## Limitações conhecidas

- **Verificado apenas com dados públicos/sintéticos.** Cada linha EVAL-A01…A07 em `ACCEPTANCE.csv` é `counted=false` (fixtures públicas/sintéticas); apenas PS1-QS01 é reprodução local da amostra incluída (`counted=true`). Sem dados ou evidências de clientes.
- **Alpha / parcial / não contabilizado / não GA.** Sem promessa de produção; não é conclusão de benchmark.
- **Só pontua, não executa.** Sem chamada a modelo, sem avaliação real, sem pontuação subjetiva e sem gerar ou corrigir a saída do sistema.
- **Igualdade JSON, não igualdade semântica.** A ordem das chaves é ignorada, mas a ordem dos arrays, a precisão numérica e as maiúsculas das strings são comparadas como estão; a comparação semântica fica no seu próprio fluxo.
- **pass@k depende dos dados de amostragem.** `k` não pode passar dos `samples` de uma tarefa e `correct` não pode passar de `samples`; quando as tarefas têm contagens diferentes, pegue o mínimo e use um `k` comum.
- **A entrada deve ser JSON UTF-8.** Um BOM UTF-8 faz o parser falhar na primeira chave; remova o BOM.

## Compatibilidade

| Superfície | Estado |
|---|---|
| Harness | DeepSeek Harness `>=0.2.1-rc.3 <0.4.0 \|\| >=0.2.3-0 <0.3.0-0` (`engines.dsh` em `package.json`) |
| Node | `>=24.9.0 <25` (`engines.node` em `package.json`) |
| Plataformas | Onde o DSH rodar; apenas arquivos locais |
| Dados | Sem rede, sem chamada a modelo, sem upload |

## Ecossistema e qualidade

- [Espelho no Gitee](https://gitee.com/perrylink/dsh-eval-pack) (espelho sincronizado; o GitHub é o canônico)
- [Página do plugin no dshfind](https://dshfind.com/plugins/PerryLink/dsh-eval-pack) (instalações e ranking)
- [DSH Market](https://dsh.market/) (listado)
- **Canal da loja 1024**: `npm i -g dsh1024` uma vez, depois `dsh1024 plugin --profile <profile> add dsh-eval-pack` (conta no ranking de instalações do [deepseek1024.com](https://deepseek1024.com))
- [Índice de domínio](https://perrylink.github.io/dsh-plugins/) · [Família de checkers](https://perrylink.github.io/zh/checkers/) · [Família principal](https://github.com/PerryLink/dsh-kit)
- [Solução de problemas](TROUBLESHOOTING.md)

### Trabalho relacionado e checkers

Pacotes irmãos e índices da família: [dsh-policy-ledger](https://github.com/PerryLink/dsh-policy-ledger) · [dsh-pim-lint](https://github.com/PerryLink/dsh-pim-lint)

Cada pacote complementar é independente, com sua própria superfície de ferramentas e versão; instale só os que precisar:

| Pacote | Por que é relevante |
|---|---|
| [`dsh-score`](https://github.com/PerryLink/dsh-score) | Utilitários de pontuação e avaliação. |
| [`dsh-doublecheck`](https://github.com/PerryLink/dsh-doublecheck) | Portão de qualidade de requisitos / testes / adversários. |
| [`dsh-test-drive`](https://github.com/PerryLink/dsh-test-drive) | Fluxos de teste e verificações de CI. |

## Desenvolvimento

```sh
pnpm install --frozen-lockfile                             # node >=24.9.0 <25
pnpm build && pnpm lint && pnpm typecheck && pnpm test      # build tsc + lint + 15 casos node --test
pnpm gate                                                   # portão de aceitação: repete scripts/acceptance.mjs e valida a forma das linhas de ACCEPTANCE.csv
node samples/quickstart/run.mjs --check                     # amostra sintética, deve imprimir quickstart ok
```

Versão atual `0.2.10` (coincide com `package.json`). Testes: `node --test test/*.test.mjs` tudo verde (6 arquivos de teste, 15 casos; `pnpm test` compila antes). `lib/` é a saída do tsc e não é versionada (`.gitignore`), então rode `pnpm build` antes da amostra ou dos testes.

| Diretório | Conteúdo |
|---|---|
| `src/core/harness.ts` | Funções puras de lint / canonização / nota / resumo / pass@k, mais os nove códigos de erro |
| `src/plugin/` | Entrada do plugin Cordis (`inject: ['tools']`) e as declarações `defineTool` das quatro ferramentas |
| `test/` | `node --test`: 6 arquivos, 15 casos |
| `samples/quickstart/` | Pacote sintético (3 casos + resultado de execução + gabarito) e o `run.mjs` repetível |
| `scripts/` | `acceptance.mjs` (repetição da aceitação), `gate.mjs` (portão), `lint.mjs`, `check-npm-name.mjs`, `gen-readme-assets.py` (imagens) |
| `docs/assets/` | Banners hero (quatro webp), o diagrama de estrutura (par SVG claro/escuro) e a captura real da execução |

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-eval-pack-tool-card-2026-12-13.png`: a saída real da ferramenta sobre a amostra incluída em `samples/quickstart` foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas.

As imagens do README são geradas programaticamente por [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Python: o Pillow desenha os quatro banners hero `hero-{zh,en}-{light,dark}.webp`; o diagrama `flow-v5-{light,dark}.svg` é SVG escrito à mão, claro/escuro, compartilhado pelos cinco idiomas) e podem ser repetidas: `python scripts/gen-readme-assets.py`.

Topics: `deepseek-harness`, `dsh`, `dsh-plugin`, `eval`, `harness`, `perrylink`, `testing`

## Família e agradecimentos

Este projeto faz parte da família de plugins do DeepSeek Harness do [PerryLink](https://github.com/PerryLink) (todos Apache-2.0). Se for útil, **uma estrela ajuda a próxima pessoa a encontrá-lo** — nada fica bloqueado por trás dela.

- [@PerryLink](https://github.com/PerryLink) — criador e mantenedor: o núcleo de funções puras para lint / nota determinística / resumo / pass@k, as quatro ferramentas `eval_*`, a amostra sintética quickstart e a suíte de aceitação, e a documentação em cinco idiomas.

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licença

[LICENSE](LICENSE) (Apache License 2.0) © 2026 PerryLink; veja também `NOTICE`.

<p align="center"><sub>Apache-2.0 · Plugin da comunidade, não afiliado ao DeepSeek.</sub></p>
