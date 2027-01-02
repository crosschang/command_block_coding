# RUN 원블록 및 하위 동작 전수 조사 (2026-12-29)

## 조사 범위와 결론

- 확장자: `crosschang/command_block_coding` master, 기준 커밋 `2edfb5229324fa2d74d73c2ec6f2a706be3953ae`, `pxt.json.version=0.0.44`.
- PXT 등록 파일 중 생성 Registry/라이브러리를 제외한 명령·AST·필드·컴파일러·검증기·Preview·프로젝트 관련 TypeScript 124개를 확인했다. 일반 COMMAND 실행 블록, 원블록 RUN 값, C자형 캡처, 중첩 EXECUTE, 기존 QA 원장 및 실행 제한을 대조했다. 최신 소스의 도구상자 회귀 검사 정의와 메타데이터를 비교했으며, 공식 PXT 실행이나 인게임 검증을 새로 수행하지 않았다.
- 도구상자 계약: COMMAND 전체 414개(보조 입력 포함), EXECUTE 118개 = C자형 17 + 원블록 조립 17 + RUN 값 84. 84개에는 RAW COMMAND 값 1개를 포함한다. 입력 도우미/선택자와 실행 명령 값은 별개로 센다.
- AST CommandKind 총 82종 = RUN 값으로 표현 가능한 65종(RAW 포함) + 중첩 EXECUTE 조립 1종 + 주석(비실행) 1종 + 전용 RUN 값 부재 15종. 기존 RAW를 통한 임의 문자열 입력은 구조화 지원에 포함하지 않는다.
- 15종의 전용 RUN 부재 중 일반 명령 후보 6종, GameTest 개발용 1종, 내보내기 전용 3종, 호스트/관리자 채팅 전용 5종. 일부 종류는 의도적으로 제외되므로 15종 전부를 새 블록으로 만들지 않는다.
- 앞서 추가한 TELLRAW, TITLE, TITLERAW, REPLACEITEM은 현재 공개 RUN에 있으므로 추가 대상에서 제외. 실제 편집기 연결 및 실게임 검증은 별도.
- 이번 조사에서는 행동팩·확장자 TS·PXT 버전·Registry·릴리즈를 수정하지 않는다. 증거의 PASS는 과거의 특정 경로 및 입력에 한정한다.

## 1. 범주별 현재 RUN 값과 누락

