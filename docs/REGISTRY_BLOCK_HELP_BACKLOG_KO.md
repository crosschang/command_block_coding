# Registry 블록 도움말 누락 — 후속 개발 백로그

기록일: 2026-12-24  
상태: **PENDING — 계획 기록만 완료, 구현·QA 미수행**  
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

## 6. 이번 기록의 범위

백로그 문서화만 수행한다. Registry 데이터 재생성, 도움말 코드 작성·번역, 확장
버전 변경, 실제 MakeCode UI/게임 QA는 이번 작업 대상이 아니며 완료로 표시하지 않는다.

참고:
- [Registry 구조 및 기존 현지화 기록](REGISTRY.md)
- [기존 JSDoc 도움말 및 로더 문제 수정 기록](MAKECODE_BLOCK_HELP_AUDIT_KO.md)
- [공식 PXT 로더](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxtlib/package.ts#L924-L998)
- 기존 상수 조사 자료: `Minecraft_Education_MakeCode_Constants_KO.md` (2026-12-22), [공식 MakeCode 2.2.14 번들](https://cdn.makecode.com/blob/8409769c048943ae2666f2308ee25f13491a425c/target.js)
