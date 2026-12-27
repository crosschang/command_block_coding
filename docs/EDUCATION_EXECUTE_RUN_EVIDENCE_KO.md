# 교육용 명령 EXECUTE RUN 지원 근거 — 2026-12-26

## 추가 기준

바닐라 Education의 `execute ... run <명령>` 실행 성공 기록이 확인된
하위 동작만 EXECUTE 원블록 RUN 명령 값으로 새로 표시한다.
`player.execute()` 직접 실행, 개별 행동팩 브릿지 실행, `execute ... run function`
호출, 정적 컴파일은 각각 별개의 검증 경로다. 원래 COMMAND 블록, C자형
RUN 캡처, Raw 명령 및 기존 API는 수정하거나 차단하지 않는다.

## 기존 증거

| 명령·동작 | 기존 실게임 근거 | 이번 판정 |
| --- | --- | --- |
| AGENT INTERACT | 2026-12-16, Education macOS 1.26.32, QA-09-005. NPC 버튼의 `execute as @initiator at @s run agent interact forward`로 레버·램프 켜짐 확인. NPC에서 agent 단독 호출은 두 상태 모두 꺼짐. | 원블록 추가. 앞 방향 및 NPC 경로 확인, 다른 방향·브릿지 경로 미검증. |
| CODEBUILDER RESET | 2026-06-05 사용자 실게임 보고: 커맨드 블록에서 `execute as @a[tag=map_admin] run codebuilder reset @s` 작동. 원본 게임 버전·캡처 미확보. | 원블록 추가. 학습자 프로젝트 삭제 위험과 실행 경로 차이 안내. |
| CODEBUILDER NAVIGATE | 같은 2026-06-05 사용자 보고: 커맨드 블록에서 navigate @s true URL도 작동. 전체 URL·원본 캡처·게임 버전 미확보. 12-16~17 QA-09-023~027은 개별 브릿지 동작 확인. | 기본 대상·즉시 열기·URL 입력 원블록 추가. 별도 잠금·언어·시작 편집기 옵션은 이번 RUN 블록에 추가하지 않음. autoOpen=false의 RUN 경로는 별도 확인. |
| ABILITY | QA-09-033/034 개별 설정 PASS, 조회 실패 기록. | RUN 미확인, 추가 보류. |
| WORLDBUILDER | QA-09-035 개별 권한 전환·복원 PASS. | RUN 미확인, 추가 보류. |
| IMMUTABLEWORLD | QA-09-036~038 개별 실행 PASS. | RUN 미확인, 추가 보류. |
| TAKEPICTURE | QA-09-028~030 개별 브릿지 사진 결과 PASS. | RUN 미확인, 추가 보류. |
| REMOVE | QA-04-016~017 개별 대상 제거 및 일치 없음 확인. | RUN 미확인, 추가 보류. |
| RESOURCEURI | QA-10-011~016 개별 동작 부분 PASS; 조회와 실제 삭제·빈 링크 설정 차이 존재. | RUN 미확인, 추가 보류. |

AGENT 다른 동작·조회도 RUN 직접 실행 기록 미확인으로 전용 RUN 블록을
일괄 추가하지 않는다. CODEBUILDER는 같은 6월 사용자 보고에서 직접
/function 실행 실패가 있었으며, 11-21 NPC navigate true/false 실패 보고도
존재한다. 12-03 리터러시 월드 분석의 NPC 직접 명령 및 NPC의
`execute as @initiator run function codebuilder/class2_codebuilder` 구성은
직접 RUN 성공 기록과 구분한다. 미확인은 미지원과 동일하지 않다.

