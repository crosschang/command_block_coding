# MakeCode 블록 도움말 보완 기록 (2026-12-23)

## 범위와 기준

- 대상: `crosschang/command_block_coding`의 `69b97ce8d64b8c55662801b5819bfd4090419f99`, PXT 확장 0.0.39, Minecraft MakeCode Target 2.2.14.
- `pxt.json.files`에 등록된 TypeScript 파일 중 자동 생성 파일이 아닌 공개 함수 블록 523개를 대상으로 조사했다. 숨겨진 호환 블록과 기본 쉐도우, 자동 생성 ID 블록은 별도 범위다.
- 블록 Tooltip(마우스를 올렸을 때 나타나는 설명)은 영어 JSDoc과 한국어·일본어 JSDoc 현지화 리소스를 사용하도록 작업했다. 다만 당시 파일명이 PXT 로더와 불일치했다(아래 2026-12-24 정정 참조). [MakeCode 공식 블록 정의](https://makecode.com/defining-blocks#jsdoc), [공식 현지화 안내](https://makecode.com/extensions/localization).

| 판정 | 수정 전 | 수정 후 |
| --- | ---: | ---: |
| 기본 도움말 및 두 번역 키 존재 | 109 | 523 |
| 입력값 설명만 존재 | 3 | 0 |
| 기본 도움말 없음 | 411 | 0 |
| 합계 | 523 | 523 |

기본 설명 414개를 추가했다. 기존 설명 16개를 검토해 수정했다. RUN 명령 값 블록은 단독으로 실행하는 명령이 아니라 EXECUTE 또는 대화 입력에 연결하는 값임을 설명한다. 선택자 표기의 @ 문자는 영어 JSDoc에서 코드 인라인 표기로 감싸 JSDoc 태그로 오인되는 문제를 방지했다. CODEBUILDER 도움말의 잘린 한국어 번역도 보완했다. 최신 Registry 갱신으로 추가된 Frostbite 그룹은 영문 ID를 보존하고 한국어·일본어 음역을 추가했다(공식 번역명 확인 전).

## 검증 결과

- TypeScript 5.9.3 환경에서 기존 `node tests/dev/block_localization_regression.cjs` 통과. 일본어 블록 문자열 1152개·도움말 문자열 540개, 한국어 블록 문자열 1412개·도움말 문자열 550개.
- 별도 일회성 TypeScript AST 대조에서 공개 수동 블록 523/523 도움말과 두 번역 키 존재 확인. 변경한 TypeScript 50개 파일의 비주석 토큰, MakeCode `//%` 메타데이터·공개 블록 ID, 기존 @param 태그 유지 확인. 모든 등록 TypeScript 파일 구문 분석 오류 0.
- PXT 버전, 파일 등록, 명령 실행 코드, AST·Compiler·Validator의 동작, 행동팩은 변경하지 않았다. 별도의 강제 도움말 누락 검사나 배포 제한은 추가하지 않았다. 이번 집계는 기존 회귀 검사와 일회성 정적 검사를 구분한 것이다.
- 실제 MakeCode 편집기에서 도움말이 현지화되어 표시되는지는 미검증이다. 인게임 실행도 이번에 재시험하지 않았다. 기존 실게임 QA의 영어 도움말 표시 문제를 해결 완료로 판정하지 않는다.

## 다음 검증 및 별도 범위

1. 기존 `UsedThis`에서 확장 변경 사항을 반영한 뒤 영어·한국어·일본어 편집기에서 대표 블록(SELECTOR, EXECUTE C/RUN, DIALOGUE, RawText, GAME RULE, CODEBUILDER, CAMERA)의 도움말을 확인한다. 동일한 블록을 도구 상자와 작업 공간에서 대조한다.
2. 블록 표시와 JavaScript 왕복 유지 여부를 확인한다. 한 언어라도 영어로만 표시되는 경우 로드된 확장 버전 및 JSDoc 현지화 리소스 적용 경로부터 확인한다.
3. 자동 생성 Registry 공개 블록은 별도 8,239개다. 개별 설명·번역을 전부 삽입하면 확장 크기와 번역 파일이 크게 증가할 수 있으므로, 생성 도구에서 공통 도움말을 제공하는 방식과 PXT 크기·로딩 영향을 검증한 뒤 처리한다. 생성 파일과 생성기는 이번 작업에서 변경하지 않았다.


## 2026-12-24 — 실제 도구 상자 영어 설명 표시 원인 및 수정

사용자가 제공한 한국어 편집기 화면에서 EXECUTE 원블록의 블록 이름과 그룹은 한국어지만 두 실행·조립 블록의 도움말이 영어인 현상을 확인했다.

- 원인: 기존 두 언어의 도움말 파일은 `command_block_coding-jsdocs-strings.json`(복수형)으로 등록되어 있었다. 공식 [PXT 패키지 로더](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxtlib/package.ts#L924-L998)는 `<패키지명>-jsdoc-strings.json`(단수형)과 블록 문자열 파일만 탐색한다. [PXT gendocs](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxtcompiler/emitter/service.ts#L317-L406)도 단수형으로 출력하며, [API 현지화](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxtlib/service.ts#L685-L727)는 정규화된 함수 이름의 키로 JSDoc을 치환한다. 공식 현지화 안내 페이지 예제에는 복수형이 있지만 실행 소스를 기준으로 수정했다.
- 수정: KO/JA 도움말 파일을 단수형으로 이동하고 `pxt.json.files`의 경로, 도움말 회귀 검사 및 블록 상태 도움말 동기화 도구를 정정했다. 기존 JSON의 문자열·키·블록 ID 및 PXT 버전은 그대로 유지했다.
- 재현: 공식 PXT의 두 패키지 로딩 메서드를 가져와 파일 읽기·언어 정규화 등 외부 의존성만 모의 처리했다. 수정 전 한국어 블록 문자열 1,411개·일본어 1,151개는 로드되지만 도움말은 0개였다. 수정 후 한국어 661개·일본어 651개 도움말 전체가 `ko`/`ko-KR`, `ja`/`ja-JP` 요청에서 로드되는 것을 확인했다. 기존 TypeScript 기반 블록 현지화 검사, 블록 상태 도움말 동기화 검사 및 상태 Registry 회귀 검사도 통과했다.
- 미검증: Minecraft Education Target 2.2.14의 실제 편집기 표시, 블록 변환·실게임 실행, 실제 패키지 캐시 갱신은 이번 환경에서 확인하지 않았다. 기존 `UsedThis` 프로젝트의 최신 확장 반영 후 실제 도구 상자 및 블록 마우스 오버 설명을 재확인해야 한다. 자동 생성 Registry의 아직 번역되지 않은 개별 도움말은 별도 작업이다.
