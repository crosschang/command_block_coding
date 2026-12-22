# CBX 통합 브릿지 QA 인수인계

Minecraft Education 1.26.32 기준의 통합 브릿지 재검증을 마쳤다. 수업에는 안정 행동팩 v0.0.12를 사용한다. 베타 행동팩 v0.0.13에서는 PLAYERWAYPOINTS 설정의 양방향 전환까지 확인했다.

## 인수인계에 필요한 파일

| 구분 | 파일과 기준 |
| --- | --- |
| MakeCode 확장 | `command_block_coding`의 `master` 기준 `e1bfb52`, 확장 수정 `f1c80b4`, PXT 0.0.30 |
| 수업용 행동팩 | `ProjectSrc/CBXExecuteBridge/CBXBridgeScopedQueries_v0.0.12.mcpack` |
| 베타 QA 행동팩 | `ProjectSrc/CBXExecuteBridge/CBXBridgeScopedQueriesBeta_v0.0.13.mcpack` |
| NPC 스타일 리소스팩 | `ProjectSrc/CBXLiveDialogue/CBXClassroomDialogueUI_v1.0.1.mcpack` |
| 행동팩 소스 | `ProjectSrc/CBXExecuteBridge/`의 `execution.js`, `preview_queries.js`, `readback_queries.js`, `build_execute_bridge.py`와 `ProjectSrc/CBXLiveDialogue/main.js` |
| 재검증 결과 | [통합 브릿지 QA 기록](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md)과 `ProjectSrc/QA_Evidence/bridge-012/`의 Dive 보고 화면 |
| 시험 코드 | [공통 QA 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_MAIN.ts)와 [수정 브릿지 모의 회귀](../tests/dev/chunk_functionfile_runtime_mock.cjs) |

다른 GPT 세션에 GitHub 저장소를 연결하고, 새 세션에서 `ProjectSrc`를 볼 수 없다면 별도 팩 파일과 필요한 소스·증거를 함께 전달한다. QA 문서와 시험 코드의 새 커밋은 인수인계하는 시점에 확인한다. 팩을 비교할 때는 [QA 기록의 SHA-256](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#v0012-재검증-마감과-다음-작업)과 [베타 팩 식별값](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#베타-행동팩-v0013--playerwaypoints-설정-보완)을 사용한다.

## 실게임 검증 범위

| 항목 | 확인 결과 |
| --- | --- |
| 안정판 통합 실행 | 모던 EXECUTE 표식·접속자 조회, 점수 비교·범위 조건의 참·거짓, 엔티티 대상 TP를 확인했다. |
| 다이얼로그 미리보기 | 버튼 6개, 버튼 한 번에 점수 +1과 다음 씬 전환, 두 번째 명령에서 실패했을 때 뒤 명령과 다음 씬 중단, 취소 시 점수 0을 확인했다. |
| 안정판 조회 | TICKINGAREA와 LOCATE는 실제 값에 접근할 수 없을 때 게임 채팅 확인용 명령을 표시했다. EXECUTE 조건이 거짓이면 조회 표시를 건너뛰고 다음 명령이 실행됐다. |
| 날씨·리소스 URI | 날씨 블록의 틱 표기와 입력 생략, URI 조회·빈 입력의 차단 및 명시적 비우기를 확인했다. 날씨의 정확한 종료 틱과 UI에 드러나지 않는 URI 설정은 관찰 한계로 기록했다. |
| 베타 전용 검증 | 바이옴 좌표의 채팅 출력과 MakeCode 값 반환, PLAYERWAYPOINTS 조회, v0.0.13에서 단독 설정의 양방향 변경을 확인했다. |

## 다음 작업 순서

1. **발행과 배포 시 기준을 고정한다.** 수업용 팩과 UI 팩을 위 파일명으로 안내하고, 베타 팩은 기존 베타 QA 월드에서만 사용한다. 한 월드에 해당 안정판 또는 베타판 한 개를 활성화한다. UI 팩은 대화 외형이 필요한 경우 사용한다.
2. **응답 지연을 별도 재현한다.** 대화 요청의 입력·수신·폼 표시 시각을 나눠 기록한다. 최초 폼 요청에서 15초 지연이 있었고, 다음 성공 사례에서는 준비 표시를 확인하고 실행했다. 같은 요청을 재전송하기 전에 요청 ID와 실제 상태를 대조한다.
3. **기존 전수 QA를 케이스 ID로 이어간다.** STRUCTURE LOAD·EVENT·SCHEDULE은 브릿지 전송 전 입력과 검증부터 확인한다. PLACE·SETMAXPLAYERS·WSSERVER·스크립트 진단은 기본 실행과 브릿지의 실제 동작을 비교한다. 결과만 보여주는 조회는 채팅에, MakeCode가 직접 쓰는 값은 기존 값 반환 경로에 연결한다.
4. **수업과 개발 QA를 분리한다.** 수업은 [교사용 안내](CBX_CLASSROOM_COMMAND_BLOCK_GUIDE_KO.md)의 검증된 기능부터 진행한다. 개발 재시험은 기존 QA 맵·UsedThis를 사용하고, 같은 시작 상태와 기존 시험 코드를 재사용한다.

## Minecraft Education 업데이트 후 호환성 확인

Education을 업데이트하면 사용할 수 있는 Script API 버전과 개별 기능도 달라질 수 있다. 게임 버전, MakeCode 확장의 PXT 버전, 팩 매니페스트의 `@minecraft/server`·`@minecraft/server-ui` 버전은 각각 기록한다. Bedrock의 안정·베타 문서와 버전별 변경 이력에서 후보를 확인한 다음, 새 Education 버전에서 실제로 로드되는 조합을 확인한다. 현 기준은 안정 서버 2.8.0, 베타 서버 2.9.0-beta, UI 2.0.0이다. [Microsoft Script API 버전 정책](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/versioning) · [서버 API 변경 이력](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/changelog?view=minecraft-bedrock-stable)

1. 새 Education 버전으로 기존 QA 맵을 열고 활성 팩과 Beta APIs 설정을 기록한다. 안정 환경에서 먼저 수신기 응답, 모던 EXECUTE, 접속자 조회, 다이얼로그 버튼 명령·씬 전환을 대조한다.
2. 베타 맵에서는 바이옴 조회와 PLAYERWAYPOINTS 설정·조회를 대조한다. 베타 API가 안정판으로 이동했거나 타입이 바뀌었으면 정확한 모듈 버전의 타입과 실게임 결과를 확인한 뒤 의존성을 변경한다.
3. 호환성 확인을 마친 조합으로 행동팩과 수업 안내를 갱신한다. 변경 기록에 Education 버전, 확장 커밋, 팩 버전, Script API 의존성, 재시험 결과를 남긴다.

## 다음 GPT에 전달할 요청

> CBX 확장과 통합 브릿지 작업을 이어받아줘. 이 문서와 통합 브릿지 QA 기록의 마지막 판정부터 읽어줘. 수업용 기준은 안정 v0.0.12, 베타 QA 기준은 v0.0.13, MakeCode PXT는 0.0.30이야. 기존 PASS는 재사용하고 다음 실패 한 묶음만 기존 QA 맵과 UsedThis에서 재현해줘. 수정 전후 입력, 브릿지 응답, 실제 상태, 원복을 QA 문서에 남겨줘.
