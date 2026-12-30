# 교육용 EXECUTE RUN 하위 동작 — 추가 전 집중 실게임 QA

2026-12-30 KST · 기준 소스 `5eddd7b8e39328ee0ab5d7c0b796101174e00d51` (PXT 0.0.49).
기존 행동팩 0.0.28 유지. 이 요청은 신규 RUN 블록을 추가하기 **전**의 검증이다.
이미 공개된 교육용 RUN 11종 및 일반 포함 전체 98종은 유지한다.
도움말/블록 이름의 별도 화면 QA는 사용자 결정으로 생략하며 기존에 확인한 일반 RUN을 다시 실행하지 않는다.

## 1. 근거 대조 및 추가 기준

| 후보 | 실제 확인된 자료 | 현재 판단 |
|---|---|---|
| AGENT 이동·행동 12종 | 12-16 QA-09-002~004, 006~014: Education macOS 1.26.32, 직접 MakeCode에서 실제 결과 PASS | 직접 호출과 NPC/바닐라 RUN은 별개. A01~A12 우선 시험 |
| AGENT CREATE | QA-09-001: Code Builder C 키를 통한 Agent 소유 생성 조건부 PASS | CREATE 명령 자체 RUN 미확인. A13은 안전한 시험 대상이 있을 때만 |
| AGENT 조회 8종 | QA-09-015~022 최초 실패/부분 결과 보존. 12-20 `8bd353b` 7종, `91b0823` inspectdata x/z/y=1/2/0, 합계 8종 단독 MakeCode API PASS | 기존 조회를 재구현하지 않음. RUN의 실행자·조건에 따른 실제 반환값 검증은 B 단계 |
| ABILITY | QA-09-033/034 mayfly 조작 PASS; 12-26 채팅 RUN mayfly 값 확인. 12-20 안정 0.0.15 SESSION_KNOWN은 mayfly 단독 성공 기록; 베타 전체 조회 DONE/값 미표시 | mute/worldbuilder 설정 A14~A15. 지정/전체 조회 B09~B10 |
| IMMUTABLEWORLD | QA-09-036~038 단독 조회/설정; 12-26 RUN true/false 상태 변경 | 조회 B11. 실제 반환과 전역 상태 불변 확인 |
| CODEBUILDER | 6월 사용자 보고 기본 navigate/reset 커맨드 블록 RUN 작동, 12-16~17 QA-09-023~027 단독 bridge 실제 화면 PASS (lock/Blocks/JS/KO/EN 포함) | 옵션 효과 RUN 미확인. C 단계; RESET 재시험 금지 |
| RESOURCEURI, TAKEPICTURE, WORLDBUILDER, REMOVE | 12-26~27 실제 바닐라 RUN 효과 및 기존 11종 도입 근거 | 추가 누락 없음. RESOURCEURI Show 의도적 차단 유지 |

근거: [교육 RUN 근거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md), [QA 원장](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv),
[12-20 단독 조회 보완](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L481),
[통합 QA 원장 §3](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md),
[AGENT AST](../commands/agent.ts), [Compiler](../src/compiler/compiler.ts),
[일반 AGENT 블록](../src/blocks/agent_blocks.ts), [기존 RUN](../src/blocks/c3_execute_run_blocks.ts).
이전 [구현 전 QA §6](EXECUTE_RUN_PREIMPLEMENTATION_RUNTIME_QA_KO.md)를 이번 단계에 맞춰 좁힌 요청이다.
기존 문서의 새 월드/복제본 관련 절차보다 현재 AGENTS.md의 기존 월드·프로젝트 규칙이 우선한다.
기존 기록에서 새 하위 동작을 바로 노출할 만큼의 실제 RUN 효과 증거는 추가 확인되지 않았다.
단독 PASS, 문법 수락, 거짓 조건, DONE, 기존 SESSION_KNOWN, 실제 RUN 효과는 서로 다른 판정이다.

## 2. 공통 준비·실행 경로

