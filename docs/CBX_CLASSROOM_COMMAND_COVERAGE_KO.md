# 커맨드 블록 코딩 수업 적용 범위

Minecraft Education 1.26.32에서 **기초·응용 수업은 운영할 수 있다. 전체 명령을 학생 실습에 한꺼번에 넣을 단계는 아니다.** 체크리스트의 명령 분류 85개를 시험한 옵션, 실제 게임 결과, 필요한 권한과 팩을 기준으로 검토했다. 이 목록에는 확장 전용 입력과 범위 제외 항목도 포함된다. 같은 명령의 동작이 옵션마다 다르면 적용 범위를 표에 적었다.

수업 기준은 통합 안정 행동팩 v0.0.12이며, 대화 화면에는 UI 리소스팩 v1.0.1을 사용한다. 베타에서 확인한 기능은 고급 시연으로 다룬다. 기존 시험 결과와 통합팩에서 다시 확인한 결과를 함께 사용했다. [전수 체크리스트](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv) · [통합팩 재검증 기록](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md)

## 학생 기본 실습

| 주제 | 명령 | 쓸 수 있는 범위 |
| --- | --- | --- |
| 메시지와 대상 | `say`, `tell`, `me`, `tellraw`, `title`, `titleraw`, `list` | 메시지, 본인·지정 대상, 두 기기의 전달 결과를 확인한다. `tell`의 별칭 `msg`, `w`도 같은 활동에서 비교할 수 있다. |
| 조건과 상태 | `tag`, `testfor`, `testforblock`, `testforblocks`, `execute`, `scoreboard` | 태그, 위치의 블록, 엔티티 존재, 점수의 참·거짓을 소규모 실습으로 쓴다. 모던 EXECUTE 점수 비교·범위와 `#` 점수 이름은 수정본에서 다시 확인했다. |
| 위치와 한 칸 배치 | `tp`, `setblock` | 자기 자신과 사전에 정한 시험 지점·개체를 사용한다. TP의 자기→엔티티 충돌 검사 분기는 수정본에서 다시 확인했다. |
| 시각·소리 | `particle`, `playsound`, `stopsound` | 시험한 효과 ID와 대상에서 표시와 소리를 대조한다. |

## 조건이 있는 학생 실습

| 주제 | 명령 | 쓸 수 있는 범위 |
| --- | --- | --- |
| 건축과 복사 | `fill`, `clone`, `structure` | 교사가 정한 구역과 원복할 구조에서 사용한다. STRUCTURE의 기본 저장·불러오기는 가능하며 LOAD 회전·반전, 엔티티·블록 옵션, 애니메이션은 보류한다. |
| 시험 개체 | `summon`, `remove`, `kill`, `ride`, `damage`, `effect`, `spreadplayers`, `event` | 시험용 개체에 고유 태그를 붙이고 대상과 범위를 제한한다. 전체 개체 대상과 플레이어 피해는 공용 맵 과제로 쓰지 않는다. 피해는 난이도에 따른 차이를 알려준다. EVENT는 시험한 새끼 소 성장 이벤트와 없는 이벤트 대조를 사용할 수 있다. |
| 인벤토리와 성장 | `give`, `clear`, `replaceitem`, `loot`, `enchant`, `xp`, `recipe` | 학생별 시험 인벤토리나 전용 상자를 사용한다. `clear`는 대상 아이템과 수량을 지정한다. |
| 연출 | `camera`, `camerashake`, `hud`, `fog`, `playanimation`, `music` | 짧은 체험과 원복이 가능한 경우에 쓴다. PLAYANIMATION의 상태 전환·블렌드·종료·컨트롤러 옵션은 정확한 각각의 효과를 추가 확인한다. |
| 에이전트와 사진 | `agent`, `takepicture` | Education에서 개별 Agent를 확인한 뒤 이동·회전·설치·레버 조작 등 검증한 동작을 쓴다. Agent의 위치·감지·블록·슬롯 결과를 받아 쓰는 과제는 보류한다. 사진은 포트폴리오에서 확인한다. |
| 대화·함수 | `dialogue`, `dialogue preview`, `function`, `schedule`, `scriptevent` | 미리보기의 버튼·씬·명령 실습은 안정 통합팩에서 진행한다. 실제 NPC 씬과 함수는 교사가 설치한 자료를 사용한다. SCHEDULE은 시험한 시간·로드 예약과 틱 영역 이름만으로 취소하는 분기를 사용한다. 이름과 함수 이름을 함께 지정하는 취소는 실제 대기 예약을 골라 취소하는 효과가 미확인이다. SCRIPTEVENT는 해당 이벤트를 받는 시험 또는 수업용 수신기가 준비된 경우에 쓴다. |

## 교사 시연과 운영