| RUN 그룹 | 공개 RUN 수 | 현재 연결된 명령/하위 동작 | 확인된 빈 부분 |
|---|---:|---|---|
| 메시지·대화 | 8 | SAY, TELL(별칭 포함), TELLRAW, TITLE(표시·clear/reset/times), TITLERAW(동일 제어), ME, HUD, DIALOGUE(open/change) | 이전 3종 누락 해결됨. LANG/NEXT와 정적 JSON은 별도 QA |
| 플레이어·이동 | 10 | TP(자기/지정 대상, 방향과 안전 검사), SPAWNPOINT(생략/대상/좌표), CLEARSPAWNPOINT, SETWORLDSPAWN, SPREADPLAYERS, GAMEMODE, INPUTPERMISSION set, CONTROLSCHEME set/clear | INPUTPERMISSION query |
| 인벤토리·아이템 | 7 | GIVE, CLEAR, REPLACEITEM(블록/엔티티 슬롯, keep/destroy·개수·data·components), ENCHANT, LOOT(5 목적지/3 출처/도구), RECIPE, XP | 추가 결손 확인되지 않음 |
| 엔티티·전투 | 10 | SUMMON 간단/고급(이름·좌표·회전·대상/좌표 바라보기·spawn event), KILL, EFFECT(apply/clear), DAMAGE(일반/공격자), EVENT, RIDE(5종 동작), MOBEVENT(조회/설정), PLAYANIMATION | SUMMON 일반 블록의 선택적 옵션을 RUN의 간단/고급 형태로 구성할 수 있음. 전수 게임 검증과 동일하지 않음 |
| 건축·탐험 | 12 | SETBLOCK, FILL(처리 방식), CLONE(마스크/모드), STRUCTURE(save/load/delete 및 옵션), PLACE(feature/rule/jigsaw/structure), LOCATE(biome/structure, 구조물 new-chunks 옵션) | TICKINGAREA 전체 |
| 월드·환경 | 8 | GAMERULE(목록/조회/설정), DIFFICULTY, TIME(set preset/set ticks/add/query), DAYLOCK(선택 값), WEATHER set, TOGGLEDOWNFALL | WEATHER query |
| 카메라·시각 | 9 | CAMERA(공통 CameraActionValue: set, spline, clear, fade, entity, fov), CAMERASHAKE add/stop, AIMASSIST set/preset/clear, FOG push/pop/remove, PARTICLE | 기존 공통 action 입력을 사용하므로 하위 동작별 새 RUN을 중복 추가하지 않음 |
| 음향 | 3 | PLAYSOUND, STOPSOUND, MUSIC(재생·대기열·정지·볼륨 등 공통 action) | 추가 결손 확인되지 않음 |
| 스코어보드·태그·조회 | 3 | SCOREBOARD(공유 action: objectives/players, 비교·연산·목록·random 등), TAG add/remove/list 및 전용 tagList | TESTFOR 계열, LIST |
| 함수·자동화 | 2 | FUNCTION, SCRIPTEVENT | SCHEDULE, GAMETEST, SCRIPT(제한) |
| 교육 명령 | 11 | ABILITY mayfly, WORLDBUILDER, IMMUTABLEWORLD true/false, REMOVE, AGENT interact, CODEBUILDER navigate/reset, TAKEPICTURE(3종 source), RESOURCEURI 설정/대상 비우기/전체 해제 | ABILITY 다른 능력/조회, IMMUTABLEWORLD 생략 조회, AGENT 나머지 21개 동작, CODEBUILDER 추가 옵션, RESOURCEURI Show는 의도적 차단 |
| RAW | 1 | RAW COMMAND | 전용 typed RUN을 대신하지 않음. `@initiator` 우회 경로로 사용하지 않음 |
| 서버·관리 | 0 | 없음 | PACKSTACK은 조회 후보. 나머지 관리자 명령은 제한 확인 필요 |
| 합계 | 84 | 65종 AST | 중첩 EXECUTE는 원블록 조립 값 별도. 주석과 RELOAD는 실행 값으로 추가하지 않음 |

일반/원블록이 서로 다른 함수명이나 인수 조합을 갖더라도 같은 AST를 구성하면 누락으로 세지 않았다. 예: SUMMON 간단/고급, TP 자기/대상, DAMAGE 일반/공격자, TIME preset/ticks, STRUCTURE save/load/delete. 공통 옵션 객체를 재사용하는 CAMERA·SCOREBOARD·LOOT 등의 상세 동작도 동일한 기준이다. C자형 RUN은 기존 Command 문장 블록의 AST를 캡처하므로 원블록 전용 값이 없는 것과 C자형에서 구성되지 않는 것은 별개다. 실행 제한은 중첩 EXECUTE 및 RAW의 leaf(최종 명령)에도 적용된다.

## 2. 전용 RUN 값이 없는 15개 AST 종류

### A. 일반 명령 — 기존 COMMAND와 동일한 typed 값 후보 6종 + INPUTPERMISSION 부분 누락

