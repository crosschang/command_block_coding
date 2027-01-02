# Education MakeCode JavaScript 자동완성 조사

2027-01-02 · 확장 [v0.0.50](https://github.com/crosschang/command_block_coding/tree/717e4302d0f0d8e8936b2b2a93acd152535332ce) · 행동팩 0.0.29 유지 · 오프라인 재현 완료 · 편집기 대조 시험 대기

## 결론

가장 유력한 원인은 편집기가 자동완성에 쓰는 이전 버전의 파일 내용을 계속 참조하는 현상이다. 공식 PXT의 파일 등록 코드를 사용한 모의 실험에서 같은 증상이 나타났다. **실제 Education 클라이언트가 사용한 PXT 빌드와 메모리 상태는 확인되지 않았다.** 확장의 함수명, 블록 ID, Registry 생성기, PXT 버전, 행동팩은 변경하지 않았다.

[기존 QA 원장](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md#18-education-원블록-실게임-결과-통합-2027-01-02)의 5edb57d에서는 독립 입력 및 RUN 인수 쪽 모두 `MCFunctionExecuteRun.agent`에 기존 `agentInteract`만 보였다. `agentGetPosition()`의 설명은 `any`였다. 함수 직접 입력, 컴파일, 블록 변환 및 게임 실행은 성공했다. 후속 c3e40ed는 생성·권한 시험이므로 자동완성 판정을 바꾸지 않는다.

## 원인 대조

- [v0.0.49와 v0.0.50 비교](https://github.com/crosschang/command_block_coding/compare/v0.0.49...v0.0.50)에서 pxt.json의 TypeScript 파일 목록과 순서는 동일하다. 변경된 세 TS 파일 중 신규 RUN 13개와 선택기 3개는 모두 기존 [c3_execute_run_blocks.ts](https://github.com/crosschang/command_block_coding/blob/v0.0.50/src/blocks/c3_execute_run_blocks.ts)에 들어갔다.
- Microsoft PXT [도구상자 로드](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/webapp/src/monaco.tsx#L1679-L1688)에서 블록 정보를 읽은 뒤 [syncModels](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/pxteditor/monaco.ts#L26-L53)를 호출한다. 이 함수는 패키지 ID와 상대 경로를 키로 삼고 이미 등록된 키는 내용을 다시 읽지 않는다. 사라진 경로는 등록을 해제한다. 따라서 같은 키가 남아 있다면 블록과 자동완성이 서로 다른 버전의 정의를 참조할 수 있다.
- [PXT 자동완성 처리](https://github.com/microsoft/pxt/blob/a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3/webapp/src/tsworker.ts#L24-L145)는 밑줄로 시작하는 이름과 일부 숨김 속성을 필터링하고 가중치로 정렬한다. 새 함수의 공개 선언과 선택기 이름을 모두 대조했다. 첫 화면에 보이는 개수와 전체 후보 수는 다를 수 있다.

### 같은 확장 소스로 세 조건 비교

| 입력 또는 관찰 | 0.0.49 등록 유지 후 0.0.50 동기화 | RUN 파일만 재등록 | 0.0.50 새로 등록 |
|---|---|---|---|
| agent 접두어, 독립 입력 및 RUN 인수 | agentInteract 한 개 | 13개 | 13개 |
| ability 접두어 | abilityMayfly 한 개 | abilityMayfly, abilitySet | 두 개 |
| agentGetPosition 설명 | any | Command.ExecuteRunValue | Command.ExecuteRunValue |
| 신규 선택기 값 | 8개 누락 | 모두 확인 | 모두 확인 |

두 번째 열의 조건에서 기존 패키지와 같은 ID를 부여했다. 세 번째 열에서는 등록 목록에서 RUN 파일 하나만 일시적으로 제외한 뒤 다시 넣었다. 소스 파일은 삭제하지 않았다. 이때 다른 파일의 이전 등록을 유지해도 누락이 해소됐다. 모의 실험의 등록 해제 방식은 인게임 조작 절차가 아니다.

## 명령과 Registry 전수 대조

PXT에 등록된 TS 파일 162개의 네임스페이스별 export 함수 선언을 수집하고 각 네임스페이스에 대한 실제 언어 서비스의 추천 목록과 대조했다. 블록 수는 block 메타데이터를 가진 함수에서 blockHidden, hidden, advanced, deprecated 대상을 제외했다. 도구상자의 표시 위치와 JavaScript에서 호출하는 이름 공간은 다를 수 있다.

| 대상 | 기준 수 | 이전 등록 유지 시 누락 | 새로 등록 시 누락 |
|---|---:|---:|---:|
| COMMAND 블록 전체 | 441 | 13 | 0 |
| 그중 RUN | 111 | 13 | 0 |
| 그 외 COMMAND | 330 | 0 | 0 |
| Registry 라이브러리 블록 | 8,277 | 0 | 0 |
| 그중 자동 생성 파일의 블록 | 8,239 | 0 | 0 |
| 기타 공개 블록 | 82 | 0 | 0 |
| 공개 enum의 선택값 | 1,516 | 8 | 0 |

라이브러리 17개 이름 공간에는 아이템 1,562개, 블록 1,237개, 엔티티 145개, 사운드 2,102개 등이 포함된다. 수치는 직접 입력·보조 블록을 포함한 함수 수다. 고유 Minecraft ID의 수와 다르다. 0.0.49 → 0.0.50에서 생성 파일은 바뀌지 않았다. 다른 업데이트에서 Registry 파일 내용이 바뀔 경우에는 같은 현상이 가능한지 별도로 확인해야 한다.

네임스페이스 export 함수 9,859개 중 새로 등록해도 추천되지 않는 44개는 모두 소스에 hidden=true가 설정된 조회·진단용 함수다. QueryReadback 14개, MCFunctionLiveQuery 14개, RuntimeBridge 8개, Preview 8개다. blockHidden만 지정한 경우와 구별한다. 기존 등록을 유지하면 이 44개에 신규 Agent 함수 12개와 abilitySet이 추가로 빠졌다. RunAbility, AgentRunAction, AgentRunSlotQuery에 속한 값 8개도 이 조건에서만 누락됐다. **abilitySet과 선택기 누락은 아직 실게임에서 확인되지 않은 예측**이다.

## 오프라인 재현 절차

[검사 스크립트](../tests/dev/completion_audit.cjs)는 개발용이다. MakeCode 프로젝트의 pxt.json.files에는 추가하지 않는다.

1. Node 24, [TypeScript 4.8.3](https://github.com/microsoft/TypeScript/blob/v4.8.3/lib/typescript.js), Microsoft PXT 커밋 a124ae650d9a0e3ef8ec0fc8237ed8b1883f33e3의 pxteditor/monaco.ts와 webapp/src/tsworker.ts를 준비한다. 스크립트가 두 파일의 Git 객체 ID를 확인한다.
2. 이 문서와 검사 코드가 있는 확장 저장소에서 실행한다. 두 번째 인수는 v0.0.49 소스 디렉터리다. 생략하면 새로 등록하는 검사만 실행한다. typescript 모듈을 사용할 수 있으면 CBX_TYPESCRIPT를 생략해도 된다.

```sh
CBX_TYPESCRIPT=/path/to/typescript.js node tests/dev/completion_audit.cjs /path/to/pxt /path/to/extension-0.0.49
```

3. 결과는 각 조건별 JSON 한 줄로 출력한다. 같은 경로를 유지한 대조에서 13개가 빠지는 것이 재현 조건이다. 새 등록에서 예기치 않은 누락이 있으면 검사 실패다.

공식 syncModels 함수와 TypeScript 작업자 코드를 사용하고, Monaco 파일 등록소와 부모 작업자, 패키지 목록은 모의 구현했다. 언어 서비스는 확장 TS만 읽는다. Minecraft 기본 라이브러리, 실제 편집기 표시 순서·입력 지연, 브라우저 저장소 및 게임 네트워크를 재현하지 않는다. Node 24.24.0에서 세 조건과 기존 typed_run_name, education_execute_run, dialogue_initiator_binding 회귀 검사를 통과했다.

## 인게임 QA 요청서

**상태 NOT_RUN** · 편집기에서만 확인한다. 행동팩 변경, 명령 실행, 학생 접속, Agent 제거가 필요 없다.

- 기존 CBX QA 월드와 UsedThis만 사용한다. 기존 사용자 승인이 적용되는 CBX TEST에서 진행할 경우 월드 예외를 명시한다. 확장 참조 v0.0.50과 자동완성 이상을 관찰한 기기·버전·프로젝트를 확인한다. 새 프로젝트 생성, 재가져오기, 초기화, 캐시 삭제, 버전 변경 금지.
- 원본을 보관하고 프로그램 실행을 멈춘다. 테스트 입력은 한 줄씩 임시로 작성한다. 마침표 뒤 전체 제안과 접두어를 입력한 뒤의 후보를 구분한다. 목록이 길면 정확한 함수명까지 더 입력해 확인한다. 제안 목록, 설명, 직접 입력 시 진단을 각각 기록한다. 불완전한 표현은 즉시 지우고 실행하거나 블록으로 변환하지 않는다.

| ID | JavaScript 입력 | 새 등록 시 기대 |
|---|---|---|
| J01 | MCFunctionExecuteRun.agent | agentInteract 외 agentCreate, agentMoveOrAct, agentQuerySlot, agentGetPosition 등 13개 |
| J02 | ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.agent | 두 번째 인수에서도 J01 후보 확인 |
| J03 | MCFunctionExecuteRun.agentGetPosition() | 함수명에 마우스를 올렸을 때 Command.ExecuteRunValue 반환형 확인 |
| J04 | MCFunctionExecuteRun.ability | abilityMayfly와 abilitySet 모두 확인 |
| J05 | MCFunctionExecuteRun.AgentRunSlotQuery. | GetItemCount, GetItemDetail 확인 |
| J06 | MCFunctionExecuteRun.AgentRunAction. 및 MCFunctionExecuteRun.RunAbility. | Move, Attack, Destroy, Till 및 Mute, WorldBuilder 확인 |
| J07 | Command.agent 및 MCFunctionExecuteRun.schedule | 기존 agentGetPosition, agentQuerySlot 및 scheduleDelayAdd, scheduleCancel 확인 |
| J08 | MCFunctionItemLibrary.cyan 및 MCFunctionBlockLibrary.cyan | 각자 cyanTerracotta 확인 |
| J09 | MCFunctionEntityLibrary.sli 및 MCFunctionSoundLibrary.ambientBasalt | slime 및 ambientBasaltDeltasAdditions 확인 |

1. **현재 세션**에서 먼저 J01~J09를 기록한다. 이미 종료된 세션은 당시 상태 미확인으로 남긴다. 이전 5edb57d의 화면과 이번 관찰을 구분한다.
2. 임시 입력을 지우고 저장을 확인한다. Code Builder를 닫았다가 동일 프로젝트를 열어 J01~J06을 다시 확인한다. 이 조작이 등록 정보를 새로 만든다고 단정하지 않는다.
3. 계속 누락되면 저장과 세션 종료 가능 여부를 확인한 뒤 전용 QA 환경에서만 Education을 정상 종료·재실행하고 같은 월드·프로젝트에서 J01~J09를 비교한다. 다른 참가자의 세션을 끊거나 저장되지 않은 작업을 잃을 우려가 있으면 이 단계만 BLOCKED로 처리한다.
4. 매 단계 원본 복원 여부를 확인한다. 별도 QA 보관소의 MAKECODE_COMPLETION_RESULT_KO.md에 환경, 단계별 후보·설명, 스크린샷, 복원 상태를 기록한다.

같은 프로젝트를 다시 연 뒤 신규 함수와 선택기가 함께 돌아오면 이전 등록이 남았다는 가설을 지지한다. 처음부터 정상이면 재현되지 않았다고 기록한다. 완전 재시작 후에도 누락되면 해당 빌드의 확장 참조, 편집기 진단, 기존 함수와 Registry 대조 결과를 함께 전달한다. 자동완성 문제로 행동팩을 교체하지 않는다.