- 기존 CBX QA 월드 및 기존 UsedThis만 사용한다. 새 월드/프로젝트/복제본/재가져오기 금지.
- Education 버전·OS, 호스트/참가자 수, 확장 반영 SHA(확인 불가 시 미확인), 활성 팩 버전 및 수신기 PONG을 실제 확인 가능한 범위로 기록.
- 기존 UsedThis 코드, 시험 구역, Agent 소유자/위치/방향/인벤토리·권한을 기록한다. 빈 시험 슬롯/전용 작은 구역과 승인된 시험 참가자만 사용. 원래 학생 데이터 덮어쓰기 금지. 복원 불가능한 사례는 BLOCKED.
- 먼저 N0(직접 바닐라 명령, 필요한 경우만)과 N1(바닐라 RUN)를 비교. Agent는 일반 채팅에서 권한 오류가 있었으므로 기존 성공한 NPC 버튼 경로 N2를 우선 사용한다.
  - N1: 게임 채팅 `/execute as @s at @s run <본문>`.
  - N2: 기존 QA NPC 시험 버튼에 `execute as @initiator at @s run <본문>` (기존 입력 방식으로 등록). 반드시 버튼을 실제 소유 학생이 누른다. 기존 NPC 버튼 설정을 먼저 보존하고 시험 후 복원.
  - C: 가능한 경우 기존 C자형 EXECUTE→RUN 캡처→일반 COMMAND 블록으로 같은 동작을 확인한다. 새 RUN reporter는 아직 없으므로 만들지 않는다. 명령 Preview 문자열과 dispatch/ACK, 실제 결과를 분리한다.
- N1 권한 오류일 때 N2를 한 번 비교하고, N2의 성공을 N1/C 성공으로 기록하지 않는다. 다른 실행자를 대신 선택하는 우회는 하지 않는다.
- 참/거짓 조건 대조는 같은 시험 구역의 확인된 표식 블록을 사용한다. 거짓이면 본문 효과나 조회 표시가 없어야 한다. 실제 좌표와 표식 ID를 기록. 각 계열 대표 동작에 먼저 적용한다.
- 시험마다 실제 입력, 시작 상태, 명령 성공/오류, 실제 변화, 원복 및 스크린샷/로그를 기록한다. 지연이나 무응답은 즉시 실패로 단정하지 말고 실제 변화 확인 후 중복 실행 없이 판정한다.

## 3. A단계 — 실제 효과가 있는 동작부터 (우선 QA)

A00: 기존 INTERACT 대조군. `agent interact forward` N2를 기존 시험 레버에서 한 번 실행. 레버·램프 전후, 소유자를 확인. 이것이 실패해도 나머지 명령 미지원으로 일반화하지 않는다.
A01~A12의 본문은 현재 Compiler의 인수 순서를 그대로 사용한다. 아래 명령은 전체 명령의 RUN 뒤에 붙이는 본문이다.

