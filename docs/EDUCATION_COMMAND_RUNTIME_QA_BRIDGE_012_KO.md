# 통합 브릿지 v0.0.12 실게임 재검증

대상은 확장 수정 커밋 `f1c80b4`를 포함한 MakeCode 확장과 통합 행동팩 v0.0.12다. GitHub `master`의 검증 기준은 `e1bfb52`, PXT 버전은 0.0.30이다. 각 케이스의 기존 판정은 실게임 재검증 결과를 확보한 뒤 갱신한다.

## 실행 전 준비

1. 통합 안정 행동팩 v0.0.12와 UI 리소스팩 v1.0.1을 적용한 기존 `CBX QA`를 사용한다. Education 버전, 활성 팩 목록, Beta APIs 설정을 기록한다. 첫 묶음은 Beta APIs를 끈 안정 환경과 호스트 한 명으로 실행한다.
2. 기존 `UsedThis`의 JavaScript에 [통합 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_MAIN.ts)를 한 번 추가한다. 이전에 같은 이름의 `qa12` 채팅 핸들러를 붙인 경우 해당 블록만 교체한다. JavaScript → 블록 → JavaScript로 한 번 왕복하여 대화 버튼 안 명령, `EXECUTE` 안 `LOCATE`, TP의 생략된 이동 대상, 날씨 지속시간과 URI 입력을 확인한다.
3. MakeCode에서 실행한 뒤 게임으로 돌아온다. 아래 표의 코드용 입력은 채팅에 슬래시 없이 넣고, 게임 기본 명령과 준비·원복 명령에는 슬래시를 넣는다. 폼을 사용하는 동안에는 폼을 닫은 뒤 채팅 기록을 확인한다.
4. 케이스마다 입력·브릿지 응답·실제 결과·원복 여부를 남긴다. 정상 케이스는 묶음별 대표 화면을 남기고 불일치는 입력과 상태가 보이는 증거를 보관한다. 시험용 이름이나 태그가 이미 사용 중이면 먼저 그 용도를 확인한다.

## 1. 수신기와 기본 실행

| 입력 | 예상 결과 |
| --- | --- |
| `/scriptevent cbxp4o2h:ping qa12` | 명령 수신기의 `PING_OK` |
| `/scriptevent cbxq4:ping qa12` | 조회 수신기의 `PING_OK` |
| `/scriptevent cbxlivedialogue:ping qa12` | 대화 수신기의 `PONG v0.0.12` |
| `qa12smoke 1` | 모던 `execute if entity @s run say QA12_EXECUTE_OK`가 완료되고 표식이 한 번 표시됨 |
| `qa12smoke 2` | 접속자 목록이 기본 `/list`와 일치 |

수신기가 응답하지 않거나 다른 대화 버전이 표시되면 이 묶음에서 중단한다. 월드의 활성 팩과 `UsedThis`의 확장 커밋을 먼저 대조한다.

## 응답 지연이 있을 때

케이스는 한 번씩 입력한다. 화면에 즉시 변화가 없으면 입력 시각을 기록하고 같은 요청 ID의 브릿지 기록을 확인한다. 입력 후 15초에 완료나 월드 변화가 없으면 지연 사례로 표시한다. 이번 QA에서는 최대 120초까지 추가 관찰할 수 있다. 이 시간은 관찰 상한이며 브릿지의 시간 초과 설정과는 별도다. 완료 또는 상태 변경이 확인되면 실제 관찰 시각에서 기다리기를 끝낸다.

| 표시 | QA에서 확인할 내용 |
| --- | --- |
| `CHUNK_BEGIN` 또는 `CHUNK_ACCEPT`만 표시 | 각각 데이터 조립 시작과 수신 완료다. 마지막 응답과 실제 월드 상태까지 기다린다. |
| `DONE`과 `rxTick`·`doneTick` | 요청 수락부터 실행 완료까지의 게임 틱 차이다. 채팅 입력부터 DONE까지 걸린 실제 시간도 남겨서 전송·응답 지연과 구분한다. |
| `ACK_TIMEOUT` 뒤 동일 ID의 `DONE` 또는 게임 변화 | 완료 확인이 늦어진 사례로 기록한다. 상태를 먼저 조회한다. 점수 증가, URI 설정 등 월드를 바꾸는 입력은 재전송하지 않는다. |
| 대화 `RECEIVED` → `OPEN_REQUESTED` | 폼 표시를 기다린다. 첫 표시 요청은 수신 30게임틱 뒤 예약된다. 폼을 계속 열 수 없으면 `BUSY_TIMEOUT`을 기록한다. |

