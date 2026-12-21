<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-eval-pack: la llamada eval_grade expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y el informe de salida real">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>eval_grade</code> — los documentos JSON actual y expected de case-02 como entrada (solo difieren en la cadena de importe de 0.01) y el veredicto de una línea <code>grade fail</code> que la herramienta devolvió realmente como salida. La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-eval-pack

**Compara un paquete de evaluación pequeño caso por caso con igualdad JSON exacta y obtén en el acto la tasa de aprobación, los ids fallidos y el pass@k.**

Un conjunto de herramientas de puntuación totalmente local para DeepSeek Harness: lint de la estructura del paquete, calificación determinista por igualdad JSON, resumen de una ejecución y estimación insesgada de pass@k — las cuatro herramientas son de solo lectura, sin red, sin llamadas a un modelo y sin subidas.

Última verificación: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[Instalar](#instalación-en-tres-pasos) · [Configuración](#configuración) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.1--rc.3%20%3C0.4.0%20%7C%7C%20%3E%3D0.2.3--0%20%3C0.3.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilidad)
[![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0%20%3C25-339933?style=flat-square&labelColor=2B3245)](#compatibilidad)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-eval-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

```sh
dsh plugin --profile <profile> add dsh-eval-pack
```

</div>

<sub>Plugin de la comunidad, no afiliado a DeepSeek. Repositorio canónico: <https://github.com/PerryLink/dsh-eval-pack> (Gitee es un espejo). Estado: alpha · verificado solo con datos públicos/sintéticos · no GA — sin datos ni evidencia de clientes, sin promesa de producción.</sub>

## Qué es

Hace una sola cosa: compara un paquete de evaluación pequeño caso por caso con igualdad JSON exacta y devuelve la tasa de aprobación, los ids fallidos y el pass@k. `eval_pack_lint` revisa el paquete (`name`, `version`, ids de tarea únicos), `eval_grade` califica por igualdad JSON canónica, `eval_summary` condensa una ejecución en tasa de aprobación y lista de fallos, y `eval_pass_at_k` estima `1 - C(n-c, k) / C(n, k)`. Las cuatro herramientas son funciones puras y totalmente de solo lectura: no escriben archivos, no usan la red y no llaman a un modelo; las entradas las lee la sesión y se pasan como argumentos, y los archivos originales no se tocan.

- **Adecuado para**: revisar la tasa de aprobación de un paquete pequeño (3–50 casos) donde se exige igualdad JSON determinista y no se acepta coincidencia difusa.
- **No adecuado para**: escenarios que necesitan llamadas a un modelo, puntuación subjetiva o un benchmark real — este paquete solo califica y resume; nunca ejecuta el sistema bajo prueba.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-flow-v5-light.svg" width="100%" alt="Estructura de dsh-eval-pack: 01 la puerta del paquete — eval_pack_lint comprueba name, version, tasks no vacío e ids únicos, y cualquier fallo lanza un error; 02 el banco por pares — expected de cases y actual de run.json se sitúan a ambos lados y, ya canonizados, se encuentran en una sola comparación byte a byte: case-02 falla porque 12.35 y 12.34 difieren en un carácter, case-03 pasa porque las claves desordenadas se ordenan al mismo texto; 03 las lecturas — eval_summary da 2/3, 0.666667 y el fallo case-02, y eval_pass_at_k da la media pass@3 0.9 con 1 − C(n−c,k)/C(n,k); todo es de solo lectura: sin escritura de archivos, sin red y sin llamadas a un modelo">
</picture>

## Instalación en tres pasos

1. **Instalar** (elige un canal):

   ```sh
   # canal npm (recomendado; versiones publicadas)
   dsh plugin --profile <profile> add dsh-eval-pack
   # canal git (último main; equivalente a git+https://github.com/PerryLink/dsh-eval-pack.git)
   dsh plugin --profile <profile> add github:PerryLink/dsh-eval-pack
   # canal tarball: pnpm pack en este repo, luego
   dsh plugin --profile <profile> add ./dsh-eval-pack-<version>.tgz
   ```

2. **Configuración mínima** (el comando de instalación ya aplica el bundle patch; los perfiles escritos a mano pegan esta única fila):

   ```yaml
   - insert:
       - id: dsh-eval-pack
         name: dsh-eval-pack
   ```

   El plugin no tiene claves de configuración propias; todo lo ajustable está en los argumentos de las herramientas — ver «Configuración».

3. **Verificar que se monta**:

   ```sh
   dsh --profile <profile> --dump-config | grep dsh-eval-pack
   ```

   El repo incluye una muestra sintética. `lib/` es un artefacto de compilación y no se versiona, así que compila primero (debe terminar con `quickstart ok`):

   ```sh
   pnpm install --frozen-lockfile && pnpm build
   node samples/quickstart/run.mjs --check
   ```

   Dentro de una sesión también basta con pedirlo — prompt de demostración incluido en `package.json` como `dsh.demo.prompt`:

   ```text
   我用自带样例跑一次评测：3 个样本里过了几个、哪个没过、pass@3 是多少？
   ```

**Desinstalar**: `dsh plugin --profile <profile> remove dsh-eval-pack` (o quita la fila del patch del perfil).

<details>
<summary>Instalar desde el mercado de DSH Desktop</summary>

Todos los plugins de PerryLink están en el mercado integrado de DSH Desktop: **Market → Sources → Add source → pega** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ selecciona**. La instalación sigue requiriendo la verificación de identidad npm del mercado y tu confirmación.

</details>

## Capacidades clave

- **Lint de la estructura del paquete** — `eval_pack_lint` revisa `name`, `version`, un `tasks` no vacío y la unicidad de los ids de tarea, y devuelve `ok` más un array de códigos de error; no ejecuta ninguna evaluación.
- **Calificación JSON determinista** — `eval_grade` primero canonicaliza ambos lados (claves de objeto ordenadas, arrays en su orden) y compara las serializaciones byte a byte: el orden de las claves da igual, mientras que el orden de los arrays, la precisión numérica y las mayúsculas de las cadenas se comparan tal cual.
- **Resumen de una ejecución** — `eval_summary` informa `total`, `passed`, `failed`, `pass_rate` (seis decimales) y los ids de tarea fallidos, con la misma regla de calificación.
- **pass@k insesgado** — `eval_pass_at_k` calcula `1 - C(n-c, k) / C(n, k)` con binomios exactos vía BigInt y devuelve el `pass_at_k` por tarea más la media; `k > samples` y `correct > samples` fallan en voz alta.
- **Puramente local y de solo lectura** — las cuatro herramientas están marcadas **R0**: sin escrituras de archivos, sin cambios de configuración, sin llamadas HTTP / DNS / WebSocket en el código y sin llamadas a un modelo.

### Superficie de herramientas

Los nombres de las herramientas son una API estable; las cuatro son R0 de solo lectura. Los nombres solo usan letras ASCII, dígitos y guiones bajos, y cumplen la validación `^[a-zA-Z0-9_-]+$` del proveedor sobre `tools[].name`.

| Herramienta | Propósito | Riesgo |
|---|---|---|
| `eval_pack_lint` | Validar `name` / `version` / `tasks` no vacío e ids de tarea únicos | R0 solo lectura |
| `eval_grade` | Calificación determinista por igualdad JSON de una tarea | R0 solo lectura |
| `eval_summary` | Resumir una ejecución: aprobados, tasa de aprobación, ids fallidos | R0 solo lectura |
| `eval_pass_at_k` | pass@k insesgado y su media a partir de los conteos de muestreo | R0 solo lectura |

### Entrada y salida

Entrada:

- `pack.json`: `name`, `version` y `tasks` (lista de ids de tarea); `tasks` no puede estar vacío y cada id debe ser único.
- Un JSON por caso: `id`, `prompt`, `expected`; la calificación solo mira `expected` y el `actual` del resultado de la ejecución.
- `run.json`: los resultados de una ejecución en `results[].actual`, más las entradas `sampling[]` (`samples` / `correct`) que usa pass@k.
- La muestra incluida está en `samples/quickstart/input/`: tres JSON de caso y un resultado de ejecución, muy por debajo de 500 KB en total. No hay tope duro de tamaño; mantén cada JSON ≤1 MB — la muestra es solo el conjunto mínimo reproducible.

Salida:

- Resumen en terminal: si el lint pasó, el pass/fail de cada caso, la tasa de aprobación con los ids fallidos, y pass@1 más pass@3.
- No se escribe ningún archivo; cuando necesites un registro, redirige la salida de `--json` a un archivo tuyo.

### Ejemplos

La muestra de inicio rápido (sintética, incluida en el paquete; ejecuta `pnpm build` antes):

```sh
node samples/quickstart/run.mjs          # resumen legible
node samples/quickstart/run.mjs --json   # resultado canónico — origen del oro expected/result.json
node samples/quickstart/run.mjs --check  # recalcula y compara con el oro, termina con quickstart ok
```

Salida real de la ejecución (`docs/assets/quickstart.log`, ejecución del 2026-11-02):

```text
$ node samples/quickstart/run.mjs
dsh-eval-pack quickstart - synthetic eval pack (not a benchmark)
pack synthetic-invoice-basics@1.0.0: lint ok, 3 tasks
grades: case-01 pass, case-02 fail, case-03 pass
summary: 2/3 passed (0.666667), failures: case-02
pass@1 mean 0.633333; pass@3 mean 0.9
```

![Salida real de la ejecución del quickstart de dsh-eval-pack](https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/quickstart.png)

*Muestra sintética → archivo de oro `samples/quickstart/expected/result.json`; el comando, la marca de tiempo y los hashes de salida están en `screenshots.json` (`run_at` 2026-11-02T22:15:29+08:00, `output_sha256` que empieza por `2ba7ea50…`).*

![Salida real de la ejecución del quickstart de dsh-eval-pack](https://raw.githubusercontent.com/PerryLink/dsh-eval-pack/main/docs/assets/dsh-eval-pack-demo.gif)

*Mockup ilustrativo: fotogramas animados renderizados a partir de la salida real del comando en este repositorio (no es una captura de pantalla).*

Aceptación pública/sintética: repite `node scripts/acceptance.mjs`; las filas están en `ACCEPTANCE.csv` (aquí se omiten las columnas `script` y `evidence_sha256`):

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

*Las filas EVAL son comprobaciones de fixture pública/sintética (`counted=false`); PS1-QS01 es una reproducción local de la muestra incluida (`counted=true`). Ninguna es una ejecución de cliente y no se inventa salida.*

## Configuración

Este plugin no tiene claves `Config` de Schemastery — `cordis.patch.yml` solo `insert` una fila (ver «Instalación en tres pasos»), así que no hay ninguna clave de plugin que sobrescribir. Todo lo ajustable está en los argumentos de las herramientas y en los campos del JSON de entrada:

| Entrada | Campos | Significado |
|---|---|---|
| `pack.json` | `name` / `version` / `tasks[].id` | Identidad del paquete y lista de ids de tarea; `tasks` no puede estar vacío y los ids deben ser únicos |
| `cases/<id>.json` | `id` / `prompt` / `expected` | Prompt y respuesta de oro de cada caso; la calificación solo usa `expected` y el `actual` del resultado |
| `run.json` | `results[].id` / `results[].actual` | Salidas reales de una ejecución, alineadas a los casos por `id` |
| `run.json` | `sampling[].task_id` / `samples` / `correct` | Conteos de muestreo para pass@k; exige `0 ≤ correct ≤ samples` |

Argumentos de las herramientas (todos obligatorios; los valores inválidos fallan en voz alta):

| Argumento | Herramienta | Restricción | Significado |
|---|---|---|---|
| `pack` | `eval_pack_lint` | un objeto JSON | El objeto del paquete completo |
| `actual` / `expected` | `eval_grade` | cualquier JSON | Los dos lados de la comparación canónica |
| `results[]` | `eval_summary` | cada elemento con `id` / `actual` / `expected` | Resultados por caso de una ejecución |
| `k` / `tasks[]` | `eval_pass_at_k` | `1 ≤ k ≤ samples`; `0 ≤ correct ≤ samples` | Estadística de muestreo y la `k` de pass@k |

> Regla de calificación: el orden de las claves no importa, el de los arrays sí, y los números deben ser exactamente iguales; `pass_rate` y `pass_at_k` se redondean a seis decimales (`0.666667`).

## FAQ

<details>
<summary>¿Qué hago si no se instala?</summary>

Confirma DSH `>=0.2.1-rc.3 <0.4.0 || >=0.2.3-0 <0.3.0-0` y Node `>=24.9.0 <25`, y reintenta con un `DSH_HOME` nuevo; los pasos completos están en [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

</details>

<details>
<summary>Dos JSON se ven iguales, ¿por qué falló el caso?</summary>

La calificación canonicaliza primero: el orden de las claves de objeto da igual, pero el orden de los arrays, la precisión numérica y las mayúsculas de las cadenas se comparan tal cual — `12.34` y `12.35` no son iguales, y `[1, 2]` y `[2, 1]` tampoco.

</details>

<details>
<summary>¿Cómo se calcula pass@k?</summary>

Con el estimador insesgado `1 - C(n-c, k) / C(n, k)`, donde `n` es el número de muestras por tarea y `c` el de muestras correctas; los binomios son exactos vía BigInt. `k` no puede superar `n` y `correct` no puede superar `samples`; si no, la llamada falla con `E_EVAL_K` / `E_EVAL_CORRECT`.

</details>

<details>
<summary>¿Puede procesar mi conjunto de evaluación real?</summary>

Se ejecuta en local, pero el paquete es alpha y solo está verificado con paquetes públicos/sintéticos — no constituye una conclusión de benchmark. Anonimiza los datos reales antes de usarlos y mantén un revisor humano.

</details>

<details>
<summary>¿Hace llamadas de red o invoca un modelo?</summary>

No. El lint, la calificación y el resumen se ejecutan en tu máquina: las cuatro herramientas son funciones puras, el código no contiene llamadas HTTP / DNS / WebSocket y no se llama a ningún modelo.

</details>

## Límites de seguridad

- **Solo lectura.** Las cuatro herramientas solo devuelven objetos: no escriben archivos, no cambian configuración ni mutan el JSON de entrada. Cuando necesites un registro, redirige el valor devuelto o la salida de `--json` a un archivo tuyo.
- **Sin red, sin llamadas a un modelo.** Salvo que una herramienta lo indique, no hay llamadas a modelo ni de red; `src/core/harness.ts` solo contiene funciones puras, y la entrada y la salida permanecen locales.
- **Calificación determinista.** Serialización canónica más comparación byte a byte: la misma entrada siempre da el mismo veredicto — sin aleatoriedad ni varianza de modelo.
- **Fallos en voz alta.** Una entrada inválida (paquete sin `name` / `version`, `tasks` vacío, ids de tarea duplicados, conteo de muestreo no entero positivo, `correct > samples`, `k > samples`) lanza un error en la llamada con el formato uniforme `<qué pasó>（E_XXX）｜下一步：<acción>`. Los nueve códigos, con síntoma/causa/acción, están en [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
- **Sin runner.** Solo califica y resume: sin llamadas a un modelo, sin ejecutar benchmarks y sin suposiciones sobre el sistema bajo prueba.

## Permisos y datos

- **Lee**: el JSON del paquete, los JSON de caso y el JSON de resultado que indiques (leídos por la sesión y pasados como argumentos); ningún otro directorio.
- **Escribe**: nada (las cuatro herramientas son de solo lectura y no escriben ningún archivo).
- **Red**: no (sin llamadas HTTP / DNS / WebSocket en el código).
- **Sistemas externos**: ninguno (sin llamadas a modelos, sin conexión a plataformas de evaluación, sin subidas).
- **Frontera de datos**: verificado solo con muestras públicas/sintéticas; sin datos ni evidencia de clientes.

## Limitaciones conocidas

- **Verificado solo con datos públicos/sintéticos.** Cada fila EVAL-A01…A07 de `ACCEPTANCE.csv` es `counted=false` (fixtures públicas/sintéticas); solo PS1-QS01 es una reproducción local de la muestra incluida (`counted=true`). Sin datos ni evidencia de clientes.
- **Alpha / parcial / no contabilizado / no GA.** Sin promesa de producción; no es una conclusión de benchmark.
- **Solo califica, no ejecuta.** Sin llamadas a modelos, sin evaluación real, sin puntuación subjetiva y sin generar ni reparar la salida del sistema.
- **Igualdad JSON, no igualdad semántica.** El orden de las claves se ignora, pero el orden de los arrays, la precisión numérica y las mayúsculas de las cadenas se comparan tal cual; la comparación semántica debe hacerse en tu propio flujo.
- **pass@k depende de los datos de muestreo.** `k` no puede superar los `samples` de una tarea y `correct` no puede superar `samples`; cuando las tareas tienen conteos distintos, toma el mínimo y usa una `k` común.
- **La entrada debe ser JSON UTF-8.** Un BOM UTF-8 hace fallar al analizador en la primera clave; quita el BOM.

## Compatibilidad

| Superficie | Estado |
|---|---|
| Harness | DeepSeek Harness `>=0.2.1-rc.3 <0.4.0 \|\| >=0.2.3-0 <0.3.0-0` (`engines.dsh` en `package.json`) |
| Node | `>=24.9.0 <25` (`engines.node` en `package.json`) |
| Plataformas | Dondequiera que DSH se ejecute; solo archivos locales |
| Datos | Sin red, sin llamadas a un modelo, sin subidas |

## Ecosistema y calidad

- [Espejo en Gitee](https://gitee.com/perrylink/dsh-eval-pack) (espejo sincronizado; GitHub es el canónico)
- [Página del plugin en dshfind](https://dshfind.com/plugins/PerryLink/dsh-eval-pack) (instalaciones y ranking)
- [DSH Market](https://dsh.market/) (listado)
- **Canal de la tienda 1024**: `npm i -g dsh1024` una vez, luego `dsh1024 plugin --profile <profile> add dsh-eval-pack` (cuenta en el ranking de instalaciones de [deepseek1024.com](https://deepseek1024.com))
- [Índice de dominio](https://perrylink.github.io/dsh-plugins/) · [Familia de checkers](https://perrylink.github.io/zh/checkers/) · [Familia principal](https://github.com/PerryLink/dsh-kit)
- [Solución de problemas](TROUBLESHOOTING.md)

### Trabajo relacionado y checkers

Paquetes hermanos e índices de la familia: [dsh-policy-ledger](https://github.com/PerryLink/dsh-policy-ledger) · [dsh-pim-lint](https://github.com/PerryLink/dsh-pim-lint)

Cada paquete complementario es independiente, con su propia superficie de herramientas y versión; instala solo los que necesites:

| Paquete | Por qué es relevante |
|---|---|
| [`dsh-score`](https://github.com/PerryLink/dsh-score) | Utilidades de puntuación y evaluación. |
| [`dsh-doublecheck`](https://github.com/PerryLink/dsh-doublecheck) | Puerta de calidad de requisitos / pruebas / adversarios. |
| [`dsh-test-drive`](https://github.com/PerryLink/dsh-test-drive) | Flujos de prueba y comprobaciones de CI. |

## Desarrollo

```sh
pnpm install --frozen-lockfile                             # node >=24.9.0 <25
pnpm build && pnpm lint && pnpm typecheck && pnpm test      # build tsc + lint + 15 casos node --test
pnpm gate                                                   # puerta de aceptación: repite scripts/acceptance.mjs y valida la forma de las filas de ACCEPTANCE.csv
node samples/quickstart/run.mjs --check                     # muestra sintética, debe imprimir quickstart ok
```

Versión actual `0.2.14` (coincide con `package.json`). Pruebas: `node --test test/*.test.mjs` todo en verde (6 archivos de prueba, 15 casos; `pnpm test` compila primero). `lib/` es la salida de tsc y no se versiona (`.gitignore`), así que ejecuta `pnpm build` antes de la muestra o de las pruebas.

| Directorio | Contenido |
|---|---|
| `src/core/harness.ts` | Funciones puras de lint / canonicalización / calificación / resumen / pass@k, más los nueve códigos de error |
| `src/plugin/` | Entrada del plugin Cordis (`inject: ['tools']`) y las declaraciones `defineTool` de las cuatro herramientas |
| `test/` | `node --test`: 6 archivos, 15 casos |
| `samples/quickstart/` | Paquete sintético (3 casos + resultado de ejecución + oro) y el `run.mjs` repetible |
| `scripts/` | `acceptance.mjs` (repetición de aceptación), `gate.mjs` (puerta), `lint.mjs`, `check-npm-name.mjs`, `gen-readme-assets.py` (imágenes) |
| `docs/assets/` | Banners hero (cuatro webp), el diagrama de estructura (par SVG claro/oscuro) y la captura real de la ejecución |

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-eval-pack-tool-card-2026-12-13.png`: la salida real de la herramienta sobre la muestra incluida en `samples/quickstart` se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos.

Las imágenes del README se generan programáticamente con [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Python: Pillow dibuja los cuatro banners hero `hero-{zh,en}-{light,dark}.webp`; el diagrama `flow-v5-{light,dark}.svg` es SVG escrito a mano, claro/oscuro, compartido por los cinco idiomas) y se pueden repetir: `python scripts/gen-readme-assets.py`.

Topics: `deepseek-harness`, `dsh`, `dsh-plugin`, `eval`, `harness`, `perrylink`, `testing`

## Familia y agradecimientos

Este proyecto forma parte de la familia de plugins de DeepSeek Harness de [PerryLink](https://github.com/PerryLink) (todos Apache-2.0). Si te resulta útil, **una estrella ayuda a que la siguiente persona lo encuentre** — no hay nada bloqueado tras ella.

- [@PerryLink](https://github.com/PerryLink) — creador y mantenedor: el núcleo de funciones puras para lint / calificación determinista / resumen / pass@k, las cuatro herramientas `eval_*`, la muestra sintética quickstart y la suite de aceptación, y la documentación en cinco idiomas.

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licencia

[LICENSE](LICENSE) (Apache License 2.0) © 2026 PerryLink; ver también `NOTICE`.

<p align="center"><sub>Apache-2.0 · Plugin de la comunidad, no afiliado a DeepSeek.</sub></p>
