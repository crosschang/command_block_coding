# CBX 남은 일반 RUN 블록 4차 사전 인게임 QA

2026-12-29 KST · 기준 Extension 0.0.48 (현재 원격 pxt.json 확인), 기존 행동팩 0.0.28 유지. 새 전용 RUN 블록 추가 전, 기존 일반 COMMAND 및 EXECUTE C자형/RUN C를 사용한다. **업데이트·새 팩·새 월드는 필요 없다.**

## 1. 시험 준비와 판정

- 기존 CBX QA / UsedThis에서만 진행한다. 기존 프로젝트를 보존하고 임시 시험 코드만 추가한 뒤 종료 시 제거한다. 실제 사용하는 Extension 버전/가능하면 로드 SHA, Education 버전 및 안정/베타, 팩 버전, 호스트/참여자 수를 기록한다. 확인 불가능한 값은 미확인.
- N0=게임 기본 명령, N1=게임 기본 execute ... run, O0=일반 COMMAND, C+=C자형 참, C−=C자형 거짓. 동일한 입력·환경에서 대조하고 별개로 판정한다. 모든 명령 입력은 한 번만 실행한다. ACK·요청 ID·실제 효과를 확인하기 전에 무응답으로 판단하거나 재전송하지 않는다.
- 기존 테스트 시 진단 설정은 `RuntimeBridge.select(RuntimeBridge.Transport.NativePlayerAck)`와 `MCFunctionOrderedPreview.setDiagnosticsEnabled(true)`를 사용했다. 필요 시 기존 설정을 기록하고 시험 후 복원한다.
- 실행될 원본 명령/조건, REQUEST ID, CHUNK/ACK, 바닐라 응답, 대조군 효과, cleanup을 보존한다. DONE만으로 API의 실제 효과를 단정하지 않는다.
- 먼저 P단계(PACKSTACK)만 진행해 결과를 공유한다. 나머지 단계는 준비/권한/대조군을 확인한 후 순차 진행한다. 위험한 일괄 취소나 제거는 별도 승인 없이는 실행하지 않는다.

## 2. P단계 — PACKSTACK (RQ05; 읽기 전용)

같은 월드·같은 팩 구성에서 다음 일을 한다.

| P-ID | 명령 | 대조 |
|---|---|---|
| P01 | `packstack server` | N0 실제 개수, N1 참/거짓, O0, C+/C− 전부 |
| P02 | `packstack client` | 위와 동일 |
| P03/04 | `packstack server verbose`, `packstack client verbose` | 위와 동일 |
| P05/06 | `packstack server verbose exclude-vanilla`, `packstack client verbose exclude-vanilla` | 위와 동일 |

N1 참/거짓의 예:
```mcfunction
execute as @s at @s if entity @s run packstack server
execute as @s at @s unless entity @s run packstack server
```

UsedThis에 다음 임시 채팅 이벤트를 추가(이미 있는 이름이면 충돌하지 않게 바꾼다). caseId=1~6, route=0 일반/1 참/2 거짓. 실제 커맨드 출력 비교용이며 신규 RUN reporter가 아니다.

```typescript
player.onChat("cbxph4pack", function (caseId, route) {
    if (caseId < 1 || caseId > 6 || route < 0 || route > 2) return
    let target = MCFunctionFields.targetSelector(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    let type = caseId % 2 == 1 ? MCFunctionAST.PackStackType.Server : MCFunctionAST.PackStackType.Client
    let runPack = function () {
        if (caseId <= 2) Command.packStack(type)
        else if (caseId <= 4) Command.packStack(type, MCFunctionAST.PackStackDetails.Verbose)
        else Command.packStack(type, MCFunctionAST.PackStackDetails.VerboseWithoutVanilla)
    }
    if (route == 0) runPack()
    else ExecuteC.execute(function () {
        ExecuteC.asEntity(target)
        ExecuteC.atEntity(target)
        ExecuteC.ifEntity(route == 1 ? Command.ExecutePolarity.If : Command.ExecutePolarity.Unless, target)
        ExecuteC.runC(function () { runPack() })
    })
})
```

