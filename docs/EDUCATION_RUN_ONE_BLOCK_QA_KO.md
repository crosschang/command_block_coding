# Education 원블록 RUN 인게임 QA 요청서

2027-01-02 · 요청 당시 **NOT_RUN** · 신규 13블록, 하위 동작 18개

후속 결과는 [통합 원장 §18](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md#18-education-원블록-실게임-결과-통합-2027-01-02)에 기록했다. 새로 확인할 항목은 [JavaScript 자동완성](MAKECODE_COMPLETION_AUDIT_KO.md#인게임-qa-요청서)이다. 이 요청서의 행동·권한 시험을 반복할 필요는 없다.

## 우선 확인

1. 기존 **CBX QA** 월드와 기존 **UsedThis**만 사용한다. 초기화·재가져오기·새 프로젝트 및 새 월드 생성 없이 원본 코드와 기존 이벤트를 보관한다. 이전 CBX TEST의 결과는 이번 결과와 분리한다.
2. 확장은 이 문서가 추가된 커밋 또는 해당 변경을 포함하는 버전이어야 한다. 기존 v0.0.49 태그에는 새 블록이 없다. 버전 숫자만으로 판정하지 말고 참조와 편집기의 신규 함수 자동완성·블록을 확인한다. 기존 프로젝트에서 업데이트 후에도 새 API가 없으면 환경 BLOCKED로 기록한다. 확장 소스 main.ts에 아래 코드를 넣지 않는다.
3. CBX Runtime Unified DEV 0.0.29 [Agent] 및 CBX Classroom Dialogue UI 1.0.4를 유지한다. 0.0.28과 Probe는 비활성 상태로 보존한다. 새 팩 설치나 UUID 변경 없음. 기존 주문형 실행 이벤트 cbxp4o2h, 소유자 확인 cbxagent, 의존 모듈 @minecraft/server 2.8.0 및 @minecraft/server-ui 2.0.0 기준이다.
4. 기기별 Education 버전, 운영체제, 월드, 확장 참조, 행동팩, 참가자 수, 권한, 시작 위치와 방향, 변경할 슬롯과 시험 구역 원본을 기록한다. 권한 복원 수단이 없거나 시험용 환경이 아니면 해당 항목만 BLOCKED로 남긴다.

## E01 도구상자와 값 보존

COMMAND → EXECUTE → RUN 교육용 명령에서 [신규 블록 목록](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md#9-education-원블록-추가-2027-01-02)을 대조한다. 이동 선택기에 이동·공격·파괴·경작만, 슬롯 조회에 수량·상세만 있는지 확인한다. 기존 INTERACT, mayfly, WORLDBUILDER 토글은 유지된다. 일반 COMMAND의 남은 공간 조회는 유지된다.

한·영·일에서 블록명, 선택지와 도움말을 확인한다. JavaScript → Blocks → JavaScript 왕복 후 ID, 숫자 0, false, 방향, 목적지, 슬롯 1·27, 선택적 COLLECT 아이템 생략과 지정값을 대조한다. RUN을 연결하는 동안 명령이 실행되면 중단한다. 원본 프로젝트에서 언어를 바꿀 수 없으면 해당 화면만 NOT_RUN으로 적는다.

## E02 읽기 전용 시작 예제

기존 이름과 겹치지 않는지 확인한 후 UsedThis의 기존 코드 아래에만 임시로 추가한다. 진단 설정은 기존 값을 기록한다. 아래 네 함수는 호스트와 참가자가 각각 자기 Agent에 대해 실행한다. 채팅에 슬래시 없이 함수 이름을 한 번씩 입력한다.

```typescript
Preview.diagnostics(true)
FunctionFile.define("erpos", function () {
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As,
            MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At,
                MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                Command.executeIfEntity(Command.ExecutePolarity.If,
                    MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                    Command.executeEnd()))),
        MCFunctionExecuteRun.agentGetPosition())
})
FunctionFile.define("ercount", function () {
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As,
            MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At,
                MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                Command.executeIfEntity(Command.ExecutePolarity.If,
                    MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                    Command.executeEnd()))),
        MCFunctionExecuteRun.agentQuerySlot(MCFunctionExecuteRun.AgentRunSlotQuery.GetItemCount, 1))
})
FunctionFile.define("erskip", function () {
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As,
            MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At,
                MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                Command.executeIfEntity(Command.ExecutePolarity.Unless,
                    MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                    Command.executeEnd()))),
        MCFunctionExecuteRun.agentQuerySlot(MCFunctionExecuteRun.AgentRunSlotQuery.GetItemCount, 1))
})
FunctionFile.define("erdetail", function () {
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As,
            MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At,
                MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                Command.executeIfEntity(Command.ExecutePolarity.If,
                    MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                    Command.executeEnd()))),
        MCFunctionExecuteRun.agentQuerySlot(MCFunctionExecuteRun.AgentRunSlotQuery.GetItemDetail, 27))
})
```

| 입력 | 기대 결과 |
|---|---|
| erpos | 소유자와 위치·회전 한 번 표시. 음수 좌표는 블록 좌표와 구분 |
| ercount | 1번 슬롯의 실제 수량. 빈 슬롯은 0과 EMPTY |
| erskip | 조건 거짓. Agent 출력 없이 실행 0건과 ACK 9. 빈 슬롯 성공과 구분 |
| erdetail | 27번 슬롯의 실제 ID와 수량 또는 EMPTY |

빈 시험 칸에서 시작하고 승인된 시험 아이템을 넣은 뒤 같은 입력을 반복한다. 결과는 채팅에서 확인한다. 권한이 있는 호스트는 두 시험자만 있는 세션에서 erdetail의 첫 as 대상만 모든 플레이어로 바꿔 각 소유자의 서로 다른 27번 결과가 각각 한 줄인지 확인한다. 두 기기에서 각자 erpos를 가깝게 실행하고 요청 ID와 응답을 대조한다. 실제 처리 구간이 겹치지 않으면 동시 처리 미검증으로 기록한다.

## E03 행동·권한 시험

[기존 A단계 입력과 원복 기준](EDUCATION_EXECUTE_RUN_REMAINING_QA_REQUEST_KO.md)을 그대로 대조한다. 이번에는 위 예제의 as @s at @s if entity @s를 유지하고 RUN 자리에 아래 새 원블록을 하나씩 연결한다. 일반 명령 또는 C자형만 실행한 결과와 구분한다. 쓰기 작업을 한꺼번에 실행하지 않는다.

| ID | 원블록 입력 | 독립 확인 |
|---|---|---|
| A01~03 | 이동 앞, 좌·우 회전, TP | 안전한 목적지와 복귀, 다른 소유자 불변 |
| A04~07 | 앞 공격·파괴, 1번 설치, 경작 | 승인된 시험 표적·시험 칸만 변경, 모드별 소비량과 흙 변화 |
| A08~10 | 돌 선택 수집, 1번에서 2번으로 1개 이동, 빈 1번에 돌 3개 data 0 | 드롭 구분, 3→2와 0→1 확인. SETITEM은 먼저 unless로 실행해 무변경 대조 |
| A11~12 | 1개 버리기, 전부 버리기 | 수량과 드롭 확인. 27칸 모두 시험 물품일 때만 전체 버리기 |
| A13 | 생성 | 원래 Agent가 없는 승인 참가자와 정리 수단이 있을 때만. 기존 Agent 삭제 금지 |
| A14~15 | ABILITY의 mute 및 worldbuilder를 각각 true·false | 복원이 가능한 별도 운영자 확보. 실제 채팅과 DENY 위 설치·파괴 비교. 개인별 시작 권한 복원 |

## E04 입력 차단과 정리

- JavaScript 임시 입력으로 슬롯 0·28·1.5, 수량 0, data -1을 개별 확인한다. 편집기가 먼저 보정했는지, 검증이 실패했는지 구분한다. 실제 전송·변경이 없어야 한다. 시험 외 코드에 오류를 남기지 않는다.
- 기존 INTERACT, mayfly 값 조립과 C자형 대표 조회를 대조한다. 진단 로그에서 수신, DONE, 실제 결과를 분리하고 대기 시간을 측정하지 못하면 미측정으로 기록한다.
- 임시 코드와 진단 설정, 권한, 시험 아이템·블록, 방향·위치를 원복한다. 두 기기에서 남은 임시 표식과 요청 상태를 확인하고 사용자 태그를 일괄 삭제하지 않는다.
- 별도 QA 저장소의 EDUCATION_RUN_ONE_BLOCK_RESULT_KO.md에 환경, ID, 입력, 실행 경로, 전후 관찰, 요청 ID, ACK, 스크린샷, 원복, 판정(PASS / MIXED / FAIL / BLOCKED / NOT_RUN)을 기록한다. 무응답은 별도 관찰로 남기고 변경 명령을 반복 실행하지 않는다.
