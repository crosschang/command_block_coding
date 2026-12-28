# Registry 블록 도움말 누락 — 후속 개발 백로그

기록일: 2026-12-24  
상태: **IMPLEMENTED — 소스·자동 검증 완료, 실제 MakeCode UI / 인게임 QA 대기** (2026-12-26)
대상: `crosschang/command_block_coding`, PXT 확장 0.0.39, Minecraft MakeCode Target 2.2.14  
기준 커밋: `5af2aaa96fa1607791300da32a39839125617a0b`

## 1. 목적과 현재 상태

Registry(명령어에 사용할 ID 및 고정값 목록)에서 선택한 블록의 실제 역할과 값을
도구 상자 및 작업 공간의 도움말에서 영어·한국어·일본어로 확인할 수 있도록 한다.
접두어 현지화와 실제 ID 원문 보존은 기준 커밋에서 구현했지만, 개별 Registry
도움말(JSDoc)은 별도 작업으로 남아 있다.

- 일반 수동 공개 블록의 도움말 보완 및 PXT `*-jsdoc-strings.json` 파일명 정정은
  [기존 도움말 보완 기록](MAKECODE_BLOCK_HELP_AUDIT_KO.md) 참조.
- 126종의 타입별 블록 상태 반환 블록(reporter)는 이미 세 언어의
  허용값·대표 적용 블록·Education 버전 확인 안내가 있다. 이를 다시 만들지 않는다.
- 8,126개 공개 고정-ID reporter의 개별 EN JSDoc 및 KO/JA JSDoc 번역이 미작성이다.
  이 가운데 Fog 81개에 기존 영어 `//% tooltip` 메타데이터가 있으므로 설명이
  전혀 없는 블록 8,126개라고 해석하지 않는다. 실제 PXT 표시 경로는 별도 확인한다.
- 생성형 직접 입력 Event/Spawn Event 2개도 도움말 누락 여부를 확인한다.
- 아래 수치는 2026-12-24 조사 시점의 공개 reporter 개수이며, 고유한 Minecraft ID
  개수 또는 향후 갱신 뒤 개수와는 다르다. 숨김 호환 reporter는 별도 범위다.

| Registry | 고정-ID reporter 수 | 제공할 도움말 정보(계획) |
| --- | ---: | --- |
| Item | 1,559 | 정확한 아이템 ID, 확인된 명령 입력 용도 |
| Block | 1,235 | 정확한 블록 ID, 적용 가능한 상태 및 메타데이터 범위 |
| Entity | 142 | 정확한 엔티티 ID, 확인된 계열·이벤트 관계 |
| Effect | 37 | 실제 효과 ID, 명령 입력 용도 |
| Particle | 194 | 실제 파티클 ID, 명령 입력 용도 |
| Sound | 2,101 | 실제 사운드 ID, 명령 입력 용도 |
| Music Track | 57 | 실제 트랙 ID, 명령 입력 용도 |
| Family | 166 | 실제 계열 ID, 선택자 필터 용도 |
| Event | 873 | 소유 엔티티, 실제 이벤트 ID |
| Spawn Event | 873 | 소유 엔티티, 실제 스폰 이벤트 ID 및 선택 입력이라는 점 |
| Enchantment | 41 | 실제 마법 부여 ID 및 확인된 최대 레벨 |
| Game Rule | 38 | 실제 게임 규칙 ID, 확인된 값 타입·허용값 |
| Camera Preset | 7 | 실제 프리셋 ID, 명령 입력 용도 |
| Fog | 81 | 실제 안개 ID, 기존 공식 미디어 메타데이터 재사용 |
| Animation | 542 | 실제 애니메이션 ID, 확인된 소유 관계 |
| Animation Controller | 180 | 실제 컨트롤러 ID, 확인된 소유 관계 |
| **합계** | **8,126** | **개별 JSDoc 현지화 후속 대상** |

## 2. 개발 우선순위

1. 현재 우선 작업인 MakeCode 기본 아이템·블록·몬스터·동물의 숫자 상수 → 명령
   문자열 ID 매핑 및 입력 변환 블록 구현을 먼저 진행한다. 대표 값으로 PXT 연결·
   왕복 변환을 확인하는 사전 검증과 최종 통합 QA를 구분한다.
2. 도움말 작업을 재개할 때 실제 `pxt.json`, 최신 Registry 소스 및 생성 결과를
   다시 확인한다. 공식 데이터의 갱신이 필요한 경우 먼저 비교·정리한다.
3. 공통 도움말 템플릿과 Registry 정보 기반 자동 생성 방식을 설계한다.
4. 기존 Core/B4 Registry 생성·갱신 및 현지화 경로에 도움말 생성/동기화 검사를
   연결한다. 새로 추가되는 MakeCode 변환 블록의 설명도 누락되지 않도록 확인한다.
5. 블록 ↔ 블록 상태 관계 안내를 보완하고 파일 크기와 실제 로딩 영향을 검토한다.
6. 소스·자동 검사 후 사용자에게 알리고 통합 QA를 진행한다. QA 시작 전에
   사용자의 확인을 기다린다.

## 3. 현지화 및 자동 생성 원칙

- 기본 영어 JSDoc과 기존 `_locales/ko/command_block_coding-jsdoc-strings.json`,
  `_locales/ja/command_block_coding-jsdoc-strings.json`을 사용한다.
  단수형 `-jsdoc-` 경로를 유지하고 PXT 함수의 정규 이름을 키로 사용한다.
- 접두어·설명만 현지화한다. 실제 Minecraft ID, 상태 키, 값, 엔티티/이벤트 토큰은
  원문 그대로 표시한다.
- 템플릿 방식으로 짧고 의미 있는 도움말을 생성한다. ID의 이름만 보고 실제 효과,
  동작, 지원 범위 또는 Education 호환성을 추측하지 않는다.
- 추가 메타데이터가 있을 때만 해당 정보를 안내하며, 없으면 확인 필요로 표시한다.
  공식 Bedrock 데이터와 실제 Education 실행 증거를 구분한다.
- 기존 Fog 메타데이터, 블록 상태 도움말, 수동 번역 및 직접 입력 기능을 보존한다.
- Registry 갱신 시 신규 도움말 자동 생성, 사라진 reporter의 생성 도움말 정리,
  기존 수동 번역 및 관련 없는 파일 보존, 반복 실행 무변경을 검증한다.
- AST·Parser·Compiler·Validator의 명령 의미, 기존 블록 ID·함수 시그니처·반환
  값, 행동팩 및 PXT 버전은 변경하지 않는다.

## 4. 블록과 블록 상태 양방향 도움말 (후속 과제)

현재 상태 reporter는 상태 → 허용값 및 대표 블록을 안내하지만, 블록 ID reporter
자체에서 어떤 상태를 사용할 수 있는지는 별도 안내가 필요하다. 기존
`registry/source/bedrock/block_states.json`,
`registry/derived/bedrock/block_state_usage.json` 및 공통 조회 로직을 재사용한다.

예상 예시:

- `minecraft:oak_log`: 적용 가능한 상태 `pillar_axis`, 허용값 `x, y, z`.
- `pillar_axis` 상태 reporter: 이미 구현된 역방향 허용값·대표 블록 도움말 유지.