| AST / 명령 | 일반 COMMAND의 동작 | 과거 QA | 제안 RUN 값 수 |
|---|---|---|---:|
| WeatherQuery / WEATHER query | 현재 날씨 조회 | QA-06-023~026: 안정판 UNAVAILABLE/OBSERVED/SAVED, 베타 CURRENT 구분 확인. RUN 스코프 및 실제 환경은 재검증 | 1 |
| InputPermission (기존 kind) / INPUTPERMISSION query | 대상, 권한 종류, 상태 필터 생략/enabled/disabled | QA-08-069~070 일반 블록 조회 PASS; RUN set은 이미 있음 | 1 |
| TestFor / TESTFOR | entity, testforblock(상태 옵션), testforblocks(모드 생략/all/masked) | QA-05-001~005 일반 브릿지 일치·불일치 PASS, 조건형 EXECUTE의 해당 QA와 별개 | 1 |
| ListPlayers / LIST | 접속자 목록 | QA-06-004~005 일반 브릿지 명단/인원 PASS | 1 |
| PackStack / PACKSTACK | server/client × 기본·verbose·verbose exclude-vanilla | QA-06-006~011 개수 비교 PASS, 이름·UUID·버전 상세를 Preview에서 직접 반환한 것은 아님. scoped EXECUTE 컴파일/조회 모의 테스트 소스 존재 | 1 |
| TickingArea / TICKINGAREA | add(직사각형/원, 이름·preload 생략), remove(이름/좌표), remove_all, list(현재/전체 차원), preload(이름/좌표 조회 또는 bool 설정) | QA-07-003~014: add/remove/설정 PASS, list 및 preload 조회는 DONE과 바닐라 대조만 확인되어 조건부 | 5 |
| Schedule / SCHEDULE | delay add(단위 생략/T/S/D, 기본/replace/append), cancel(전체/시간/영역의 함수 예약), area add(직사각형/원/이름), area clear named(함수 생략/명시) | QA-07-015~029: 다수 일반 실행 PASS, 정확한 발화 틱·이미 로드된 영역·대기 예약 취소는 불완전 | 4 |
| 소계 | 6개 새 AST 종류 + 기존 kind의 조회 1개 | 일반 COMMAND 근거는 RUN 실게임 PASS가 아님 | 14 |

14는 새 UI의 예상 블록 수이며 확정 구현 수가 아니다. 기존 1:1 또는 통합 COMMAND 입력 형태를 유지할 경우의 수를 기록했다. 기존 코드에서 `MCFunctionRuntime.isBridgeDisplayQuery`가 WEATHER query, INPUTPERMISSION query, TESTFOR, LIST, PACKSTACK, TICKINGAREA list/preload query를 이미 분류하고 `displayQueryLeaf`가 중첩 EXECUTE의 최종 AST를 찾아낸다. 따라서 이 후보들의 추가를 위해 새로운 조회 전용 프로토콜을 설계하거나 숨겨둔 Preview 조회 도우미를 다시 공개할 이유는 현재 확인되지 않았다. 다만 실행 경로의 실제 성공은 별도 QA이다.

SCHEDULE QA-07-028의 과거 실패는 함수 생략 시 SCHEDULE_FUNCTION_INVALID였음. 최신 Validator는 AreaClearNamed일 때 함수 ID 생략을 허용하며 Compiler는 이름만 출력한다. 소스상 차단 원인이 수정된 상태지만 대기 중인 예약을 실제로 취소하는 재시험은 필요하다. 함수 호출과 예약의 실제 대상은 활성 행동팩의 설치된 함수이며, MakeCode 메모리 정의만으로 게임이 예약한 함수 파일이 존재한다고 가정하지 않는다. remove_all 및 예약 취소는 QA 전용 영역/함수로만 안전하게 검증한다.

### B. GAMETEST — 별도 개발용 1종

기존 공개 COMMAND 6개가 다음 10가지 AST 동작을 다룬다.
- Create(크기 선택), Run, RunRepeated(횟수/실패 시 중단/회전 단계)
- RunSet, RunSetUntilFail, RunThis, RunThese
- Position, StopAll, ClearAll

QA-11-001~012: 바닐라/브릿지 단독 게임 테스트 실행 및 중단 대표 사례 PASS, Create 조건부, Position 조회 반환 실패. `execute … run gametest …`와 DIALOGUE 버튼 경로의 증거는 확인하지 못했다. 시험 전용 팩/별도 시험 세계를 사용해야 하며 일반 학생용 RUN에는 우선 추가하지 않는다. 필요성과 실제 RUN 지원을 확인한 뒤 개발용 그룹으로 별도 검토한다.

### C. 실행 제약으로 의도적 미노출 8종

