# EXECUTE RUN 3차 인게임 QA — 예약 선택 취소 및 TICKINGAREA

## 준비 및 판정

- 기존 **CBX QA 월드**, 기존 **UsedThis** MakeCode 프로젝트만 사용한다. 새 월드·프로젝트·복제·초기화 금지.
- 기존 CBX Bridge 행동팩 **0.0.28 유지**. 재빌드·교체·재설치 금지. 설치 상태와 게임 버전, 안정/베타, 플랫폼, 실제 반영된 확장 SHA/표시 버전을 기록한다. 이번 구현의 pxt.json.version은 0.0.47 유지. 확장이 갱신되지 않으면 사용자에게 요청하며 임의 릴리즈/버전 변경 금지.
- 기존 프로그램과 월드의 영역·예약을 읽기 전용 확인. 임시 이름은 충돌 없는 QA 전용으로 정하고 빈 공간/미로드 영역 및 10개 영역 한도를 확인한다. 기존 월드 상태를 덮어쓰지 않는다. 시험은 명령 입력 → 반환(ACK) → 실제 효과 확인 순서. 임시 코드가 필요하면 기존 UsedThis에 추가한다.
- 요청별 명령 문자열, 전송 ID, ACK/조건, 실제 바닐라 출력 또는 상태, 판정을 개별 기록. ACK 2=DONE, 3=ERROR, 4=TIMEOUT, 7=REJECTED, 9=ZERO_RESULT, 10=READBACK_UNAVAILABLE. 반환만으로 성공 판정 금지. 가급적 원문/스크린샷 보존. 실패·MIXED·BLOCKED·미검증도 남긴다.

### JavaScript 시험 보조 (기존 코드와 충돌하지 않을 때만)

기존 채팅 테스트 이벤트 안에서 각 동작을 **하나씩** 실행하고 반환을 기다린다. 진단을 일시 켜서 ACK의 ID를 확보한다. 아래는 소스에서 확인한 API 예이며 GUI 신규 블록도 별도 연결해야 한다. 해당 구문에 문제가 있으면 보고하고 임의로 RAW 명령으로 대체하여 신규 블록을 PASS 처리하지 않는다.

```typescript
RuntimeBridge.select(RuntimeBridge.Transport.NativePlayerAck)
MCFunctionOrderedPreview.setDiagnosticsEnabled(true)
MCFunctionPreview.previewSay("ACK=" + MCFunctionOrderedPreview.lastAckStatus()
    + " ID=" + RuntimeBridge.lastOrderedRequestId())
```

ACK 출력은 시험할 ExecuteOne.execute 호출 **후**에 실행한다. 개별 실제 성공 명령을 기록한다. 진단은 시험 종료 후 이전 상태로 복원.

## A. 블록 UI / 현지화 / 왕복

| ID | 시험 | 기대 |
|---|---|---|
| A01 | COMMAND > EXECUTE > RUN · 함수·자동화 | 신규 SCHEDULE 선택 취소 1개. 영역명 및 함수명 입력 필수. |
| A02 | RUN · 건축·탐험 | TICKINGAREA add(region), remove, preload, list 4개. 이름/좌표 참조 입력 및 기존 영역 조립값·shadow, 선택 인수 접힘/펼침 동작. |
| A03 | JS→Blocks→JS | 5개 신규 원블록이 연결되고 이름/값 보존. preload 생략/true/false, list 생략/false/true, add 이름 생략 구분. 실제 실행은 안전한 대표 케이스에 한정. |
| A04 | 한/영/일 | 5종 블록 라벨과 도움말, SESSION_KNOWN 안내 언어를 확인. 기존 일반 COMMAND와 기존 RUN/C자형을 그대로 유지. |
| A05 | RUN 값을 연결하지 않고 생성; SCHEDULE 필수 함수 입력을 빈값으로 실행 | 값 생성만으로 실행 안 됨. 빈 함수는 Validator ERROR 및 미전송, 이름만 취소로 변형되면 FAIL. 실제 예약이 있다면 그대로인지 대조. |

## B. SCHEDULE 선택 취소

기존 2차 시험의 읽기 전용 `cbxp4o2f/check`, `cbxp4sb/report` 함수가 설치되어 있고 실제 단독 호출이 구별되는지 먼저 확인. 없으면 BLOCKED로 유지하고 새 팩을 만들지 않는다. 2차와 동일한 대기 가능한 QA 전용 영역 A/B 및 3개 예약(A/check, A/report, B/check)을 서로 독립적으로 대기시킨다. 영역과 예약 등록은 기존 안전 절차 재사용. 사용자 기존 이름/함수에 손대지 않는다.

- B01: 기존 C형 또는 일반 명령을 독립 대조로 사용하되 기존 QA에서 이미 확인한 범위를 기록.
- B02: 새 원블록 연결 `MCFunctionExecuteRun.scheduleAreaClearNamed(qaAreaA, "cbxp4o2f/check")`를 `ExecuteOne.execute`의 실제 참 조건으로 실행. 명령은 `execute ... run schedule on_area_loaded clear tickingarea <A> cbxp4o2f/check`. 이후 예상 발화 A/check=0, A/report=1, B/check=1. ACK ID 및 실제 발화 횟수 모두 확인.
- B03: 독립 준비 후 거짓 조건에서 같은 취소 실행. 대조 발화 A/check=1, A/report=1, B/check=1. 조건이 거짓인지 실제 확인. 결과를 B02와 혼합하지 않는다.
- B04: 준비 가능할 때 무조건 EXECUTE(N0)와 참(N1) 각각 독립 재시험. 대기/로드 대조가 탈락하거나 fixture가 없으면 BLOCKED. 전체 함수/전체 예약 취소 금지. 2차 결과와 신규 원블록을 따로 판정.
- 시험 종료 후 QA 전용 예약 및 영역만 개별 원복. 기존 예약 건수/영역 복구 확인.

