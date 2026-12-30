# CBX 4차 신규 EXECUTE RUN 원블록 인게임 QA 요청서

2026-12-30 KST. 일반 RUN 후보 14개 중 마지막 4개 구현 확인. 테스트 대상은 이 문서가 포함된 GitHub 커밋의 Extension이며 `pxt.json`은 0.0.48(사용자 버전 관리) 그대로, 행동팩 CBX Runtime Unified DEV 0.0.28 유지. 기존 CBX QA 월드와 UsedThis 프로젝트에서만 진행한다. **새 팩 설치·새 월드·프로젝트 복제·초기화 금지.** 확장 표시 버전만 보고 최신 소스라고 단정하지 않는다. 같은 프로젝트에서 최신 커밋 반영을 확인하고, 버전/업데이트 제약으로 접근할 수 없으면 사용자가 직접 버전을 올리거나 업데이트하기 전까지 BLOCKED로 보고한다.

## 검증 범위와 준비

- 출발 근거: 이전 [사전 QA 요청서](EXECUTE_RUN_PHASE4_PREIMPLEMENTATION_QA_REQUEST_KO.md)와 [통합 QA 원장](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md) §13. 별도 QA 보관소 `7902a20`의 4차 결과에서 일반 COMMAND·C자형·바닐라 N0/N1을 이미 대조했다. 이번은 신규 **원블록**의 표시·입력·실제 실행을 검증한다. 기존 대조 결과를 새 원블록 PASS로 복사하지 않는다.
- 기존 UsedThis 코드를 보존하고 독립 시험 이벤트만 추가한다. 이전 시험 이벤트가 존재할 수 있으므로 검색 후 충돌 없이 추가. 현재 진단 설정/전송 모드 및 편집기 언어를 기록, 필요한 경우 `RuntimeBridge.select(RuntimeBridge.Transport.NativePlayerAck)`, `MCFunctionOrderedPreview.setDiagnosticsEnabled(true)` 사용 후 원복.
- 게임 버전/안정·베타, 로드 확장 SHA·표시 버전, 팩 버전, 호스트 수, 요청 ID·ACK와 실제 관찰을 기록한다. SHA·해시 등 확인 불가 값은 미확인. 무응답일 때 완료 여부부터 확인하고 상태를 바꾸는 명령을 재전송하지 않는다.

## U — 도구상자/입력/언어 확인 (실행하지 않고 우선 진행)

| ID | 확인 |
|---|---|
| U01 | COMMAND > EXECUTE 원블록의 RUN · 서버·관리: PACKSTACK 1종, RUN · 함수·자동화: SCHEDULE 영역 로드 예약 및 함수 예약 취소 각각 1종, RUN · 건축·탐험: TICKINGAREA 전체 제거 1종. 기존 C자형 및 94개 RUN 보존 여부 확인(소스 기대 총 98개). |
| U02 | PACKSTACK server/client, 상세 접기(생략)·기본 목록·verbose·verbose exclude-vanilla, SCHEDULE box/circle/named 및 지연/영역/함수 전체 취소, TICKINGAREA remove_all을 연결하고 JS→Blocks→JS로 실제 값과 신규 API 명칭 확인. 일반 COMMAND와 이전 이름+함수 취소 RUN은 그대로. |
| U03 | 한국어·영어·일본어 각 4종 기본 라벨/도움말, 그룹 제목과 선택지 문구 확인. PACKSTACK 도움말은 scoped 실행 결과 합계가 실제 팩 개수가 아님을 알림. TICKINGAREA 전체 제거의 범위 확인 안내. 실제 언어 전환 불가 시 미실행 기록. |
| U04 | 4개 신규 RUN 값을 **연결하지 않고** 만들어도 명령 전송/예약/삭제가 발생하지 않는다. 함수 입력 공백/잘못된 값 및 scope/area 불량은 EXECUTE_VALIDATION 및 요청 미전송을 확인한다. invalid 함수를 다른 예약 전체 취소로 확대하지 않는다. |

## R — 기존 입력을 사용하는 신규 원블록 실행

다음은 읽기 전용 PACKSTACK용 사건 예시다. 먼저 표시/왕복을 확인한 뒤 한 번씩 실행한다. `mode=0` 참, `mode=1` 거짓.

```typescript
player.onChat("cbxph4onepack", function (mode) {
    let target = MCFunctionFields.targetSelector(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As, target,
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At, target,
                Command.executeIfEntity(mode == 0 ? Command.ExecutePolarity.If : Command.ExecutePolarity.Unless,
                    target, Command.executeEnd()))),
        MCFunctionExecuteRun.packStack(MCFunctionAST.PackStackType.Server))
})
```

채팅 `cbxph4onepack 0`, `cbxph4onepack 1`. 나머지 시험은 위 원블록의 RUN 값만 아래 표의 값으로 바꿔 각 시험 전용 이벤트에 연결한다. 조건·차원·영역 및 실제 대조군 준비 없이 수정 명령을 실행하지 않는다. **한 사건에서 여러 시험 명령을 연속 실행하지 않는다.** 블록 화면에서는 as/at/if 또는 unless의 연결을 각각 확인한다. TICKINGAREA만 at 뒤에 `Command.executeIn(Command.ExecuteDimensionChoice.Overworld, ...)`로 차원을 반드시 명시한다. 좌표 `p1/p2`는 기존 QA의 안전 범위를 재확인한 다음 `MCFunctionPositionFields.absolute(3072,80,3072)`, `MCFunctionPositionFields.absolute(3087,80,3087)`을 사용한다.