| AST 종류 | 일반 명령 | 현재 `previewRestriction` | 처리 |
|---|---|---|---|
| Kick | KICK 대상·이유 | ExportOnly | 현재 Preview RUN/DIALOGUE에 노출하지 않음 |
| Operator | OP/DEOP | ExportOnly | 동일 |
| PermissionSet | PERMISSION SET(등급 생략/visitor/member/operator) | ExportOnly | 동일 |
| SetMaxPlayers | SETMAXPLAYERS | GameChatOnly | 호스트 게임 채팅 경로 유지 |
| WsServer | CONNECT/WSSERVER | GameChatOnly | 관리자 게임 채팅 경로 유지 |
| ScriptDiagnostics | SCRIPT diagnostics start/stop | GameChatOnly | 기존 제한 유지 |
| ScriptDebugger | SCRIPT debugger connect/listen/close | GameChatOnly | 기존 제한 유지 |
| ScriptProfiler | SCRIPT profiler start/stop | GameChatOnly | 기존 제한 유지 |

`RELOAD`는 AST 종류가 별도로 없고, 현재 COMMAND 함수 자체가 아무 명령도 캡처·실행·내보내지 않는 표시 전용 블록이다. 주석과 함께 실행 RUN 대상에서 제외한다. 기존 RAW 경로를 사용해 제약을 우회하지 않는다. 향후 파일 내보내기 전용 조립은 Preview 제약과 분리해 별도 검증 후 결정한다.

## 3. 이미 존재하는 RUN의 하위 동작 누락 (교육 명령)

교육 명령 추가 기준은 기존 `EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md`의 실게임 `execute … run` 효과 입증 원칙을 그대로 따른다.

| 가족 | 이미 제공 | 추가 검토할 하위 동작 및 증거 |
|---|---|---|
| ABILITY | mayfly true/false | mute, worldbuilder true/false, 지정 능력/전체 조회. 일반 QA-09-033/034 실제 mayfly 조작 PASS, 조회 QA-09-031/032 실패. 최신 Validator는 전체 조회의 인수 생략을 허용하지만 읽기 반환 자체는 미검증. 기존 사용자 정의 문자열 ID를 차단하지 않는 일반 AST 보존. |
| IMMUTABLEWORLD | true/false | 생략 조회. QA-09-036 단독 실행 후 상태 유지 및 바닐라 조회 PASS, RUN 조회 값 미확인. |
| AGENT | INTERACT 방향 선택(실증은 앞 방향 NPC 경로) | 22개 AST 동작 중 21개 남음: 아래 세부 목록. 직접 MakeCode 경로의 성공을 RUN으로 확대하지 않는다. |
| CODEBUILDER | NAVIGATE 대상/autoOpen/URL, RESET | NAVIGATE의 lock(preserve/on/off), editor(preserve/blocks/JavaScript/Python), language(preserve/ko/en) 옵션. 일반 QA-09-025~026 PASS, RUN 경로 미확인. autoOpen=false는 이미 입력이 있지만 RUN 효과 미확인. RESET은 별도 시험 프로젝트/백업이 있을 때만. |
| RESOURCEURI | default/named URI 설정·대상 비우기·clear | Show(목록)는 누락이 아닌 의도적 차단. QA-10-011/013/015에서 조회처럼 실행하면 링크가 삭제 또는 비활성화됨. 최신 Validator RESOURCEURI_QUERY_UNSUPPORTED로 Show 차단. 대상/URI 생략은 이미 명시적 clear-target 블록으로 분리돼 있으므로 새 조회 블록을 추가하지 않는다. |
| WORLDBUILDER, REMOVE, TAKEPICTURE | 현재 일반 동작의 공개 RUN 존재 | 추가 하위 동작 누락 확인되지 않음. 기존 실제 효과 검증과 원블록/브릿지 경로 미검증 구분. |

