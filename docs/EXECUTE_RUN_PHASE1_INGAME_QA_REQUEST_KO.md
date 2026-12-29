# EXECUTE RUN 1차 구현 — 인게임 QA 요청서

- 작성일: 2026-12-29 KST
- 상태: **QA 요청 / 실게임 미실행**
- 확장자: `crosschang/command_block_coding`, 구현 기준 커밋 `c07b3ee28ffd314ffd1dafe9a944d252d36403de`, `pxt.json` 0.0.45. 이 요청서의 후속 문서 커밋은 구현 변경이 아니다. 실제 로드 SHA 확인 불가 시 미확인으로 기록한다.
- 행동팩: 현재 설치된 CBX Bridge 0.0.28 유지. 실제 버전/안정·베타 여부/해시를 확인할 수 있는 범위에서 기록한다.
- 월드/프로젝트: 기존 **CBX QA / UsedThis**만 이용한다. 저장소 [AGENTS.md](../AGENTS.md)가 이전 QA 문서의 복제본 지시보다 우선한다. 새 월드·프로젝트·복제본·초기화·재가져오기 금지.

## 1. 목표와 범위

[통합 QA 원장](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md) 7~8절에 따라 A 후보 3종의 새 원블록 RUN 연결 및 실제 명령 효과를 검증하고, A 결과를 기록한 다음 B 후보 2종의 보완 시험만 수행한다.

- A 확정 구현: LIST, TESTFOR 통합, SCHEDULE delay add.
- B 구현 전 보완: INPUTPERMISSION query movement, SCHEDULE area clear named(이름+함수).
- WEATHER, TICKINGAREA SESSION_KNOWN, 나머지 H/교육용/GameTest, LANG/DIALOGUE 및 initiator 별도 보류. 과거 베타 성공은 최신 안정판 실게임 PASS로 승격하지 않는다.
- 소스·PXT 버전·행동팩·리소스팩·릴리즈를 일절 수정하지 않는다. 업데이트가 필요한 경우 기존 UsedThis에서만 현재 확장을 업데이트한다. 같은 버전이라 소스 적용을 확인할 수 없으면 BLOCKED로 보고하고 버전을 임의로 올리지 않는다.
- 사용자의 기존 코드·이벤트 보존. 기존 수업 함수, 영역, 플레이어 권한 및 인벤토리의 무단 변경 금지. 시험 공간만 사용하며 원복이 불가능하면 해당 시험을 중단한다. 다른 앱·파일은 QA에 필요하다는 이유로 열지 않는다.

## 2. 준비·기록 방식

1. 실제 Education 버전, OS, 적용 확장 버전·SHA(가능한 경우), 행동팩 버전/종류/해시, 참여 인원, 차원 및 시험 좌표를 기록한다.
2. 기존 채팅 이벤트와 겹치지 않는 고유 시험용 이벤트를 추가해 기존 블록을 보존한다. JavaScript → Blocks → JavaScript로 변환한다. 미연결 블록의 자동 제거 여부도 관찰한다. 시험 코드를 남길 경우 시험용임을 명확히 하며 원래 코드는 그대로 둔다.
3. 경로별 판정: N0=바닐라 단독, N1=바닐라 EXECUTE RUN, C=기존 C자형+일반 COMMAND, O=신규 원블록 RUN, UI=도구상자/왕복/현지화. N0/N1/C의 기존 실증은 [통합 원장](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md)에 있으므로 동일한 조합은 필요한 대표 대조만 반복한다.
4. 명령 문자열/진단/전송 응답/실제 게임 효과를 구분한다. DONE·컴파일 성공만으로 PASS 처리 금지. 참/거짓 조건을 반드시 분리한다. `execute as @s at @s if entity @s run …`와 `execute as @s at @s unless entity @s run …`를 비교하되, 테스트 실행 주체에서 @s가 동일 플레이어인지 확인한다. 응답이 늦으면 충분히 기다리고 실제 효과를 점검한 후 기록하며, 예약/설정은 맹목적으로 재시도하지 않는다.
5. PASS / FAIL / MIXED / BLOCKED / NOT_RUN 중 하나로 개별 기록한다. 테스트 안 한 옵션은 성공으로 합산하지 않는다.

아래 명령의 [좌표], [함수ID], [영역명]은 대체할 자리 표시자이며 문자 그대로 입력하지 않는다. 게임 채팅에서는 슬래시를 붙인다.

## 3. A-U01 — 신규 원블록 UI·왕복

확장 기준 코드: [RUN 값](../src/blocks/c3_execute_run_blocks.ts), [EXECUTE 원블록](../src/blocks/execute_shape_namespaces.ts).