| ID | 본문 | 실제 확인할 사항 및 원복 |
|---|---|---|
| A01 | `agent move forward` | 앞 한 칸으로 이동, 플레이어/다른 Agent 위치 불변 |
| A02 | `agent turn left`, 별도 `agent turn right` | 위치 유지, 방향 및 이어지는 한 칸 이동 방향 변화. 시작 방향 복구 |
| A03 | `agent tp X Y Z` | X Y Z를 실제 안전 좌표로 치환, 소유 Agent만 이동. 원래 좌표 복구 |
| A04 | `agent attack forward` | 승인된 시험 엔티티에만 피해/제거. 다른 대상 불변. 시험 표적·드롭 정리 |
| A05 | `agent destroy forward` | 앞 시험 블록만 공기, 옆 대조 블록 유지. 드롭·블록 원복 |
| A06 | `agent place 1 forward` | 비어 있는 시험 위치, 슬롯 1 시험 돌만 사용. 실제 설치·슬롯 수량 확인, 크리에이티브/서바이벌 구분 |
| A07 | `agent till forward` | QA-09-009처럼 비어 있는 앞칸 아래 흙을 경작지로 변화. 원복 |
| A08 | `agent collect minecraft:stone` | 돌과 대조 조약돌 드롭 중 돌만 수거. 슬롯 및 남은 드롭 확인 |
| A09 | `agent transfer 1 1 2` | 슬롯 1 돌 3→2, 슬롯 2 빈칸→돌 1. 두 슬롯 복구 |
| A10 | `agent setitem 1 minecraft:stone 3 0` | 빈 시험 슬롯 1에 돌 3개. metadata 0은 독립 확인 가능 범위만 기록; 슬롯 복구 |
| A11 | `agent drop 1 1 forward` | 시험 슬롯 돌 3→2, 앞에 1개 배출 및 실제 수량 |
| A12 | `agent dropall forward` | **전체 Agent 인벤토리**가 시험 물품만임을 확인한 때만 실행. 두 시험 물품 배출/슬롯 비움. 보호할 물품이 하나라도 있으면 BLOCKED |
| A13 | `agent create` | 기존 Agent 없는 승인된 시험 참가자에게 실제 신규 Agent/소유 관계 확인. 원래 Agent 삭제나 프로젝트 초기화 금지. 안전한 생성·정리 조건 미충족 시 BLOCKED |
| A14a/b | `ability @s mute true` / `ability @s mute false` | 승인한 시험 플레이어의 상태를 독립 `/ability @s mute`로 대조. 채팅 제한 조작과 실제 값 변경 구별. 원래 mute 상태 복원 수단을 먼저 확보 |
| A15a/b | `ability @s worldbuilder true` / `ability @s worldbuilder false` | 독립 `/ability @s worldbuilder` 및 시험 DENY 위 배치 차이. 전역 immutableworld와 구별. 원래 권한·시험 블록 원복 |

먼저 A00~A03으로 실행 경로/소유권을 확인한다. 성공한 경로에서 A04~A12를 이어서 검증한다.
A13은 별도 승인된 조건일 때만. A14/A15 각 true/false는 따로 기록한다.
가능하면 같은 NPC에서 두 기존 Agent 소유자가 버튼을 번갈아 누르는 A01 대조: 실제 누른 학생의 Agent만 한 칸 이동하며 다른 Agent는 불변. 1인만 가능하면 멀티플레이 NOT_RUN.
C 경로는 가능한 대표 이동(A01), 설치(A06), 인벤토리(A09), 권한(A14/A15)에서 N2/N1과 비교한다. C 미확인이어도 실제 바닐라 RUN 효과의 근거는 보존하되 C/Bridge PASS로 승격하지 않는다.

## 4. B단계 — 조회/실행자 문맥 (A단계와 별도 후속)

기존 단독 MakeCode 조회 8종, 능력 성공 설정 기록은 보존한다. 실제 값을 반환하지 못하는 경우 새로운 RUN 조회 블록을 표시하지 않는다.
N1/N2에서 실제 채팅 출력, C 경로에서 값/출처 및 요청 진단을 대조한다. 거짓 조건 뒤에도 단독 MakeCode agent API가 호출되어 잘못된 Agent 값이 출력되는지 반드시 점검한다.
단순 바닐라 실행 성공/ACK를 데이터 반환 PASS로 기록하지 않는다.

| ID | RUN 본문 | 독립 대조 |
|---|---|---|
| B01 | `agent getposition` | 소유 Agent의 실제 좌표, 두 소유자 비교 |
| B02 | `agent detect up` | 공기 false / 돌 true |
| B03 | `agent detectredstone up` | 공기 false / 레드스톤 블록 true |
| B04 | `agent inspect up` | 돌/흙의 서로 다른 블록값 |
| B05 | `agent inspectdata up` | 참나무 통나무 pillar_axis x/z/y, 기존 단독 1/2/0 포함 0 출력 |
| B06 | `agent getitemcount 1` | 빈 슬롯 0 / 돌 5개 |
| B07 | `agent getitemspace 1` | 빈 슬롯과 돌 5개의 차이 64/59 (돌 기준) |
| B08 | `agent getitemdetail 1` | 빈 슬롯 및 돌의 실제 ID/출력 |
| B09 | `ability @s mayfly`, 필요 시 mute/worldbuilder | 시작 상태 독립 조회, C 단일 요청 진단, SESSION_KNOWN과 CURRENT 명시 구분 |
| B10 | `ability @s` | 전체 목록과 누락값, 세션에 기록하지 않은 능력 unknown |
| B11 | `immutableworld` | 현재 전역 설정 전후 불변 + 실제 반환. 사용자 승인된 기존 CBX QA에서만 조회. 변경 의심 시 즉시 중단 및 복원 |

