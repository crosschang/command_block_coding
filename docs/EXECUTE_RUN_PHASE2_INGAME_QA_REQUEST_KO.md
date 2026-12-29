# EXECUTE RUN 2차 인게임 QA 요청서

작성일: 2026-12-29 KST. 상태: 요청 / 인게임 미실행.
기준: PXT 0.0.46, 이번 소스(1차 결과 후 TESTFOR 생략 수정 및 INPUTPERMISSION/WEATHER 조회 RUN 추가). 기존 CBX Bridge 0.0.28 유지. 기존 CBX QA 월드와 UsedThis MakeCode 프로젝트만 사용한다. [AGENTS.md](../AGENTS.md) 준수, 신규 월드/프로젝트/복제본/초기화/팩 설치/사용자 코드 덮어쓰기 금지. 확장 업데이트는 기존 UsedThis에서 실행하고 실제 적용 SHA 확인 불가 시 미확인. 현재 버전이 같은 경우 소스 업데이트 확인 전 테스트하지 않는다. PXT 버전은 사용자가 관리한다.

근거: [통합 원장 9절](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md#9-1차-인게임-결과-및-2차-구현-갱신-2026-12-29). 이전 QA 성공은 해당 환경·옵션에 한정한다. 이전 A 확정 조합을 모두 반복하지 않는다.

## 0. 준비 및 판정

실제 Education 버전/OS, 확장 버전·SHA, 설치 팩 버전·종류·해시, 참여 인원, 차원/시험 좌표, 시험 코드 보존 여부를 가능한 한 기록한다. N0=게임 기본, N1=바닐라 EXECUTE RUN, C=기존 C자형 RUN 일반 COMMAND, O=신규 원블록 RUN. UI/명령 문자열/요청 ACK/실제 효과를 분리한다. PASS, FAIL, MIXED, BLOCKED, NOT_RUN으로 사례별 기록. 쓰기 시험은 승인된 시험 공간 및 원복 가능한 고유 이름만 사용하고 미확인 상태에서 재시도하지 않는다. 아래 대괄호는 실제 확인한 값으로 치환하는 자리 표시자.

공통 O: `ExecuteOne.execute(clauses,run)` 및 기존 조항 입력을 사용. N1은 `/execute as @s at @s run ...`; 무조건/참(if entity @s)/거짓(unless entity @s) 비교. @s가 실제 플레이어인지 확인. 기존 임시 테스트 이벤트와 중복 등록하지 않는다. 격리된 읽기 전용 시험부터 실행한다.

## 1. Q2-01 TESTFOR scan 생략 수정

- 기존 `cbxph1test` 이벤트가 남아 있으면 동일 코드를 사용한다. 안전한 전용 영역에 기존 준비 절차와 같은 두 칸씩의 비교 영역을 만든다. 원래 공기인지 확인하고 변경한 칸만 정리한다. 
- `Command.testForBlocksCheck(begin,end,destination)`, 명시 All, 명시 Masked를 일반 COMMAND 및 `MCFunctionExecuteRun.testFor(check)`에 연결한다.
- O `cbxph1test 10 0` (생략)와 1/9 (all/masked), 조건 인수 0/1/2(무조건/참/거짓)를 구분한다. 사용 중인 이전 시험 코드에서 번호가 동일한지 확인한다. N0/N1에서도 실제 영역 일치/불일치를 대조한다.
- JS→Blocks→JS에서 생략과 All/Masked가 보존되는지, 기본 표시 및 선택 인수 확장/축소, 생략 시 canonical 문자열에 scan 접미사가 없는지 확인한다. 알려진 `EXECUTE_VALIDATION`, `RUN blocked`, `TESTFORBLOCKS_SCAN_INVALID` 재발 여부를 기록. 생략 실패 시 실제 인수/진단을 확보 가능한 범위에서 기록하며 Raw 우회 금지.
- 거짓 조건·실제 불일치가 기존 안내로 동일하게 보이는 문제는 별도 MIXED. 그 표시만으로 실행 여부를 판정하지 않는다. 
- 기존 한국어 UI는 PASS. 미실시된 EN/JA 및 도움말 확인 가능 시 수행. 새 LIST/SCHEDULE 값과 기존 ID 보존을 확인하되 다른 SCHEDULE 단위·모드는 실행 없이 UI·JS 왕복부터 확인한다.

## 2. Q2-02 INPUTPERMISSION query RUN

신규 `MCFunctionExecuteRun.inputPermissionQuery(target,permission,state?)`: COMMAND → EXECUTE → RUN · 플레이어·이동. 기본 self selector, 기존 InputPermissionChoice, InputStateChoice, 선택 필터 생략 유지. 기존 set 블록과 분리됨을 확인한다.

| 사례 | N0/N1/O의 동일 입력 | 기대 |
|---|---|---|
| Q2-02a | `inputpermission query @s movement` | 현재 권한과 일치하는 값 |
| Q2-02b | 뒤에 `enabled` | 활성 상태 기준 반환 일치 여부 |
| Q2-02c | 뒤에 `disabled` | 비활성 필터 일치/불일치, N1의 0명 결과와 상위 실행 실패 구분 |
| Q2-02d | O 무조건/참/거짓 각각 | 조건 미충족·대상 없음 구분 가능 범위와 수신 표시 |
| Q2-02e | 값 생성만 하고 실행 호출하지 않음 및 JS↔Blocks | 권한 변경 없음, 입력·필터 보존, 실행은 연결 시만 발생 |

현재 사용자의 이동 권한은 변경하지 않는다. 승인·원복 가능한 별도 시험 참가자 상태가 없으면 비활성 상태와 다인 결과 NOT_RUN. 다른 권한 유형은 기존 입력 재사용이며 미검증. 한영일 라벨/도움말 확인.

## 3. Q2-03 WEATHER query RUN

신규 `MCFunctionExecuteRun.weatherQuery()`: COMMAND → EXECUTE → RUN · 월드·환경. 단독 `Command.weatherQuery()`, N0 `/weather query`, N1 및 O를 동일 날씨에서 대조한다. O 무조건/참/거짓. 값을 만들기만 해 실행되지 않는지 확인. JS↔Blocks 및 KO/EN/JA 확인.

- 반환 결과 출처 CURRENT(실제값), OBSERVED(관측), SAVED(저장), UNAVAILABLE(조회 불가)와 기본 명령 실제 날씨를 구분한다.
- 안정판/베타를 임의 변경하지 않는다. 현재 반환값이 없고 기존 게임 채팅 확인 안내가 표시되면 ‘안내 경로 PASS / 실제값 미확인’으로 분리한다. 과거 베타 CURRENT를 이번 성공으로 기록하지 않는다.
- 거짓 조건에서 신규 날씨 조회 안내/표시가 발생하지 않는지 확인. ACCEPT/DONE과 실제 값 반환 구분. 날씨 변경은 이번 읽기 전용 시험에서 시행하지 않는다.

## 4. B-RS04 재시험 — 영역 이름+함수 예약 취소(새 RUN 미구현)

기존 `qa7/mark_a`/mark_b 시험 목표가 없어 BLOCKED였다. 현재 0.0.28 배포 후보에서 기존 읽기 전용 `cbxp4o2f/check`, `cbxp4sb/report`를 확인했다. **현재 게임에 실제 설치된 것인지는 먼저 확인**하고 각각 단독 호출의 구별되는 로그를 기록한다. 두 함수는 기존 상태를 수정하지 않는 대체 확인용이다. 시험 목적의 새로운 목표/함수를 설치하거나 seed/install/uninstall 함수를 실행하지 않는다. 기존 예약과 혼동하지 않도록 시작 상태를 점검한다. 구별 가능한 함수 발화 증거 또는 안전한 실제 미로드 시험 영역 두 곳을 확보할 수 없다면 BLOCKED.

아래 A/B는 고유 시험 영역 이름이며 실제 미로드 상태여야 한다. 각 경로 N0/N1/C마다 동일 초기 조건을 독립적으로 재현하고 매번 사용한 시험 예약만 정리한다.

| 준비된 대기 예약 | 특정 취소 후 기대 |
|---|---|
| A + cbxp4o2f/check | A 로드 후 0회 |
| A + cbxp4sb/report | A 로드 후 1회(보고 메시지) |
| B + cbxp4o2f/check | B 로드 후 1회(함수 발화/목표 목록) |

- 준비 명령 `/schedule on_area_loaded add tickingarea [영역명] [함수ID]`. 실제 대기 상태를 확인한다. 이미 로드된 영역에서 즉시 발화한 경우에는 취소 성립을 검증할 수 없다.
- N0 `/schedule on_area_loaded clear tickingarea [A] cbxp4o2f/check`, N1 동일 명령을 EXECUTE RUN으로, C 기존 `Command.scheduleAreaClearNamed(name,functionId)`를 RUN C에 연결한다.
- A만 로드 → 취소 함수 0회/대조 보고 1회, B 로드 → 체크 함수 1회 여부를 각각 기록한다. 단순 수락/0개 표시만으로 성공 처리 금지.
- 영역 또는 함수의 생략 취소, 포괄 취소 및 운영 예약 삭제 금지. 실제 시험 조건을 충족하지 못하면 보류하고 현재 상태·제약을 기록한다. 이전 QA의 mark_a/mark_b용 채팅 이벤트는 그대로 실행하지 않는다.

## 5. L-TICKINGAREA SESSION_KNOWN 구현 전 최소 증거

새 TICKINGAREA RUN과 상태 기록 기능은 이번 미구현. 기존 B/L/H 분류를 보존한다. 기존 C자형 RUN 및 일반 COMMAND로만 안전한 시험 범위 확인한다.

- 먼저 현재/전체 차원 목록의 N0/N1/C 및 참/거짓 조건, 조회 안내와 ACK 10/2가 가능한지 진단을 확인한다. 실제 목록과 안내는 별도 판정. 값 반환은 미확인.
- 명시 차원 1곳, 단일 실행 주체, 사용하지 않는 고유 이름, 안전한 시험 좌표/슬롯 확보 조건에서만 named ADD/REMOVE 및 PRELOAD true/false 대표 동작의 N1/C 실제 상태·ACK를 대조한다. 차원 미확인, 자동 이름, 좌표 제거, 다중 실행자는 미검증. 다른 차원 존재 시 교차 대조는 안전하게 가능할 때만 한다.
- 각 실제 변경 전 목록과 차원 확인, 해당 시험 영역만 제거하여 원복. remove_all 실행 금지, 기존 영역 변경 금지. 실패/timeout/ACK 미확인은 별도 기록. 세션 기록 기능이 이미 작동한다고 주장하지 않는다.
- 안전한 조건 확보 불가 시 BLOCKED, 기존 fallback 유지. 이 결과로 차원+이름의 성공 이력만 추적할 수 있을지 다음 개발 단계에서 결정한다.

## 6. 결과 보고

권장 문서명 `EXECUTE_RUN_PHASE2_INGAME_QA_RESULT_KO.md`. 각 사례/변형별 N0/N1/C/O/UI 판정, 명령 문자열, 실제 출력/값/효과, ACK와 요청 ID(가능한 경우), 지연/재시도 여부, 원복, 적용 버전 및 미확인 사항을 기록한다. 기존 사용자 이벤트를 보존한다. 비공개 계정명·팩 원본·스크립트·월드 전체는 공개 저장소에 올리지 않는다.

이번에는 인게임을 실행하지 않았다. 기존 C자형/원블록·Dialogue 회귀와 PXT/Core PowerShell 검증은 서로 별도이며, 정적 성공을 인게임 PASS로 대체하지 않는다. LANG/DIALOGUE, 기타 H 및 GameTest는 별도 작업으로 유지한다.