| 사례 | 확인할 블록 | 소스 API |
|---|---|---|
| A-U01a | COMMAND → EXECUTE → RUN · 스코어보드·태그·조회 → LIST | `MCFunctionExecuteRun.listPlayers()` |
| A-U01b | 같은 그룹 → TESTFOR 통합 | `MCFunctionExecuteRun.testFor(check)` |
| A-U01c | COMMAND → EXECUTE → RUN · 함수·자동화 → SCHEDULE 지연 예약 | `MCFunctionExecuteRun.scheduleDelayAdd(functionId, time, unit, mode?)` |

- 각 블록이 기존 ExecuteOne 원블록 RUN 입력에 연결되고 기존 C자형 및 일반 COMMAND가 유지되는지 확인한다. 연결용 값만 생성하면 명령이 실행되지 않는다. 실제 호출은 `ExecuteOne.execute(clauses, run)`이다.
- TESTFOR는 기존 `Command.testForEntityCheck`, `Command.testForBlockCheck`, `Command.testForBlocksCheck` 입력을 공유한다. 기본 엔티티 check shadow가 보이는지, 블록 상태·영역 scan 생략/명시를 확인한다.
- SCHEDULE은 `lesson/init`, 시간 20 기본값 및 기존 시간 단위(BareTicks/Ticks/Seconds/Days), 선택 모드 생략/replace/append가 유지되는지 확인한다. 기본 함수 ID를 실게임에서 그대로 실행하지 않는다.
- EN/KO/JA 각각 블록명, 모든 입력·확장 인수, 도움말을 확인한다. 실제 적용 가능한 언어만 시험하고 불가능한 경우 NOT_RUN/BLOCKED로 표기한다. API 이름 및 명령 토큰은 번역하지 않는다.
- JS→Blocks→JS 후 함수, 인수, 선택 인수 생략, 연결 순서가 동일 의미인지 비교한다. 화면이 멈추거나 스크롤·툴팁 사용이 불가능하면 시간/상황을 기록한다. 예상 공개 RUN 87개(이전 84+3), 전체 COMMAND 417개(이전 414+3)는 소스·정적 기대값이며 UI에서 독립 확인한 수와 구분한다.

## 4. A-R01 — LIST 조회

| 사례 | 비교 경로 / 명령 | 합격 기준 |
|---|---|---|
| A-R01a | N0 `list`, N1 `execute as @s at @s run list`, O LIST | 접속자 수 및 명단이 실제 참여자와 동일 |
| A-R01b | O 참 조건으로 LIST | 실제 명단 표시 |
| A-R01c | O 거짓 조건으로 LIST | 목록 출력·실행 없음. 무결과와 진단 표시 구분 |
| A-R01d | 가능할 경우 두 플레이어 | 수·명단 정확성 및 결과 수신자 구분. 한 명만 있으면 NOT_RUN |

## 5. A-R02 — TESTFOR 통합 조회

시험 구역의 실제 상태를 직접 확인한 다음 명령 간 의미·결과를 대조한다. 고유 시험 엔티티만 사용하거나 자기 자신을 대상으로 삼는다.

| 사례 | N0 명령(동일 입력을 N1/O로 대조) | 합격 기준 |
|---|---|---|
| A-R02a (우선) | `testforblocks [시작] [끝] [비교시작] all` | 동일한 작은 영역이 일치함 확인 |
| A-R02b | 위 all 비교에서 시험 영역 한 블록만 다르게 설정 | 실제 비교 실패. 조건 거짓과 혼동 금지 |
| A-R02c | `testfor @s` / 없는 고유 태그의 시험 대상 | 존재 성공·부재 실패 |
| A-R02d | `testforblock [좌표] minecraft:stone` | 시험 위치 stone 일치·다른 ID 불일치 |
| A-R02e | `testforblock [좌표] [블록ID] [상태]` | 기존 검증된 실제 상태와 명시값 일치/불일치, 상태 생략 별도 |
| A-R02f | `testforblocks [시작] [끝] [비교시작] masked` 및 scan 생략 | 원본 공기/비교 대상 차이에서 masked와 all의 실제 차이, 생략 결과 따로 구분 |
| A-R02g | 동일한 일치 검사 O 참 및 거짓 조건 | 참일 때 검사 결과, 거짓일 때 미실행 구분 |

실제 영역 설정·엔티티 관찰이 불가능한 변형은 BLOCKED. 기존 월드의 블록 변경 금지, 시험 구역의 임시 블록만 원복한다. A-R02a~g 각각 기록한다.

## 6. A-R03 — SCHEDULE delay add

이미 설치된 동작이 확인된 무해한 시험 함수만 사용한다. 예: 고유 시험 메시지 1회 출력 등, 교육·운영 상태를 수정하지 않는 기존 함수. 설치 함수가 없거나 ID/효과를 안전하게 확인할 수 없으면 BLOCKED. 행동팩이나 새 함수를 설치·빌드하지 않는다.

