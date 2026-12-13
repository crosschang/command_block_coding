# 2단계 실게임 검증 · 채팅과 기본 월드 설정

- 검증일은 2026-12-08이다. macOS Minecraft Education 1.26.32, MakeCode 확장 v0.0.30 (`57a70b8ce2b6daf3254713eadf2d17f9cd567b1b`), 안정 브릿지 v0.0.11과 Beta APIs를 끈 `CBX Integration Stable QA 030` 월드를 사용했다. 시험 프로젝트는 `UsedThis Integration QA 030` 복제본이다.
- [검증 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_02_MAIN.ts)를 JavaScript에 넣고 블록으로 전환한 후 다시 JavaScript로 돌아와 실행했다. 각 `qa2…` 채팅 입력은 해당 블록을 실행한다. [체크리스트](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv)에 37개 케이스의 시작 상태, 입력, 관찰과 판정을 기록했다.
- 원시 화면의 파일명은 체크리스트에서 확인할 수 있다. 화면 증거는 로컬 `/private/tmp/cbx-qa02-evidence/`에 보관했다.

## 판정

12월 10일 다인 재시험까지 반영하면 37개 중 **통과 34개, 실패 3개**다. 천둥은 통과로 바꿨고, 날씨 지속 시간 명시 입력은 표기 단위와 실제 적용 단위가 달라 실패로 기록했다.

## 재현 기준

- 메시지는 `/scoreboard objectives add cbxqa2 dummy`와 `/scoreboard players set #qa2 cbxqa2 37`로 점수를 준비하고 `qa2message`를 실행한다. 혼자 접속해 있을 때는 자기 화면의 표시만 검증할 수 있다. 두 번째 클라이언트가 있으면 대상과 전체 수신 화면을 함께 확인한다.
- 제목과 액션바는 중앙과 하단 표시를 직접 확인한다. `clear`는 제목이 표시 중일 때 실행한다. `reset`은 유지 시간 0을 대조한 후 다시 표시되는지 확인한다. `times`는 `0 120 0`으로 표시 중과 종료 후를 별도로 캡처한다.
- `qa2time` 실행 전 일시적으로 `dodaylightcycle`을 끈다. 날씨는 실제 화면과 게임 기본 `/weather query`를 대조하고 전환에 필요한 관찰 시간도 남긴다.
- 실제 초기 상태는 난이도 평화로움, 맑음, 시간 조회값 4106, `dodaylightcycle=true`, `doweathercycle=true`, `keepinventory=false`, `randomtickspeed=1`, 떠돌이 상인 이벤트 `true`였다. 시험용 점수판 항목을 제거하고 변경한 설정을 원복했다. QA 복제본의 JavaScript도 백업과 일치하는 것을 확인했다.

## 재현한 차이와 남은 검증

- `playerwaypoints`의 `off`와 `everyone`은 게임 채팅에서 적용됐다. MakeCode의 두 입력은 안정 브릿지에서 구문 오류 `P4O2D_ACK_ERROR`로 끝났다.
- `mobevent`의 `true`·`false` 설정은 게임에서 재조회해 확인했다. 값을 생략한 블록은 브릿지 완료 응답까지만 표시했다. 게임 채팅에서 같은 명령을 입력하면 현재값을 확인할 수 있었다.
- `TITLERAW` 부제목은 제목 뒤에 보냈을 때 화면에 표시됐다. 부제목을 먼저 보낸 경우는 MakeCode와 게임 채팅 모두 제목만 표시했다.
- 첫 날씨 시험에서 지속 시간을 생략한 비는 즉시 확인했다. `rain 6`과 `thunder 90`은 두 경로에서 모두 수락됐고, 해당 날씨는 첫 조회 시점에 표시되지 않았다.
- 12월 8일에는 메시지 6개 케이스를 호스트 화면에서 확인했고, 12월 10일에는 아래 다인 재시험을 진행했다.

### 다인 수신 재시험 · 2026-12-10

같은 안정 QA 월드를 호스팅하고 두 계정의 접속을 확인했다. `UsedThis Integration QA 030` 복제본에 `qa2multi`를 추가하고 JavaScript에서 블록으로 변환한 뒤 실행했다. 호스트에서 보낸 `QA2M 001 broadcast`는 호스트 화면에 표시됐다. `002`·`003`·`004`의 TELL·MSG·W는 두 번째 플레이어 이름을 `@a[name=...]`로 지정했다. `006`·`007`의 TELLRAW도 같은 플레이어를 이름으로 지정했다. `006`은 결합 메시지, `007`은 `@s` 선택자·`#qa2 cbxqa2` 점수·`item.apple.name` 번역 입력이다.

브릿지는 여섯 요청 모두 `ACK_DONE`을 반환했다. 두 번째 기기 화면에서 방송, `tell`·`msg`·`w`, 결합 텍스트 `QA2M 006 joined`를 확인해 다섯 케이스를 통과로 갱신했다. 호스트 화면에는 방송만 표시됐다. 참여자는 호스트와 수신자 두 명이었다.

`007`의 첫 수신 결과는 호스트 이름과 `사과`였고 점수가 비어 있었다. 기본 `/scoreboard players list #qa2`는 기록된 점수가 없다고 표시했다. QA용 목표 `cbxqa2`를 만들고 `#qa2`를 37로 설정한 뒤 같은 MakeCode 입력을 다시 실행했다. 브릿지의 마지막 요청이 `DONE`으로 완료됐다.