관찰 상한까지 요청 결과와 월드 상태를 확인할 수 없으면 판정을 보류하고 그 상태에 의존하는 다음 케이스를 멈춘다. 준비 지연이 반복되면 같은 세션에서 기존 단일 SAY와 SAY 26개 대조를 별도로 실행해 발송·수신·완료 위치를 확인한다.

## 2. 다이얼로그 버튼과 씬 전환

전용 목표 `/scoreboard objectives add qa12_btn dummy`를 만든다. 각 케이스 시작 전에 `/scoreboard players set qa12test qa12_btn 0`을 입력한다. 실패 시험 전에는 `/testfor @s[tag=qa12_absent]`에서 일치하는 대상이 없음을 확인한다. 폼을 닫고 `/scoreboard players list qa12test`로 실제 점수를 읽는다.

| 케이스 | 입력과 조작 | 예상 결과 |
| --- | --- | --- |
| QA-09-044 정상 | `qa12dialogue 1` → 6번 한 번 → QA-B를 닫음 | QA-A의 버튼 6개와 NPC 스타일 화면이 표시된다. 선택 1회, 점수 1, QA-B 한 번을 확인한다. |
| 실패 중단 | `qa12dialogue 2` → 실패 시험 버튼 한 번 | 첫 명령의 +1만 적용된다. `BUTTON_COMMAND_FAILED`의 `step=2`를 확인하고 +10과 QA-B 전환이 생략되는지 본다. |
| 취소 | `qa12dialogue 1` → 선택 없이 닫기 | 점수 0, 다음 씬 없음. |

세 케이스 뒤 시험 전용 목표를 `/scoreboard objectives remove qa12_btn`으로 제거한다.

## 3. TICKINGAREA·LOCATE 채팅

먼저 기본 `/tickingarea list all-dimensions`로 영역 이름과 차원을 확인한다. 기존 영역과 겹치지 않는 오버월드 시험 구간에서 `/tickingarea add 3072 80 3072 3088 80 3088 qa12_area false`를 입력한다. 전체 차원 비교가 필요하고 네더에 대조 영역이 없다면 기존 QA 구역에 `qa12_nether`라는 시험 영역을 따로 둔다.

| 입력 | 확인할 결과 |
| --- | --- |
| `qa12area 6`, `qa12area 7` | 조회 불가와 함께 각각 `/tickingarea list`, `/tickingarea list all-dimensions`를 안내한다. |
| `qa12area 8`, `qa12area 9` | 각각 `/tickingarea preload qa12_area`, `/tickingarea preload 3072 80 3072`를 안내한다. 기본 명령의 `false` 대조값과 실제 영역의 유지 여부를 기록한다. |
| `qa12locate 27 0`, `qa12locate 31 0` | 같은 출발점에서 기본 바이옴 검색을 대조한다. API가 있으면 좌표 또는 검색 결과 없음, 없으면 기본 명령 안내가 표시된다. `031`의 검색 결과 없음은 해당 월드·차원에서 실제 기본 명령으로 확인한다. |
| `qa12locate 28 0`, `qa12locate 29 1`, `qa12locate 29 2` | 구조물 좌표 조회를 지원하지 않는 환경에서 `village`와 새 청크 옵션 생략·`true`·`false`가 각각 맞는 기본 명령 안내에 보존된다. |
| `qa12scope 1` | 참인 EXECUTE에서 조회 불가와 전체 기본 명령이 표시되고 `QA12_SCOPE_TRUE_AFTER`가 한 번 출력된다. |
| `qa12scope 2` | 거짓인 EXECUTE에서 조회 메시지가 없고 `QA12_SCOPE_FALSE_AFTER`가 한 번 출력된다. |
| `qa12scope 3` | 안내에 네더와 좌표 `16 64 48`가 보존되고 `QA12_SCOPE_MOVED_AFTER`가 한 번 출력된다. 호스트의 실제 위치·차원은 유지된다. |

수신자 분리를 확인할 때만 두 번째 플레이어를 접속시키고 `qa12area 6`을 한 번 더 실행한다. 조회 안내는 요청자에게만 보인다. 시험 뒤 생성한 각 영역을 해당 차원에서 이름으로 제거하고 기본 목록을 대조한다.

