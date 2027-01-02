# dsh-eval-pack

**Compare um pequeno pacote de avaliação caso a caso com igualdade JSON exata e obtenha na hora a taxa de aprovação, os IDs que falharam e o `pass@k`.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

![dsh-eval-pack real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `dsh-v0.3.0-rc.1`): `eval_grade` reportando `grade fail` para `case-02` (`12.34` vs `12.35`) junto com `eval_pack_lint`, `eval_summary` (2/3) e `eval_pass_at_k` (média pass@3 de 0.9).*

## Visão geral

`dsh-eval-pack` é um linter de pacotes de avaliação e avaliador de igualdade JSON exata totalmente local e determinístico para DeepSeek Harness. Expõe quatro ferramentas R0 somente leitura (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) para validar esquemas de pacotes, avaliar casos canonicamente, resumir taxas de acerto e calcular `pass@k` não enviesado (`1 - C(n-c, k) / C(n, k)`).

## Início rápido

1. Instale `dsh-eval-pack` no seu perfil do DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. Verifique a linha montada:

```sh
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. Execute a amostra sintética de início rápido incluída:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## Recursos principais

- **Validação estrutural do pacote (`eval_pack_lint`)**: Valida `name`, `version`, `tasks` não vazio e IDs de tarefa únicos.
- **Igualdade JSON canônica (`eval_grade`)**: Ordena recursivamente as chaves de objeto preservando a ordem dos arrays e realiza comparação exata em bytes entre `expected` e `actual`.
- **Resumo da execução (`eval_summary`)**: Calcula `total`, `passed`, `failed`, `pass_rate` com seis casas decimais e IDs de tarefas com falha.
- **`pass@k` exato e não enviesado (`eval_pass_at_k`)**: Usa binomiais BigInt para `pass@k` exato por tarefa e média, rejeitando entradas inválidas (`k > samples`, `correct > samples`).

## Como funciona

![dsh-eval-pack lint, canonical comparison, and summary pipeline](docs/assets/dsh-eval-pack-flow-v5-light.svg)

Todas as quatro ferramentas são funções puras R0 somente leitura: cargas JSON são recebidas via argumentos, normalizadas canonicamente, avaliadas e resumidas em memória com zero gravações em disco, zero chamadas de rede e zero invocações de LLM.

## Comandos, ferramentas e interface

| Ferramenta | Tipo | Risco | Descrição |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | Ferramenta de modelo | R0 somente leitura | Valida `name`, `version`, `tasks` não vazio e IDs de tarefa únicos |
| `eval_grade` | Ferramenta de modelo | R0 somente leitura | Avaliação determinística por igualdade JSON canônica para um caso |
| `eval_summary` | Ferramenta de modelo | R0 somente leitura | Resume acertos, taxa de aprovação e IDs que falharam em uma execução |
| `eval_pass_at_k` | Ferramenta de modelo | R0 somente leitura | Calcula `pass@k` não enviesado e média entre contagens de amostragem |

## Configuração

Veja [docs/configuration.md](docs/configuration.md) para os esquemas de parâmetros das ferramentas. Este plugin não declara chaves de configuração em nível de plugin.

## Limites de segurança, permissões e limitações conhecidas

- **Capacidade declarada**: Apenas `tools:register`; zero gravações em arquivo, zero saída de rede, zero chamadas a LLM.
- **Escopo**: Criado para pequenos pacotes estruturados públicos ou sintéticos (recomendado ≤ 1 MB por JSON); não executa modelos alvo nem faz avaliação difusa ou LLM-as-judge.
- **Maturidade**: Status alpha validado em conjuntos públicos/sintéticos.

## Compatibilidade

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **6,139** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-eval-pack); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Execute `node samples/quickstart/run.mjs --json` em scripts de CI para gerar relatórios JSON canônicos e comparar contra `samples/quickstart/expected/result.json`.

## Perguntas frequentes

- **A ordem das chaves de um objeto reprova a avaliação?** Não — chaves de objeto são ordenadas recursivamente, enquanto ordem de arrays, precisão numérica e maiúsculas/minúsculas são comparadas estritamente.
- **Ele executa o modelo sob teste?** Não; apenas valida, avalia e resume saídas JSON fornecidas.
- **Exige alguma chave de API?** Não; funciona 100% local e offline.

## Ecossistema e interoperabilidade

`dsh-eval-pack` faz parte da família de plugins DSH da PerryLink e compõe-se bem com plugins de testes e qualidade de dados. Veja [docs/family.md](docs/family.md) para o catálogo completo de 99 plugins.

## Desenvolvimento e licença

```sh
pnpm install
pnpm run check
```

Licença: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-eval-pack) · [Gitee](https://gitee.com/perrylink/dsh-eval-pack) · [npm](https://www.npmjs.com/package/dsh-eval-pack)
<!-- /automd:footer -->