AGENT 세부 조사: `commands/agent.ts`의 22개 AgentAction.
- 기존 1: Interact (QA-09-005, NPC의 execute as initiator에서 실제 램프 점등).
- 이동·행동 12개: Move, Turn, Teleport, Attack, Destroy, Place, Till, Collect, Transfer, SetItem, Drop, DropAll. QA-09-002~014의 해당 일반 동작 PASS, RUN은 미확인.
- 생성 1개: Create (QA-09-001 조건부; Code Builder C 키 및 기본 조회 경로, RUN 직접 생성 미확인).
- 조회 8개: GetPosition, Detect, DetectRedstone, Inspect, InspectData, GetItemCount, GetItemSpace, GetItemDetail. QA-09-015~022 최초 기록은 조건부/실패였으나 12-20 후속 실제 단독 Agent API 8종 PASS(통합 원장 §3). 실제 RUN에서 올바른 실행자의 반환값 및 거짓 조건의 미실행은 미확인으로 신규 RUN 추가 보류.
- 기존 일반 COMMAND의 13개 블록처럼 action 선택기와 공통 입력을 재사용한다. 21개 동작을 21개 블록으로 각각 노출할 필요가 없다. 기존 interact reporter ID는 보존한다.

## 4. 중복 추가를 피할 공통 옵션/경계

- `ExecuteOne.command`가 중첩 EXECUTE 값을 이미 만든다. `ExecuteC.clause` 또는 원블록의 기존 positioned as/rotated as/블록 상태 조건 조립을 사용한다. 이는 RUN 명령의 누락이 아니다. EXECUTE 조건 QA-05-022/023 점수 비교/범위의 과거 실패는 별도 회귀 이슈로 남긴다.
- `Command.ExecuteRunValue`를 공유하는 DIALOGUE 버튼/OPEN/CLOSE 정의와 정적 JSON 생성에서 새 AST를 재사용해야 한다. RUN 값 자체가 실행되어서는 안 된다. 라이브 DIALOGUE는 일반 EXECUTE Preview의 출력 조회와 별개다. 버튼에서 호출하더라도 동일한 조회 응답·LANG 번역·initiator 결속이 자동으로 지원된다고 표시하지 않는다.
- GIVE/SETBLOCK/FILL 등의 기본값과 Native ID 데이터 처리, 선택적 인수, 이미 공유하는 AST 생성기 및 원래 블록 ID를 유지한다.
- 기존 `weatherDuration` 블록 ID는 과거 seconds 명칭을 유지하나 최신 라벨/Validator는 ticks이다. 옛 QA-02-026 실패를 새 RUN 가설로 재분류하지 않는다.
- 기존 숨김 호환 함수 및 RAW 보존; UI의 대형 탐색 구조를 임의 변경하지 않는다.
- 전체 지원 범위는 현재 Extension이 구현한 명령에 한정한다. 전체 Minecraft 명령 목록이나 공식 Education 버전별 새 명령 지원을 조사한 표라고 표시하지 않는다.

## 5. 개발 순서 제안

1. **1차 — 조회 RUN 5종**: WEATHER query, INPUTPERMISSION query, TESTFOR 통합, LIST, PACKSTACK. 기존 조회 AST와 `displayQueryLeaf` 재사용. PACKSTACK은 상세값 제한을 유지. 새 출력 도우미 없이 기존 구조로 처리 가능한지 모의 검사. 실제 scoped 조회 QA(I12) 포함.
2. **2차 — 영역/예약 RUN 9종**: TICKINGAREA 5개, SCHEDULE 4개. 기존 옵션·공통 생성기와 Validator/Compiler 사용; 생략/false/0, 차원 및 함수 입력 구분. 기존 과거 실패/조건부 케이스를 QA에서 분리. 특히 대기 중인 예약 취소 원복.
3. **3차 — 교육 명령 하위 동작**: AGENT 이동·행동 등, ABILITY, IMMUTABLEWORLD, CODEBUILDER 옵션은 먼저 기존 기록으로 실제 RUN 효과가 증명된 범위를 추려냄. 추가 증거가 없는 동작은 검증 요청서로 모으고, 확정 전 RUN 블록에는 넣지 않는다. GAMETEST는 별도 개발용 검증. RESOURCEURI Show와 실행 제한 8종은 제외.
4. 단계별 기존 COMMAND와 RUN의 AST/컴파일 문자열 대조, 미실행 값 검사, 인수 생략, KO/EN/JA 표시·도움말, PXT 실제 Blockly 연결 및 JS↔Blocks 회귀. 새 TS가 필요하면 pxt.json.files 등록 여부만 검토; version은 사용자 관리.
5. LANG 연결 문제는 별도 변경 묶음으로 정리. Core PowerShell 전체 재생성·정적 검사 이후 기존 행동팩 v0.0.28 유지 상태에서 인게임 통합 QA 시작 전 사용자에게 알림. 조사만으로 인게임 결과를 PASS 처리하지 않는다.