## 4. 확장 수정분

| 케이스 | 준비와 실행 | 예상 결과와 원복 |
| --- | --- | --- |
| QA-05-022·023 점수 조건 | [기존 점수 조건 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_05_017_TO_027_MAIN.ts)의 `qa5if`·`qa5unless`를 재사용한다. 전용 목표 `qa5_cond`·`qa5_runs`를 준비하고 각 실행 전 `/scoreboard players set "#run" qa5_runs 0`으로 초기화한다. 비교는 `qa5if 22 1`·`qa5unless 22 1`에 `"#a"=7`, `"#b"=3·7`을 각각 사용한다. 범위는 `qa5if 23 0`·`qa5unless 23 0`에 `"#a"=5·11`을 각각 사용한다. | `if`의 카운터는 각각 1·0, `unless`는 0·1이다. 조회는 `/scoreboard players test "#run" qa5_runs 0 0` 또는 범위 `1 1`로 대조한다. 따옴표가 들어간 생성 명령과 오류 유무를 기록한다. 이번에 만든 목표만 제거한다. |
| QA-04-010 엔티티 TP | 호스트의 출발점 A와 방향을 기록하고 기존 QA 바닥의 안전한 도착점 B에 시험용 거치대 하나를 둔다. 그 개체에만 `qa12_tp`를 붙이고 `/testfor @e[tag=qa12_tp]`로 대상을 확인한다. `qa12tp`를 입력한다. | `tp @s @e[tag=qa12_tp] false`로 실행되며 호스트가 B에 도착한다. 출발 좌표·방향으로 돌아가고 시험 거치대만 제거한다. |
| QA-02-026 날씨 | 시작 날씨와 `doWeatherCycle`을 기록한다. `qa12weather 1`을 입력하고 `/time query gametime`으로 시작·종료 시점을 확인한다. `/weather rain 600`과 대조한 뒤 `qa12weather 2`의 생략형도 확인한다. | 라벨은 틱, 명령 숫자는 600이다. 틱을 직접 비교할 수 있는 관찰만 지속시간 근거로 기록한다. 원래 날씨와 규칙을 복원한다. |
| QA-10-011~016 리소스 URI | 기존 링크를 먼저 기록한다. 시험 링크를 준비한 상태에서 `qa12uri 11`, `13`, `15`를 각각 실행하고 메뉴를 확인한다. 등록은 `14`·`16`, 명시적인 비우기는 `17`·`18`로 진행한다. 각 비우기 직전에 해당 시험 링크를 다시 등록한다. 전체 초기화 `12`는 메뉴에 시험 링크만 남아 있는 상태에서 별도로 실행한다. | 조회·URI 생략은 경고를 표시하고 메뉴 링크가 유지된다. 지정 URI 등록과 대상 비우기는 각 실행 후 메뉴 상태로 확인한다. 전체 초기화 뒤 시험 링크가 사라진다. 원래 설정을 확인할 수 없으면 변경 입력을 보류한다. 시험 URI는 표시와 링크 대상만 확인한다. |

## 5. 베타 비교

안정판 묶음을 마친 뒤 기존 베타 QA 맵에서 Beta APIs 켬과 베타 통합 행동팩 v0.0.12를 확인한다. UsedThis에 기존 통합 시험 코드가 들어 있다면 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_MAIN.ts) 끝의 `qa12beta` 핸들러만 추가한다.

- 같은 출발점에서 `qa12locate 27 0`, 기본 `/locate biome minecraft:plains`, `qa12beta 1`의 `QA12 BIOME_VALUE`를 대조한다. 채팅 표시와 MakeCode 좌표 반환을 각각 기록한다. 반환 대기가 끝났는데 상태가 PENDING이라면 조회를 취소하고 보류로 기록한다.
- 원래 `playerwaypoints` 값을 기본 `/gamerule` 목록에서 기록한다. 기본 명령으로 `off`·`everyone`을 각각 설정하고 `qa12beta 2`를 실행해 값의 표시를 확인한다.
- 기본 명령으로 `off`를 설정한 상태에서 `qa12beta 3`으로 `everyone` 전환을 시험한다. 반대 방향은 `everyone`에서 `qa12beta 4`로 시험한다. 각각 기본 목록에서 실제 상태를 확인하고 시험 뒤 원래 값을 복원한다.

## 로컬 준비 결과