### R01 — PACKSTACK (읽기 전용)

| 입력 | 원블록 RUN 값 |
|---|---|
| 기본 서버/클라이언트 | `MCFunctionExecuteRun.packStack(MCFunctionAST.PackStackType.Server)` / Client |
| 상세 | 두 type 각각 `MCFunctionAST.PackStackDetails.Verbose` |
| 기본 팩 제외 상세 | 두 type 각각 `MCFunctionAST.PackStackDetails.VerboseWithoutVanilla` |

기본/상세/기본 팩 제외 × 서버/클라이언트 실제 조건 참 확인. 적어도 서버/클라이언트 각각 1개 옵션의 거짓 조건도 확인(필요 시 모든 옵션). 기본 상세 인수 생략과 명시 Default는 UI/왕복으로 확인한다. 게임 기본 `/packstack server`와 `/packstack client` 등 해당 명령 결과로 대조. ACK=10 및 기존 안내가 예상되며 scoped 성공 수 1은 팩 수가 아니다. 거짓 조건에서는 새 팩 정보가 나타나면 안 된다. 실제 목록·개수 미반환은 알려진 MIXED 제한으로 유지한다.

### R02 — SCHEDULE 영역 로드 예약

| 형태 | 신규 RUN 값 |
|---|---|
| 직사각형 | `MCFunctionExecuteRun.scheduleAreaAdd(Command.scheduleBox(p1,p2), "cbxp4o2f/check")` |
| 원형 | `MCFunctionExecuteRun.scheduleAreaAdd(Command.scheduleCircle(p1,1), "cbxp4o2f/check")` |
| 이름 | `MCFunctionExecuteRun.scheduleAreaAdd(Command.scheduleNamedArea("cbxph4_area_a"), "cbxp4o2f/check")` |

기존 A01~A03의 대조 절차대로 실행 전 미로드/미등록 상태, 대조 함수 `cbxp4sb/report` 예약 및 실제 결과를 확인. 세 형태 참 조건에서 로드 전 0/0 → 로드 후 1/1. 적어도 하나의 거짓 조건에서 0/1. 다른 두 거짓 조건도 여건이 되면 대조(미실행이면 기록). 영역은 이름으로 제거하고 예약을 실제 발화 등으로 정리한다. 미발화 예약이 남아 있다면 상태를 확인할 때까지 다음 시험 진행 금지.

### R03 — SCHEDULE 함수 예약 취소

`MCFunctionExecuteRun.scheduleCancel(Command.ScheduleCancelScope.Delay, "cbxp4o2f/check")`, Area, All. **해당 함수가 시험 전용이며 남길 예약이 없다고 QA 운영자/사용자가 확인한 경우만 실행.** 이전 `cbxph4schedprep` 이벤트의 120초 지연·로드 A/B 예약 절차 재사용 가능. 실제 A(check)·B(report)의 지연/로드 실행 횟수로 각각 확인:

| 범위 | A 지연 / A 로드 / B 지연 / B 로드 |
|---|---|
| Delay | 0 / 1 / 1 / 1 |
| Area | 1 / 0 / 1 / 1 |
| All (대상 함수만) | 0 / 0 / 1 / 1 |
| 거짓 조건 | 1 / 1 / 1 / 1 |

세 범위 참 및 적어도 한 범위의 거짓 조건 진행. 여유가 있으면 세 거짓 범위 모두 재확인. DONE만으로 취소 효과를 판정하지 않는다. 이전 명령 시험에서 입력 검토 타임아웃 사례가 있었으므로 취소 전 발화하면 NOT_RUN/MIXED로 기록하고 안전하게 소진한다. 원래 시험 영역만 이름으로 정리한다. 이전 예약·실행 중복이 불명확하면 중단.

### R04 — TICKINGAREA 전체 제거 (별도 승인 필요)

`MCFunctionExecuteRun.tickingAreaRemoveAll()`. 이전 RA05 시험은 별도 승인 하에 통과했지만, 이번 신규 원블록 시험은 실행 전 다시 **현재 대상 차원의 모든 틱 영역이 시험용이고 제거해도 되는지 확인 및 사용자 승인**을 받아야 한다. 승인 또는 보장 불가 시 BLOCKED; 기존 월드를 복제하거나 다른 월드로 이동하지 않는다.

이전 `cbxph4tickprep` 절차와 동일한 오버월드 이름 있는 전용 영역 2개와 네더 대조군 1개를 준비. 명시 오버월드 RUN 참은 0/1, 거짓은 2/1, 게임 기본 전체 차원 목록으로 확인. 각 회차 남은 영역은 이름으로 제거한다. SESSION_KNOWN은 현재 세계 상태가 아니라 세션 기록이며 일괄 제거 이후 기록이 불확실로 표시되는지 관찰할 수 있다. 실제 world readback 또는 엔티티 tick_world까지 성공으로 해석하지 않는다.

## 완료 보고

`ID | 입력(원블록/실제 명령) | 요청 ID·ACK | 화면/실세계 대조 | PASS/MIXED/FAIL/BLOCKED/NOT_RUN | 원복`

기존 대조 데이터를 활용하되 새 원블록/언어/값 왕복 결과를 별도 기록. 시험 이벤트, 진단 모드, 편집기 언어, 영역/예약 및 기존 프로젝트 상태를 확인하고 정리한다. 실제 코드 전체 비교가 불가능하면 범위를 명시한다. QA 결과를 기존 비공개 QA 자료 보관소에 기록하고 커밋 SHA를 공유한다.