## 근거 파일 (기준 SHA 고정)

- [pxt.json](../pxt.json), [src/ast/command.ts](../src/ast/command.ts), [RUN 원블록](../src/blocks/c3_execute_run_blocks.ts), [TAG LIST RUN](../src/blocks/c3_tag_list_run_blocks.ts), [EXECUTE 형태 및 캡처](../src/blocks/execute_shape_namespaces.ts).
- [도구상자 계약 및 84개 RUN 목록](../tests/dev/command_navigation_regression.cjs), [최근 RUN 4종과 선택자 QA](RUN_REPORTER_COMPLETION_QA_KO.md).
- [실행 라우팅·조회·제한](../src/preview/runtime_dispatcher.ts), [조회 회귀](../tests/SESSION_COMMANDS_REGRESSION.cjs), [범위 조회 모의 테스트](../tests/dev/chunk_functionfile_runtime_mock.cjs).
- 일반 COMMAND: [simple command](../src/blocks/simple_command_blocks.ts), [world search](../src/blocks/world_search_blocks.ts), [session](../src/blocks/session_command_blocks.ts), [area/schedule](../src/blocks/area_schedule_blocks.ts), [Agent](../src/blocks/agent_blocks.ts), [GameTest](../src/blocks/gametest_blocks.ts), [C4](../src/blocks/c4_help_blocks.ts).
- [실게임 QA 원장](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv), [교육 명령 RUN 실증 근거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md). 기준자료에 존재하는 단독 실행·모의·바닐라 RUN·브릿지 실게임을 서로 같은 판정으로 승격하지 않았다.

## 6. 2026-12-30 진행 상태 갱신

위 전수 조사 수치는 조사 시점(0.0.44)을 보존한다. 최신 통합 원장의 1~4차 QA/구현 기록을 기준으로 일반 후보 14개 중 14개 전용 RUN 구현(84→98). 이번 신규는 PACKSTACK 1개, SCHEDULE 2개, TICKINGAREA 1개다. PACKSTACK의 상세/실제 개수 Preview 제한 유지. 새 4종의 원블록 실게임 및 다국어 확인은 별도 QA 대기이며, 대표 N0/N1 및 기존 C자형 실게임 결과와 구분한다.

함수 생략 이름 전용 취소 RUN은 아직 미검증(기존 일반 COMMAND 문법과 필수 함수 지정 RUN 모두 유지). GAMETEST 개발용 후보와 Education 기존 11개 RUN의 빠진 하위 동작은 별도 후보. 호스트 채팅·내보내기 전용 등 제외된 명령은 검증 없는 신규 RUN으로 추가하지 않는다. LANG/DIALOGUE 언어 연결은 별도 작업이다. 최신 결과와 판정은 [통합 QA 원장](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md) §13을 참조한다.

## 7. 4차 최종 QA 및 안내 수정 갱신 (2026-12-30)

사용자 버전 0.0.49의 신규 원블록 4종은 대표 R02/R03 각각 4/4, R04 2/2 PASS, PACKSTACK R01의 실행/조건은 확인됐으나 실제 목록/개수 반환 제한으로 MIXED 유지. 신규 RUN 한영일 도움말 12/12, 값 11개 왕복, 실게임 오류 차단 8/8 PASS. 일반 후보 14개/14개 구현 및 98개 공개 RUN 유지. 일반 PACKSTACK 안내 및 루트 EXECUTE 오류 현지화 후 최소 화면 재확인만 남았다. 전체 98종 조합·화면을 전수 실게임 PASS로 기록하지 않는다. 함수 생략 이름 전용 취소 RUN, GAMETEST 개발용, 교육 명령 하위 동작, LANG/DIALOGUE는 별도 범위다. [통합 원장 §14](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md) 근거 및 제한 참조.