## C. TICKINGAREA 명시 차원 원블록 및 SESSION_KNOWN

예: 아래 식을 기존 UsedThis 시험 이벤트 안에서 사용한다. `qaName`은 새 QA 전용 이름, `x,y,z`는 사전 확인된 안전 절대 좌표이다. 기존 영역과 겹치지 않으며 한도에 여유 있을 때만 사용한다.

```typescript
ExecuteOne.execute(
    Command.executeIn(Command.ExecuteDimensionChoice.Overworld, Command.executeEnd()),
    MCFunctionExecuteRun.tickingAreaAddRegion(
        Command.scheduleBox(MCFunctionPositionFields.absolute(x, y, z),
            MCFunctionPositionFields.absolute(x + 15, y, z + 15)),
        qaName, Command.areaPreloadValue(true)))
```

preload/set/query, remove, list의 RUN 값은 각각 아래와 같다. 위와 같은 명시 차원 절에 하나씩 연결하고 ACK를 확인한다.

```typescript
MCFunctionExecuteRun.tickingAreaPreload(Command.areaReferenceName(qaName), Command.areaPreloadValue(false))
MCFunctionExecuteRun.tickingAreaPreload(Command.areaReferenceName(qaName))
MCFunctionExecuteRun.tickingAreaList()
MCFunctionExecuteRun.tickingAreaList(true)
MCFunctionExecuteRun.tickingAreaRemove(Command.areaReferenceName(qaName))
```

| ID | 동작 | 기대 및 확인 |
|---|---|---|
| C01 | 실행 전에 all-dimensions 조회 | 기존 바닐라 직접 확인 안내 + READBACK_UNAVAILABLE이면 SESSION_KNOWN의 확인 기록 없음. 실제 월드가 비었다고 표현하면 FAIL. |
| C02 | 명시 overworld, 절대 사각형 named ADD preload true | 단일 DONE/ID와 바닐라 `/tickingarea list all-dimensions` 등 실제 영역 대조. 조회 READBACK_UNAVAILABLE이면 overworld/name/preload=true의 마지막 ACK 기록. |
| C03 | 명시 차원 PRELOAD false → true | 각각 DONE/ID·실제 바닐라 preload 조회 확인. 그 후 typed preload 조회에 해당 이름/설정/기록 ID 표시. 현재값 성공으로 판정하지 않음. |
| C04 | 참/거짓 list 및 preload query | 참 READBACK_UNAVAILABLE(10) 때만 기존 안내 + SESSION_KNOWN. 거짓 쿼리 DONE(2)에는 안내·기록 출력이 없어야 함. |
| C05 | 다른 차원 동일 이름 (가능할 때만) | 명시 nether에서 QA 전용 추가 후 동일 이름이 차원별로 분리. 다른 차원 조회에 overworld 레코드 혼입 금지. all-dimensions에 양쪽 기록. 실제 설치·접근이 안전하지 않으면 미검증. |
| C06 | 명시 차원 named REMOVE | DONE 및 바닐라 실제 삭제 확인, 이후 해당 이름의 기록 제거. 동일 이름 다른 차원 기록 유지. 실제로 월드가 비었다는 단정 금지. |
| C07 | 생략 인수와 불명확한 범위 | preload 생략 ADD는 기록 unknown, 위치 기반 조회/standalone current list는 확정 차원·이름 없음을 표시. 좌표/상대/원형/다중/중첩/자동 이름 옵션은 UI/문자열 보존 먼저 확인; 성공 ACK를 새 기록으로 일반화하지 않음. 절대 원형 named 단일 명시 차원은 소스 후보이나 실제 실행은 별도 확인. |
| C08 | 오류/조건 거짓/타임아웃 | 실제 이미 존재하지 않는 QA 전용 이름에만 안전한 오류 대조. 실패한 요청의 ID로 새 기록 생성 금지. 기존 기록과 관련된 불확실한 변경은 stale 표시. 고의 통신 교란, 재전송, 광범위 삭제 금지. 실제 timeout 등은 관찰된 경우에만 기록. |

차원과 이름·preload 기록은 **마지막 성공 응답의 이력**이며 바닐라 월드의 실제 스냅샷/현재 개수와 다르다. 외부 명령·멀티플레이·비동기 함수의 전체 변경을 관측하지 않는다. 명시적인 실제 결과와 SESSION_KNOWN을 같은 PASS로 합치지 않는다.

## D. 결과 전달 / 원복

- 기존 한영일 LANG/DIALOGUE 연결 문제는 이 변경과 별개로 보존. 이 요청에서 따로 수정하지 않는다.
- 모든 QA 전용 영역/예약을 안전하게 개별 제거하고 이전 월드와 예약 상태를 확인. `tickingarea remove_all` 금지. 기존 UsedThis 코드 보존, 임시 이벤트는 다음 QA와 충돌하지 않는 상태로 정리, 진단 설정 복원.
- 테스트 보고서: 환경/확장 SHA/팩 확인 정도, ID별 명령·입력·ACK 원문·실제 효과·PASS/MIXED/FAIL/BLOCKED/미검증, 원복, 잔여 위험. ACK를 못 봤으면 별도로 표시한다.
- 결과를 기존 QA 보관 경로에 업로드하고 개발 채팅에 알린다. 행동팩 원본 및 QA 전용 리소스를 공개 Extension 저장소로 푸시하지 않는다.