| 주제 | 명령 | 쓸 수 있는 범위 |
| --- | --- | --- |
| 월드 상태 | `time`, `weather`, `difficulty`, `gamerule`, `daylock`, `toggledownfall`, `gamemode`, `spawnpoint`, `clearspawnpoint` | 효과가 퍼지는 범위와 복원값을 먼저 정한다. WEATHER는 틱 단위를 사용한다. `playerwaypoints` 설정·조회는 베타에서만 확인했다. GAMERULE 전체 목록은 개별 API 지원에 따라 일부 항목이 빠진다. |
| 플레이어·월드 편집 제어 | `inputpermission`, `controlscheme`, `aimassist`, `ability`, `worldbuilder`, `immutableworld` | 교사가 시험 대상과 원복 상태를 지정한다. ABILITY 설정 사례는 확인했고 조회 결과의 블록 표시는 보류한다. |
| 수업 도구와 리소스 | `codebuilder`, `resourceuri`, `packstack` | 교사가 튜토리얼 탐색·초기화, 링크 설정·정리를 관리한다. RESOURCEURI는 명시적 등록·비우기를 사용한다. PACKSTACK 블록은 개수를 표시하고 세부 이름·UUID·버전은 기본 채팅 명령으로 확인한다. |
| 월드 탐색과 로드 | `locate`, `tickingarea`, `mobevent` | TICKINGAREA 추가·삭제·preload 설정은 시험 구역에서 시연한다. 안정판 LOCATE·TICKINGAREA 조회는 기본 명령을 안내한다. 베타 LOCATE 바이옴 좌표 반환은 별도 시연이 가능하다. MOBEVENT 설정은 확인했으며 조회값은 게임 기본 명령을 대조한다. |
| 시험 도구 | `gametest`, `raw command` | GameTest는 전용 QA 환경과 시험 등록 팩으로 다룬다. POS 값의 블록 표시와 CREATE 일부는 제한이 있다. RAW는 교사가 동작을 아는 짧은 명령으로 시연한다. |

## 정규 실습 보류와 범위 제외

| 상태 | 명령 | 이유 |
| --- | --- | --- |
| 재현 대기 | `place` | 기본 명령에서는 배치됐고 브릿지 실행 후 배치가 확인되지 않았다. |
| 교사 전용 월드 설정 | `setworldspawn` | 지속되는 월드 스폰 설정으로 취급한다. 수업용 월드에서 예전 자동 높이로 되돌리는 절차를 전제로 시험하지 않는다. |
| 내보내기 전용 | `permission`, `op`, `deop`, `kick` | 전용 블록은 MakeCode 미리보기에서 실행을 차단하며 `.mcfunction`용 명령을 생성한다. 이 명령이 포함된 순서형 미리보기 묶음은 전송하지 않는다. 게임에서 내보낸 함수를 실행할 때는 해당 게임 권한이 적용된다. |
| 게임 채팅 전용 실행 | `setmaxplayers`, `connect` / `wsserver`, `script` | MakeCode는 실행 경로를 안내한다. SETMAXPLAYERS는 월드 호스트가, CONNECT·WSSERVER·SCRIPT는 관리자가 게임 채팅에서 실행한다. |
| 실행·내보내기 차단 | `reload` | 전용 블록과 RAW COMMAND 입력에 적용한다. RAW의 EXECUTE RUN과 여러 줄 입력도 검사한다. |
| 전용 블록 범위 제외 | `?`, `classroommode`, `code` | 도움말과 교실 도구 및 Code Builder 열기는 게임의 기능으로 안내한다. |

첫 수업은 **메시지 → 선택자 → 태그 → 조건 실행**으로 구성한다. 다음 수업에서는 좌표·한 칸 배치와 점수를 다루고, 반복 학습 이후 이벤트나 대화에 연결한다. 공용 월드나 다른 플레이어에 영향을 주는 실습은 교사가 지정한 환경에서 진행한다. [40분 수업안](CBX_CLASSROOM_COMMAND_BLOCK_GUIDE_KO.md)

## 보류 항목 재검증 순서

게임 검증은 기존 `CBX QA` 월드와 `UsedThis` 프로젝트에서 진행한다. 입력을 블록으로 변환했다가 JavaScript로 되돌린 뒤, 실행 결과와 월드 원복을 케이스별로 확인한다. EVENT의 유형 생략·빈칸과 SCHEDULE의 영역 이름만 지정한 취소는 실게임 재시험을 통과했다. ABILITY는 전체 조회 요청의 실행을 확인했고 목록 표시는 남았다. [선택 입력 재시험 기록](EDUCATION_COMMAND_RUNTIME_QA_OPTIONAL_INPUTS_KO.md)

| 순서 | QA 항목 | 확인할 내용 |
| --- | --- | --- |
| 1 | `QA-03-022·023·025` STRUCTURE LOAD | 기본형과 회전·반전, 엔티티·블록 옵션, 애니메이션을 한 건씩 비교한다. 옵션 생성, 명령 반환, 브릿지 요청, 실제 배치 중 어느 지점에서 멈추는지 확인한다. |
| 2 | `QA-03-027~030` PLACE | 기본 명령과 같은 좌표·ID로 feature, featurerule, jigsaw, structure의 브릿지 응답과 실제 배치를 비교한다. |
| 3 | `QA-09-031·032` ABILITY | 특정 능력과 전체 능력 목록의 표시를 게임 기본 `/ability @s`와 비교한다. |
| 4 | `QA-07-029` SCHEDULE | 대기 중인 예약에서 영역과 함수 이름을 함께 지정해 한 예약만 제거하는 효과를 확인한다. |