통합 시험 코드와 재사용하는 5·6단계 파일을 현재 확장 소스 및 MakeCode 모의 선언과 함께 TypeScript로 검사했다. 대표 입력 7건의 명령 생성·검증과 정상 6개 버튼·실패 시험의 대화 출력도 로컬에서 확인했다. 결과 증거와 실게임 판정은 시험 후 기록한다.

## Dive 첫 묶음 보고

기존 `CBX QA`와 `UsedThis`에서 시험했다. 기존 JavaScript에 시험 코드를 한 번 추가하고 블록 왕복과 실행을 확인했다. 활성 팩 이름은 `CBX Runtime Unified DEV`와 `CBX Classroom Dialogue UI`였다. 설정 화면에서 행동팩·리소스팩 패키지 버전을 확인할 수 없었다. 대화 수신기는 `PONG v0.0.12`를 반환했다.

| 항목 | 보고된 결과 |
| --- | --- |
| 수신기 | `P4O2H_READY`, 실행 `PING_OK`, 조회 `SCALAR PING_OK`, 대화 `PONG v0.0.12`. |
| `qa12smoke 1` | `q687655_1`의 `CHUNK_ACCEPT`·`DONE`·`ACK_DONE`과 `QA12_EXECUTE_OK` 1회를 확인했다. |
| `qa12smoke 2` | 접속자 nl1 한 명이 기본 `/list`와 일치했다. |
| `qa12dialogue 1` | `r486314081_1`은 15초 지연 표기 이후 `RECEIVED`가 확인됐다. 재전송 없이 진행했고, 6번 버튼을 한 번 선택한 뒤 QA-B가 열렸다. 창을 닫고 조회한 `qa12test` 점수는 1이었다. 시험 목표 `qa12_btn`을 제거했고 기존 목표 4개가 남았다. |

수신기와 기본 실행, 다이얼로그 정상 전환은 기능 통과로 기록한다. 지연은 요청 시작부터 `RECEIVED`까지 관찰한 결과이며 어느 단계에서 지연됐는지는 확인하지 못했다. Dive의 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-first-batch-report.png`에 보관했다. 팩 패키지 버전 확인과 기존 체크리스트의 판정 갱신은 남아 있다.

## Dive 다이얼로그 실패·취소 보고

| 항목 | 보고된 결과 |
| --- | --- |
| 실패 중단 `r486314081_2` | 대상이 없음을 확인했다. `BUTTON_COMMAND_FAILED step=2 ZERO_RESULT`가 표시됐고 첫 +1만 적용됐다. 점수는 1, QA-A는 닫혔고 QA-B는 열리지 않았다. |
| 취소 `r486314081_3` | `OPEN_REQUESTED qa12_dialogue_a` 후 버튼을 누르지 않고 닫았다. `CLOSED`가 표시됐고 점수는 0, QA-B는 열리지 않았다. |

두 케이스 모두 기능 통과다. 보고 기준 15초 이내 응답했으며 재전송과 재클릭은 없었다. 시험용 `qa12_btn`은 삭제했고 기존 목표 4개가 유지됐다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-dialogue-negative-report.png`에 보관했다. 다음 묶음은 안정 환경의 TICKINGAREA·LOCATE 채팅 조회다.

## Dive 안정판 단독 조회 보고

TICKINGAREA 4건과 LOCATE 5건은 전부 `READBACK_UNAVAILABLE`로 종료됐고 해당 기본 명령을 정확히 안내했다. `queries=1`, `completed=0`, `laterSteps=PROCESSED`, `poll=1`이 관찰됐다. 9건 모두 15초 이내 상태 응답이 있었으며 재전송은 없었다.

| 케이스와 요청 | 기본 명령 대조와 판정 |
| --- | --- |
| QA-07-006~009 · `q687655_2~5` | 현재·전체 차원 목록은 오버월드의 `qa12_area`를 표시했다. 이름·좌표 기준 조회는 같은 영역에 대해 사전 로드 0개를 표시했다. 브릿지의 조회 불가 안내를 확인했다. 종료 후 이름으로 시험 영역만 삭제했고 전체 목록은 빈 상태였다. 브릿지의 반환 배열은 확인 범위에 포함되지 않았다. |
| QA-06-027~029 · `q687655_6~9` | 오버월드 `(13, 220, 45)`에서 기본 명령은 평원 `(-979, 76, -947)`, 마을 X/Z `(-232, 184)`, 새 청크 `true` 마을 `(904, -360)`, `false` 마을 `(-232, 184)`를 표시했다. 브릿지는 같은 인수를 담은 기본 명령을 안내했다. |
| QA-06-031 · `q687655_10` | 기본 명령은 근처에서 현무암 삼각주를 찾지 못했다. 브릿지는 결과 없음과 구분되는 조회 불가 안내를 표시했다. |