## 8. 일반 RUN 마무리 및 교육용 하위 동작 결정 (2026-12-30)

- `5eddd7b`의 문구 변경 후 화면 최소 재확인은 사용자가 생략 승인(NOT_RUN / WAIVED). 이전 실게임 결과 및 수정본 정적 검사 유지, 추가 화면 PASS는 기록하지 않음. 일반 RUN 14개 추가 후보 마무리, 전체 98종 및 교육 11종 유지. PACKSTACK MIXED 등 제한 유지.
- 교육용 나머지 동작은 기존 QA·최신 AST 및 Compiler 대조 결과 신규 RUN 실제 효과 증거가 부족하여 구현 전 HOLD. AGENT 단독 8종 조회는 12-20 보완 PASS로 정정하되 RUN 반환값 PASS는 아님. [집중 QA 요청서](EDUCATION_EXECUTE_RUN_REMAINING_QA_REQUEST_KO.md)의 A(이동·행동/권한)부터 시행하고 B(조회), C(CODEBUILDER)는 분리한다. 실제 검증된 하위 동작만 기존 공통 입력을 재사용해 구현 후보 확정. 행동팩·확장/PXT 버전 미변경.

## 9. Education 원블록 추가 (2027-01-02)

[통합 근거 §16](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md#16-education-후속-qa-통합-2027-01-02) · [인게임 검증 절차](EDUCATION_RUN_ONE_BLOCK_QA_KO.md)

| 분류 | 새 MCFunctionExecuteRun 함수 | 블록 | 하위 동작 |
|---|---|---:|---:|
| 방향 선택 | agentMoveOrAct (이동, 공격, 파괴, 경작) | 1 | 4 |
| 방향·위치·생성 | agentTurn, agentTeleport, agentCreate | 3 | 3 |
| 아이템 | agentPlace, agentCollect, agentTransfer, agentSetItem, agentDrop, agentDropAll | 6 | 6 |
| 권한 설정 | abilitySet (mute, worldbuilder) | 1 | 2 |
| 채팅 조회 | agentGetPosition, agentQuerySlot (수량, 상세) | 2 | 3 |
| 합계 | 기존 AGENT INTERACT, ABILITY mayfly와 별도 | 13 | 18 |

- 공개 RUN 98 → 111, 그중 교육용 11 → 24. EXECUTE 하위에는 기존 C자형 17개와 원블록 조립 17개를 포함해 145개를 예상한다. 소스 메타데이터 기준이며 편집기 렌더링은 미검증이다.
- AGENT 22개 동작 중 17개를 전용 RUN으로 조립할 수 있다. DETECT, DETECTREDSTONE, INSPECT, INSPECTDATA, GETITEMSPACE는 일반 블록에 유지한다. 원블록의 동작 선택기는 이 다섯 항목을 포함하지 않는다.
- 기존 AST와 검증·컴파일 경로를 사용한다. RUN 값을 만들 때는 실행하지 않는다. 조회는 0.0.29 통합팩의 EXECUTE 미리보기 채팅 기준이며, 일반 명령의 값 반환이나 대화 버튼에서의 조회로 확대하지 않는다.

## 10. v0.0.50 검증 갱신 (2027-01-02)

[통합 원장 §18](EXECUTE_RUN_QA_CONSOLIDATED_CANDIDATES_KO.md#18-education-원블록-실게임-결과-통합-2027-01-02) 기준, §9의 신규 13블록이 한국어 도구상자에 표시됐다. 18개 하위 동작의 대표 기능을 확인했다. CREATE는 본인 Agent의 재생성, MUTE 해제는 다른 참가자를 대상으로 한 운영자 실행이다. ATTACK은 닭 제거와 드롭을 기준으로 한다. 실제 동시 처리·다른 언어 화면·일부 원복 관찰 범위는 원장을 따른다.

JS에서 신규 Agent 함수의 직접 입력·컴파일·블록 왕복과 자동완성 노출을 구분한다. 자동완성 누락은 [편집기 조사](MAKECODE_COMPLETION_AUDIT_KO.md)에서 관리한다.