B01/B02/B06 대표 C 경로가 값 또는 실행자 범위를 보장하지 않으면 같은 경로의 8종을 반복하지 말고 제약을 기록해 개발 쪽에 전달한다. 행동팩 교체/추가 API는 이번 QA 범위 밖이다.

## 5. C단계 — CODEBUILDER 옵션(시험 참가자 확보 뒤)

기존 공개 RUN NAVIGATE의 기본형은 유지한다. 기본 URL은 사용자 승인한 시험 튜토리얼만 사용. 이전 QA-09-023~026에 사용한 URL·입력 예시는 `tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_05_MAIN.ts`에 있다.
호스트가 아닌 승인된 기존 시험 참가자의 편집기 화면을 비교한다. UsedThis 초기화, 프로젝트 삭제, 새 프로젝트 생성, RESET 실행 금지. 원래 편집 상태를 훼손하거나 튜토리얼을 열면서 새 프로젝트를 만들 수밖에 없다면 BLOCKED.

- C01: `codebuilder navigate @s true URL`, `codebuilder navigate @s false URL`을 시험 참가자 본인 실행자 문맥에서 비교. true 자동 표시, false C 키로 열림, 다른 참가자 화면 불변.
- C02: 잠금 on/off. 기존 `compileCodeBuilderUrl` 구현처럼 #fragment 앞 query 부분에 `lockedEditor=1` 추가/삭제. 홈 이동 가능 여부 대조.
- C03: 기존 tutorial fragment를 `#tutorial:blocks:` / `#tutorial:js:` 로 지정해 시작 편집기 대조. Python(`#tutorial:py:`)은 소스 옵션이 있으나 기존 실게임 증거 없음 → 시험 튜토리얼이 허용할 때 별도 확인.
- C04: #fragment 앞 query의 `lang=ko` / `lang=en`로 실제 메뉴 언어 대조. 기존 query 및 tutorial ID 유지. Preserve는 원래 URL 설정을 변경하지 않는 소스 계약; 추가 확인 시 원래 설정 유지 여부 기록.
- URL은 기존 Compiler의 결과 문자열/승인된 튜토리얼을 사용한다. 임의 커스텀 파라미터나 미확인 명령 문법을 추가하지 않는다. 사용자 승인된 화면 상태로 복원.

## 6. 보고 및 구현 게이트

먼저 A단계 결과를 별도 QA 보관소의 `EDUCATION_EXECUTE_RUN_REMAINING_QA_RESULT_KO.md`에 기록하고 커밋 SHA를 공유한다. B/C는 A와 독립 판정하며 여건이 없으면 NOT_RUN/BLOCKED로 남겨도 된다.
표 열: ID / 버전 / 실행 경로(N0/N1/N2/C) / 실제 입력 / 시작 상태 / 실제 결과 / PASS·MIXED·FAIL·BLOCKED·NOT_RUN / 원복 / 증거.
기존 QA NPC 설정, Agent 위치·방향·시험 슬롯, 시험 블록·드롭·권한, 프로젝트 상태 복원 확인. 사용자 기존 시험 코드 유지. 확장 소스, 행동팩, PXT 버전, 릴리즈를 수정하지 않는다.

구현은 실제 RUN 효과가 입증된 하위 동작만 진행한다. 기존 AST/Validator/Compiler와 일반 COMMAND 입력을 재사용하며 AGENT 이동/행동은 검증된 동작만 공통 선택기로 묶는 방향을 검토한다(기존 INTERACT ID는 보존). 실패·미확인·조회값 미반환은 신규 공개 RUN에 넣지 않는다. 이후 정적 검사 및 신규 원블록 UI 연결/값 왕복/실제 효과 검증은 별도 단계다.