27·28·31은 입력을 한 개만 보내 MakeCode의 인수 개수 경고가 표시됐으나 각각 브릿지 요청과 안내를 확인했다. 다시 실행할 때는 두 번째 인수로 `0`을 전달한다. 이 묶음은 안정판의 조회 불가 응답과 기본 명령 안내를 확인했다. 실제 조회값 반환 판정은 별도로 유지한다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-standalone-query-report.png`에 보관했다. 다음은 `qa12scope 1~3`이다.

## Dive 모던 EXECUTE 조회 보고

| 입력과 요청 | 보고된 결과 |
| --- | --- |
| `qa12scope 1` · `q687655_11` | `READBACK_UNAVAILABLE`, `queries=1`, `completed=1`, `laterSteps=PROCESSED`를 확인했다. 안내는 `/execute if entity @s run locate biome minecraft:plains`였고 `QA12_SCOPE_TRUE_AFTER`가 한 번 표시됐다. |
| `qa12scope 2` · `q687655_12` | `DONE`, `steps=2`, `ACK_DONE`을 확인했다. 조회값과 조회 불가 안내는 표시되지 않았고 `QA12_SCOPE_FALSE_AFTER`가 한 번 표시됐다. `rxTick`과 `doneTick`은 모두 3420021이었다. |
| `qa12scope 3` · `q687655_13` | `READBACK_UNAVAILABLE`, `queries=1`, `completed=1`, `laterSteps=PROCESSED`를 확인했다. 안내에 `/execute in nether positioned 16 64 48 run locate biome minecraft:basalt_deltas`가 유지됐고 `QA12_SCOPE_MOVED_AFTER`가 한 번 표시됐다. |

모두 기대 결과와 일치했고 15초 이내 응답했다. 재전송과 안내 명령 실행은 없었다. 호스트 위치는 `(13, 220, 45)`로 유지됐다. HUD에 차원명이 나오지 않아 차원은 오버월드 장면이 유지된 화면으로 확인했다. [4. 확장 수정분](#4-확장-수정분)의 점수 조건, TP, 날씨, RESOURCEURI가 다음 묶음이다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-scoped-query-report.png`에 보관했다.

## Dive 점수 조건·TP 재시험 보고

| 케이스 | 보고된 결과 |
| --- | --- |
| QA-05-022 비교 · `q541405_1~4` | `#a=7`, `#b=3·7`에서 `if`·`unless`의 카운터가 각각 `1·0`, `0·1`이었다. 참 조건은 `ACK_DONE`, 거짓 조건은 `ACK_ZERO_RESULT`와 실제 카운터 0이었다. |
| QA-05-023 범위 · `q541405_5~8` | `#a=5·11`에서 `if`·`unless`의 카운터가 각각 `1·0`, `0·1`이었다. 응답과 카운터가 비교 시험과 같은 방식으로 일치했다. 구문 오류는 표시되지 않았다. |
| QA-04-010 TP · `q541405_9` | 태그 대상 한 개를 확인했다. `ACK_DONE steps=1 poll=1` 후 호스트가 거치대 위치 `(16.50, 220, 48.50)`에 도착했다. 출발 좌표 `(13.52, 220, 45.95)`로 돌아왔고 방향은 관찰 범위 내 yaw/pitch `-49.5/-16.5`로 근사 복원했다. 원래 소수점 각도는 권한 제약으로 확인하지 못했다. 거치대 제거 후 태그 대상 0개를 확인했다. |

