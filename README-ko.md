# dsh-eval-pack

**작은 평가 팩의 각 케이스를 정확한 JSON 일치로 비교해 통과율, 실패 ID, pass@k를 즉시 산출합니다.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-eval-pack 도구 결과 카드](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

## 개요

`dsh-eval-pack`은 DeepSeek Harness용 완전 로컬 결정론적 평가 팩 린터 및 정확한 JSON 일치 채점 플러그인입니다. 4개의 R0 읽기 전용 도구(`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`)를 제공해 팩 스키마 검증, 정규화 JSON 일치 채점, 통과율 집계 및 비편향 `pass@k`(`1 - C(n-c, k) / C(n, k)`) 계산을 수행합니다.

## 빠른 시작

1. DeepSeek Harness 프로필에 `dsh-eval-pack`을 설치합니다:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. 마운트 적용을 확인합니다:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. 내장 합성 샘플로 바로 검증하거나 대화창에서 실행합니다:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## 핵심 기능

- **팩 구조 검사(`eval_pack_lint`)**: `pack.json`의 `name`, `version`, 비어 있지 않은 `tasks`, 고유 작업 ID를 검증하고 구조화 오류 코드를 반환합니다.
- **정규화 JSON 정확 비교(`eval_grade`)**: 객체 키를 재귀 정렬하고 배열 순서를 유지한 채 `expected`와 `actual`을 바이트 단위로 정확히 비교합니다.
- **실행 요약(`eval_summary`)**: `total`, `passed`, `failed`, 소수점 6자리 `pass_rate` 및 실패 작업 ID 목록을 산출합니다.
- **정확한 비편향 `pass@k`(`eval_pass_at_k`)**: BigInt 조합 계산으로 작업별·평균 `pass@k`를 구하며 잘못된 입력(`k > samples`, `correct > samples`)을 명시적으로 거부합니다.

## 작동 방식

![dsh-eval-pack 파이프라인 다이어그램](docs/assets/dsh-eval-pack-flow-v5-light.svg)

네 도구 모두 순수 R0 읽기 전용 함수로, 전달된 JSON 페이로드를 메모리에서 정규화·채점·집계합니다. 파일 쓰기, 네트워크 호출, LLM 호출이 전혀 없습니다.

## 명령, 도구 및 UI

| 도구 | 유형 | 위험도 | 설명 |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | 모델 도구 | R0 읽기 전용 | 팩 `name`, `version`, 비어 있지 않은 `tasks`, 작업 ID 유일성 검증 |
| `eval_grade` | 모델 도구 | R0 읽기 전용 | 단일 케이스에 대한 결정론적 정규화 JSON 일치 채점 |
| `eval_summary` | 모델 도구 | R0 읽기 전용 | 실행 통과 수, 통과율 및 실패 작업 ID 집계 |
| `eval_pass_at_k` | 모델 도구 | R0 읽기 전용 | 비편향 `pass@k` 및 평균 계산 |

## 구성

도구 매개변수 스키마는 [docs/configuration.md](docs/configuration.md)를 참조하세요. 본 플러그인은 플러그인 수준 설정 키를 선언하지 않아 설치 즉시 사용할 수 있습니다.

## 보안 경계, 권한 및 알려진 제한

- **선언 기능**: `tools:register`만 선언하며 파일 쓰기, 네트워크 송신, LLM 호출이 전혀 없습니다.
- **적용 범위**: 소규모 공개/합성 구조화 평가 팩(JSON당 1 MB 이하 권장) 대상이며 대상 모델 실행이나 퍼지/LLM 심사를 수행하지 않습니다.
- **성숙도**: 공개/합성 픽스처로 검증된 alpha 단계입니다.

## 호환성

DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 기본 모드 호환） · Node `^24.22.3 || >=26.13.1` · 런타임 의존성 없음

## 확장 및 고급 사용

- CI 또는 회귀 스크립트에서 `node samples/quickstart/run.mjs --json`을 실행해 `samples/quickstart/expected/result.json`과 비교할 수 있습니다.

## FAQ

- **객체 키 순서가 다르면 실패하나요?** 아니요. 객체 키는 재귀 정렬되며 배열 순서·숫자 정밀도·문자열 대소문자만 엄격 비교합니다.
- **피평가 모델을 대신 실행해 주나요?** 아니요. 제공된 JSON 출력의 검사·채점·집계만 수행합니다.
- **API 키가 필요한가요?** 아니요. 100% 로컬 오프라인으로 동작합니다.

## 생태계 및 상호운용성

`dsh-eval-pack`은 PerryLink DSH 플러그인 제품군 구성원으로 테스트 및 데이터 품질 플러그인과 조합해 회귀 평가에 활용할 수 있습니다. 전체 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```sh
pnpm install
pnpm run check
```

라이선스: [Apache-2.0](LICENSE).
