# EXECUTE RUN 3차 후속 인게임 QA — SCHEDULE 선택 취소 및 미검증 UI

## 목표·시작 조건

3차 TICKINGAREA C01–C08의 실행된 대표 범위는 PASS다. 현재값 조회가 아니라 성공 ACK 이력 기능이라는 제한도 확인했다. **기존 성공한 영역 생성·변경·삭제 및 차원 분리 시험을 다시 수행하지 않는다.** 이번에는 기존 원블록 SCHEDULE의 실행과 5개 신규 RUN의 미확인 UI만 마무리한다.

- 기존 `CBX QA` 월드 및 기존 `UsedThis` MakeCode 프로젝트만 사용. 새 월드/프로젝트 생성, 복제, 초기화, 재가져오기 금지. 기존 프로그램과 이벤트 보존.
- Extension 기준 **v0.0.48** (`2ea0294e6fe5a619a1535d4025785d6957d2f5f4`가 3차 구현 포함), pxt.json.version 변경 금지. 실제 로드 SHA를 확인할 수 없으면 표시 버전과 구분해 기록한다.
- 기존 행동팩 **0.0.28 유지 방침**, 재빌드·교체·재설치·추가 함수 설치 금지. 실제 설치 버전/해시 및 안정/베타 확인 가능 여부를 별도 보고한다. 게임 환경·플랫폼 및 테스트 플레이어 수 기록.
- 3차 보관 자료 `ad113612ada53824e27720306c2a1401407f81ea`의 `EXECUTE_RUN_PHASE3_INGAME_QA_MAIN.ts`를 재사용한다. UsedThis에 이미 `cbxph3schedule`, `cbxph3area`가 있으면 중복 추가하지 않는다. 기존 JS ↔ Blocks 전환 뒤 실행한 코드를 기준으로 검증한다.
- 부득이하게 시험할 수 없는 항목은 원인과 함께 BLOCKED 또는 NOT_RUN. 미확인 결과를 PASS로 기록하지 않는다.

## 1. A01–A05: 블록·입력 및 검증 차단

### UI (실행 없이 가능)

| ID | 시험 | 기대 |
|---|---|---|
| A01 | COMMAND > EXECUTE > RUN · 함수·자동화 | SCHEDULE 선택 취소 1개가 표시된다. 영역 이름·함수 ID 입력이 모두 연결 가능하며 함수명은 선택 인수로 숨겨지지 않는다. |
| A02 | RUN · 건축·탐험 | TICKINGAREA addRegion, remove, preload, list 4종의 실제 분류 및 기존 영역/이름/좌표 참조 블록 끼우기 확인. |
| A03 | 신규 5종 각각 연결 → JS → Blocks → JS | 함수명/이름/조립 값/좌표 보존. add의 이름/설정 생략, preload 조회(생략)와 true/false, list 생략/false/true, 이름/좌표 참조를 화면과 개별 JS 인수로 확인. 기존 C자형·일반 COMMAND와 기본 shadow/선택 인수 구조 충돌 없음. 원형/상대/자동 이름 등의 변형은 UI/문자열만 확인하며 실제 실행 성공으로 기록하지 않는다. |
| A04 | 한국어·영어·일본어 | 신규 5종의 실제 블록 라벨 및 도움말 각각 확인. 언어별 계열명/코드명을 기존 Registry 정책과 혼동하지 않는다. 에디터 언어와 Preview 안내/게임 언어는 별도 판정. |
| A05a | RUN 값 생성, EXECUTE에 연결하지 않음 | 기존 채팅 `cbxph3area 11 0`에서 추가 및 취소 RUN 값만 만든다. BEGIN/RETURN은 정상, 새로운 요청 ID·CHUNK_ACCEPT·영역/예약 변경 없음. 실제 명령 실행 금지. |

이미 3차에서 대표 왕복이 성공했으므로 다시 시험 전체를 구성하지 말고 해당 이벤트의 실제 표시와 인수 차이만 확인한다. 숨겨진 진단 API가 회색 JS 블록으로 보이는 것은 기록하되 신규 블록 자체가 회색으로 변하는 것과 분리한다. A04는 사용 가능한 에디터 언어 환경에서만 시험하고 설정·프로젝트를 임의 초기화하지 않는다.