관찰한 세 케이스는 수정본에서 기대대로 동작했다. 점수 조건은 모두 15초 이내 응답했고 시험용 `qa5_cond`와 `qa5_runs`를 제거했다. 시험 코드를 UsedThis에 한 번 추가했다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-score-tp-report.png`에 보관했다. 다음은 WEATHER와 RESOURCEURI다.

## Dive 날씨·RESOURCEURI 재시험 보고

시작 상태는 맑음, `doWeatherCycle=true`, 메뉴에 보이는 리소스 링크 없음이었다. 모든 시험 응답은 15초 이내였다.

| 입력과 요청 | 보고된 결과 |
| --- | --- |
| `qa12weather 1` · `q752801_1` | UsedThis에서 지속시간 600틱을 확인했다. DONE·ACK 후 비가 보였다. 완료 틱 3433789, 마지막 강수 관찰 3434424, 강수 없음 확인 3434575를 기록했다. 게임 채팅의 `/weather rain 600`은 시작을 3434575~3434741, 종료를 3435247~3435429 구간에서 관찰했다. 두 경로에서 비가 보이는 시간은 유사했고 정확한 종료 틱은 확보하지 못했다. |
| `qa12weather 2` · `q931337_1` | 지속시간 생략형에서 DONE·ACK와 비를 확인했다. 완료 틱 3435802 이후 3438173에도 비가 보였다. 120초 관찰 안에 자연 종료를 확인하지 못해 `/weather clear`로 복원했다. |
| `qa12uri 14`·`11`·`13` | `q931337_2` DONE·ACK 뒤 기본 시험 링크가 표시됐다. 11은 `RESOURCEURI_QUERY_UNSUPPORTED`, 13은 `RESOURCEURI_URI`를 표시하고 실행 전에 차단됐다. 두 차단 모두 요청 ID 없이 링크를 유지했다. |
| `qa12uri 16`·`15` | `q931337_3` DONE·ACK 뒤 `qa12_uri`가 표시됐다. 15는 `RESOURCEURI_URI`를 표시하고 실행 전에 차단됐으며 링크를 유지했다. |
| `qa12uri 17`·`18`·`12` | 기본 링크 재등록 후 17(`q931337_5`)은 링크 항목을 제거했다. 이름별 링크 재등록 후 18(`q931337_7`)은 URI를 비활성화했고 이름은 남았다. 시험 링크만 있을 때 12(`q931337_9`)를 실행한 뒤 링크 항목이 사라졌다. 세 요청에 DONE·ACK가 있었다. |

날씨 블록의 틱 표기와 명시·생략형 실행, RESOURCEURI 조회·빈 입력의 사전 차단 및 명시적 비우기를 확인했다. WEATHER의 정확한 만료 시각과 RESOURCEURI의 숨은 설정은 독립 검증 범위에 포함되지 않았다. 종료 상태는 맑음, `doWeatherCycle=true`, 메뉴에 보이는 링크 없음이다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-weather-uri-report.png`에 보관했다. 다음은 기존 베타 QA 맵의 바이옴 반환과 PLAYERWAYPOINTS 비교다.

## Dive 베타 첫 보고

기존 베타 QA 맵에서 활성 팩 이름 `CBX Runtime Unified DEV (Beta APIs)`와 대화 수신기의 `PONG v0.0.12`를 확인했다. Beta APIs 스위치 상태는 화면에서 확인하지 못했다.

- 오버월드 `(313, 68, 26)`에서 이동 없이 바이옴을 조회했다. 채팅 요청 `q618005_1`이 `(281, 71, -6)`을 표시했고 기본 `/locate`와 일치했다.
- 좌표 값 반환, PLAYERWAYPOINTS 조회·설정은 UsedThis에 기존 채팅 핸들러가 없어 보류했다. 해당 입력의 요청 ID와 브릿지 응답이 없었다. 재시험용 `qa12beta 1~4`를 통합 시험 코드에 추가했다.
- `playerWaypoints=everyone`, `showCoordinates=false`를 복원했다. 클라우드 자동 업로드 오류 `400x5`가 표시됐으며 로컬 재진입을 확인했다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-beta-first-report.png`에 보관했다.

## Dive 베타 좌표 반환·게임 규칙 재시험

| 입력과 요청 | 보고된 결과 |
| --- | --- |
| `qa12beta 1` · QA-06-030 | 오버월드 `(313, 68, 26)`에서 `CBXQ4 READY` 뒤 MakeCode 값 `QA12 BIOME_VALUE OK 281 71 -6`을 확인했다. 앞서 확인한 브릿지 채팅과 기본 검색 좌표가 일치했다. |
| `qa12beta 2` · QA-06-019 · `q260723_1·2` | 기본 명령으로 각각 `off`·`everyone`을 설정한 뒤 브릿지 DONE과 채팅의 `Off`·`Everyone`을 확인했다. 베타 조회 통과다. |
| `qa12beta 3·4` · QA-02-030 · `q260723_3·4` | `everyone`·`off` 설정 요청은 모두 브릿지에 도달했다. 두 요청 모두 `ACK_ERROR`와 `CommandError`의 playerwaypoints 인수 구문 오류를 보고했고, 기본 목록의 값은 시작 상태에 머물렀다. 베타 설정은 실패다. |

재전송 없이 실행했고 시험 뒤 `playerWaypoints=everyone`, `showCoordinates=false` 복원을 확인했다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-beta-readback-gamerule-report.png`에 보관했다.