이는 고정 Registry 기반의 정적 설명이며 선택한 블록에 따라 드롭다운이 실시간으로
바뀌는 기능이 아니다. 알려진 상태 없음 / 메타데이터 미확인 / 커스텀 네임스페이스를
구분하고, 확인되지 않은 Education 호환성을 단정하거나 직접 입력을 차단하지 않는다.
기존 상태 검사 및 오류·경고·INFO 판정 기준도 보존한다.

## 5. 성능과 QA 기준

- 전체 8,126개 reporter에 세 언어 설명을 추가할 때의 원본 TS와 JSON 파일 증가량을
  먼저 산출한다. 설치·갱신·Toolbox 열기·검색·블록 전환 속도와 실사용 영향을
  확인한다. 단순히 파일 크기 또는 모의 검사로 성능을 보장하지 않는다.
- 관련 범위의 실제 reporter ID와 JSDoc 키 커버리지, 블록 ID·시그니처·반환값
  불변, 신규/삭제 데이터 동기화, 기존 상태 도움말 및 현지화 회귀 검사를 수행한다.
- 기존 `UsedThis` 프로젝트에서 EN/KO/JA 대표 Registry 블록의 도구 상자·마우스
  오버·검색·JS↔Blocks 왕복과 대표 명령 실행을 검증한다. 실게임 검증은 기존
  `CBX QA` 월드만 사용한다. 사용자 코드를 보존하고 신규 프로젝트/월드를 만들지 않는다.
- 사용자에게 안내 후 통합 QA를 시작하고, 자동 검사 / PXT 실제 UI / 인게임 실행
  결과를 각각 기록한다.

## 6. 최초 기록의 범위

2026-12-24에는 백로그 문서화만 수행했다. 아래는 2026-12-26 구현 결과다.

## 7. 구현 및 정적 검증 결과 (2026-12-26)

작업 시작 기준: `49873bb068bb6199866f55c2ecab6efeb1aaa766`, PXT 확장 **0.0.42**.
기존 Registry 데이터는 갱신하지 않았다. 실제 버전 필드와 `pxt.json.files`는
변경하지 않았다. 행동팩·리소스팩·AST·컴파일러·검증기·명령 실행 경로 변경 없음.

- 16종의 고정-ID reporter **8,126개** + 직접 입력 Event/Spawn Event 2개:
  영어 JSDoc 및 한국어/일본어 도움말 **8,128개씩** 추가.
- Registry 기반 공통 문장 + 실제 ID/명령 입력 용도. 개별 ID의 게임 내 효과·행동을
  이름만으로 추정하지 않으며 Education 호환성 확인 필요를 표시한다.
- 블록 ID: 실제 상태 목록, 허용값. 연속된 정수 범위는 `0..15` 형식,
  나머지 값은 `|` 구분. 상태 데이터 없음과 알려진 상태 없음은 구분한다.
  이 설명은 정적 메타데이터이며 실시간 상태 선택기 필터가 아니다.
- 엔티티 계열/이벤트, 소유 엔티티, 등록 마법 부여 레벨, 게임 규칙 타입/값,
  안개 미디어 필드, 애니메이션/컨트롤러의 클라이언트 엔티티 참조를 기존 데이터로 안내.
  등록 관계는 Education에서 해당 명령이 실행된다는 보증이 아니다.
- 기존 126개 상태 reporter 도움말과 모든 기존 KO/JA 도움말 값 및 Fog 툴팁 유지,
  숨김 호환 controller 180개는 신규 공개 도움말 대상에서 제외.
- `tools/sync_registry_help.cjs`: 결정론적 생성/검사, 신규/삭제된 생성 도움말 동기화,
  수동 번역 충돌 시 중단. Core PowerShell 생성기 및 B4 생성/갱신 경로에 연결.
  B4는 임시 후보에서 소스 및 번역 계획을 먼저 검증한다.

| 검사 | 판정 |
| --- | --- |
| 정적 전체 공개 reporter/JSDoc/KO/JA 키 및 실제 ID 검사 | PASS: 8,128개 |
| 공식 PXT 13.2.21 실제 JSDoc 파서, 패키지 locale 파일 로더, API 도움말 현지화 | PASS: 8,128개 × EN/KO/JA |
| 공식 Minecraft MakeCode Target 2.2.14 전체 확장 컴파일 / 대표 12개 호출 JS→Blocks XML | PASS: 진단 없음 (실제 UI 아님) |
| Registry 접두어/ID 현지화, 기존 수동 도움말, 기존 블록 상태 회귀 | PASS |
| B4 생성기 `--check`와 안전 갱신 회귀 | PASS: 16개 테스트 |
| 도움말 후보 추가/삭제/수동 값 충돌/범위 분리/반복 실행 | PASS |
| 15개 생성 TS에서 관리 JSDoc만 제거한 결과 기존 소스와 바이트 비교 | PASS |
| 기존 KO/JA 모든 도움말 값 및 `pxt.json` 바이트 보존 | PASS |
| Core PowerShell 전체 생성기 `-Check` 및 재생성 | PASS: 최초/재생성 후 `-Check` 종료 코드 0; 생성 TS 18개·KO/JA 도움말 바이트 일치, 라벨 값 일치 (아래 추가 검증 참조) |
| 실제 Education UI 툴팁/Toolbox, 로딩 속도/검색 및 JS↔Blocks 왕복 | 미검증 |
| 실제 Education 명령 실행 | 미검증 |

재현: `node tools/sync_registry_help.cjs --check`, `node tools/generate_b4_registry.cjs --check`,
`node --test tests/B4_REGISTRY_SAFE_UPDATE_TEST.cjs`,
`node tests/dev/registry_help_regression.cjs --pxt` (PXT 13.2.21, TypeScript 사용 가능 환경),
`node tests/dev/block_localization_regression.cjs`,
`node tests/dev/registry_label_regression.cjs`,
`node tests/dev/block_state_guidance_regression.cjs`,
`node tests/dev/makecode_native_variant_pxt_probe.cjs /path/to/official-target.js`.

원본 파일 크기 (비압축, 바이트): 대상 15개 TS 2,394,147 → 3,585,872 (+1,191,725),
KO JSDoc JSON 108,527 → 2,126,266 (+2,017,739),
JA JSDoc JSON 116,991 → 2,365,671 (+2,248,680).
합계 추가 **5,458,144 바이트**. PXT 공식 로더의 Node 실행은 성공했으나,
온라인 캐시·패키지 갱신·교육용 앱 로딩 속도 및 메모리를 보장하지 않는다.

### 7.1 Core PowerShell 전체 재생성 추가 검증 (2026-12-26)

- 검증 대상 커밋: `97454f6737d35c2b6e8e0586e205222934c6c175`, PXT 0.0.42.
- 환경: Linux x64 (Debian 13), PowerShell 7.6.11 (Microsoft 공식 Debian 패키지;
  패키지 SHA-256 확인), Core 생성기 16.0.0. 프로젝트에 PowerShell 설치 파일을
  추가하지 않고 격리된 검사 공간만 사용했다.
- 최초 검증에서 필요한 Registry 입력/생성 파일 및 도구와 `pxt.json`의 Git blob을
  해당 커밋과 대조했다. 최초에는 PowerShell 미설치로 유보했던 검사를 이번에 수행했다.