`SETWORLDSPAWN`은 월드 스폰을 지속적으로 바꿔야 할 때 교사가 사용한다. 계정 역할과 실행 위치의 영향을 받는 관리 명령은 조건을 갖춘 뒤 교사용으로 검증한다. RAW COMMAND의 권한 변경·퇴장 명령에도 미리보기 제한을 적용하고 내보내기는 허용한다. 외부에서 작성한 함수의 내용은 확장의 RAW 검증 범위 밖이다.

## 남은 보류 항목의 원인과 코드 상태

| 항목 | 확인한 원인과 처리 |
| --- | --- |
| STRUCTURE LOAD 옵션 | PXT가 생략한 무결성·시드·애니메이션 시간을 명시적 기본 인수로 채워 옵션 순서를 깨뜨릴 수 있었다. 블록의 예시는 문서 주석으로 옮겼다. 로컬 명령 생성은 통과했고 실게임에서 회전·반전부터 확인한다. |
| GAMETEST CREATE·RUNSET, SCRIPT DEBUGGER CONNECT | 생략한 크기에 3이 들어가고, 태그는 숫자가 아닌 값으로, 디버거 주소 예시 `127.0.0.1`은 숫자 127로 바뀔 수 있었다. 선택 칸의 예시를 문서 주석으로 옮겨 기본 명령 형식을 보존했다. GameTest 생성의 실제 배열 비교와 디버거 연결은 실게임에서 재확인한다. |
| AGENT 위치·감지·슬롯 조회 | 원래 실행 경로의 `player.execute`는 명령의 성공 여부만 반환했다. 독립 실행한 위치·블록 및 레드스톤 감지·블록 ID·슬롯 조회는 공식 MakeCode Agent API 결과를 채팅에 표시한다. `inspectdata`와 모던 EXECUTE·순서형 함수 안의 경로는 실게임 확인 대상이다. [MakeCode Agent API](https://minecraft.makecode.com/reference/agent) |
| ABILITY·MOBEVENT·GAMETEST POS | 수신기가 명령 실행 결과를 받더라도 기본 채팅의 텍스트는 `CommandResult`에서 읽을 수 없다. 해당 독립 조회에 게임 채팅 대조 명령을 표시한다. 실제 값 출력은 보류다. [Script API CommandResult](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/commandresult?view=minecraft-bedrock-stable) |
| PLACE | 게임 채팅에서는 배치됐으나 브릿지에서는 적용 건수 0과 미배치가 확인됐다. 정확한 실패 원인은 미확인이다. 공식 API에는 feature·featurerule·jigsaw 배치 경로가 있으므로, 기존 시험 좌표에서 Education 지원과 실행 권한 및 각 옵션의 의미를 확인한 뒤 연결한다. [Dimension API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/dimension?view=minecraft-bedrock-stable) · [StructureManager API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/structuremanager?view=minecraft-bedrock-stable) |
| SETWORLDSPAWN | 기존 Y=32767은 자동 높이를 의미한다. 공식 문서는 자동 높이의 의미를 설명하지만 프로젝트에서는 변경 후 자동 높이 복구를 전제로 하지 않는다. [World API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/world?view=minecraft-bedrock-stable) |
| PERMISSION·OP·DEOP·KICK | 교사 계정으로는 필요한 역할 전환과 퇴장 상태를 재현하지 못했다. 전용 블록의 미리보기는 비활성화했고 내보낸 함수의 실게임 검증에는 역할 변경과 복원이 가능한 시험 계정이 필요하다. |
| WSSERVER·SCRIPT DEBUGGER | 기본 채팅에서 WebSocket 테스트 수신기까지 요청이 도착했다. Minecraft 세션 수립과 디버거 연결은 후속 검증이 필요하다. SCRIPT 진단·성능 측정은 기본 채팅에서 파일 생성을 확인했다. |
| 안정판 LOCATE·TICKINGAREA, RESOURCEURI 조회 | 기존 안정판은 LOCATE·TICKINGAREA에 기본 명령 안내를 제공한다. RESOURCEURI의 인수 없는 기본 명령은 시험에서 링크를 삭제했으므로 목록 조회로 실행하지 않는다. |
| SCHEDULE 영역·함수 지정 취소, PLAYANIMATION 상세 옵션, WEATHER 종료 시각 | SCHEDULE은 선택적 취소 전에 예약이 먼저 소진되어 효과를 확인하지 못했다. PLAYANIMATION은 하위 조절값별 비교가 남았다. WEATHER는 비가 시작된 뒤 정확한 종료 틱을 확보하지 못했다. |