후속 보완은 베타 브릿지에서 단독 설정 요청을 `world.gameRules.playerWaypoints`의 `Everyone` 또는 `Off`로 적용하는 경로를 검증하는 것이다. 현재 조회 경로로 설정값을 다시 읽어 일치 여부를 확인한다. API 미지원 환경의 안내와 기존 실행 권한도 대조한다. [GameRules API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/gamerules?view=minecraft-bedrock-stable#playerwaypoints) · [PlayerWaypointsMode 값](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerwaypointsmode?view=minecraft-bedrock-experimental)

## v0.0.12 재검증 마감과 다음 작업

이번 묶음의 실게임 QA를 마감한다. 기존 전수 체크리스트의 판정과 이번 재검증 기록을 함께 참조한다. 기준 확장 수정 커밋은 `f1c80b4`, QA에 사용한 원격 기준은 `e1bfb52`, PXT는 0.0.30이다. 대화 수신기 v0.0.12, 기능 동작, 활성 팩 이름은 실게임 보고에 기록했다. 설정 화면에서 확인하지 못한 패키지 버전과 베타 실험 스위치 상태는 다음 인수인계 시 확인한다. 아래 SHA-256은 로컬 배포 파일의 식별값이다.

| 로컬 배포 파일 | SHA-256 |
| --- | --- |
| 안정 행동팩 `CBXBridgeScopedQueries_v0.0.12.mcpack` | `c318e3e0184e5391eded93042964d1fdb63b5172108f26a73c47dea7c8dcfdca` |
| 베타 행동팩 `CBXBridgeScopedQueriesBeta_v0.0.12.mcpack` | `c949d7ae1c85a1674a54f6fc8101b04d7d630e2d307595c8ce2928d1703cf420` |
| UI 리소스팩 `CBXClassroomDialogueUI_v1.0.1.mcpack` | `91760175c4eb1f06f0914fe4521dba70fd3330d6aa0230c5339725a5eae6bc85` |

| 순서 | 할 일 | 완료 기준 |
| --- | --- | --- |
| 1 | QA 증거와 재시험 코드를 인수인계한다. 안정판에서 확인한 다이얼로그 버튼 명령·실패 중단·취소, 모던 EXECUTE·점수·TP, RESOURCEURI 안전 처리를 사용 기준으로 남긴다. | 저장소의 QA 문서·시험 코드와 별도 배포 파일을 버전으로 연결한다. 안정판 TICKINGAREA와 LOCATE는 조회 불가 안내, 베타 바이옴은 실제 좌표 반환으로 기록한다. |
| 2 | `playerwaypoints` 설정 실패 `QA-02-030`을 베타 브릿지에서 보완한다. 현재 확장 명령 형식을 유지하고, 베타 API 직접 설정과 조회로 대조한다. | `qa12beta 3·4` 각각에서 기본 목록의 실제 변경과 브릿지 완료를 확인한다. 시작값을 복원하고 안정판의 안내와 실행 권한을 함께 검증한다. API 직접 설정은 기존 권한과 실행 문맥을 유지할 수 있는 경로에서만 적용한다. |
| 3 | 응답 지연은 별도 재현으로 추적한다. 먼저 대화 요청의 입력→RECEIVED→OPEN_REQUESTED→화면 표시를 기록하고, 명령 지연이 반복되면 기존 단일 SAY와 SAY 26개로 대조한다. | 지연이 처음 나타난 구간과 실행 여부를 별도로 기록한다. 이번 관찰은 대화 최초 요청에서 약 15초 지연이 있었고 이후 두 동작은 15초 이내였다. |
| 4 | 나머지 전수 QA 항목은 기존 케이스 ID로 이어간다. STRUCTURE LOAD·EVENT·SCHEDULE은 전송 전 문제부터, PLACE 등은 실제 적용 결과부터 확인한다. 값의 출처가 확보된 조회만 추가한다. | 고친 경로의 실패 입력과 인접 분기만 재검증한다. 별도 환경이 필요한 미검증 항목과 이미 지원 범위를 확인한 항목은 각 판정을 유지한다. |

## 베타 행동팩 v0.0.13 · PLAYERWAYPOINTS 설정 보완

기존 베타 UUID와 API 의존성으로 `CBXBridgeScopedQueriesBeta_v0.0.13.mcpack`을 빌드했다. SHA-256은 `ab51a46c80043302048fa8d05877a8b292330b729c89d87845ca2525cadfadd0`이다. 이 재시험은 기존 UsedThis의 확장과 `qa12beta` 입력을 사용한다. 일반 수업용 팩은 v0.0.12를 계속 사용한다.

- 플레이어별 응답을 쓰는 단일 `gamerule playerwaypoints everyone|off` 요청은 실행자의 Game Directors 권한과 API 가용성을 확인한다. `world.gameRules.playerWaypoints`에 적용한 뒤 같은 값이 읽힐 때 한 건의 상태 확인으로 완료를 보고한다. API 미지원은 기본 게임 채팅 안내로, 권한 부족은 오류로 보고한다. 모던 EXECUTE 안의 명령과 여러 명령을 묶은 요청은 기존 실행 경로를 사용한다.
- 모의 환경에서 양방향 변경, API 미지원, 권한 부족, 값 불일치, EXECUTE 실행 경로와 기존 다이얼로그 회귀를 확인했다. 배포 파일의 압축 무결성, 기존 베타 UUID, 의존성, 스크립트 구문도 확인했다.
- 기존 베타 QA 맵에 v0.0.13을 적용하면 `PONG v0.0.13`을 확인한다. 시작값을 기록하고 `qa12beta 2`로 조회를 대조한 뒤 `qa12beta 3`과 `4`를 각 반대값에서 독립적으로 실행한다. 기대 결과는 각각 브릿지 DONE, `stateChecks=1`, 기본 목록의 `everyone`·`off` 전환이다. 시작값으로 복원한 뒤 실게임 판정을 기록한다.

### Dive v0.0.13 첫 재시험 보고

`PONG v0.0.13`을 확인했다. `qa12beta 3`은 UsedThis 실행 준비 표시를 확인하기 전에 한 번 입력했다. 요청 ID와 응답은 확인되지 않았고 120초 뒤에도 기본 목록은 `off`였다. 전송 여부를 판정할 수 없어 보류했다.

UsedThis를 실행하고 `P4O2H_READY`를 확인한 뒤 `everyone`에서 `qa12beta 4`를 한 번 실행했다. `q396317_1`은 `DONE steps=1 stateChecks=1`, `ACK_DONE poll=1`을 반환했고 기본 목록이 `off`로 바뀌었다. 이 방향은 통과다. 두 입력 모두 재전송 없이 시험했고 시작값 `everyone`으로 복원했다.

다음 시험은 `qa12beta 3`만 진행한다. UsedThis 실행 후 `P4O2H_READY`와 `qa12beta 2` 응답으로 수신 상태를 확인한다. 기본 명령으로 `off`를 설정하고 목록에서 확인한 뒤 3을 한 번 실행한다. `DONE stateChecks=1`과 기본 목록의 `everyone`을 대조하고 시작값을 확인한다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-beta-013-waypoints-first-report.png`에 보관했다.

### Dive v0.0.13 양방향 설정 판정

`P4O2H_READY` 확인 후 기본 명령으로 `off`를 설정하고 `qa12beta 2`에서도 `Off`를 확인했다. `qa12beta 3`을 한 번 입력하자 `q615771_2`는 `DONE steps=1 stateChecks=1`과 `ACK_DONE poll=1`을 반환했다. 기본 `/gamerule` 목록은 `everyone`이었다. 재전송은 없었다. 보고 화면은 `ProjectSrc/QA_Evidence/bridge-012/dive-beta-013-waypoints-enable-report.png`에 보관했다.

QA-02-030 재시험은 Education의 기존 베타 QA 맵과 통합 행동팩 v0.0.13에서 `everyone → off`, `off → everyone` 양방향 통과로 마감한다. v0.0.12의 오류와 첫 v0.0.13 입력의 전송 미확인 사례는 당시 기록에 남긴다.