| 시험 | 판정 |
| --- | --- |
| 기존 소스 전체 `-Check -ExpectedVersion 16.0.0` | PASS, 종료 코드 0, 검사 공간 전체 해시 불변 |
| 격리 공간에서 Core TS 18개(라이브러리 13개, 조회용 5개) 분리 후 실제 재생성 | PASS, 18개 모두 원본과 바이트 일치 |
| KO/JA에서 대표 `MCFunctionItemLibrary.bread` 도움말 및 `bread\|block` 라벨 각 1개를 제거한 뒤 생성 | PASS, 도움말 JSON 2개 바이트 일치, 라벨 JSON 2개 전체 키/값 일치 |
| 재생성 이후 다시 `-Check -ExpectedVersion 16.0.0` | PASS, 종료 코드 0. 생성기의 추가 수정 없음 |
| Core 현지화와 도움말 검사 | PASS, 고정 ID 7,316개 + 생성 직접 입력 2개, 도움말 7,318개; 변경할 locale 파일 0개 |

대표 라벨 키 제거·복원 시험에서 라벨 JSON 내부의 해당 키 위치만 끝으로 이동했다.
나머지 키와 값은 모두 동일하며, JSON 객체의 항목 순서 차이이므로 모든 파일이
바이트 단위로 동일했다고 기록하지 않는다. 기존 라벨 동기화기를 변경하거나 전체
파일을 재정렬하지 않았다. 실제 MakeCode UI/인게임 동작 검증은 별도 대기 상태다.

재현 명령 (저장소 루트, PowerShell과 Node.js 설치 환경):

```powershell
pwsh -NoProfile -File tools/generate_registry.ps1 -Check -ExpectedVersion 16.0.0
# 실제 생성은 격리된 복사본에서만:
pwsh -NoProfile -File tools/generate_registry.ps1 -ExpectedVersion 16.0.0
pwsh -NoProfile -File tools/generate_registry.ps1 -Check -ExpectedVersion 16.0.0
```

### 7.2 직접 입력 명칭·도움말 정리 후 Core PowerShell 전체 재검증 (2026-12-28)

- 검증 대상 커밋: `1dbc0bddd18acb79d8b07fc758c42f116fac5174`, PXT 0.0.42.
- 환경: Linux x64 (Debian 13), 공식 Microsoft Debian PowerShell 7.6.11 패키지
  SHA-256 일치, Node.js 24.24.0, Core 생성기 16.0.0.
- 검사 관련 소스·입력 및 생성 파일·현지화·도구·manifest 56개 Git blob을
  해당 커밋과 대조하여 모두 일치했다. 작업 저장소가 아닌 격리 복사본에서 수행했다.

| 시험 | 판정 |
| --- | --- |
| 최초 전체 `-Check -ExpectedVersion 16.0.0` | PASS, 종료 코드 0, 검사 공간 파일 SHA-256 불변 |
| Core 생성 TS 18개(라이브러리 13개, 조회 5개) 제거 후 실제 재생성 | PASS, 18개 모두 원본과 바이트 일치 |
| KO/JA 빵·직접 이벤트·직접 스폰 이벤트의 라벨 및 도움말, 총 12개 항목 제거 후 복원 | PASS, 도움말 JSON 2개 바이트 일치, 라벨 JSON 2개 키/값 일치(키 순서만 변경) |
| 단축된 이벤트 ID/스폰 이벤트 ID 명칭 및 반복 Education 지원 확인 문구 제거 유지 | PASS |
| 재생성 이후 `-Check` 및 마지막 해시 검사 | PASS, 종료 코드 0, 검사 전후 파일 SHA-256 불변 |
| Core 라벨/도움말 | PASS, 고정 ID 7,316개, 직접 입력 2개, 도움말 7,318개, 변경 0 |
| 전체 Registry 라벨/도움말 동기화 검사 | PASS, 고정 ID 7,404개, 생성 직접 입력 2개, 도움말 8,128개, 변경 0 |
| 블록 상태 모의 회귀 검사 | PASS, 126개 상태·716개 값·1,833개 관계·6개 명령 경로 |

추가 소스 수정이나 버전 변경은 필요하지 않았다. 위 판정은 생성·정적/모의
검증에 한정하며, 실제 MakeCode 사이트 및 인게임 QA는 아직 수행하지 않았다.

## 8. 인게임 QA 대기 항목

사용자 확인 및 사용자 직접 버전 변경/릴리즈 후 기존 CBX QA 월드와 UsedThis
MakeCode 프로젝트에서 진행한다. 기존 소스 및 월드를 보존한다.
버전뿐 아니라 실제 반영된 확장 커밋 확인을 우선한다.

| ID | 확인 항목 | 기대 결과 |
| --- | --- | --- |
| H01 | EN/KO/JA 각각 Toolbox 및 작업 공간 도움말 | 해당 언어 설명, 실제 ID 원문 그대로 |
| H02 | 아이템 ID bread, 블록 ID oak_log 및 상태 pillar_axis | 명령 입력 용도, oak_log 상태와 허용값, 기존 역방향 상태 도움말 |
| H03 | 엔티티 allay, family, EVENT 및 SPAWN EVENT, 직접 입력 | 데이터 관계, 정확한 소유자, SUMMON 스폰 이벤트 선택 입력 |
| H04 | Effect, Particle, Sound, Music Track, Enchant, Game Rule | 각 용도, 레벨/값 힌트, 영어 ID 유지 |
| H05 | Camera, Fog, Animation, Animation Controller | 각 용도와 실제 참조 정보; Fog의 기존 툴팁 경로도 확인 |
| H06 | 확장 갱신, Toolbox 열기/스크롤/검색 및 언어 전환 | 로딩 시간과 응답성 기록, 무응답 및 번역 누락 별도 기록 |
| H07 | 대표 ID의 JS↔Blocks 왕복 및 GIVE/SETBLOCK/SUMMON 대표 실행 | 기존 ID 연결·값·명령 의미 보존 |

반복 이벤트 무응답은 기존 QA의 별도 미확인 이슈다. 이번 도움말 변경으로
해결되었다고 간주하지 않으며, 동일 이벤트의 등록/전송/컴파일/실행 증거를
나중에 독립적으로 조사한다.

## 9. 첫 실사용 QA — ID 카테고리 응답성 문제 (2026-12-26)

사용자가 도움말 추가 확장을 업데이트한 후 **아이템 ID/블록 ID 카테고리 클릭 시
심한 랙, 스크롤 불가, 마우스 오버 도움말 미표시**를 보고했다. 적용 버전/커밋
독립 확인 및 소요 시간 계측은 아직 미수행이다. 해당 UI 환경에서 H06은 FAIL
(사용자 관찰), H01 도움말의 표시 경로는 렌더링 무응답과 분리해 재검증해야 한다.
Node/PXT 컴파일·현지화 PASS를 실제 UI PASS로 해석하지 않는다.

### 9.1 응답성 개선 후보