Preview 안내 다국어는 에디터 현지화와 별도로 기존 `MCFunctionNotice.setLanguage(MCFunctionNotice.Language.Korean/English/Japanese)` API를 활용할 수 있다. 기존 Preview 언어를 알 수 있는 경우만 일시 변경 후 복원한다. 각 언어에서 읽기 전용 `cbxph3area 1 0`의 SESSION_KNOWN 표기만 관찰하고 C01 기능 재시험이나 새 영역 생성은 필요 없다. 안정된 입력 언어와 LANG/DIALOGUE의 기존 별도 문제를 혼합하지 않는다.

### A05b: 필수 함수명 누락 차단

기존 `cbxph3schedule 3`은 `MCFunctionExecuteRun.scheduleAreaClearNamed("cbxph3_sched_a", "")`를 호출한다.

- 실제 빈 함수명에 대해 Validator ERROR, 새로운 브릿지 요청 미발생 및 이름만 있는 취소 명령으로 변형되지 않음 확인. 기존 JS에 있는 진단은 그대로 재사용.
- 이후 §2의 안전한 시험 대기 예약을 별도로 준비할 수 있으면 A05b 실행 전후 모든 3개 예약이 그대로 발화하는지 1/1/1 대조. 불가능하더라도 예약을 만들지 않는 빈 입력 오류/미전송 시험부터 실시. 실제 예약 보존 대조 불가 시 해당 부분은 NOT_RUN.
- `NO NEW ORDERED REQUEST ID OBSERVED` 문구만으로 단정하지 말고 Validator/전송 로그 및 실제 시험 효과를 가능한 범위에서 대조. 검증 차단 이후 이전 ID/ACK를 신규 성공으로 오인하지 않음.

## 2. B02–B04: 동일 이름+함수 선택 취소 실제 효과

### 2.1 독립 시험마다 공통 준비

기존 2차 성공한 대조 방법을 재사용한다. 호스트는 오버월드에 있고 대상 청크가 미로드여야 한다. 사전 불러오기는 끈다.

1. 기존 게임 상태와 `/tickingarea list all-dimensions`를 읽기 전용 확인한다. 시험 대상 이름 A/B와 영역이 기존 월드·예약에 충돌하지 않는지 확인하고, 이전 QA의 빈/안전하다고 확인된 좌표가 그대로인지 다시 확인한다. 확인할 수 없는 경우 BLOCKED 처리한다.
2. 2차 QA에서 단독 호출 확인한 읽기 전용 함수 `cbxp4o2f/check`, `cbxp4sb/report`가 현재 실제 팩에도 존재하며 함수 출력/완료 로그를 구별할 수 있는지 확인한다. 부족하면 별도 팩을 만들지 않고 BLOCKED. `report`의 식별 출력과 A/B를 순서대로 로드했을 때 `check`의 함수 완료 거동을 분리 기록한다.
3. **영역을 먼저 로드하지 않고**, 다음 세 대기 예약을 기본 게임 명령으로 등록한다. 각 큐 등록 응답 및 로드 전에 함수가 실행되지 않았음을 확인한다. 이전 시험이 남았는지 불명확하거나 즉시 함수가 발화하면 이번 케이스를 중단하고 원인을 기록한다. 아래 이름은 기존 3차 시험 코드와 일치한다.

```mcfunction
/schedule on_area_loaded add tickingarea cbxph3_sched_a cbxp4o2f/check
/schedule on_area_loaded add tickingarea cbxph3_sched_a cbxp4sb/report
/schedule on_area_loaded add tickingarea cbxph3_sched_b cbxp4o2f/check
```

각 시험 케이스마다 새로운 독립 예약으로 다시 시작해야 한다. 이미 로드된 영역에서 동일 시험을 반복하거나 다른 케이스의 발화 횟수를 재사용하지 않는다.

### 2.2 실행 케이스 (한 번에 하나)

| ID | 경로·입력 | 기대 A/check · A/report · B/check |
|---|---|---|
| B02 | 신규 원블록 참 조건 `cbxph3schedule 1` | 0 · 1 · 1 |
| B03 | 신규 원블록 거짓 조건 `cbxph3schedule 2` | 1 · 1 · 1 |
| B04-O0 | 신규 원블록 무조건 `cbxph3schedule 0` | 0 · 1 · 1 |
| A05b (예약 보존 대조) | 신규 원블록 빈 함수명 `cbxph3schedule 3` | 1 · 1 · 1 |
| B04-N0 | 기본 게임 단독 명령 `/schedule on_area_loaded clear tickingarea cbxph3_sched_a cbxp4o2f/check` | 0 · 1 · 1 |
| B04-N1 | 기본 게임 EXECUTE `/execute as @s at @s if entity @s run schedule on_area_loaded clear tickingarea cbxph3_sched_a cbxp4o2f/check` | 0 · 1 · 1 |

