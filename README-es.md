# dsh-eval-pack

**Compara un paquete pequeño de evaluación caso por caso con igualdad JSON exacta y obtén al instante la tasa de aprobación, los IDs fallidos y `pass@k`.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

![dsh-eval-pack real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `dsh-v0.3.0-rc.1`): `eval_grade` informando `grade fail` para `case-02` (`12.34` frente a `12.35`) junto con `eval_pack_lint`, `eval_summary` (2/3) y `eval_pass_at_k` (media pass@3 de 0.9).*

## Descripción general

`dsh-eval-pack` es un verificador de paquetes de evaluación y evaluador de igualdad JSON exacta totalmente local y determinista para DeepSeek Harness. Expone cuatro herramientas de solo lectura R0 (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) para validar esquemas de paquetes, calificar casos canónicamente, resumir tasas de aprobación y calcular `pass@k` insesgado (`1 - C(n-c, k) / C(n, k)`).

## Inicio rápido

1. Instala `dsh-eval-pack` en tu perfil de DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. Verifica la fila montada:

```sh
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. Ejecuta el ejemplo sintético de inicio rápido incluido:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## Capacidades principales

- **Validación estructural del paquete (`eval_pack_lint`)**: Comprueba `name`, `version`, `tasks` no vacío e IDs de tarea únicos.
- **Igualdad JSON canónica (`eval_grade`)**: Ordena recursivamente las claves de objeto conservando el orden de los arreglos y realiza comparación exacta a nivel de bytes entre `expected` y `actual`.
- **Resumen de ejecución (`eval_summary`)**: Calcula `total`, `passed`, `failed`, `pass_rate` con seis decimales y los IDs de tareas fallidas.
- **`pass@k` exacto e insesgado (`eval_pass_at_k`)**: Usa combinatoria BigInt para `pass@k` exacto por tarea y promedio, rechazando entradas inválidas (`k > samples`, `correct > samples`).

## Cómo funciona

![dsh-eval-pack lint, canonical comparison, and summary pipeline](docs/assets/dsh-eval-pack-flow-v5-light.svg)

Las cuatro herramientas son funciones puras de solo lectura R0: las cargas JSON se pasan por argumentos, se normalizan canónicamente, se evalúan y se resumen en memoria sin escrituras en disco, sin llamadas de red y sin invocaciones a LLM.

## Comandos, herramientas e interfaz

| Herramienta | Tipo | Riesgo | Descripción |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | Herramienta de modelo | R0 solo lectura | Valida `name`, `version`, `tasks` no vacío e IDs de tarea únicos |
| `eval_grade` | Herramienta de modelo | R0 solo lectura | Calificación determinista por igualdad JSON canónica para un caso |
| `eval_summary` | Herramienta de modelo | R0 solo lectura | Resume aprobados, tasa de aprobación e IDs fallidos de una ejecución |
| `eval_pass_at_k` | Herramienta de modelo | R0 solo lectura | Calcula `pass@k` insesgado y media para conteos de muestreo |

## Configuración

Consulta [docs/configuration.md](docs/configuration.md) para los esquemas de parámetros de las herramientas. Este complemento no declara claves de configuración a nivel de complemento.

## Límites de seguridad, permisos y limitaciones conocidas

- **Capacidad declarada**: Solo `tools:register`; cero escrituras de archivos, cero tráfico de red saliente, cero llamadas a LLM.
- **Alcance**: Diseñado para paquetes de evaluación estructurados pequeños públicos o sintéticos (recomendado ≤ 1 MB por JSON); no ejecuta modelos objetivo ni realiza calificación difusa o LLM-as-judge.
- **Madurez**: Estado alpha validado con conjuntos públicos/sintéticos.

## Compatibilidad

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **6,139** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-eval-pack); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Ejecuta `node samples/quickstart/run.mjs --json` en scripts de CI para generar informes JSON canónicos y compararlos con `samples/quickstart/expected/result.json`.

## Preguntas frecuentes

- **¿El orden de las claves de un objeto hace fallar la calificación?** No: las claves de objeto se ordenan recursivamente, mientras que el orden de arreglos, la precisión numérica y las mayúsculas/minúsculas se comparan estrictamente.
- **¿Ejecuta el modelo bajo prueba?** No; solo valida, califica y resume las salidas JSON proporcionadas.
- **¿Requiere alguna clave API?** No; funciona 100% en local y sin conexión.

## Ecosistema e interoperabilidad

`dsh-eval-pack` forma parte de la familia de complementos DSH de PerryLink y se compone limpiamente con complementos de pruebas y calidad de datos. Consulta [docs/family.md](docs/family.md) para ver el catálogo completo de 99 complementos.

## Desarrollo y licencia

```sh
pnpm install
pnpm run check
```

Licencia: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-eval-pack) · [Gitee](https://gitee.com/perrylink/dsh-eval-pack) · [npm](https://www.npmjs.com/package/dsh-eval-pack)
<!-- /automd:footer -->