- PXT 13.2.21의 [공식 블록 에디터 소스](https://github.com/microsoft/pxt/blob/4ea55b9b1f958c838a3dfc9995df24fb900e68e7/webapp/src/blocks.tsx)의
  `partitionBlocks`, `filterBlocks` 및 [Toolbox 생성 경로](https://github.com/microsoft/pxt/blob/4ea55b9b1f958c838a3dfc9995df24fb900e68e7/webapp/src/toolboxeditor.tsx)를 확인했다.
  `subcategory`가 없는 블록만 상위 카테고리에, 해당 속성이 일치하는 블록만 자식
  카테고리의 flyout(열린 블록 목록)에 포함되는 기존 PXT 기능을 사용한다.
- 아이템 및 블록 고정-ID reporter의 개수/원문/함수/블록 ID/반환값/도움말을 그대로
  보존하고, Core 생성기에 영문 ID의 첫 글자 기준 정적 하위 카테고리 속성을 넣는다.
  상위 ID 카테고리에는 기존 직접 입력 및 기본 MakeCode 변환 선택기만 남긴다.
- 하위 카테고리 순서는 `A-B, C, D-F, G-K, L-M, N-O, P, Q-R, S, T-V, W-Z`.
  숫자/기타 ID를 위한 예비 그룹은 비어 있으면 표시되지 않는다.
  기존 엔티티/소리 등 다른 Registry는 이번 대응 범위에서 변경하지 않는다.

| ID 범주 | 이전 상위 flyout 블록 수 | 후보 상위 flyout 블록 수 | 최대 하위 flyout |
| --- | ---: | ---: | ---: |
| 아이템 | 1,563 | 4 | 195 |
| 블록 | 1,237 | 2 | 154 |

위 개수는 실제 공식 PXT 컴파일 API 메타데이터 및 flyout 필터의 정적 분할 결과이며,
실측 로딩 속도 또는 메모리 사용량이 아니다. 전체 등록값 1,559/1,235개 및 모든
현지화·도움말 파일은 변경하지 않았다. 초기 클릭 및 하위 목록의 렌더링 부담을
줄이려는 대응이며, 이번 변경으로 UI 랙/툴팁 문제가 해결되었다고 단정하지 않는다.

검증: Core PowerShell 전체 `-Check`, B4 `--check`, Registry 도움말/라벨 및
현지화 검사, 공식 PXT 13.2.21/Minecraft Target 2.2.14 전체 컴파일과 대표
JS→Blocks XML 변환 PASS. `tests/dev/registry_id_flyout_regression.cjs`에서
상위/하위 분할과 실제 API 속성을 확인했다. 생성 TS 두 파일은 추가된 subcategory
주석만 제거하면 이전 바이트와 완전히 같다. `pxt.json`, locale, 행동팩 변화 없음.

### 9.2 재QA (사용자 확인 후)

1. 기존 UsedThis의 확장 반영 커밋 확인. 아이템 ID/블록 ID 상위 카테고리 열기,
   첫 화면이 정상 응답하며 직접 입력/MakeCode 선택기만 표시되는지 확인.
2. 각각 가장 큰 C 그룹을 열어 클릭→완전 표시 시간, 스크롤, 다른 그룹 이동 및
   다시 열기의 응답 정도를 기록한다. 닫았다 재개했을 때도 확인한다.
3. Registry bread 및 oak_log 블록을 툴박스 검색으로 찾고 작업 공간에 연결해
   ID 원문 유지, 마우스 오버 KO/EN/JA 도움말, JS↔Blocks를 확인한다.
   툴팁이 작업 공간/툴박스 중 어느 곳에서 안 뜨는지 구분한다.
4. 도움말 미표시 또는 랙이 지속되면 각각 별도 병목으로 판정하고, 동일 환경에서
   도움말 유무 A/B 및 하위 목록 최대 크기 조정 등을 검토한다.

### 9.3 사용자 QA 관찰 및 용도별 분류 개선 (2026-12-26)

알파벳 하위 범주 분리 반영 후 사용자 보고: **랙이 놀라울 정도로 사라짐**.
H06의 ID 카테고리 응답성 개선은 사용자 관찰 기준 부분 PASS. 클릭→완전 표시 시간,
스크롤/검색/툴팁, 정확한 확장 SHA는 독립 계측하지 않았으므로 전체 인게임 QA PASS로
기록하지 않는다.

사용자는 알파벳 대신 다른 분류를 요청했다. 기존 PXT 하위 카테고리 방식을 유지하고
교육용 명령 학습에 적합한 용도별 분류로 변경한다.
[공식 Crafting Item Catalog 개요](https://learn.microsoft.com/en-us/minecraft/creator/documents/craftingitemcatalogdocumentation?view=minecraft-bedrock-stable)의
군 개념을 참고했으나, Registry 원본은 바닐라 명령 ID 목록이며 개별 ID의 공식
크리에이티브 분류 메타데이터를 제공하지 않는다. 해당 분류는 기존 ID를 기준으로
작성한 **프로젝트용 편집 분류**이며 실제 게임 인벤토리 분류/지원 정보가 아니다.

`registry/derived/bedrock/id_flyout_taxonomy.json`의 명시적 예외, 순차 패턴과
fallback으로 분류한다. 같은 ID는 아이템/블록 카테고리에서 같은 용도 분류를 사용한다.
새로운 ID가 어느 규칙과도 맞지 않으면 기타 ID에 보존한다. KO/JA 하위 범주명은
Core 라벨 동기화기로 기존 locale 파일에 추가하고, EN 기본 이름을 이용하는 PXT
하위 카테고리의 키는 그대로 유지한다. 분류 데이터는 생성기 전용이며
`pxt.json.files`에 추가할 런타임 파일이 아니다.

| 용도별 하위 카테고리 | 아이템 | 블록 |
| --- | ---: | ---: |
| 나무·목재 | 106 | 121 |
| 석재·벽돌 | 70 | 66 |
| 석재 계단·반블록·벽 | 98 | 146 |
| 문·울타리·표지판 | 76 | 88 |
| 색상·건축 | 120 | 104 |
| 구리·산화 | 105 | 113 |
| 장식·조명·유리 | 130 | 94 |
| 자연·지형·식물 | 131 | 137 |
| 바다·얼음·물 | 62 | 78 |
| 광물·제작 재료 | 120 | 35 |
| 네더·엔드·지하 | 58 | 62 |
| 레드스톤·장치 | 66 | 75 |
| 제작·보관·기능 | 55 | 59 |
| 도구·무기·장비 | 110 | 0 |
| 이동·탐험·휴대 | 74 | 0 |
| 음식·물약 | 58 | 20 |
| 스폰 알 | 89 | 0 |
| 교육·특수 ID | 31 | 37 |
| 기타 ID | 0 | 0 |

총 2,794개 Registry reporter의 기존 원문/함수/반환/도움말과 상위 선택기
4개/2개를 보존했다. 최대 하위 flyout 규모는 알파벳 방식 195/154개에서
용도별 방식 **131/146개**로 감소했다. 기타 ID는 현 스냅샷에서 0개이며
201개 이상으로 성장하는 그룹이 생기면 정적 회귀 검사로 재분할을 요구한다.

검증: Core PowerShell 전체 `-Check`, B4 `--check`, Registry 라벨/도움말 및
전체 현지화 회귀, 실제 PXT 13.2.21 API의 서브카테고리 메타데이터와 KO/JA
`copySubcategoryStrings`/표시 문자열, 공식 Target 2.2.14 전체 컴파일 및
대표 JS→Blocks XML 변환 PASS. 원본 파일과 비교해 생성 TS의 하위 카테고리
이름 이외의 모든 코드와 기존 locale 값이 동일하며, 신규 하위 분류 번역 19개씩만
추가됐다. PXT 버전 및 행동팩 변화 없음.

용도별 UI에 대해서는 새 확장 적용 후 상위/최대 하위 카테고리 열기와 스크롤,
찾기 쉬운지 확인하고 툴팁 표시·JS↔Blocks를 재검증한다.

참고:
- [Registry 구조 및 기존 현지화 기록](REGISTRY.md)
- [기존 JSDoc 도움말 및 로더 문제 수정 기록](MAKECODE_BLOCK_HELP_AUDIT_KO.md)
- [공식 PXT 로더](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxtlib/package.ts#L924-L998)
- 기존 상수 조사 자료: `Minecraft_Education_MakeCode_Constants_KO.md` (2026-12-22), [공식 MakeCode 2.2.14 번들](https://cdn.makecode.com/blob/8409769c048943ae2666f2308ee25f13491a425c/target.js)

## 10. 나머지 Registry 용도별 하위 범주 분리 (2026-12-26)

사용자 승인에 따라 아이템/블록 용도 분류 및 기존 블록 상태·안개·카메라
그룹은 그대로 두고 다른 12개 Registry의 탐색 범주를 정리했다. 이는 명령의
동작이나 지원 여부가 아닌 프로젝트 탐색용 분류다. Education/Bedrock 버전
차이에 대한 기존 검증 및 미검증 판정을 변경하지 않는다.

`registry/derived/bedrock/registry_navigation.json`이 분류 이름(EN/KO/JA),
엔티티별 배치, 소리 토큰/접두사 및 작은 Registry의 ID 배치를 정의한다.
`tools/registry_navigation.cjs`가 Core PowerShell과 B4 생성기의 후보 TS에
PXT 하위 범주 속성만 추가한다. 이 두 파일은 생성 전용으로 PXT 런타임에
추가하지 않는다. B4 후보는 후보의 소유 정보만 읽는다. 기존 그룹, 직접
입력과 MakeCode 기본 선택기, 숨겨진 호환 API, 블록 ID와 반환값, JSDoc은
유지했다. 새로운 값도 기타/공통 등으로 남기며 각 하위 목록은 200개 이하를
요구한다. 201개 이상이면 생성 검사에서 실패하여 재분류하도록 한다.
빈 범주는 공식 PXT의 하위 범주 표시 필터에 의해 노출되지 않는다.

- 엔티티: 가축·농장, 반려·야생, 수중 생물/몬스터, 언데드·습격·기타 몬스터,
  네더/엔드, 보스·워든, 주민/NPC, 탈것, 발사체, 교육·기능 등을 공통으로 사용.
- 이벤트/스폰 이벤트: 소유 엔티티 기준으로 동일한 하위 분류에 배치하고 기존
  엔티티별 그룹 유지. 공통 family는 하나의 공통·여러 엔티티 범주로 두며 중복 생성하지 않음.
- 애니메이션/컨트롤러: 공식 스냅샷의 client_entity 참조를 이용하고 다중 참조는
  공통으로 유지. 소유 정보가 없는 경우 ID 이름 토큰을 탐색 편의상 사용할 수
  있으나 기존 Unmapped 그룹·도움말의 미확인 표기를 유지한다. 토큰은 실제
  게임 소유 관계를 증명하지 않는다.
- 소리: 생물·몬스터, 블록 재질·식물·장식·장치, 걷기·점프, 착지·낙하,
  설치·파괴, 전투, 아이템, 환경, 음악·악기, 인터페이스 등에 분리.
- 파티클/효과/마법 부여/게임 규칙/음악: 사용 목적에 맞춰 분류. 게임 규칙은
  종전 Boolean/Integer/Enum 그룹 그대로 유지.

| Registry | 기존 고정 값 수 | 실제 비어 있지 않은 하위 범주 | 최대 하위 목록 |
| --- | ---: | ---: | ---: |
| 엔티티 | 142 | 14 | 25 |
| 계열 | 166 | 15 | 24 |
| 이벤트 | 873 | 14 | 149 |
| 스폰 이벤트 | 873 | 14 | 149 |
| 애니메이션 | 542 | 14 | 112 |
| 애니메이션 컨트롤러 | 180 | 13 | 46 |
| 소리 | 2101 | 29 | 158 |
| 파티클 | 194 | 9 | 33 |
| 음악 | 57 | 2 | 34 |
| 효과 | 37 | 5 | 8 |
| 마법 부여 | 41 | 5 | 12 |
| 게임 규칙 | 38 | 6 | 10 |

상기 12개 Registry에 5,244개 고정 reporter를 추가 분리했다. 직접 입력은
상위에 유지한다. KO/JA 하위 분류 번역 66개씩 추가했다. Core/B4 기존
생성 TS에서 새 subcategory/subcategories 줄만 제거하면 수정 전 파일과
바이트 단위 동일하며 기존 locale 값도 모두 동일하다. PXT 버전 0.0.42 및
pxt.json 원문, 행동팩, Registry 원본 스냅샷은 변경하지 않았다.

검증 (실게임 아님):
- Core PowerShell 16.0.0 전체 `-Check`: PASS, B4 `--check`: PASS.
- `tests/dev/registry_navigation_regression.cjs`: 고정 ID 범위, 배치, fallback,
  200개 비용 한도, 번역 및 중복 금지 PASS.
- 기존 아이템/블록 flyout, 전체 라벨/도움말 및 현지화 회귀: PASS.
- 공식 PXT 13.2.21 / Minecraft target 2.2.14: API의 상위/하위 분리,
  KO/JA 하위 분류 표시 문자열, 8,128개 generated public reporter JSDoc
  현지화, 전체 TS 컴파일 및 대표 12개 호출 JS→Blocks XML 변환 PASS.
- B4 안전 업데이트 16/16 PASS (소유 정보 없는 fixture 및 staged update 포함).

### 10.1 인게임 QA 요청 범위 (미검증)

기존 CBX QA 월드와 UsedThis MakeCode 프로젝트만 사용. 사용자 버전 갱신 및
확장 반영 후 대상 버전/가능하면 SHA를 기록한다. 실제 명령 실행이 필요
없는 이번 UI QA는 기존 프로젝트 코드에 영향을 최소화한다.

1. 엔티티 ID 상위에서 직접 입력과 MakeCode 동물/몬스터 선택기가 유지되는지,
   가축·언데드·주민/NPC 등의 하위 목록이 열리는지 확인.
2. 소리 ID에서 걷기·점프, 설치·파괴(최대 158), 반려동물·야생 목록을 열고
   클릭 후 표시 지연, 스크롤, 마우스 오버 도움말의 표시 여부를 기록.
3. 이벤트·스폰 이벤트의 언데드(각 149개) 목록에서 엔티티 그룹과 ID 확인;
   애니메이션/컨트롤러의 공통, 소유 미확인 그룹을 확인.
4. 효과, 파티클, 마법 부여, 게임 규칙, 음악 등 분류와 한국어 명칭,
   내부 규칙 값 종류 그룹, 영어 ID, 툴팁의 원래 값 유지 확인.
5. 대표 Registry 블록과 직접 입력을 기존 명령 입력에 연결하고 JS↔Blocks
   왕복 후 값 보존 판단. 기존 아이템/블록 하위 범주 응답성 회귀 확인.

실제 편집기 응답성·툴팁·왕복 변환은 아직 미검증이며 컴파일/정적 결과로
PASS 판정하지 않는다. 명령 지원 여부가 변경된 것은 아니다.

## 11. COMMAND 도구상자 통합 (2026-12-26)

기존 COMMAND(266개), EXECUTE C자형(17개), EXECUTE 원블록(86개),
교육용 명령(31개)의 총 400개 표시 블록을 COMMAND 상위 범주 하나에 배치.
함수 네임스페이스를 합치지 않고 PXT의 `blockNamespace=Command`와
`subcategory`를 이용했다. C자형/원블록의 기존 API, RUN/조항/조건의 그룹,
교육용 명령 및 Agent 선택기를 보존한다. 기존 Registry, Preview, FunctionFile,
RawText 및 Dialogue JSON 파일 제작 도구는 별도 카테고리 유지.

PXT 13.2.21의 공식 [toolboxeditor.tsx](https://github.com/microsoft/pxt/blob/4ea55b9b1f958c838a3dfc9995df24fb900e68e7/webapp/src/toolboxeditor.tsx#L188-L214)
는 상위 namespace에서 하위 이름별 flyout을 만들고 `subcategories` 속성을
재귀 생성하지 않는다. [toolbox.tsx](https://github.com/microsoft/pxt/blob/4ea55b9b1f958c838a3dfc9995df24fb900e68e7/webapp/src/toolbox.tsx#L750-L779)
도 상위 행의 하위 항목만 그린다. 따라서 현재 기본 확장의 접이식 계층은
상위 → 하위까지이며, 하위 아래에 또 접을 수 있는 별도의 카테고리를 만들려면
에디터 수준 개입의 가능성을 별도 검증해야 한다. 이번 작업은 하위 목록
안에 기존 `group` 제목을 보존해 세 번째 논리적 구분을 제공한다.

| COMMAND 하위 메뉴 | 블록 수 |
| --- | ---: |
| 메시지·대화 | 16 |
| 플레이어·이동 | 18 |
| 인벤토리·아이템 | 29 |
| 엔티티·전투 | 31 |
| 건축·탐험 | 38 |
| 월드·환경 | 17 |
| 카메라·시각 효과 | 54 |
| 음향·음악 | 12 |
| 스코어보드·태그·조회 | 20 |
| 함수·자동화 | 22 |
| 서버·관리 | 7 |
| EXECUTE C자형 | 17 |
| EXECUTE 원블록 | 86 |
| 교육용 명령 | 31 |

원시 명령과 주석은 상위에서 바로 사용할 수 있도록 남겼다. 하위 14개,
398개 블록, 가장 큰 목록 86개. KO/JA 각 14개 하위 이름을 추가했다.
소스 함수 본문/기존 도움말/문자열은 변경하지 않았다. 표시/숨김 API 568개
비교 결과, 표시 블록의 blockNamespace/subcategory 이외 속성 및 식별자,
매개변수와 반환 타입은 동일. PXT 확장 버전 0.0.42 및 행동팩 변경 없음.

검증: 전체 현지화 및 실제 PXT 13.2.21/Minecraft target 2.2.14 API의
getBlocksInfo 분류 결과 PASS, 이전 표시 블록 400개 전부 유지 및 새 상위/하위
배치 확인. 기존 네이티브 선택기/Registry 검사와 컴파일 및 대표 15개 호출의
JS→Blocks XML 변환(ExecuteC/ExecuteOne/Education 포함) PASS. 실게임 UI 및
스크롤·툴팁·실제 실행 미검증.

추가 QA: 기존 CBX QA/UsedThis 환경에서 COMMAND 하나만 보이는지, 상위
원시 명령·주석, 14개 하위 범주 및 명령별 그룹 제목, 교육/EXECUTE 양 형태
블록 연결/JS 왕복/기존 코드 보존, 카테고리 전환 및 스크롤/도움말 반응성을
확인한다. 이전 Registry 성능 QA와 함께 수행할 수 있다.

### 11.1 사용자 의도에 맞춘 EXECUTE 그룹 통합 (최신)

사용자가 C자형/원블록을 하위 카테고리 두 개가 아닌 하나의 EXECUTE
하위 목록 안에서 `group`으로 구분하길 원한다고 정정했다.
`COMMAND → EXECUTE → [C자형 17개 / 원블록 86개]`로 적용한다.
세 번째 단계는 접이식 카테고리가 아니라 flyout 내부 그룹 제목이다.

- 이전 14개 하위 범주는 13개로 감소. 총 표시 블록 400개, 상위 원시 명령·주석
  2개 유지. EXECUTE 최대 하위 목록 103개(200개 미만).
- C자형 실행 컨테이너를 먼저, 기존 조건/조항 뒤에 RUN C가 오도록 RUN C의
  표시 weight만 160→128로 조정. 원블록은 실행/조립 및 조항/RUN reporter
  기존 weight 유지. 두 모드의 함수 네임스페이스 및 숨은 호환 API는 그대로.
- 실행 조건/위치와 회전/원블록 연결용 등 이전 내부 소그룹 제목은 두 모드
  제목으로 대체했다. 더 이상 사용하지 않는 그룹·하위 범주 번역만 정리.
  기존 블록 이름·JSDoc 및 명령 로직은 변경하지 않았다.
- Dialogue 파일 제작 C자형/원블록은 이번 커맨드 범위 밖이므로 변경하지 않음.

검증: 전체 현지화 회귀, 기존 Registry 라벨/도움말 동기화 검사, 공식 PXT
13.2.21/Minecraft target 2.2.14 getBlocksInfo의 13개 하위 범주 및 EXECUTE
그룹별 17/86개·그룹 표시 순서·KO/JA 문자열 검증, 전체 컴파일 및 대표 15개
호출 JS→Blocks XML 변환 PASS. 실제 편집기 UI 및 스크롤·툴팁·실행 미검증.
PXT 확장 버전 0.0.42와 행동팩 변경 없음.

### 11.2 DIALOGUE 제작 카테고리 통합 (2026-12-26)

사용자 승인에 따라 DIALOGUE C자형/원블록을 하나의 DIALOGUE 상위 카테고리
안의 `C-shaped`(C자형)과 `Single Block`(원블록) 그룹으로 통합.
기존 DialogueC의 도구상자 이름을 DIALOGUE로 변경하고 DialogueOne 표시
블록에만 `blockNamespace=DialogueC`를 지정했다. 실제 DialogueC/DialogueOne
함수 네임스페이스·블록 ID 및 숨은 DialogueFile/Scene/Button/Event 호환 API는
유지했다. 공유 Resource AST, JSON 생성/검증, Dialogue Preview, RawText,
COMMAND의 게임 내 DIALOGUE 명령과 EXECUTE는 변경하지 않았다.

| 그룹 | 블록 수 | 배치 |
| --- | ---: | --- |
| C자형 | 6 | JSON 파일 정의, 장면, 버튼, 다음 장면, OPEN/CLOSE |
| 원블록 | 19 | 장면 조립, 버튼, OPEN/CLOSE 및 문자열·AST RUN 명령 |

기존 25개 블록을 모두 유지. 공통 JSON 파일 정의는 원래 속했던 C자형에
두며 원블록으로 장면을 작성할 때도 사용할 수 있다. 두 그룹 내 표시 순서
(weight)만 정리해 파일 정의·장면 조립을 위로 배치했다. 이전 Files/Scenes/
Buttons/Events 그룹은 이제 사용하지 않아 해당 그룹 번역 키만 제거하고
새 DIALOGUE 카테고리 키를 추가했다. 기존 API 본문·블록 입력·출력·도움말·
기존 유효 locale 문구는 그대로다.

검증: 전체 현지화 검사, Registry 라벨/도움말 동기화 검사, 공식 PXT
13.2.21/Minecraft target 2.2.14 getBlocksInfo의 DIALOGUE 한 카테고리
25개 및 그룹 6/19개, KO/JA 그룹 문자열, 기존 COMMAND/Registry 회귀 PASS.
기존 대표 커맨드 15개 호출과 Dialogue C자형/원블록 혼합 fixture 컴파일,
JS→Blocks XML에서 9개 대표 Dialogue 블록 ID 보존 PASS.
실제 게임 내 UI, JS↔Blocks 편집기 왕복, JSON 생성·NPC 실행 및 라이브
미리보기는 이번 변경 이후 미검증. 기존 CBX QA/UsedThis에서 확인할 것.
PXT 확장 버전 0.0.42와 행동팩 변경 없음.

## 12. 소형 Registry 도구상자 통합 (2026-12-26)

사용자 승인에 따라 소형 Registry 6종을 별도 상위 카테고리인
`FIXED ID`(고정값 ID) 아래 하위 카테고리로 통합한다. 대형 Registry
(Item/Block/Entity, Sound, Particle, Family, Entity/Spawn Event,
Animation/Controller, Block State)는 기존 분류와 성능 보호 구조를 유지한다.
COMMAND 및 DIALOGUE에도 포함하지 않는다.

| 하위 카테고리 | 고정 ID | 직접·숫자 입력 | 총 표시 블록 |
| --- | ---: | ---: | ---: |
| 효과 | 37 | 1 | 38 |
| 마법 부여 | 41 | 2 | 43 |
| 게임 규칙 | 38 | 1 | 39 |
| 음악 | 57 | 1 | 58 |
| 안개 | 81 | 1 | 82 |
| 카메라 프리셋 | 7 | 1 | 8 |
| 합계 | 261 | 7 | 268 |

- 새 UI 전용 `MCFunctionFixedIdLibrary` 네임스페이스를
  `src/libraries/fixed_id_library.ts`에 정의하고 `pxt.json.files`에 등록.
  기존 6개 함수 네임스페이스와 반환 타입, ID, 블록 이름, 본문과 도움말을
  유지하며 `blockNamespace`로 표시 위치만 변경한다.
- 각 하위 목록의 의미별 분류는 flyout 내부 그룹 제목으로 유지한다.
  게임 규칙은 기능별 분류에 값 유형(참·거짓/정수/열거형)을 함께 표시한다.
  기존 영어 고정 ID는 그대로 두고 KO/JA 카테고리·그룹 문자열을 제공한다.
- 현재 하위 목록 최대 82개. 생성기에서 직접 입력까지 포함해 하위 목록
  200개 한도를 검사한다. 초과 시 자동 삭제하지 않고 생성을 중단한다.
- 기본 PXT 하위 카테고리는 공통 아이콘을 사용한다. 별도 하위 아이콘을
  위해 에디터 자체를 수정하지 않는다. 고정값 ID 부모에 목록 아이콘을 사용.
- Core PowerShell 재생성 검사와 B4 생성기 검사 PASS(변경 없음).
  Registry 탐색/예산, 라벨 및 도움말 회귀, KO/JA 전체 현지화,
  B4 안전 업데이트 16건, PXT 13.2.21/Minecraft target 2.2.14 실제 API
  도구상자 분류·컴파일·대표 커맨드와 Dialogue의 JS→Blocks XML 변환 PASS.
  기존 Registry 함수·블록 ID·JSDoc과 PXT 버전 0.0.42 보존 확인.
- 실제 게임 편집기에서는 아직 미검증. CBX QA 월드의 UsedThis 프로젝트를
  갱신한 후 고정값 ID 6개 하위 목록, 268개 기존 블록의 접근·대표 연결,
  그룹/현지화, 툴팁 및 스크롤 성능, JS↔Blocks 왕복, 원본 코드 보존을 확인한다.
  명령 실행 결과는 별도의 실게임 검증으로 판정한다. 행동팩 변경 없음.

## 13. 미리보기 전용 반환값 조회 블록 숨김 (2026-12-26)

제작자용 .mcfunction Visual IDE의 도구상자를 바닐라 명령 중심으로 유지하기
위해 사용자 승인에 따라 MakeCode 전용 반환값 조회 블록 8개를 숨긴다.
2026-12-07 커밋 036a05862d에서 팩 개수, 날씨, 가까운 바이옴 좌표를
MakeCode 블록 값으로 제공하도록 추가한 기능이며, QA 전용이라고 단정하지
않는다. 일반 명령어의 결과 표시와는 다른 요청/응답 API다.

- `function_file.ts`의 `Preview.requestPackCount`, `requestWeather`,
  `requestClosestBiome`, `readQuery`, `queryStatus`, `packCount`,
  `weatherText`, `biomePosition` 8개에만 `blockHidden=true hidden=true`
  속성을 추가한다. 함수 본문, 블록 ID/서명, 기존 현지화·도움말을 보존한다.
- 공개 PREVIEW는 준비 안내, 진단 표시, 알림 언어 3개를 유지한다.
  COMMAND 400개와 조회 명령, AST/Compiler/Validator/Bridge, Dialogue,
  FunctionFile, 대형·소형 Registry는 변경하지 않는다.
- 숨긴 API는 향후 교육용 모드에서 공개 여부를 재검토할 수 있다.
  기존 MakeCode 프로젝트의 블록 ID를 유지하며 일반 .mcfunction 명령으로
  변환하지 않는다. 대응 행동팩과 조회 수신기 역시 변경하지 않는다.
- 공식 PXT 13.2.21/Minecraft target 2.2.14 컴파일, PXT API 표시 검사
  (PREVIEW 3개 공개/8개 숨김, 기존 COMMAND 400개), 숨긴 8개의 대표
  JS→Blocks XML 변환 및 전체 KO/JA 현지화 회귀 PASS.
  실제 편집기 왕복과 브릿지 결과의 실게임 실행은 미검증이다.
- 다음 인게임 QA(CBX QA/UsedThis)에서 PREVIEW 조회 그룹이 없어지고
  준비 안내/진단/알림 언어만 남는지, COMMAND 내 대표 조회 결과가 정상
  표시되는지 확인한다. 기존 프로젝트의 숨겨진 블록 표시와 실제 왕복도
  확인할 수 있다. PXT 확장 버전 0.0.42, pxt.json, 행동팩 변경 없음.

### 13.1 DIALOGUE 통합 카테고리의 현지화 표시 보완 (2026-12-26)

사용자가 DIALOGUE C자형이 분리된 것처럼 보인다고 보고했다. 실제 PXT
API의 유효 도구상자 네임스페이스는 DialogueC로 통합되어(6+19개) 있었으나,
KO/JA의 `DialogueC|block` 문자열에 이전 C자형 카테고리 명칭이 남아
`{id:category}DIALOGUE`만 추가한 기존 변경으로는 표시가 해결되지 않았다.
PXT 패키지 locale 로드 및 `localizeApisAsync`를 직접 사용한 검사에서
KO 카테고리명이 `DIALOGUE C자형`인 것을 수정 전 재현했다.

두 locale의 `DialogueC|block`을 `DIALOGUE`로 수정한다. 그룹명 C자형/
원블록, DialogueOne의 기존 함수와 숨김 API, 별도 대화 미리보기 카테고리는
변경하지 않는다. 실제 현지화 API의 namespace block 이름 검사도 추가한다.
업데이트 후 실제 Education 편집기에서 카테고리 이름과 그룹을 확인해야
하며, 화면에서 별도 카테고리가 실제로 두 개 나타나는지는 추가 확인 필요.
PXT 버전, 등록 파일, 행동팩 변경 없음.

## 14. EXECUTE 원블록 RUN 기능별 그룹 정리 (2026-12-27)

사용자 승인에 따라 기존 `COMMAND → EXECUTE` 하위 목록을 유지하고,
C자형 17개, 원블록 실행·조건 조립 17개, 전용 RUN 명령 80개를 구분한다.
RUN 그룹은 기존 COMMAND 하위 메뉴의 용도 및 순서를 따르며, 전용 RUN
reporter가 존재하지 않는 서버·관리 제목은 표시하지 않는다. 직접 명령어
입력은 별도 그룹으로 둔다. 미지원/미검증 RUN 명령을 추가하지 않는다.

| EXECUTE 그룹 표시 순서 | 블록 수 |
| --- | ---: |
| C자형 | 17 |
| 원블록 · 실행 및 조건 조립 | 17 |
| RUN · 메시지·대화 | 5 |
| RUN · 플레이어·이동 | 10 |
| RUN · 인벤토리·아이템 | 6 |
| RUN · 엔티티·전투 | 10 |
| RUN · 건축·탐험 | 12 |
| RUN · 월드·환경 | 9 |
| RUN · 카메라·시각 효과 | 8 |
| RUN · 음향·음악 | 3 |
| RUN · 스코어보드·태그·조회 | 3 |
| RUN · 함수·자동화 | 2 |
| RUN · 교육용 명령 | 11 |
| RUN · 명령어 직접 입력 | 1 |
| 합계 | 114 |

- PXT 기본 확장의 상위→하위→그룹 제목 구조를 사용한다. 세 번째 단계는
  별도의 접이식 메뉴가 아니다. 기존 COMMAND 하위 13개와 표시 411개,
  EXECUTE 하위 목록 114개는 유지한다. RUN 그룹 최댓값은 12개로 줄지만
  flyout 전체 렌더링 개수는 동일하므로 속도 향상을 단정하지 않는다.
- 원블록 조건/연결 17개는 별도 group ID를 사용하며, DIALOGUE의 전역
  `Single Block` 현지화·동작은 유지. KO/JA 각 13개 그룹 제목만 추가하고
  기존 라벨·도움말을 그대로 보존한다.
- 기존 C자형 순서, 모든 blockId, weight, API 네임스페이스·함수 본문,
  숨은 호환 블록, AST/Validator/Compiler·Registry·행동팩, 0.0.42 버전과
  pxt.json.files 변경 없음. 새 확장 소스 파일 없음.
- 공식 PXT 13.2.21/Minecraft target 2.2.14에서 전체 확장 컴파일과
  JS→Blocks XML, 전체 도구상자·현지화 회귀 PASS. Command 범위의 표시/숨김
  557개 API를 변경 전후 대조: 97개 표시 EXECUTE 그룹 값만 변경되고
  그 외 비교한 블록 메타데이터(표시/숨김, ID, 입력·레이블·weight)는 동일.
  80개 RUN의 그룹 membership과 순서, KO/JA 제목 및 모든 블록·shadow
  라벨 존재를 회귀 검사에 추가. AST/Validator/Compiler 기존 정상 19개,
  오류 차단 14개 PASS.
- Core PowerShell 16.0.0 -Check, B4 생성기 -Check, Registry 라벨·도움말
  검사 PASS. 실제 편집기 스크롤, 툴팁, 카테고리 전환 속도와 왕복 변환,
  실행 검증은 별도 QA가 필요하다. 실제 성능 개선은 미검증.

다음 QA: 기존 CBX QA / UsedThis에서 반영 커밋 및 버전을 확인하고,
14개 EXECUTE 그룹의 순서와 각 블록 수, 교육용 RUN 11개·직접 입력의
위치, 언어별 제목, C자형·원블록 연결/왕복 및 기존 코드 보존을 확인한다.
COMMAND 하위 및 Registry 선택기 응답성과 스크롤/툴팁도 전후 비교하되,
개인 파일을 열거나 새 프로젝트·월드를 만들지 않는다. 실제 실행 경로는
기존 교육용 명령 QA에서 별도로 판정한다.

## 15. 기타 ID 표시명 변경 및 아이템 입력 통합 (2026-12-27)

- 기존 `FIXED ID`(고정값 ID) UI 표시명을 **OTHER ID / 기타 ID /
  その他 ID**로 변경한다. 내부 네임스페이스 `MCFunctionFixedIdLibrary`,
  6개 하위 카테고리, 268개 블록, Registry ID와 생성 규칙은 유지.
  카테고리 표시용 키와 패키지 네임스페이스 현지화 키를 함께 적용한다.
- ITEM ID의 직접 입력과 블록→아이템 변환을 기존 `custom` 리포터에
  `string | MCFunctionFields.BlockValue` 입력을 지원하도록 통합한다.
  기존 변환 블록 ID/API는 숨김 호환용으로 유지. ITEM ID 부모에서 보이는
  도구 4→3개, Registry 1559개·분류/기존 BLOCK ID 유지.
- 기존 COMMAND, EXECUTE, DIALOGUE의 그룹과 블록 수에 변동 없음.
  새로운 확장 소스 파일, pxt.json.files·버전(0.0.42), 행동팩 변경 없음.
- 영어 기본 라벨/도움말 및 KO/JA 현지화, 공식 PXT 전체 컴파일/JS→Blocks
  XML/실제 API 부모 분류 및 패키지 현지화 검증, 네이티브·Registry
  변환 회귀 검사 PASS. 기존 가져온 프로젝트의 편집기 내 연결·표시 및
  왕복, 실제 게임 명령 실행은 별도 QA. 상세 기록은
  `docs/MAKECODE_NATIVE_ID_CATALOG_KO.md`의 아이템 ID 통합 절 참조.

## 16. v0.0.43 통합 UI·ID·현지화 QA 결과 연결 (2026-12-28)

- [통합 QA 요청서·실게임 관찰 원장](CBX_V0_0_43_UI_ID_QA_KO.md): 실제 인게임 MakeCode에서 COMMAND 하위 13개, EXECUTE 형태·RUN 목록, DIALOGUE 통합, 일반 미리보기 3개·대화 미리보기 4개, 기타 ID 6개, 아이템 ID 상위 3개와 29개 언어 코드의 대표 관찰을 기록. 대부분 MIXED이며 전수 위치·연결·왕복·현지화 및 Tooltip/성능 측정은 미완료.
- G01·G02·G03·G04·G05·G07의 대표 월드 결과는 해당 사례 범위에서 PASS. G06 실제 팝업 결과 미기록, [별도 LANG·DIALOGUE 한영일 QA 계획/모의 검증](CBX_V0_0_43_LANG_DIALOGUE_QA_KO.md) 참조.
- 선행 공식 PXT/PowerShell 정적 검증 및 생성 검사: 커밋 [4315768](https://github.com/crosschang/command_block_coding/commit/43157686f51c58487b1e7da063afb8ae70e37161) 및 해당 회귀 기록 참조. 도움말 전수 실제 표시/스크롤/성능 또는 한영일 실제 편집기 검증으로 일반화하지 않는다.
- 이전 백로그의 구현 상태·검증 기록을 보존한다. 이번에는 QA 문서만 갱신하며 pxt.json, 블록 소스·행동팩·릴리즈는 변경하지 않는다.