B02/B03와 A05b 오류·미전송을 우선한다. 이후 독립 준비가 가능할 때 B04-O0/N0/N1 및 A05b 예약 보존 대조를 진행한다. 2차 C형 사례(B01)는 재시험하지 않는다. N0/N1은 게임 채팅의 직접 실행이며 원블록 검증으로 합치지 않는다.

**ACK와 실제 예약 효과를 따로 기록한다.** 원블록의 참/무조건 변경은 ACK 2 기대, 거짓 조건의 변경은 최근 C08과 같은 ZERO_RESULT(9) 가능성이 있으나 실제 이 명령 응답을 관찰해 기록한다. 빈 함수는 Validator 차단 및 미전송. 모두 실제 응답과 요청 ID를 보존한다. timeout/무응답이면 변경 명령을 재전송하지 않고 실제 결과와 안전한 원복 가능 여부를 확인한다.

### 2.3 예약 발화 독립 대조

취소 요청 반환과 로그 확인이 끝난 이후, 확인된 미로드 청크에서 A와 B를 **순서대로 하나씩** 로드한다. 다음은 이전 2차의 QA 전용 X/Z를 재사용하는 예시이며, 시험 시작 시 좌표·안전·미로드 여부를 재확인한 경우에만 사용한다.

```mcfunction
/tickingarea add 3072 80 3072 3087 80 3087 cbxph3_sched_a false
```

A의 실제 로드 및 함수 실행/완료 로그를 확보하고 A/check와 A/report를 판정한 뒤 B를 로드한다.

```mcfunction
/tickingarea add 3200 80 3200 3215 80 3215 cbxph3_sched_b false
```

B의 로그를 별도 확보한다. 로드되지 않았거나 어느 함수의 로그인지 구별할 수 없는 경우 단순 무출력을 취소 PASS로 판정하지 않는다. A/report와 B/check는 취소하지 않은 대조군이다.

### 2.4 케이스 종료 및 원복

- 각 케이스가 끝나면 QA 전용 이름과 함수에 대한 세 예약만 필요 시 정확히 지정해 취소하고 제거된 예약 횟수를 기록한다. 예약을 모두 취소하는 명령은 사용하지 않는다. 다른 사용자 이름과 함수에 대한 취소 금지.
- 생성한 A/B 영역만 이름으로 개별 제거하고 바닐라 전체 차원 목록으로 이전 상태·사용량을 확인한다. `tickingarea remove_all` 금지. 해당 케이스가 시작된 상태로 원복되기 전까지 다음 케이스를 진행하지 않는다.
- 환경/권한/영역 조건이 달라지면 임의 좌표나 새 팩으로 우회하지 말고 BLOCKED를 보고한다.

## 3. QA 결과 보고서 형식

| ID | 버전/실행 경로 | 실제 명령 및 값(또는 UI 증거) | 요청 ID·ACK | 실제 효과/원복 | 판정/남은 제한 |
|---|---|---|---|---|---|
| A01–A05 | | | | | |
| B02, B03 | | | | | |
| B04-O0/N0/N1 | | | | | |

A04는 KO/EN/JA × 5개 블록의 라벨/도움말, Preview 안내의 스크린샷 또는 전사 기록을 개별 보존. A05b 및 B02–B04에서는 A/check, A/report, B/check 실제 횟수를 행마다 명시. 보고서와 시험 코드는 기존 비공개 QA 보관소에 업로드한다. 기존 이벤트 보존·진단 및 언어 설정 복원·시험 영역/예약 원복을 기록한다.

이번 요청 후 소스 구현은 신규 증거를 받은 뒤 판단한다. 통과한 TICKINGAREA 대표 범위와 미검증 변형은 통합 원장 §11을 따른다. 별도 LANG/DIALOGUE 연결 QA 및 Core PowerShell/PXT 통합 검사는 후속 작업이며 이 과정에서 변경하지 않는다.