호스트가 재시작한 뒤 두 플레이어의 재접속을 확인했다. 기본 조회에서 `#qa2 cbxqa2 = 37`이 유지된 것을 확인하고 `qa2multi`를 재실행했다. 마지막 요청에서 `ACK_DONE`을 확인했다. 두 번째 기기는 `QA2M 007 nl1 37 사과`를 수신했다고 사용자가 확인해 통과로 갱신했다. 이번에 만든 시험용 목표 `cbxqa2`를 제거했다. 재접속 직후 점수 조회는 `/private/tmp/cbx-qa-chat-007-reopened-score.jpg`, 호스트 완료 화면은 `/private/tmp/cbx-qa-chat-007-reopened-done.jpg`에 있다.

호스트 증거는 `/private/tmp/cbx-qa-chat-host-complete.jpg`, 점수 설정과 재실행은 `/private/tmp/cbx-qa-chat-007-score-set.jpg`와 `/private/tmp/cbx-qa-chat-007-replay.jpg`, 최초 수신 화면은 `/private/tmp/cbx-qa-chat-recipient.png`에 보관했다.

### `playerwaypoints` 후속 검증

- `playerwaypoints`는 베타 브릿지에서 같은 `off`·`everyone` 입력을 실행해 비교한다. 이번 결과는 Beta APIs를 끈 월드에서 게임 채팅은 성공하고 안정판 브릿지의 스크립트 명령 실행은 구문 오류가 났다는 관찰이다. 베타에서 성공하면 시험 조건을 기록하고, Beta APIs 설정과 브릿지 변형 중 어느 차이가 결과에 영향을 줬는지 추가로 확인한다.

### 날씨 재검증 · 2026-12-08

`doweathercycle=true`인 같은 QA 월드에서 게임 기본 명령과 MakeCode에 각각 지속 시간 `600`을 입력했다. 각 실행은 `/weather query`가 맑음을 반환한 시점부터 시작했다. 조회값을 초반과 중간, 약 30초가 지난 시점에 확인했고, 자동 저장된 `level.dat`의 월드 틱과 남은 날씨 시간도 읽었다. [Microsoft Learn의 날씨 명령 예제](https://learn.microsoft.com/en-us/minecraft/creator/documents/commandspopularcommands?view=minecraft-bedrock-stable#weather)

두 실행 경로에서 `rain 600`의 초반·중간 조회값은 비였고, 이후에는 천둥을 반환했다. `thunder 600`의 초반·중간 조회값은 천둥이었고, 이후에는 맑음을 반환했다.

MakeCode의 `wqrain`은 307220틱에 실행됐다. 307404틱에 저장된 `rainTime`은 416이었다. **경과 184틱 + 남은 416틱 = 입력 600틱**이다. `wqthunder`에서도 경과 484틱과 남은 116틱을 합하면 600틱이었다. 블록 입력칸의 표기는 `duration seconds`다. 현재 컴파일러는 입력값을 그대로 게임 명령에 전달하고, 이 버전의 게임에서는 그 값을 틱으로 적용했다. 일반적인 초당 20틱에서 600틱은 약 30초, 앞선 입력 `6`과 `90`은 각각 약 0.3초와 4.5초에 해당한다.

재검증 화면과 저장값 로그는 로컬 `/private/tmp/cbx-weather-retest/`에 있다.

## 전체 실게임 테스트 후 수정할 항목

전체 명령 블록 실게임 테스트가 끝난 뒤 수정하고, 아래 재검증 기준으로 확인한다.

| 케이스 | 수정 또는 확인할 항목 | 재검증 기준 |
| --- | --- | --- |
| `QA-02-026` | 날씨 블록의 `duration seconds`를 `지속 시간(틱)`으로 바꾸고, 설명에 `20틱 ≈ 1초`를 표시한다. 기존 블록 ID와 숫자 입력의 의미를 유지한다. | 기존 숫자 `600`을 불러왔을 때 블록과 JavaScript 왕복 후에도 `600`으로 남고, `weather rain 600` 또는 `weather thunder 600`을 생성해 약 30초 동안 적용된다. 지속 시간 생략도 확인한다. |
| `QA-02-035` | 값을 생략한 `mobevent`가 현재 상태를 보여 주도록 조회 출력 경로를 보완한다. | 떠돌이 상인 이벤트를 `true`와 `false`로 각각 설정한 뒤 값을 생략해 조회한다. MakeCode에서 두 상태가 게임 기본 명령의 결과와 일치하는지 확인한다. |
| `QA-02-030` | `playerwaypoints`의 안정판 브릿지 오류는 위의 베타 비교 결과를 근거로 지원 조건과 수정 필요 여부를 결정한다. | 같은 `off`·`everyone` 입력을 안정판과 베타판 브릿지에서 실행하고 게임 채팅 결과와 대조한다. |

## 실행 준비 및 지연 관찰

`PREVIEW READY` 이후 브릿지에서 준비용 명령의 `DONE`과 `ACK_DONE`을 관찰했다. 로그에서 수신 틱과 실행 완료 틱은 모두 263620이었다. 이 값은 브릿지 내부 구간이며 클릭부터 화면 출력까지의 경과 시간은 직접 측정하지 않았다.

빠르게 연속으로 실행한 제목 시험 중 `P4O2D_ACK_BUSY`를 한 차례 관찰했다. 해당 시험을 순서대로 다시 실행하고 게임 화면으로 확인했다. 이 기록은 이후 최적화 검토에 사용한다.
