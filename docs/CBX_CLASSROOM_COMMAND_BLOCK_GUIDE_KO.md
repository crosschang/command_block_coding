# Minecraft Education 커맨드 블록 코딩 수업 안내

첫 수업의 목표는 학생이 **누가 실행할지, 어떤 조건에서 실행할지, 결과를 어디서 확인할지** 설명할 수 있게 하는 것이다. 40분 수업을 예로 들었다. 학급의 MakeCode 경험에 맞춰 실습 시간을 조정한다.

다른 명령을 수업에 추가할 때는 [전체 명령군 수업 적용 범위](CBX_CLASSROOM_COMMAND_COVERAGE_KO.md)에서 시험한 동작과 필요한 환경을 확인한다.

## 교사 준비

- 수업 월드에 안정 행동팩 `CBXBridgeScopedQueries_v0.0.12.mcpack`을 가져와 활성화한다. 대화 미리보기를 NPC 스타일로 보여줄 경우 `CBXClassroomDialogueUI_v1.0.1.mcpack`도 같은 월드의 리소스팩에서 활성화한다.
- Code Builder에서 MakeCode를 열고 확장 메뉴에서 `https://github.com/crosschang/command_block_coding`을 검색해 추가한다. 준비한 수업 프로젝트를 학생에게 전달할 경우 같은 확장 소스가 반영됐는지 확인한다.
- 교사용 시험 입력으로 메시지 한 줄과 조건 실행을 대조한다. 학생이 쓸 계정에서도 수업 명령의 권한을 확인한다. 월드의 설정 변경·운영자 명령은 교사 시연 범위에서 다룬다.

**Education을 업데이트한 뒤에는** 수업 전에 행동팩이 로드되는지, 메시지와 조건 실행이 되는지 확인한다. 대화 수업이라면 버튼 선택과 씬 전환도 한 번 확인한다. 새 Education 버전에서 팩의 Script API 호환성을 점검하는 절차는 [개발 인수인계 문서](CBX_RUNTIME_QA_HANDOFF_KO.md#minecraft-education-업데이트-후-호환성-확인)에 있다.

## 학생 설명

| 용어 | 게임에서 보는 뜻 |
| --- | --- |
| MakeCode 블록 | 명령의 대상과 값을 그림 블록으로 조립한다. JavaScript로 전환하면 같은 동작의 코드가 보인다. |
| `@s` | 이 명령을 실행하고 있는 대상이다. 이번 실습에서는 채팅 입력을 한 플레이어 자신이다. |
| 태그 | 플레이어 또는 개체에 붙이는 이름표다. 같은 태그가 있는 대상만 골라낼 수 있다. |
| `EXECUTE … RUN …` | 앞에서 실행 조건이나 위치를 정하고, 조건을 만족하면 `RUN` 뒤의 명령을 실행한다. |
| 브릿지 행동팩 | MakeCode가 보낸 명령을 게임에서 실행하고 결과를 알려주는 행동팩이다. |

## 40분 실습

| 시간 | 활동 | 확인 |
| --- | --- | --- |
| 5분 | Code Builder를 열어 프로젝트를 실행하고 `classhello`를 입력한다. | 채팅에 안내가 한 번 보인다. |
| 10분 | `classon`으로 자신에게 태그를 붙이고 `classcheck`를 입력한다. | 태그 조건이 맞을 때만 통과 메시지가 보인다. |
| 10분 | `classoff`로 태그를 떼고 같은 `classcheck`를 입력한다. | 게임에서 대상은 그대로이며 통과 메시지가 생략된다. 학생이 달라진 조건을 설명한다. |
| 10분 | 메시지나 태그 이름을 바꾸고 결과를 예측한 뒤 실행한다. | 블록과 JavaScript를 왕복해 같은 조건이 유지되는지 확인한다. |
| 5분 | 교사와 함께 `@s`, 조건, 실행 명령, 채팅 결과를 차례로 짚고 태그를 제거한다. | 학생이 한 문장으로 자신의 블록 동작을 설명한다. |

### 붙여 넣을 코드

MakeCode의 JavaScript에서 추가한 뒤 블록으로 전환한다. 게임에서 실행하고 아래의 채팅 입력은 슬래시 없이 입력한다.

```typescript
player.onChat("classhello", function () {
    Command.say("커맨드 블록 코딩 시작")
})

player.onChat("classon", function () {
    Command.tag(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        Command.tagAdd("cbx_class_ready"))
})

player.onChat("classcheck", function () {
    ExecuteOne.execute(
        Command.executeIfEntity(Command.ExecutePolarity.If,
            MCFunctionFields.targetSelector(MCFunctionFields.self(
                MCFunctionFields.addTagFilter("cbx_class_ready", false, MCFunctionFields.noSelectorCondition())
            )),
            Command.executeEnd()
        ),
        MCFunctionExecuteRun.say("준비 조건 통과")
    )
})

player.onChat("classoff", function () {
    Command.tag(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        Command.tagRemove("cbx_class_ready"))
})
```

## 다음 차시와 진행 중 확인

- **대화 선택 만들기.** 두 씬과 버튼 하나로 시작한다. 버튼을 누르면 명령이 실행되고 다음 씬이 열리는 것을 확인한다. 이후 버튼을 늘려 최대 6개까지 구성한다. MakeCode의 대화 미리보기는 현재 프로젝트의 장면을 수업 월드에서 확인하는 기능이며, 실제 NPC 장면 배포에는 별도 장면 파일이 필요하다.
- **조회 결과 읽기.** 점수·태그·접속자처럼 게임이 제공하는 결과는 채팅에서 대조한다. 안정판의 TICKINGAREA·LOCATE에서 조회 불가 안내가 보이면 표시된 게임 기본 명령으로 확인한다.
- **결과가 늦을 때.** 채팅 입력을 한 번 보내고 결과를 기다린다. 같은 입력을 보내기 전에 태그·점수·대화 상태를 확인한다. `CHUNK_ACCEPT`는 수신, `DONE`은 실행 완료 응답이다. 수업에서는 채팅 응답과 실제 게임 변화를 함께 확인한다.