| 사례 | 입력 | 합격 기준 |
|---|---|---|
| A-R03a (우선) | N0 `schedule delay add [함수ID] 2S`, N1 및 O의 Seconds/2/모드 생략 | 함수의 실제 발화 1회, 경과시간 관찰 |
| A-R03b | O 참 조건 예약 | 1회 발화 확인 |
| A-R03c | O 거짓 조건 예약 | 같은 대기시간과 여유시간 후에도 0회 |
| A-R03d | bare ticks / Ticks / Days 및 replace/append | UI·JS 왕복/생성 문자열 보존 우선. 실제 효과 확인 가능하면 별도 기록. 1D는 기다리지 않고 발화 PASS 금지 |

발화 대조마다 기존 예약 여부 확인 및 격리. 이전 시험의 잔여 예약으로 오판하지 않도록 충분히 대기하며 무조건 중복 예약 금지. 필요한 취소는 확인된 시험 전용 함수에 한정한다. 취소·원복 불가 시 중단.

## 7. B 후보 — 구현 전 보완 게이트

A 결과 기록 이후 수행한다. B 후보의 신규 원블록은 이번 구현에 없다. 기존 일반 COMMAND와 C자형을 사용한다. RAW로 신규 RUN을 가장하지 않는다.

### B-RQ02 — INPUTPERMISSION query movement

- N0 및 N1: `inputpermission query @s movement`, `inputpermission query @s movement enabled`, `inputpermission query @s movement disabled`.
- N1의 참/거짓 조건 및 기존 C자형 RUN에 `Command.inputPermissionQuery` 일반 블록 연결. 권한 movement 및 상태 필터 생략/활성/비활성을 비교한다.
- 현재 실제 이동 권한과 필터별 반환값을 비교한다. 반대 상태도 실증할 수 있으면 시험 참가자 개인에 한해 승인·원복 가능 여부 확인 후 별도 수행한다. 승인 없으면 변경하지 않고 현재 상태만 확인.
- 기존 단독 및 C의 movement PASS를 다른 권한 유형·필터·멀티플레이 전체로 확대하지 않는다.

### B-RS04 — SCHEDULE area clear named: 이름+함수 지정

- 현재 설치된 무해한 시험 함수, 원복 가능한 고유 시험 영역, 실제 대기 상태와 구분 가능한 대조군을 확보한다. 모두 확보하지 못하면 BLOCKED.
- `schedule on_area_loaded add tickingarea [영역명] [함수ID]`로 대기 예약을 준비하고, 동일 시작 조건으로 N0 `schedule on_area_loaded clear tickingarea [영역명] [함수ID]`, N1 해당 명령을 EXECUTE RUN으로 실행, C는 기존 `Command.scheduleAreaClearNamed(name, functionId)`를 RUN C 안에 연결해 대조한다.
- 실제 로드/발화 조건 이후 취소된 예약만 0회, 취소하지 않은 대조군은 실제 1회 발화해야 한다. 이미 로드되어 즉시 수행됐거나 취소 전 발화했으면 취소 성공으로 판정하지 않는다.
- 동일 영역의 다른 함수 및 다른 영역의 예약에 의도하지 않은 영향이 없는지 안전한 시험 대조군으로 확인 가능한 범위를 기록한다.
- 함수 ID 생략·전체 취소는 이번 B 후보 확정 범위가 아니다. 기존 운영 예약에 영향이 갈 수 있는 전역/포괄 삭제는 금지한다. 시험 영역·예약·변경 내역 전부 원복한다.

## 8. 보고 및 종료

결과 문서 이름: `EXECUTE_RUN_PHASE1_INGAME_QA_RESULT_KO.md`. 원본 캡처/로그는 기존 QA 보관 방식에 따라 안전하게 보관하고 공개 확장자 저장소에 개인정보·팩 원본을 올리지 않는다.

| 사례 | N0 | N1 | C | O | UI | 실제 결과/명령/로그 | 원복 여부 |
|---|---|---|---|---|---|---|---|
| A-U01a | — | — | — | — | NOT_RUN | — | — |
| A-R01a | NOT_RUN | NOT_RUN | — | NOT_RUN | — | — | — |
| B-RQ02 | NOT_RUN | NOT_RUN | NOT_RUN | — | — | — | — |

위 표는 빈 예시이며 실제 결과가 아니다. 각 사례·옵션별로 행을 추가한다. PASS/FAIL/MIXED/BLOCKED/NOT_RUN 합계, 최신 적용 버전, 실제 효과와 진단의 차이, JS↔Blocks 보존, 언어별 검증 범위, 부작용·원복 여부를 함께 기록한다. PXT 실제 컴파일 및 Core PowerShell 전체 검사는 기존 통합 원장에서 미실행이며 본 인게임 결과로 대신하지 않는다.

**다음 작업:** A와 B의 증거를 개발 측에 전달한 후 B 구현 가능 범위를 판정한다. L/H 및 LANG/DIALOGUE는 별도 승인된 검증 단계에서 진행한다. 이번 요청서는 신규 테스트 결과가 아니며 어떤 사례도 실게임 PASS로 기입하지 않았다.