근거:
- [12-17 QA 원장](https://github.com/crosschang/command_block_coding/blob/4102f095f6078e14f5f2dc123f8152ba93480c6a/docs/EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv)
- [QA-09-005 상세 기록](https://github.com/crosschang/command_block_coding/blob/4102f095f6078e14f5f2dc123f8152ba93480c6a/docs/EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L803)
- [Code Builder 월드 분석](https://github.com/bum8844/justfiles/blob/master/CodeBuilder_Command_Help_and_Defaults_KO.md)
- 6월 5일 및 11월 21일 당시 대화 기록: 사용자 보고 기준; 캡처와 정확한 버전은 미확보.

## 구현 및 정적 검증

- 신규 RUN 블록 ID: `mcfunction_execute_run_group_agent_interact`,
  `mcfunction_execute_run_group_codebuilder_navigate`,
  `mcfunction_execute_run_group_codebuilder_reset`.
- 기존 AGENT AST 및 CODEBUILDER Block Adapter 사용. RUN 값 생성은 무실행.
- 기존 COMMAND > EXECUTE > 원블록 그룹, 공통 입력·검증기·컴파일러 유지.
  COMMAND 표시 블록 400→403, EXECUTE 103→106, 원블록 86→89;
  C자형 17개 그대로. KO/JA 블록 라벨·JSDoc 추가.
- 확장 전체 공식 PXT 13.2.21 / Minecraft target 2.2.14 컴파일 및
  JS→Blocks XML에 신규 ID 보존 통과. 그룹/현지화 회귀 검사 통과.
- 격리 AST·Validator·Compiler 회귀: 정상 4개(그중 navigate false는
  정적 검증만), 잘못된 입력 3개 차단. 실게임 실행은 수행하지 않음.
- 신규 TS 파일 없음. pxt.json.files 및 version(0.0.42), 행동팩 변경 없음.

## 후속 인게임 QA (미수행)

기존 CBX QA 월드 / UsedThis에서 업데이트 확인 후 원블록 표시, 연결,
JS↔Blocks 왕복 및 실제 명령 결과를 각각 확인한다. AGENT는 플레이어
Agent 소유 관계와 레버 상태 확인; NPC와 MakeCode 브릿지 결과 구분.
CODEBUILDER NAVIGATE는 대상 플레이어만 튜토리얼이 열리는지 확인한다.
RESET은 UsedThis나 수업 원본에 실행하지 않고, 저장·복원 수단이 확인된
별도 시험 플레이어의 세션에서만 시험한다. 새 MakeCode QA 프로젝트를
임의 생성하지 않는다.

나머지 교육 명령은 기존 QA에서 확인한 대표 입력을 사용하여
바닐라 `execute ... run` 문법 내 실행 여부만 별도 검증한다. 개별 실행
PASS를 RUN PASS로 확장하지 않고, 미검증 명령은 새 RUN reporter에서
계속 제외한다.

## 후속 실게임 결과 반영 — 2026-12-26

근거: 사용자가 전달한 `CBX-교육용명령-EXECUTE-RUN-인게임-QA-결과.md`.
위의 최초 조사 및 정적 검증 기록은 당시 상태로 보존한다. 이번에는
Windows Education CBX QA 월드의 호스트 바닐라 게임 채팅
`/execute as @s at @s run ...`에서 명령의 실제 효과를 관찰했다.
Education 26.34는 사용자 보고값(실제 빌드 번호 미확인), 확장 SHA도
미확인이다. 게임 내 MakeCode 버전 13.2.21 / Minecraft target 2.2.14는
확인했다. UsedThis 업데이트 미반영으로 종전 신규 RUN 원블록 3개의
UI/실행 검증은 NOT TESTED였다.

| QA | 실제 명령과 관찰 | 원장 판정 및 RUN 블록 결정 |
| --- | --- | --- |
| E01a/b | `ability @s mayfly true/false`: 실제 능력값 변경과 RUN 재조회 각각 확인 | MIXED(실제 비행 조작 미검증). mayfly 설정만 추가, mute·worldbuilder 능력 및 조회는 추가하지 않음 |
| E02 | `worldbuilder` 두 번: false→true→false | MIXED(DENY 위 실제 설치·파괴 미검증). 권한 전환 추가 |
| E03a/b | `immutableworld true/false`: 클래스룸 설정 변경 및 원복 확인 | MIXED(실제 손으로 설치·파괴 제한 미검증). Boolean 설정만 추가, 생략 조회는 추가하지 않음 |
| E05 | `remove @e[tag=cbx_run_victim,c=1]`: 태그된 거치대 한 개 제거, 대조 거치대 유지 및 정리 확인 | PASS. 명시적 선택자 입력 추가, 다른 선택자·다중 제거 미검증 |
| E04 | 거짓 `if block` 조건 뒤 `takepicture @s`: 구문/조건 처리만 관찰 | MIXED. 사진 생성 미검증으로 전용 RUN 추가 보류 |
| E06a/b | 거짓 조건 뒤 `resourceuri named <name> [uri]`: 구문/조건 처리만 관찰 | MIXED. 링크 변경·복원 실제 효과 미검증으로 전용 RUN 추가 보류 |
| E07~E11 | NPC Agent 및 Code Builder 실행, 새 RUN 블록·브릿지 실행 미시행 | NOT TESTED. 이전 실증 근거는 유지하되 새 PASS로 변경하지 않음 |

시험 종료 시 mayfly=true, World Builder=false, immutableworld=false로
복원했고 시험 거치대 두 개를 정리했다. 블록·인벤토리·포트폴리오·리소스
링크 및 기존 프로젝트 코드에 변경 없음. 현재 결과는 호스트 채팅
경로에서만 확인됐으며 커맨드 블록/NPC/브릿지 및 저권한 플레이어 경로를
일반화하지 않는다.

### 추가 원블록 및 검증 범위

- `mcfunction_execute_run_group_ability_mayfly`:
  플레이어 대상 + 고정 mayfly + true/false 선택. 일반 능력 조회/다른 능력은 보류.
- `mcfunction_execute_run_group_worldbuilder`: 실행자 권한 전환.
- `mcfunction_execute_run_group_immutableworld`: 필수 true/false 선택.
- `mcfunction_execute_run_group_remove_entity`: 기존 SelectorValue 사용.
  모든 엔티티 또는 자기 Agent 삭제를 기본값으로 넣지 않음; 기본 self(@s)
  입력은 실제 제거 대상으로 시험되지 않았으므로 의도한 선택자로 바꾼다.
- 원래 COMMAND 및 C자형 블록과 기존 3개 RUN ID, Core 엔진, Registry,
  pxt.json.files, 0.0.42 버전, 행동팩은 그대로 보존.
- COMMAND 403→407 / EXECUTE 106→110 / 원블록 89→93 / C자형 17 유지.
- KO/JA 새 블록 라벨·도움말, 실제 확인 범위와 미검증 제약을 추가.
- 정적 AST/Validator/Compiler 회귀: 정상 10개 및 오류 5개 차단.
- 공식 PXT 13.2.21/target 2.2.14 전체 확장 컴파일과 신규 ID JS→Blocks XML
  변환, 도구상자·현지화 검사 통과. 실제 편집기 왕복·브릿지 실행은 미수행.

### 다음 인게임 QA

사용자가 PXT 버전/업데이트를 관리하므로 자동 버전 변경·릴리즈는 하지
않는다. 같은 UsedThis에 변경 내용이 반영된 것이 확인된 후 신규 4개와
종전 3개 RUN 표시·연결·왕복을 통합 검증한다. 결과가 확인되기 전까지
브릿지 실행 PASS를 기록하지 않는다. TAKEPICTURE의 실제 사진 생성,
RESOURCEURI 링크 변경·복원은 시험 여건과 사용자 승인 후 별도 검증한다.

## TAKEPICTURE · RESOURCEURI 추가 실게임 결과 — 2026-12-27 반영

근거: 사용자 전달 `CBX-TAKEPICTURE-RESOURCEURI-EXECUTE-RUN-QA-결과.md`,
`CBX-RESOURCEURI-CLEAR-EXECUTE-RUN-QA-추가결과.md`.
이전 E04/E06은 거짓 조건 때문에 본문이 실행되지 않았다는 기록을
그대로 보존하고, 실제 실행 성공 기록을 아래에 추가한다.

환경: Windows, 기존 CBX QA 월드, 사용자 보고 Education 26.34
(전체 빌드 번호·적용 확장 SHA 미확인). 호스트의 바닐라 채팅에서
`/execute as @s at @s run ...`으로 조건 없이 실행했다.

| QA | RUN 본문 | 실제 결과 |
| --- | --- | --- |
| T01 | `takepicture @s` | PASS. 플레이어 시점 사진 0→1장 |
| T02 | `takepicture 0 -55 0 @s` | PASS. 절대좌표 촬영, 1→2장 |
| T03 | `takepicture @e[tag=cbx_qa_photo_camera,c=1] @s` | PASS. 직접 설치한 `tripod_camera` 한 개 촬영, 2→3장; 해당 삼각대 소비 확인 |
| R01 | `resourceuri default https://minecraft.makecode.com/` | PASS. 기본 버튼·URL 설정 |
| R02 | `resourceuri named "CBX_RUN_QA" https://education.minecraft.net/` | PASS. 이름 지정 버튼이 기본 버튼을 대체, URL 설정 |
| R03 | `resourceuri named "CBX_RUN_QA" https://minecraft.makecode.com/` | PASS. 동일 이름의 URL 변경 |
| R04 | `resourceuri named "CBX_RUN_QA"` | PASS. URL 빈값, 이름 지정 비활성 버튼 유지 |
| R05 | 기본 링크 재설정 후 `resourceuri default` | PASS. URL 및 링크 영역 제거 |
| R06a | 기본 링크 설정 후 `resourceuri clear` | PASS. URL·버튼 제거, 이름 기본값 복원 |
| R06b | 이름 지정 링크 설정 후 `resourceuri clear` | PASS. URL·사용자 지정 버튼 제거, 이름 기본값 복원 |

T02는 새 사진이 포트폴리오에 들어갔지만 제출 후 첫 화면에 미리보기가
표시되지 않았고, T03은 미리보기를 약 5.3초에, 사진을 약 14초에 확인했다.
관찰 시간은 메뉴 조작을 포함하며 게임 내부 처리 시간은 아니다.
R02~R04 한국어 채팅 메시지는 이름과 URL 표시 위치가 뒤바뀌었다.
판정은 메뉴·클래스룸 실제 상태로 했다. 시작 시 URL/링크 버튼 없음 →
시험 종료 시 동일 상태 복원, 시험 사진 3장만 삭제, 아이템/삼각대/태그
정리 확인. 링크 클릭 후 외부 페이지 로딩, 복수 링크 동시 제거는 미검증.

### RUN 블록 반영

기존 COMMAND 입력 구조를 재사용해 추가 원블록 수를 최소화한다.

- `mcfunction_execute_run_group_takepicture`: 플레이어 + 선택적 기존
  TakePictureSourceValue(좌표/카메라)로 촬영 3종을 하나의 RUN 블록에서 지원.
- `mcfunction_execute_run_group_resourceuri_configure`: 기존 ResourceUriTargetValue
  (기본/이름 지정) + 필수 URI.
- `mcfunction_execute_run_group_resourceuri_clear_target`: URI 없는 기본/이름 지정
  동작. 이름 지정 비활성 버튼이 남는다는 설명 포함.
- `mcfunction_execute_run_group_resourceuri_clear`: 전체 해제 전용, 기존 월드
  링크 보존 안내. 조회형은 여전히 노출하지 않음.
- 기존 AST, Validator, Compiler와 입력의 shadow를 연결한다. 기존 공개
  API·블록 ID, C자형, Registry, 행동팩, pxt.json.files 및 0.0.42 유지.
- 영어 JSDoc 및 KO/JA 라벨·도움말 추가.
- COMMAND 407→411 / EXECUTE 110→114 / 원블록 93→97 / C자형 17 유지.

### 정적 검증과 다음 QA

- AST/Validator/Compiler 회귀: 정상 19개, 오류 차단 14개 PASS.
- 공식 PXT 13.2.21 / Minecraft target 2.2.14: 전체 확장 컴파일, 신규 RUN
  블록 및 입력 블록 JS→Blocks XML 검증, 도구상자 분류 검사 PASS.
- KO/JA 현지화 및 Registry 도움말/라벨·B4 생성기 검사 PASS.
- PowerShell 7.6.11 / Core 생성기 16.0.0 전체 -Check, 격리 복사본 재생성, 재생성 후 -Check PASS. 생성 TS 및 locale JSON 26개 바이트 일치.
- 실제 UsedThis 업데이트 적용, 편집기 JS↔Blocks 왕복, 커맨드 블록,
  mcfunction 및 행동팩 브릿지 실행은 후속 인게임 QA 대상. 채팅 PASS를
  해당 경로까지 확대하지 않는다.