예: 채팅 `cbxph4pack 1 0`, `cbxph4pack 1 1`, `cbxph4pack 1 2` 순서로 각각 완료 확인 후 입력. 모든 옵션에 같은 비교를 반복한다. 콜백 내부 helper의 편집기 왕복은 이번 시험 대상 아님; UI로 만들 때는 동일한 일반 PACKSTACK 블록을 RUN C 안에 직접 넣는다.

- 기본 명령 실제 팩 개수·이름/버전 목록과 Bridge의 숫자/상세 안내를 구분한다. scoped 실행의 successCount(명령 성공 수)가 1인 경우 팩이 1개라는 뜻이 아니다. 같은 값이 우연히 일치하더라도 실제 팩 수 readback으로 단정하지 않는다.
- 참에서 공식 N1과 C의 실행 가능 여부, 거짓에서 실제 목록/신규 팩 정보가 나타나지 않는지 기록한다. 성공 수와 실제 개수만 다르면 부분 PASS/MIXED로 기록하며 상세 출력/개수 자동 반환 기능을 약속하지 않는다. 실제 현재값을 지원하지 않는 형태의 블록 노출 여부는 결과 후 결정한다.

## 3. A단계 — SCHEDULE 영역 로드 예약 (RS03)

기존 QA에서 확인된 오버월드 시험 영역 A X/Z 3072–3087, B 3200–3215, Y=80을 재사용할 수 있으나 매 회차 로드 전 상태 및 빈 자리·기존 영역과의 충돌 여부를 재검증한다. 이 영역을 소유한 운영자만 준비한다. 기존 fixture 함수 `cbxp4o2f/check` 및 대조용 `cbxp4sb/report`의 실제 실행 로그를 먼저 확인한다. 시험 이외의 예약과 충돌하면 BLOCKED. 임시 영역 이름은 `cbxph4_area_a`, `cbxph4_area_b`로 지정한다.

| A-ID | 일반 COMMAND(기존 입력 블록 사용) | 실제 확인 |
|---|---|---|
| A01 | `Command.scheduleAreaAdd(Command.scheduleBox(p1,p2), "cbxp4o2f/check")` | 영역 로드 전 0회, 로드 후 1회 |
| A02 | `Command.scheduleAreaAdd(Command.scheduleCircle(p1,1), "cbxp4o2f/check")` | 원형의 로드 전 0회, 로드 후 1회 |
| A03 | `Command.scheduleAreaAdd(Command.scheduleNamedArea("cbxph4_area_a"), "cbxp4o2f/check")` | 이름 등록이 실제 대기 상태인지 확인; 이미 로드된 경우 조건부/MIXED |

p1/p2는 `MCFunctionPositionFields.absolute(3072,80,3072)` / `MCFunctionPositionFields.absolute(3087,80,3087)` (실제 안전 위치 재확인 후 사용). C+/C−는 P단계의 동일한 조항과 RUN C에 해당 일반 명령 블록을 넣고 시험한다. 명시 차원이 필요하면 기존 `in overworld` 절을 위치 문맥 뒤에 추가한다. N0/N1은 화면에 생성된 명령 문자열을 사용해 독립 반복한다.

- 각 형태별 N0/N1/C+는 로드 전 대기와 로드 후 정확히 1회, C−는 같은 로드에도 0회 확인. 대조 함수 또는 예약 1회로 로드와 서버 로그 작동 확인. 이미 로드된 상태의 등록은 대기→로드 검증 PASS로 기록하지 않는다.
- 시험 영역만 이름으로 제거하고 등록 예약은 실제 발화 또는 확인된 **해당 시험 이름+함수만** 취소하여 정리한다. box/circle 예약을 직접 분리하여 정리할 수 없다면 로드 및 발화 완료 후 종료하고, 남은 예약이 불명확하면 다음 범위 시험을 멈추어 기록한다.

## 4. S단계 — SCHEDULE 함수별 취소 (RS02)

`Command.scheduleCancel(Command.ScheduleCancelScope.Delay/Area/All, "cbxp4o2f/check")`의 취소 세 scope. **같은 함수의 시험 외 예약이 하나라도 있을 가능성이 있으면 실행하지 않는다.** 사용자 또는 QA 운영자가 fixture 전용이며 현재 대기 예약이 모두 시험용임을 확인해야 한다. 정확히 분리할 수 없으면 해당 시험 BLOCKED.

대기 예약의 순서: A=check, B=report. A/B 각각의 delayed와 area-loaded 예약을 한 번씩 준비해 두되, 발화 순서를 구분할 수 있도록 지연을 충분히 길게(예: 120S) 지정한다. 차원과 초기 영역 미로드 상태, 예약 등록 응답, 취소 전에 어느 예약도 발화하지 않았는지 확인한다. 먼저 영역을 로드하여 area 발화를 식별하고, 지연 시간이 지나 delayed 발화를 식별한다. 시간이 부족하거나 출력이 섞이면 재시도 대신 MIXED/NOT_RUN으로 기록한다.

| S-ID | scope / 출력 문자열 | 기대 발화 A(delay) / A(area) / B(delay) / B(area) |
|---|---|---|
| S01 | Delay / `schedule delay clear cbxp4o2f/check` | 0 / 1 / 1 / 1 |
| S02 | Area / `schedule on_area_loaded clear function cbxp4o2f/check` | 1 / 0 / 1 / 1 |
| S03 | All / `schedule clear cbxp4o2f/check` | 0 / 0 / 1 / 1 |
| S04 | 각 scope의 C− (별도 초기 상태) | 1 / 1 / 1 / 1 |

각 S01~03은 N0/N1/C+마다 독립된 새 시험 예약을 준비하고 같은 기대 결과를 확인한다. C자형에는 기존 일반 취소 블록을 넣는다. All은 전체 함수가 아닌 지정 함수의 모든 예약이어야 한다. 실제 예약 발화 결과 없이 취소 응답 수로만 PASS 처리 금지. 모든 A/B 예약이 발화/선택적으로 취소되었는지 확인하고 시험 영역만 원복한다. **이름만 취소(SCHEDULE area clear named의 함수 생략)는 이번 기본 시험에 포함하지 않으며 별도 확정 전 기존 전용 RUN의 필수 함수 입력을 바꾸지 않는다.**

## 5. T단계 — TICKINGAREA remove_all (RA05; 별도 승인 필요)

현재 기본 상태 BLOCKED. 기존 월드의 모든 차원을 조회할 수 있지만, 일괄 제거 실험은 사용자 별도 승인 및 삭제 대상 차원의 모든 영역이 시험용이라는 보장이 있을 때만 진행한다. 새 월드/복제본 생성은 하지 않는다. 기존 월드에 일반 영역이 있거나 확인 불가하면 건너뛴다.

승인된 경우에만 C형 `Command.tickingAreaRemoveAll()`로 명시 오버월드에서 N0/N1/C+/C−를 독립 대조한다. 매 회차 오버월드 전용 시험 영역 2개와 네더 시험 대조군 1개를 준비하고, 게임 기본 전체 차원 목록으로 C+/N1은 오버월드 시험 영역만 제거되고 네더는 유지되는지, C−는 모두 유지되는지 확인한다. 같은 세션 기록이 실제 상태인지 혼동하지 않는다: SESSION_KNOWN은 현재 소스의 보수적 stale/불확실 표시가 예상되며 성공한 전체 삭제로 자동 삭제된 기록/개수를 약속하지 않는다. 남은 영역 원복은 이름으로만 수행한다.

## 6. 결과 형식

`ID | N0/N1/O0/C+/C− | 실제 명령 | 등록/전송 ID·ACK·응답 | 실제 결과/대조군 | PASS/MIXED/FAIL/BLOCKED/NOT_RUN | 원복`

필요한 증거를 확보하지 못하면 미확인으로 기록한다. 시험하지 않은 경우를 PASS로 작성하지 않는다. 안전 게이트가 충족되지 않으면 남은 단계는 BLOCKED로 보고한 뒤 종료. 시험용 채팅 이벤트 제거 및 UsedThis 기존 코드/진단 설정/에디터 언어 복원 여부를 보고한다.
