# 6~12단계 실게임 검증 계획

시험 대상은 Minecraft Education **macOS 1.26.32**, 확장 **v0.0.30**(기준 SHA `57a70b8ce2b6daf3254713eadf2d17f9cd567b1b`), 브릿지 행동팩 **v0.0.11**이다. 여기 적힌 결과는 검증할 기대값이다. 실제 입력, 결과, 판정은 실행한 뒤 [전수 체크리스트](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv)에 기록한다.

## 공통 준비와 판정

- MakeCode는 저장소 연결과 확장 버전이 확인된 `UsedThis Integration QA 030` 복제본을 쓴다. 케이스별 예제를 JavaScript → 블록 → JavaScript 순서로 확인한다. 블록 선택값과 실행 시 생성 명령, 게임 기본 명령의 비교 결과를 남긴다. 같은 시작 상태가 필요한 비교는 각각 상태를 복원한 뒤 실행한다.
- `CBX Integration Stable QA 030`에는 안정 브릿지만 활성화하고 Beta APIs를 끈다. `CBX Integration Beta QA 030`에는 베타 브릿지만 활성화하고 Beta APIs를 켠다. 월드·행동팩·리소스팩 목록과 버전을 남긴다. NPC 미리보기에는 대화 행동팩 v1.3.1과 리소스팩 v1.0.1도 확인한다.
- `P`는 QA 실행자, `Q`는 부계정 또는 별도 QA 참여자, `M`은 시험 개체, `N`은 시험 NPC다. 대상 선택자를 한 개체로 고정한다. `A`, `B`, `A1`, `A2` 등은 각 단계의 시험 위치다. 실행 직전 차원·실제 좌표·P의 방향·대상 이름을 해당 케이스에 기록한다. 두 번째 계정이 필요한 결과는 P 혼자 확인할 수 있는 부분까지만 판정한다.
- 상태 변경 전 권한·규칙·소유·점수·위치를 기록한다. 팩에서 제공할 시험용 명령 함수, 카메라·소리·안개, 대화 씬, 게임테스트 스크립트는 아래 예시 이름으로 준비하거나 실제 등록 ID를 기록한다. 해당 월드에서 기본 실행이 되는지 먼저 확인한다. 시험용 원본과 백업은 그대로 둔다.
- **블록 표시 → 생성 입력 → 실행 수신 → 실제 상태**를 차례로 대조한다. 응답 성공과 게임 효과는 각각 기록한다. 기본 명령이 권한·버전·실험 기능 때문에 실행되지 않으면 해당 조건과 메시지를 남긴다. 동일 조건의 기본 명령은 성공하고 확장 사용 시에만 다르면 재현 대상으로 보낸다. 판정 표기는 전수 체크리스트와 통합 계획을 따른다.
- 위험도가 높은 전체 정리 명령과 디버거·권한 시험은 전용 복제본과 테스트 참여자에 한정한다. 준비된 QA 팩의 함수를 직접 호출하는 시험은 범위에 포함한다. MakeCode의 `.mcfunction` 변환은 기존 계획대로 추후 검증한다.

## 6단계. 조회·탐색과 분산 배치 · 34개

P와 Q의 접속 로그, 팩 목록과 버전, 실제 월드 시간, 대상 차원·좌표를 적는다. 점수·태그 조회에 지정한 QA 목표와 태그만 쓴다. 반환값과 화면 출력이 각각 제공되는지 확인한다. 이전 68개 기록의 범위는 12단계에서 비교한다. 안정 WEATHER는 UNAVAILABLE→OBSERVED→SAVED 순서가 필요하고 베타 CURRENT는 별도 복제본에서 시험한다. 분산 배치는 두 참여자가 뛰어내릴 위험이 없는 시험 바닥을 사용한다.

### 시간·접속·팩

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-06-001` | `time` daytime | P가 서 있는 월드의 낮밤 진행을 멈추고 시간을 6000으로 설정 | TIME 조회 daytime | 기본 /time query daytime과 6000으로 일치 | 시간·낮밤 규칙 복원 |
| `QA-06-002` | `time` gametime | 월드가 계속 틱을 진행함 | TIME 조회 gametime을 두 번 실행하고 각각 기본 조회로 전후를 감쌈 | 뒤 값이 증가하고 각 값은 기본 조회의 전후 범위 안에 있음 | 없음 |
| `QA-06-003` | `time` day | 일차가 바뀌지 않는 구간 | TIME 조회 day | 기본 /time query day와 일치 | 없음 |
| `QA-06-004` | `list` 채팅 출력 | P만 접속한 상태와 Q가 참가한 상태 | LIST 채팅 출력 | 명단과 인원수가 현재 접속자 및 기본 /list와 일치 | Q 접속 상태 복원 |
| `QA-06-005` | `list` MakeCode 목록 표시 | P와 Q 접속, 화면 출력 초기화 | LIST 결과를 MakeCode 텍스트에 표시 | MakeCode 명단의 이름·개수가 동일. Q 퇴장 후 재조회하면 Q가 빠짐 | Q 접속 상태 복원 |
| `QA-06-006` | `packstack` server 기본 | 서버 동작 팩 이름과 버전 기록 | PACKSTACK server, 옵션 기본 | 미리보기 개수를 기본 /packstack server 목록의 실제 항목 수와 대조 | 없음 |
| `QA-06-007` | `packstack` server verbose | 같은 서버 팩 구성 | PACKSTACK server verbose | 미리보기 개수를 기본 server verbose 목록의 항목 수와 대조. 이름·UUID·버전은 기본 채팅에서 보관 | 없음 |
| `QA-06-008` | `packstack` server verbose exclude-vanilla | 서버 기본 팩과 QA 팩의 이름 기록 | PACKSTACK server verbose exclude-vanilla | 기본 상세 목록에서 기본 제공 팩이 빠지고 QA 팩이 남는지 확인. 미리보기 개수를 이 목록의 항목 수와 대조 | 없음 |
| `QA-06-009` | `packstack` client 기본 | 클라이언트 팩과 QA 리소스 팩 기록 | PACKSTACK client, 옵션 기본 | 같은 클라이언트의 기본 packstack client 실제 항목 수와 미리보기 개수를 대조 | 없음 |
| `QA-06-010` | `packstack` client verbose | 같은 클라이언트 팩 구성 | PACKSTACK client verbose | 미리보기 개수를 기본 client verbose 목록의 항목 수와 대조. 이름·UUID·버전은 기본 채팅에서 보관 | 없음 |
| `QA-06-011` | `packstack` client verbose exclude-vanilla | 클라이언트 기본 팩과 QA 리소스 팩 기록 | PACKSTACK client verbose exclude-vanilla | 기본 상세 목록에서 기본 제공 팩이 빠지고 QA 리소스 팩이 남는지 확인. 미리보기 개수를 이 목록의 항목 수와 대조 | 없음 |

### QA-06-001~011 시간·접속자·팩 결과 · 2026-12-15

기존 `CBX QA`와 `UsedThis`를 사용했다. [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_001_TO_011_MAIN.ts)를 추가한 뒤 블록으로 변환하고 JavaScript로 돌아와 `qa6query`와 입력값을 확인했다. 게임 채팅에 `qa6query <번호>`를 입력해 각 케이스를 실행했다.

| 케이스 | 판정 | 실제 결과 |
| --- | --- | --- |
| `QA-06-001` | 통과 | 게임 기본 조회와 MakeCode TIME QUERY가 모두 6000틱이었다. 일차 53, 낮 시간 21935틱과 낮밤 진행 true를 복원했다. |
| `QA-06-002` | 통과 | MakeCode의 1502531과 1502625는 각각 게임 기본 범위 1502496~1502559와 1502591~1502655 안에 있었고 두 번째 값이 증가했다. |
| `QA-06-003` | 통과 | MakeCode와 게임 기본 조회가 모두 53일이었다. |
| `QA-06-004` | 통과 | 기본 /list와 브릿지 채팅에 처음에는 nl1·nl15 두 명, nl15 퇴장 후에는 nl1 한 명만 표시됐다. |
| `QA-06-005` | 통과 | MakeCode가 읽은 명단이 nl1·nl15 두 명에서 nl1 한 명으로 갱신됐고, 기본 /list와 일치했다. |
| `QA-06-006` | 통과 | 기본 목록 16개와 브릿지 표시 16개가 일치했다. 상세 정보 반환은 READBACK_UNAVAILABLE로 표시됐다. |
| `QA-06-007` | 통과 | 기본 상세 목록 69개와 브릿지 표시 69개가 일치했다. 이름·UUID·버전은 기본 명령에서 확인했다. |
| `QA-06-008` | 통과 | 기본 상세 목록 13개와 브릿지 표시 13개가 일치했다. 기준 상세 목록의 기본 팩이 빠졌고 시험용 행동팩이 남았다. |
| `QA-06-009` | 통과 | 같은 클라이언트의 기본 목록 18개와 브릿지 표시 18개가 일치했다. 상세 정보 반환은 READBACK_UNAVAILABLE로 표시됐다. |
| `QA-06-010` | 통과 | 같은 클라이언트의 기본 상세 목록 71개와 브릿지 표시 71개가 일치했다. 이름·UUID·버전은 기본 명령에서 확인했다. |
| `QA-06-011` | 통과 | 같은 클라이언트의 기본 상세 목록 13개와 브릿지 표시 13개가 일치했다. 기준 상세 목록의 기본 팩이 빠졌고 시험용 UI 리소스팩이 남았다. |

- 시간 세 값은 확장의 MakeCode 시간 API 경로에서 표시됐다. 기본 조회와 일치했고 시험에 바꾼 밤낮 진행 설정과 시간을 원복했다.
- 접속자 채팅 출력과 MakeCode에서 목록을 읽는 경로를 따로 확인했다. `005`는 조회 브릿지가 보낸 목록 스냅샷을 MakeCode가 읽어서 문자열을 만든다.
- PACKSTACK의 개수는 브릿지에서 가져왔다. 상세 항목의 읽기 불가 응답 `READBACK_UNAVAILABLE`을 개수 실패와 구분했다. 상세 이름·UUID·버전을 확인할 때는 같은 옵션의 기본 명령 화면을 사용했다.
- 기존 목록 조회 회귀 시험 26개와 단일 값 조회 회귀 시험 29개를 로컬에서 통과했다.
- 첫 편집기 확인부터 게임 실행 준비까지 약 1분 8초, 실행 준비부터 마지막 조회까지 약 9분 41초다. 저장된 확인 캡처는 121장이다. 상세 목록은 스크롤 이동 간격을 줄여 다시 기록한 뒤 겹치는 항목을 제외해 집계했다. 별도의 분석 시간, 전체 화면 조작 횟수와 사용량 변화는 측정하지 못했다.

### 점수판·게임 규칙·태그

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-06-012` | `scoreboard` objectives list | qa6_a와 qa6_b 목표 생성 | SCOREBOARD 목표 목록 | 목표 ID와 표시 이름을 기본 출력과 대조 | 두 목표 삭제 |
| `QA-06-013` | `scoreboard` players list 전체 | qa6_a에 P=7, Q=3만 기록 | SCOREBOARD 플레이어 목록, 대상 생략 | 양쪽 이름 또는 점수 참가자가 기본 출력과 일치 | 시험 점수 제거 |
| `QA-06-014` | `scoreboard` players list 대상 | P=7, Q=3 | SCOREBOARD 플레이어 목록, 대상 P | P의 목표별 점수가 확인되고 Q의 독립 결과는 섞이지 않음 | 시험 점수 제거 |
| `QA-06-015` | `scoreboard` 점수 결과 읽기 | P의 qa6_a=7, Q=3 | SCOREBOARD 점수 읽기 P/qa6_a 후 P를 0으로 바꿔 반복 | MakeCode 값 7과 0이 구분되고 기본과 일치 | 시험 점수 제거 |
| `QA-06-016` | `gamerule` 전체 목록 | 초기 규칙 값 기록 | GAMERULE 전체 목록 | 기본의 규칙 이름과 지원 항목 대조. 누락은 별도 기록 | 없음 |
| `QA-06-017` | `gamerule` Boolean 조회 | doDaylightCycle을 true와 false로 준비 | GAMERULE 이름 doDaylightCycle, 값 생략 | 양쪽 Boolean 값이 기본 조회와 일치 | 원래 규칙 복원 |
| `QA-06-018` | `gamerule` 정수 조회 | randomTickSpeed를 각각 1과 3으로 준비 | GAMERULE 이름 randomTickSpeed, 값 생략 | 숫자 1과 3이 반환되고 기본과 일치 | 원래 규칙 복원 |
| `QA-06-019` | `gamerule` 열거형 조회 | playerwaypoints 조회 가능 여부를 기본 명령으로 확인 | GAMERULE 이름 playerwaypoints, 값 생략. off와 everyone 비교 | 기본 결과와 일치 여부를 안정·베타 각각 기록 | 원래 규칙 복원 |
| `QA-06-020` | `gamerule` MakeCode 결과 읽기 | doDaylightCycle 토글 및 randomTickSpeed=0 준비 | GAMERULE 결과를 MakeCode에 이름·값과 함께 표시 | false 및 숫자 0을 빈 결과와 구분 | 원래 규칙 복원 |
| `QA-06-021` | `tag` list | P에 qa6_mark, Q에는 해당 태그 없음 | TAG 목록, 대상 P와 Q를 각각 선택 | P 목록에만 qa6_mark 표시 | 시험 태그 제거 |
| `QA-06-022` | `tag` 자기 태그 여부 읽기 | P의 qa6_mark를 제거한 상태와 붙인 상태 | TAG 자기 태그 여부 qa6_mark를 MakeCode에 표시 | false와 true 전환 | 시험 태그 제거 |

#### QA-06-012 점수판 목표 목록 결과 · 2026-12-15

[시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_012_MAIN.ts)를 기존 `UsedThis`에 추가하고 블록 변환 뒤 JavaScript에서 호출을 확인했다. 시작할 때 `CBX QA`에는 기존 목표 3개가 있었다. 게임 기본 명령으로 `qa6_a`와 `qa6_b`를 각각 `QA 6 Alpha`와 `QA 6 Beta`로 추가하고 `qa6scorelist`를 실행했다.

- 통과. 기본 목록과 블록에서 두 시험 목표를 포함한 5개의 ID와 표시 이름이 일치했다. 브릿지 요청은 `DONE`을 받았다.
- 시험 목표 두 개를 삭제하고 기존 목표 3개만 남았음을 기본 목록으로 확인했다. 한 명이 접속한 상태에서 시험했다.

#### QA-06-013~015 플레이어 점수 조회 결과 · 2026-12-15

기존 `CBX QA`와 `UsedThis`에서 `nl1`과 `nl15`가 접속한 상태로 실행했다. [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_013_TO_015_MAIN.ts)를 블록으로 변환한 뒤 JavaScript에서 호출을 확인했다. `qa6_a`에 처음에는 `nl1=7`, `nl15=3`을 입력했다.

| 케이스 | 판정 | 실제 결과 |
| --- | --- | --- |
| `QA-06-013` | 통과 | 기본 전체 목록과 블록 모두 점수 참가자로 nl1과 nl15를 반환했다. 기본 점수 시험으로 각각 7·3을 확인했고 브릿지가 DONE을 반환했다. |
| `QA-06-014` | 통과 | 게임 기본 목록과 블록에서 nl1의 qa6_a=7이 일치했다. 블록 목록에는 nl15가 포함되지 않았고 브릿지가 DONE을 반환했다. |
| `QA-06-015` | 통과 | 게임 기본 점수 시험과 MakeCode 반환값이 7과 0에서 일치했다. nl1의 점수를 지우자 SCORE_NOT_FOUND를 반환했고 nl15의 3이 유지됐다. |

- `013·014`는 브릿지의 조회 응답과 게임 기본 목록을 대조했다. `015`는 MakeCode가 브릿지의 점수 값을 읽고 성공 여부를 확인해 출력했다. 점수 읽기 회귀 시험 29개도 로컬에서 통과했다.
- 시험용 목표를 제거하고 기존 목표 3개만 남았음을 게임 기본 목록으로 확인했다.

#### QA-06-016 게임 규칙 전체 목록 결과 · 2026-12-15

[시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_016_MAIN.ts)를 기존 `UsedThis`에 추가하고 블록을 거쳐 JavaScript에서 `qa6ruleslist` 호출을 확인했다. `CBX QA`에서 게임 기본 `/gamerule`과 블록의 `GAMERULE (Script API)` 목록을 비교했다.

- 조건부 통과. 브릿지 `DONE`을 받았다. 기본 명령 44개와 블록 40개를 대조했고 공통 40개의 이름과 값이 일치했다.
- 블록 출력에는 `playerWaypoints`, `locatorbar`, `codeBuilder`, `cloudSave`가 없었다. 기본 목록에서 `playerWaypoints=everyone`이고 나머지 세 항목은 `true`였다. 개별 조회 동작은 해당 후속 케이스에서 확인한다.
- 조회 전후 기본 규칙 목록과 값은 같았다. 편집기 전환 중 클릭이 게임으로 들어가 시험장 바닥이 손상됐고, 사용자가 복구한 뒤 조회를 재개했다.

#### QA-06-017~018 게임 규칙 값 조회 결과 · 2026-12-15

기존 `CBX QA`와 `UsedThis`에 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_017_TO_026_MAIN.ts)를 적용하고 블록에서 JavaScript로 돌아왔을 때 조회 호출이 유지됐음을 확인했다.

- `017` 통과. `doDaylightCycle`의 `true`·`false`가 기본 명령과 블록에서 일치했다.
- `018` 통과. `randomTickSpeed`의 `1`·`3`이 기본 명령과 블록에서 일치했다.
- 네 요청의 브릿지 `DONE`을 확인했다. `doDaylightCycle=true`, `randomTickSpeed=1`로 복원한 뒤 기본 명령으로 대조했다.

#### QA-06-019 플레이어 웨이포인트 조회 결과 · 2026-12-15

기존 `UsedThis`의 `qa6state 19 0`과 `CBX QA`의 기본 `/gamerule` 전체 목록을 대조했다. 기본 개별 조회에 값을 생략하면 구문 오류가 나서 전체 목록을 대조 기준으로 썼다.

- 안정판 실패. 기본 명령으로 설정한 `everyone`과 `off`가 각각 전체 목록에 표시됐다. 블록은 두 상태에서 모두 `GAMERULE_QUERY_API_UNAVAILABLE playerwaypoints`와 `ACK_ERROR`를 반환했다.
- 활성 서버 팩 목록에서 안정 브릿지를 확인했다. 베타 브릿지 비교는 추후 별도 검증으로 남겼다. 원래 값 `everyone`을 복원하고 기본 목록으로 확인했다.

#### QA-06-020 MakeCode 게임 규칙 값 읽기 결과 · 2026-12-15

기존 `UsedThis`의 `qa6state 20 1`과 `qa6state 20 2`를 기존 `CBX QA`에서 실행했다. 조회 브릿지 응답을 MakeCode의 `QueryReadback`으로 읽고 기본 게임 명령과 대조했다.

- 통과. MakeCode에서 `doDaylightCycle=true`, `false`와 `randomTickSpeed=0`을 각각 실제 값으로 읽었다. 세 값이 게임 기본 조회와 일치했다. 게임 규칙 조회 회귀 시험 25개도 통과했다.
- `doDaylightCycle=true`, `randomTickSpeed=1`로 원복하고 기본 명령으로 재확인했다.

### 날씨 조회

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-06-023` | `weather` 안정판 UNAVAILABLE | 관측·저장 이력이 없는 새 안정판 시험 월드 | WEATHER 현재 상태 조회 | UNAVAILABLE 표시. 읽을 수 없는 값을 맑음으로 해석하지 않음 | 시험 월드 보존 |
| `QA-06-024` | `weather` 안정판 OBSERVED | 이력 없는 안정 QA 복제본의 비가 보이는 지점 | WEATHER 비를 충분한 기간 설정하고 같은 세션에서 조회 | OBSERVED와 비가 표시. 화면 날씨를 함께 기록 | 025로 이어갈 경우 저장, 종료 시 날씨 복원 |
| `QA-06-025` | `weather` 재접속 후 SAVED | 024의 관측값을 저장한 복제본 | 월드를 저장·닫고 다시 열어 WEATHER를 첫 호출로 조회 | SAVED와 이전 관측값 표시. 접속 직후 화면 날씨는 별도 기록 | 원래 날씨 설정으로 복원 |
| `QA-06-026` | `weather` 베타판 CURRENT | 베타팩 및 Beta APIs 활성, 평원에서 맑음·비를 각각 관측 | WEATHER 현재 상태 조회 | CURRENT가 각 실제 날씨를 따르는지 확인 | 원래 날씨 설정으로 복원 |

#### QA-06-021~026 태그와 날씨 결과 · 2026-12-15

기존 `CBX QA`와 `UsedThis`에서 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_017_TO_026_MAIN.ts)의 `qa6state`를 실행했다. 태그 시험에서는 `nl1`과 `nl15`가 접속했다.

| 케이스 | 판정 | 실제 결과 |
| --- | --- | --- |
| `QA-06-021` | 통과 | 게임 기본 목록과 블록 모두 nl1에만 qa6_mark를 표시했고 nl15 목록은 비었다. 두 조회의 브릿지 DONE을 확인하고 시험 태그를 제거했다. |
| `QA-06-022` | 통과 | MakeCode 반환값이 태그 없음 false, 있음 true였고 게임 기본 목록과 일치했다. 태그 제거 뒤 두 플레이어 모두 시작 상태로 돌아왔다. |
| `QA-06-023` | 통과 | 첫 조회는 저장 관측값 없이 기본 /weather query를 안내하고 READBACK_UNAVAILABLE을 반환했다. 게임 기본 조회는 맑음이었다. |
| `QA-06-024` | 통과 | 날씨 설정에 브릿지 DONE을 받았다. 기본 조회와 화면에 비가 나타났으며 블록은 OBSERVED Rain과 DONE을 반환했다. |
| `QA-06-025` | 통과 | 재접속 후 첫 블록은 마지막 저장값 SAVED Rain을 표시하고 현재값 읽기 불가를 구분했다. 기본 조회와 화면에서도 비를 확인한 뒤 맑음으로 복원했다. |
| `QA-06-026` | 통과 | 베타 CURRENT의 Clear·Rain이 기본 조회와 일치했고 둘 다 브릿지 DONE을 확인했다. 맑음으로 원복했다. |

- `025`에서는 비가 충분히 유지되도록 저장 전 `/weather rain 6000`으로 다시 관측했다. 클라우드 업로드 오류 `400x5`가 표시됐고, 기존 로컬 월드를 호스트로 다시 열어 저장값을 확인했다. 원래 날씨인 맑음으로 복원하고 `doWeatherCycle=true`를 기본 명령으로 확인했다. 시험 전 날씨의 남은 지속시간은 측정하지 않았다.
- `023`은 사용자가 준비한 별도 신규 월드 `CBX QA Weather Unavailable`에서 최초 입장 후 실행했다. 같은 `UsedThis`를 사용했고 조회 전에 날씨를 변경하지 않았다. 앞선 `CBX QA`의 저장값 조회와 별개로 기록한다. `019`의 베타판 비교는 별도 후속 검증으로 남겼다.
- 첫 기본 조회부터 날씨 원복 확인까지 약 8분 7초, 케이스 이름으로 저장된 캡처는 35장이다. 첫 날씨 호출의 응답이 없어 기존 프로젝트를 다시 실행하고 조회를 반복했다. 자기 태그 회귀 시험 21개를 로컬에서 통과했다. 사용량과 전체 화면 조작 횟수는 별도로 측정하지 못했다.

### 탐색·분산 배치

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-06-027` | `locate` biome | P의 차원과 시작 좌표 고정 | LOCATE biome plains | 같은 위치의 기본 조회와 결과 좌표·성공 여부 비교 | 시작 위치 복원 |
| `QA-06-028` | `locate` structure 기본 | 같은 시드·차원에서 마을이 검색되는 시작점 확보 | LOCATE structure village, 새 청크 옵션 생략 | 같은 위치의 기본 결과와 비교 | 없음 |
| `QA-06-029` | `locate` structure 새 청크 옵션 true·false | 탐색 지점의 생성된 청크 상태를 동일 복제본으로 맞춤 | LOCATE structure village, 새 청크 true와 false | 옵션별 기본 명령과 결과 일치. 두 값의 결과가 달라질지는 지형에 따라 관찰 | 청크 상태가 바뀌면 복제본 교체 |
| `QA-06-030` | `locate` 베타 근접 바이옴 좌표 | 평원과 인접한 베타 QA 시험점 기록 | LOCATE biome plains를 베타 좌표 읽기로 실행 | 반환 좌표의 바이옴이 평원이며 검색 시작 위치·반경과 결과 값이 기록됨 | 이동해 확인했으면 시작점 복원 |
| `QA-06-031` | `locate` 검색 실패 | 기본 명령에서 해당 차원에 대상이 없다고 확인 | LOCATE를 같은 차원의 불가능한 대상으로 실행 | 실패 또는 값 없음이 구분되고 유효 좌표가 만들어지지 않음 | 없음 |
| `QA-06-032` | `spreadplayers` 절대·상대 중심 | P·Q 초기 좌표 저장, 넓은 시험 바닥과 두 중심 준비 | SPREADPLAYERS 절대 중심과 P 기준 상대 중심을 각각 실행, 간격 4·범위 12 | 각 결과가 지정 중심 범위에 들어오고 대상 간격 충족. 임의 좌표 자체는 비교하지 않음 | 두 사람을 초기 위치로 복귀 |
| `QA-06-033` | `spreadplayers` maxHeight 생략 | 낮은 바닥과 높은 시험 발판이 있는 복제 구역 | SPREADPLAYERS maxHeight 생략, 간격 4·범위 12 | 생성 명령에서 높이가 생략되며 기본 명령과 같은 제약으로 배치 | 두 사람 위치 복원 |
| `QA-06-034` | `spreadplayers` maxHeight 명시 | 낮은 안전 바닥 위에 높이 제한보다 높은 발판 준비 | SPREADPLAYERS maxHeight를 높은 발판보다 낮고 바닥보다 높은 Y로 지정 | 높은 발판에 대상이 놓이지 않으며 실패 여부도 같은 기본 명령과 비교 | 두 사람 위치 복원 |

#### QA-06-027~034 탐색과 분산 배치 결과 · 2026-12-15

기존 `CBX QA`와 `UsedThis`에 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_06_027_TO_034_MAIN.ts)를 추가하고 블록 변환 뒤 JavaScript 호출을 확인했다. 탐색은 오버월드의 같은 위치에서 대조했다.

| 케이스 | 판정 | 실제 결과 |
| --- | --- | --- |
| `QA-06-027` | 조건부 통과 | 기본 명령은 (-1040,72,-939)를 반환했다. 같은 위치의 블록 조회는 브릿지 DONE을 받았으나 좌표 출력이 없어 좌표 일치 여부는 확인할 수 없었다. |
| `QA-06-028` | 조건부 통과 | 기본 명령은 X=-232, Z=184를 반환했다. 블록은 브릿지 DONE을 받았으나 결과 좌표를 표시하지 않았다. |
| `QA-06-029` | 조건부 통과 | 기본 명령은 true에서 X=904, Z=-360, false에서 X=-232, Z=184를 반환했다. 블록은 두 옵션 모두 DONE을 받았고 좌표는 출력하지 않았다. |
| `QA-06-030` | 조건부 통과 | 베타 브릿지와 같은 시작점의 기본 명령이 모두 (-982, 76, -965)를 반환했다. 반환된 점의 바이옴은 독립 확인이 남아 있다. |
| `QA-06-031` | 통과 | 기본 명령은 해당 바이옴을 찾지 못했다. 블록은 ZERO_RESULT를 반환했고 유효 좌표를 만들지 않았다. |
| `QA-06-032` | 통과 | 기본 명령과 블록의 두 변형 모두 두 플레이어를 지정 범위에 배치했고 거리 4 이상을 만족했다. 두 블록 요청의 DONE을 확인했다. |
| `QA-06-033` | 통과 | 기본 명령과 블록 모두 두 플레이어를 높은 시험 발판 위 Y=251에 배치했고 범위·간격이 맞았다. 블록의 DONE을 확인했다. |
| `QA-06-034` | 통과 | 기본 명령과 블록 모두 높은 발판을 피하고 낮은 시험 발판 위 Y=241에 두 플레이어를 배치했다. 범위·간격과 DONE을 확인했다. |

- `029`의 두 옵션은 같은 위치에서 실행하고 탐색 결과 위치로 이동하지 않았다. 청크를 생성시키는 후속 동작 없이 기본 명령과 블록 요청을 대조했다.
- 분산 배치는 기존 월드의 빈 상공에 임시 발판 두 개를 설치해 시험했다. 표시용 태그를 붙인 `nl1`과 `nl15`만 선택했다. 각 실행 직후 게임 명령으로 실제 위치, 중심 범위, 간격을 확인했다. 두 플레이어를 시작 위치로 돌려보내고 태그·거치대·발판을 제거했다.
- `023`과 `026`의 날씨 분기는 행동팩 코드의 로컬 모의 실행과 실게임에서 확인했다.

#### QA-06-026·030 베타 브릿지 조회 결과 · 2026-12-15

Minecraft Education macOS 1.26.32에서 `CBX QA Weather Biome Beta`와 기존 `UsedThis`를 사용했다. 월드에 Beta APIs가 활성화되어 있었고 `/packstack server`에서 `CBX Query 0.0.11 Beta QA (0.0.11)`를 확인했다. 두 시험은 기존 MakeCode 시험 코드로 실행했다. 직접 실행한 기본 명령은 대조에 사용했다.

- `026`은 `qa6state 26 0`을 맑음과 비에서 각각 실행했다. 기본 `/weather query`는 맑음과 비를, 베타 브릿지는 현재값 `Clear`와 `Rain`을 반환했다. 두 요청에 `P402H DONE`이 있었고 수신 틱과 완료 틱은 각각 32340, 32923으로 동일했다. 시험 뒤 맑음과 `doWeatherCycle=true`를 확인했다. 시험 전 날씨의 남은 지속시간은 측정하지 않았다.
- `030`은 오버월드 QA 발판 `(10.50, 202.00, 27.50)`에서 `qa6search 30 0`을 실행했다. 브릿지 `CBXQ4 SCALAR READY` 후 MakeCode가 `QA6 BIOME OK -982 76 -965`를 출력했다. 같은 출발점의 기본 `/locate biome minecraft:plains`도 `(-982, 76, -965)`와 거리 1402블록을 표시했다. 반환점에서 실행 문맥만 바꿔 기본 조회했을 때는 101블록 떨어진 다른 점을 반환했고 `execute if biome`은 구문 오류였다. 반환점의 실제 바이옴과 API 기본 검색 반경은 추가 확인으로 남겼다. 플레이어는 QA 발판에 남았다.
- 증거는 `/private/tmp/cbx-qa6026-030/`의 `weather-clear.jpg`, `weather-rain.jpg`, `biome-origin.jpg`, `beta-verified.jpg`, `beta-final.jpg`, `biome-point.jpg`에 있다.

## 7단계. 함수·틱 영역·예약 · 29개

QA 팩에 `qa7/mark_a`와 `qa7/mark_b`를 준비해 **서로 다른 SAY 표식과 카운터**를 남긴다. 지연 예약의 기준 시각은 등록 시점의 `/time query gametime`이며, 실제 함수 실행 틱을 따로 적는다. 로드 예약은 P·Q, 다른 틱 영역과 중복되지 않는 먼 청크를 쓰고 대기 중 미실행을 먼저 확인한다. A1·A2의 차원, 청크 경계, 구역 이름과 반경을 기록한다. 원복은 남은 시험 예약 제거 → 영역 제거 → 카운터 초기화 순서로 한다. 영역의 로드 대기 상태를 재현할 수 없었으면 해당 분기를 조건부 또는 미검증으로 기록한다.

### 시험 코드와 준비 절차

[7단계 MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_07_MAIN.ts)를 기존 `UsedThis`에 추가한다. `CBX QA`에서 함수 시험용 데이터 팩 `CBX Stage 07 QA v1.0.0`을 활성화한다. 함수 A·B는 채팅 표식 `QA7 MARK A/B`, 점수판 증가, 실행 시점의 게임 틱을 남긴다. 게임 시험을 시작할 때 `/scoreboard objectives add cbx_qa7_runs dummy`로 전용 목표를 만들고 A와 B를 각각 0으로 설정한다.

| 시험 | MakeCode 채팅 입력 | 실행 전 준비 |
| --- | --- | --- |
| 001~002 | `qa7func 1`, `qa7func 2` | 활성 팩에 `qa7/mark_a`가 있고 `qa7/missing`이 없는 상태를 확인한다. |
| 003~013 | `qa7area <번호>`, 005는 `qa7area 5 <1·2·3>` | 005 변형은 preload 생략·false·true다. 006~007은 네더에 별도의 QA 이름을 등록해 오버월드와 구분한다. 008~013은 필요한 영역과 preload 시작값을 각각 준비한다. |
| 014 | `qa7removeall 14` | 기존 `CBX QA`의 대상 차원에 시험용 영역만 있는지 기본 목록으로 확인한다. 기존 영역이 있으면 이 케이스를 보류한다. |
| 015~022 | `qa7delay <번호>`, 019~021은 `qa7delay <번호> 1`과 `qa7delay <번호> 2` | 019~021의 두 입력은 각각 8초와 12초 예약이다. 첫 실행 전에 두 번째 등록이 완료됐는지 게임 틱으로 확인한다. 022는 기본 명령으로 A·B 지연 예약을 준비하고 A만 취소한다. |
| 023~029 | `qa7load <번호>` | 시작 시 멀리 있는 영역이 실제로 로드되지 않았는지 확인한다. 취소 케이스는 기본 명령으로 예약을 등록하고 A·B가 대기 중 0회인지 확인한다. 028~029의 이름 있는 두 영역은 겹치지 않게 등록한다. |

- 좌표 기본값은 오버월드 A1 `(3072, 80, 3072)`, A2 `(3088, 80, 3088)`이다. 원형은 A1에서 반경 2청크다. 005 preload 비교는 X 3200·3232·3264의 세 구역을 사용한다. 실게임 시작 전에 기존 틱 영역과 다른 플레이어 위치를 대조한다.
- `/time query gametime`으로 예약 등록 전후 틱을 기록한다. 예약 취소 및 원복은 `qa7/mark_a`, `qa7/mark_b`와 `qa7_` 영역에 한해 실행한다. 장시간 018을 중단하면 A의 지연 예약 취소를 확인한 뒤 다음 시험을 진행한다.
- 014와 018의 시험 월드는 기존 `CBX QA`를 사용한다. 014의 시작 상태 조건을 충족할 수 없으면 판정을 보류한다.

- 2026-12-15 준비 기록. 기존 `CBX QA`에서 `CBX Stage 07 QA (1.0.0)`과 안정 브릿지 `0.0.11`의 로드를 확인했다. `cbx_qa7_runs`의 A·B는 0이고, 준비 시 `/tickingarea list all-dimensions`는 빈 목록을 반환했다. `UsedThis`에 시험 코드를 추가했다.

### 함수와 틱 영역

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-07-001` | `function` 팩 내부 함수 실행 | QA 팩에 qa7/mark_a와 전용 카운터 준비 | FUNCTION qa7/mark_a | 표식 A와 카운터 1회 증가 | 카운터 초기화 |
| `QA-07-002` | `function` 존재하지 않는 함수 | 팩에 qa7/missing이 없음을 확인 | FUNCTION qa7/missing | 함수 없음 오류 또는 실패 응답. A·B 카운터 변화 없음 | 없음 |
| `QA-07-003` | `tickingarea` 직사각형 add | 서로 다른 청크의 A1과 A2 기록 | TICKINGAREA 직사각형 add A1 A2 qa7_box | 이름·범위가 기본 목록에 표시 | qa7_box 제거 |
| `QA-07-004` | `tickingarea` 원 add | A1 인근 원형 영역 이름이 비어 있음 | TICKINGAREA 원 add A1 반경 2 qa7_circle | 원형 영역과 이름이 기본 목록에 표시 | qa7_circle 제거 |
| `QA-07-005` | `tickingarea` preload 생략·false·true | 같은 크기의 세 독립 영역 준비 | TICKINGAREA add에서 preload 생략, false, true | 생성 인수와 각 기본 preload 조회를 비교. 생략의 실제 기본값도 기록 | 세 영역 제거 |
| `QA-07-006` | `tickingarea` list | 오버월드와 네더 각각에 시험 영역이 있음 | 오버월드에서 TICKINGAREA list | 현재 차원 범위를 기본 /tickingarea list와 대조 | 시험 영역 유지 후 007에서 제거 |
| `QA-07-007` | `tickingarea` list all-dimensions | 006과 같은 상태 | TICKINGAREA list all-dimensions | 두 차원의 시험 영역이 기본 전체 조회에 같이 나타남 | 두 시험 영역 제거 |
| `QA-07-008` | `tickingarea` 이름 preload 조회 | qa7_box 이름과 초기 preload 값 확보 | TICKINGAREA preload 조회, 이름 qa7_box | 이름으로 찾은 영역의 값이 기본 조회와 일치 | 영역 제거 |
| `QA-07-009` | `tickingarea` 좌표 preload 조회 | 겹치지 않는 qa7_box 안의 좌표 A1 확보 | TICKINGAREA preload 조회, 좌표 A1 | 좌표가 가리키는 qa7_box의 값이 이름 조회와 같음 | 영역 제거 |
| `QA-07-010` | `tickingarea` 이름 preload 설정 | qa7_box preload false | TICKINGAREA preload 이름 qa7_box true | 같은 이름을 조회하면 true로 전환 | 이전 값 복원 후 영역 제거 |
| `QA-07-011` | `tickingarea` 좌표 preload 설정 | qa7_box preload true, 내부 좌표 A1 확보 | TICKINGAREA preload 좌표 A1 false | 해당 영역의 조회값이 false로 전환 | 이전 값 복원 후 영역 제거 |
| `QA-07-012` | `tickingarea` 이름 remove | qa7_box와 다른 대조 영역 준비 | TICKINGAREA remove 이름 qa7_box | qa7_box만 사라짐 | 대조 영역 제거 |
| `QA-07-013` | `tickingarea` 좌표 remove | qa7_box 안의 A1과 바깥 대조 영역 준비 | TICKINGAREA remove 좌표 A1 | 좌표를 포함하는 시험 영역만 사라짐 | 대조 영역 제거 |
| `QA-07-014` | `tickingarea` remove_all | 기존 CBX QA의 대상 차원에 시험 영역만 있음, 차원별 시작 목록 저장 | TICKINGAREA remove_all | 같은 차원의 기본 명령과 제거 범위 일치. 다른 차원 목록도 비교 | 시험 영역을 다시 만들 필요가 있으면 기록한 값으로 복구 |

### 지연과 로드 예약

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-07-015` | `schedule` delay 기본 단위 | A 카운터 0, 예약 없는 상태 | SCHEDULE delay qa7/mark_a 40, 단위 생략 | 예약 등록 전후와 함수 실행 tick을 기록. 기본의 40과 대조 | 대기 완료 후 카운터 초기화 |
| `QA-07-016` | `schedule` delay T | A 카운터 0 | SCHEDULE delay qa7/mark_a 40T | 등록 시점 기준 약 40게임 틱 후 1회, 입력 접미사 확인 | 카운터 초기화 |
| `QA-07-017` | `schedule` delay S | A 카운터 0 | SCHEDULE delay qa7/mark_a 2S | 약 40게임 틱 후 1회. 벽시계 실측도 기록 | 카운터 초기화 |
| `QA-07-018` | `schedule` delay D | 기존 CBX QA에서 장시간 측정 준비, A 카운터 0 | SCHEDULE delay qa7/mark_a 1D | 기본 1D와 같이 24000게임 틱 지연 후 1회. 완료를 못 봤으면 대기 또는 미검증으로 기록 | 실행 확인 후 초기화, 중단 시 예약 취소 확인 |
| `QA-07-019` | `schedule` delay 기본 정책 | 같은 함수 예약 두 건을 두 번째 전 첫 실행이 일어나지 않도록 준비 | SCHEDULE delay qa7/mark_a 8S와 12S, 정책 생략 | 어느 마감에 몇 번 실행됐는지 기본 생략 입력과 비교 | 예약 비우고 카운터 초기화 |
| `QA-07-020` | `schedule` delay replace | 같은 함수의 8S 예약 존재 | SCHEDULE delay qa7/mark_a 12S replace | 기존 8S 시점에는 실행 안 되고 새 마감에 한 번 | 예약 비우고 카운터 초기화 |
| `QA-07-021` | `schedule` delay append | 같은 함수의 8S 예약 존재 | SCHEDULE delay qa7/mark_a 12S append | 두 마감에 각각 실행되어 합계 2회 | 예약 비우고 카운터 초기화 |
| `QA-07-022` | `schedule` delay clear | A와 B의 지연 예약 준비 | SCHEDULE delay clear qa7/mark_a | A는 실행되지 않고 B는 예정대로 실행 | 남은 예약과 카운터 정리 |
| `QA-07-023` | `schedule` clear | A·B의 로드 예약을 아직 로드되지 않은 영역에 준비 | SCHEDULE clear qa7/mark_a | 동일 기본 명령과 대상 범위를 비교. 영역 로드 뒤 A·B 카운터로 확인 | 영역과 예약 정리 |
| `QA-07-024` | `schedule` 로드 예약 직사각형 | A1~A2 구역 언로드 확인 | SCHEDULE 직사각형 로드 시 qa7/mark_a | 대기 중 0회, 필요한 영역 로드 뒤 정확히 1회 | 영역과 예약 정리 |
| `QA-07-025` | `schedule` 로드 예약 원 | A1 중심 반경 2 구역 언로드 확인 | SCHEDULE 원형 로드 시 qa7/mark_a | 필요한 원형 범위 로드 뒤 정확히 1회 | 영역과 예약 정리 |
| `QA-07-026` | `schedule` 로드 예약 이름 | qa7_box를 등록했으나 로드 준비가 끝나지 않은 시작 상태 확보 | SCHEDULE 이름 qa7_box 로드 시 qa7/mark_a | 등록된 이름 범위가 로드될 때 한 번 실행. 대기 상태를 만들 수 없는 환경은 따로 기록 | 영역과 예약 정리 |
| `QA-07-027` | `schedule` 로드 취소 함수 | 서로 다른 영역에 A·B 로드 예약 준비 | SCHEDULE 로드 취소, 함수 qa7/mark_a | 두 영역을 로드해 A 취소 및 B 실행 확인 | 영역과 예약 정리 |
| `QA-07-028` | `schedule` 로드 취소 이름 | qa7_box와 qa7_circle에 로드 예약 | SCHEDULE 로드 취소, 이름 qa7_box | qa7_box의 예약은 취소되고 qa7_circle 예약은 실행 | 영역과 예약 정리 |
| `QA-07-029` | `schedule` 로드 취소 이름과 함수 | qa7_box에 A·B, qa7_circle에 A 예약 | SCHEDULE 로드 취소, 이름 qa7_box 및 함수 qa7/mark_a | qa7_box의 A만 취소되고 나머지 두 건은 실행 | 영역과 예약 정리 |

#### 7단계 실게임 결과 · 2026-12-15

`CBX QA`와 `UsedThis`, Minecraft Education macOS 1.26.32, 안정 브릿지 v0.0.11, 함수 시험 팩 v1.0.0에서 실행했다. 브릿지 실행은 요청별 완료 또는 오류 응답으로 확인했다. 점수판, 틱 영역과 기본 명령 비교 결과는 아래에 별도로 적었다. 실행 로그와 화면 증거는 `/private/tmp/cbx-qa6026-030/`에 있다.

| 케이스 | 입력 | 판정 | 실게임 결과 |
| --- | --- | --- | --- |
| `QA-07-001` | `qa7func 1` | 통과 | 브릿지 DONE. QA7 MARK A와 점수 A=1을 확인하고 A를 0으로 복원했다. |
| `QA-07-002` | `qa7func 2` | 통과 | 브릿지 ZERO_RESULT. 없는 함수의 표식은 없었고 A·B 모두 0이었다. |
| `QA-07-003` | `qa7area 3` | 통과 | 브릿지 DONE. 기본 목록에 qa7_box와 X/Z 범위 3072~3103이 표시됐다. 시험 영역 제거. |
| `QA-07-004` | `qa7area 4` | 통과 | 브릿지 DONE. 기본 목록에 qa7_circle과 반경 2청크가 표시됐다. 시험 영역 제거. |
| `QA-07-005` | `qa7area 5 1·2·3` | 통과 | 세 변형 모두 브릿지 DONE. 기본 preload 조회에서 생략과 false는 꺼짐, true는 켜짐이었다. 세 영역 제거. |
| `QA-07-006` | `qa7area 6` | 조건부 통과 | 브릿지 DONE. 기본 명령은 오버월드 qa7_box만 표시했다. 블록 자체의 목록을 확인하지 못했다. |
| `QA-07-007` | `qa7area 7` | 조건부 통과 | 브릿지 DONE. 기본 명령은 오버월드 qa7_box와 네더 qa7_nether를 함께 표시했다. 블록 자체의 목록을 확인하지 못했다. 네더 영역 제거. |
| `QA-07-008` | `qa7area 8` | 조건부 통과 | 브릿지 DONE. 이름 기준 기본 조회에서 qa7_box preload=false. 블록 자체의 상태 출력은 확인하지 못했다. |
| `QA-07-009` | `qa7area 9` | 조건부 통과 | 브릿지 DONE. 좌표가 포함된 qa7_box의 이름 기준 기본 조회는 preload=false였다. 블록 자체의 상태 출력은 확인하지 못했다. |
| `QA-07-010` | `qa7area 10` | 통과 | 브릿지 DONE. 기본 조회의 preload가 false에서 true로 바뀌었다. |
| `QA-07-011` | `qa7area 11` | 통과 | 브릿지 DONE. 좌표로 설정한 뒤 qa7_box의 기본 조회가 true에서 false로 바뀌어 원상 복구됐다. |
| `QA-07-012` | `qa7area 12` | 통과 | 브릿지 DONE. 기본 목록에서 이름으로 선택한 qa7_box만 사라지고 qa7_control은 남았다. |
| `QA-07-013` | `qa7area 13` | 통과 | 브릿지 DONE. 기본 목록에서 지정 좌표의 qa7_box만 사라지고 qa7_control이 남았다. 대조 영역을 제거했다. |
| `QA-07-014` | `qa7removeall 14` | 통과 | 실행 직전 목록에 오버월드 시험용 2개와 네더 대조 영역만 있었다. 브릿지 DONE 뒤 오버월드 2개만 제거됐고 네더 대조 영역은 남아 나중에 원복했다. |
| `QA-07-015` | `qa7delay 15` | 조건부 통과 | 40 단위 생략. 브릿지 DONE(1877896틱), 1877995틱 조회 전에 표식과 A=1을 확인했다. 기본 40도 한 번 실행됐다. 발화 자체의 정확한 틱은 표시되지 않았다. |
| `QA-07-016` | `qa7delay 16` | 조건부 통과 | 40T. 브릿지 DONE(1878242틱), 1878342틱 조회 전에 표시와 A=1을 확인했다. 발화 자체의 정확한 틱은 표시되지 않았다. |
| `QA-07-017` | `qa7delay 17` | 조건부 통과 | 2S. 브릿지 DONE(1878601틱), 1878690틱 조회 전에 표식과 A=1을 확인했다. 발화 자체의 정확한 틱은 표시되지 않았다. |
| `QA-07-018` | `qa7delay 18 / 기본 1D 대조` | 통과 | MakeCode A는 브릿지 DONE 1886909틱, 계산한 예정 시각 1910909틱을 사이에 둔 1910841~1911545틱에 한 번 실행됐다. 기본 명령 B는 예약 만기 1912354틱을 사이에 둔 1912249~1912953틱에 한 번 실행됐다. 정확한 실행 틱은 화면의 관측 구간으로 기록했다. |
| `QA-07-019` | `qa7delay 19 1·2` | 통과 | 8S와 12S를 정책 생략으로 브릿지에서 등록했다. 첫 기한의 A=0, 두 번째 기한의 A=1이 기본 명령으로 반복한 결과와 같았다. |
| `QA-07-020` | `qa7delay 20 1·2` | 통과 | 8S와 12S replace를 브릿지에서 모두 등록했다. 첫 기한 뒤 A=0, 두 번째 기한 뒤 A=1이었다. |
| `QA-07-021` | `qa7delay 21 1·2` | 통과 | 8S와 12S append를 브릿지에서 모두 등록했다. 첫 기한 뒤 A=1, 두 번째 기한 뒤 A=2였다. |
| `QA-07-022` | `qa7delay 22` | 통과 | 기본 명령으로 A·B를 12S에 등록했다. 브릿지 취소 DONE 후 기한이 지나 A=0, B=1이었다. 점수 원복 확인. |
| `QA-07-023` | `qa7load 23` | 통과 | 기본 명령으로 A·B를 언로드 구역에 예약했다. 브릿지의 일반 취소 DONE 후 로드 전 A=0 B=0, 직사각형 로드 후 A=0 B=1이었다. |
| `QA-07-024` | `qa7load 24` | 통과 | 직사각형 예약의 브릿지 DONE. 로드 전 A=0 B=0, 기본 틱 영역으로 로드한 뒤 A=1 B=0. |
| `QA-07-025` | `qa7load 25` | 통과 | 반경 2청크 원형 예약의 브릿지 DONE. 로드 전 A=0 B=0, 원형 영역 로드 후 A=1 B=0. |
| `QA-07-026` | `qa7load 26` | 조건부 통과 | 이름 예약은 브릿지 DONE과 A=1을 확인했다. 등록한 영역이 이미 로드돼 대기에서 로드로 넘어가는 시점은 분리해 확인하지 못했다. |
| `QA-07-027` | `qa7load 27` | 통과 | 서로 다른 두 영역의 A·B 예약 후 브릿지에서 A만 취소했다. 두 영역을 로드하니 A=0 B=1이었다. |
| `QA-07-028` | `qa7load 28` | 실패 | 함수 인수를 생략한 이름 취소를 MakeCode가 SCHEDULE_FUNCTION_INVALID로 막았다. 브릿지 요청은 없었다. 같은 기본 명령은 구문 오류 없이 취소할 예약이 없다고 응답했다. 대조 예약은 취소 입력 전에 각각 한 번 실행된 상태였다. |
| `QA-07-029` | `qa7load 29` | 조건부 통과 | 이름과 함수가 지정된 요청은 브릿지에 도달했다. 취소 전에 이미 A=2 B=1로 세 예약이 모두 실행됐고 취소 응답은 ZERO_RESULT였다. 대기 중인 예약만 골라 취소하는 효과는 미확인이다. |

- 마지막 기본 조회에서 모든 차원의 명령용 틱 영역 목록은 비어 있었고 A·B 카운터는 0이었다. 시험 함수에 남은 예약도 기본 명령으로 확인했다.
- 첫 케이스 캡처 21:13:38부터 원복 캡처 21:47:52까지 약 34분이 걸렸다. 이 중 1D 등록과 양쪽 만기 확인 간격은 약 22분이다. 케이스와 원복 관련 증거는 49개 이미지 파일이며, 반복 관측과 최종 증거 복사본을 포함한다. 전체 화면 조작 횟수와 사용량은 측정하지 못했다.

## 8단계. 카메라·화면·소리·입력 · 75개

P의 초기 1인칭 화면·시야각·HUD·소리 음량과 입력 장치를 기록한다. A에는 카메라 위치를 확인할 표식, B에는 바라볼 표식, M에는 식별 가능한 움직이는 개체를 둔다. P의 시작 화면과 프리셋 기본 화면은 서로 달라야 한다. 카메라 오프셋 등 기능에 필요한 프리셋·대상과 조준 지원 장치를 게임 기본 명령으로 먼저 확인한다. Q는 P에게만 적용되는 효과의 대조군이다. 시간·회전·오디오 변화는 같은 장면에서 영상 또는 소리로 남긴다. 예시 리소스 ID는 QA에서 등록을 확인한 ID로 바꿔 적는다.

### 실행 묶음

기존 `CBX QA`와 `UsedThis`를 사용한다. 묶음 안에서 장면과 녹화를 재사용하고 케이스별 실행 경로, 실제 결과, 원복을 따로 기록한다. 지원하는 리소스나 입력 환경을 확인할 수 없으면 해당 케이스를 보류하고 독립적인 묶음을 이어간다.

| 순서 | 묶음 | QA-08 번호 | 건수 | 공통 준비와 관측 |
| --- | --- | --- | --- | --- |
| 1 | 기본 시점·페이드 | `001·003·010~012` | 5 | 같은 밝은 장면. 기본 시점과 복귀는 전후 화면, 페이드 3건은 짧은 영상으로 확인한다. |
| 2 | 복합 페이드·시야각 | `013~017` | 5 | 같은 장면을 재사용한다. 시야각 기본값과 점진 전환을 대조하고 케이스마다 시야각을 복원한다. |
| 3 | 개체 부착·시선 추적 | `004~008` | 5 | 움직이는 시험 개체와 두 번째 관찰자를 공통으로 둔다. 부착·분리와 시선 추적·해제를 짝지어 확인한다. |
| 4 | 사용자 지정 카메라 리소스 | `002·009` | 2 | 시험 팩의 프리셋과 경로 등록 여부를 먼저 확인하고 경로의 시작·중간·끝을 기록한다. |
| 5 | 카메라 위치·방향 | `018~025·032~039` | 16 | 같은 위치·방향 표식을 쓴다. 즉시 전환과 점진 전환에서 같은 입력을 비교한다. 표식 설정 4쌍씩 두 번으로 나눈다. |
| 6 | 카메라 오프셋 | `026~031·040~045` | 12 | 시점·대상 오프셋이 지원되는 프리셋을 확인한다. 즉시 적용 6건과 점진 적용 6건으로 나눈다. |
| 7 | 흔들림·HUD·안개 | `046~054` | 9 | 같은 화면을 쓴다. 흔들림, HUD, 안개를 3건씩 실행하고 각 소묶음이 끝나면 효과를 복원한다. |
| 8 | 입자·애니메이션 | `055~058` | 4 | 표식과 시험 개체를 재사용한다. 입자 위치와 애니메이션 옵션을 영상에서 확인한다. |
| 9 | 소리·음악 | `059~066` | 8 | 게임 음량을 고정하고 소리를 함께 기록한다. 효과음 4건과 음악 4건 사이에 재생 상태를 정리한다. |
| 10 | 입력 권한 | `067~070` | 4 | 두 플레이어의 이동 권한을 대조하고 동일 조작을 반복한다. 시작 권한으로 복원한다. |
| 11 | 조작 방식·조준 보조 | `071~075` | 5 | 게임과 입력 장치의 지원 여부를 먼저 확인한다. 지원하는 환경에서 동일한 조작을 반복한다. |

1번 묶음의 [MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_01_MAIN.ts)는 기존 `UsedThis`에서 `qa8camera 1`(자유 시점), `qa8camera 3`(일반 시점 복귀), `qa8camera 10`(기본 페이드), `qa8camera 11`(빨간색 페이드), `qa8camera 12`(1·2·1초 페이드)로 실행한다. 자유 시점 후 복귀를 확인하고 페이드가 끝난 화면을 확인한 뒤 다음 케이스를 실행한다. 준비 단계에서는 코드를 적용하고 개별 실게임 판정은 실행 후 기록한다.

2번 묶음의 [MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_02_MAIN.ts)는 `qa8view <번호>`를 사용한다. `013`은 파란색과 1·2·1초 페이드를 함께 확인한다. 시야각은 같은 장소와 방향에서 `014 → 016 → 015 → 017` 순서로 진행한다. `014·015`는 50도를 적용하고, `016·017`은 처음 시야각으로 복귀한다. 점진 전환 `015·017`은 2초 선형 설정이며, `017`은 `015`의 최종 화면이 안정된 뒤 실행한다. 각 케이스 전후의 같은 화면 표식과 브릿지 응답을 기록한다.

5번 묶음의 [MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_05_MAIN.ts)는 내장 `minecraft:free`에서 `qa8pose <번호>`로 실행한다. `qa8pose 90`으로 매 케이스 시작 카메라를 `(16.5, 223, 53.5)`, 피치 20°·요 35°에 고정한다. 케이스가 끝나면 `qa8pose 91`로 플레이어 시점에 복귀한다.

| 비교 입력 | 즉시 전환 | 2초 선형 전환 |
| --- | --- | --- |
| 프리셋 기본값 | 018 | 032 |
| 위치 A | 019 | 033 |
| 회전 피치 0°·요 90° | 020 | 034 |
| 개체 M 바라보기 | 021 | 035 |
| 좌표 B 바라보기 | 022 | 036 |
| 위치 A와 회전 | 023 | 037 |
| 위치 A에서 개체 M 바라보기 | 024 | 038 |
| 위치 A에서 좌표 B 바라보기 | 025 | 039 |

- 카메라 위치 A는 `(18.5, 224, 53.5)`, 바라볼 좌표 B는 `(16.5, 221, 50.5)`로 정했다. 시작 전에 오버월드 시험 발판의 지형과 표식이 보이는지 확인한다. 기본값 분기는 같은 프리셋에 대한 게임 기본 `/camera @s set minecraft:free default` 화면을 기준으로 한다.
- M은 발판 위 `(12.5, 220, 56.5)`에 배치할 이름 있는 시험용 갑옷 거치대다. `/summon armor_stand QA8_POSE_M 12.5 220 56.5`로 만들고, `/tag @e[type=armor_stand,name=QA8_POSE_M,x=12,y=220,z=56,r=2,c=1] add cbx_qa8_pose_m`으로 지정한다. 시험 중 이 태그가 붙은 대상이 한 개인지 확인한다. 종료 후 시험 태그가 붙은 갑옷 거치대만 정리한다.
- 앞 네 쌍과 뒤 네 쌍을 각각 한 번의 실행 묶음으로 다룬다. 즉시 전환은 시작·종료 화면, 2초 전환은 같은 장면의 짧은 영상으로 위치와 방향을 비교한다.

6번 묶음의 [MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_06_MAIN.ts)는 `qa8offset <번호>`로 실행한다. 두 오프셋을 같은 기준에서 비교하기 위해 플레이어를 중심으로 도는 내장 프리셋 `minecraft:follow_orbit`를 사용한다. `view_offset`은 화면 중심을, `entity_offset`은 플레이어 기준점을 옮긴다. [Microsoft Learn 카메라 프리셋](https://learn.microsoft.com/en-us/minecraft/creator/documents/camerasystem/camerapresetthirdperson?view=minecraft-bedrock-stable)

| 비교 입력 | 즉시 적용 | 2초 선형 전환 |
| --- | --- | --- |
| 시점 오프셋 `1 0` | 026 | 040 |
| 플레이어 기준점 오프셋 `0 1 0` | 027 | 041 |
| 두 오프셋 | 028 | 042 |
| 피치 0°·요 90°와 시점 오프셋 | 029 | 043 |
| 피치 0°·요 90°와 플레이어 기준점 오프셋 | 030 | 044 |
| 피치 0°·요 90°와 두 오프셋 | 031 | 045 |

- `qa8offset 90`으로 같은 프리셋을 기준 시점에 적용하고 위치와 시선을 고정한다. 연속 시험 사이에는 앞 케이스의 영향이 남지 않도록 게임 기본 명령으로 회전 `20 35`와 두 오프셋의 0을 명시해 기준 화면을 복원한다. 화면 가장자리의 발판 격자와 플레이어의 위치를 공통 표식으로 쓴다.
- 즉시 적용 6건의 전후 화면과 점진 전환 6건의 영상을 각각 확인한다. 시작 프리셋이 정착한 뒤 시험하고 응답이 늦어도 종료 화면까지 확보한다. 각 케이스 뒤 `qa8offset 91`로 플레이어 시점에 복귀한다.

7번 묶음의 [MakeCode 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_07_MAIN.ts)는 `qa8effects 46~54`로 실행한다. 흔들림·HUD·안개 세 그룹에서 동일한 발판 화면을 기준으로 삼는다. `048`은 게임 기본 명령으로 10초 흔들림을 시작한 뒤 MakeCode로 중지한다. `052~054`는 작업공간의 `ProjectSrc/CBXStage08FogQA/CBXStage08FogQA_v1.0.0.mcpack`에 들어 있는 빨강·파랑·초록 안개를 사용한다. 같은 ID의 안개를 여러 번 추가했을 때 `pop`은 최근 층을, `remove`는 해당 ID의 모든 층을 제거하는지 대조한다. [Microsoft Learn 안개 리소스 팩](https://learn.microsoft.com/en-us/minecraft/creator/documents/foginresourcepacks)

### 프리셋·대상·페이드·시야각

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-001` | `camera` set preset 기본 | P 기본 시점, Q 관찰 | CAMERA set 내장 프리셋 minecraft:free | P 시점이 기본 명령과 동일하게 변하고 Q는 유지 | CAMERA clear |
| `QA-08-002` | `camera` set 사용자 지정 프리셋 | QA 팩의 qa8:fixed 프리셋 등록 확인 | CAMERA set qa8:fixed | 프리셋에 저장된 위치·각도가 표식과 일치 | CAMERA clear |
| `QA-08-003` | `camera` clear | P에 자유 시점 적용 | CAMERA clear | P의 일반 플레이 시점·조작 복귀 | 일반 시점 확인 |
| `QA-08-004` | `camera` attach_to_entity | 초기 위치에서 움직일 수 있는 M 준비 | CAMERA attach_to_entity P M, M을 4칸 이동 | 시점이 대상을 따라감. Q 시점으로도 대상 이동 확인 | detach 후 clear |
| `QA-08-005` | `camera` detach_from_entity | P의 시점을 M에 붙인 상태 | CAMERA detach_from_entity 후 M을 4칸 이동 | 추가 이동이 P 시점에 반영되지 않음 | CAMERA clear |
| `QA-08-006` | `camera` target_entity 기본 | P 자유 시점, M 중심 표식 준비 | CAMERA target_entity P M, 중심 오프셋 생략 | 카메라가 M을 향하고 위치가 바뀐 M을 추적 | remove_target 후 clear |
| `QA-08-007` | `camera` target_entity 중심 오프셋 | 006 구성에서 M의 중심과 위쪽에 표식 | CAMERA target_entity P M, 오프셋 0 1 0 | 중심보다 위의 지점을 따라가며 기본 명령과 일치 | remove_target 후 clear |
| `QA-08-008` | `camera` remove_target | P 시점이 M을 추적 중 | CAMERA remove_target 후 M 이동 | 시선 고정이 해제되고 더는 추적하지 않음 | CAMERA clear |
| `QA-08-009` | `camera` play_spline | QA 팩에 시작·중간·끝이 표시된 spline 등록 | CAMERA play_spline P qa8:path | 기록된 경로 순서대로 화면 이동, 완료 후 종료 동작 기록 | CAMERA clear |
| `QA-08-010` | `camera` fade 기본 | 밝은 바닥을 보는 P, 영상 녹화 | CAMERA fade 기본 | 화면이 기본 페이드 구간을 거쳐 정상 복귀 | 페이드 종료 대기 |
| `QA-08-011` | `camera` fade 색상 | 같은 밝은 장면 | CAMERA fade color 255 0 0 | 붉은 페이드로 바뀌고 이후 장면 복귀 | 페이드 종료 대기 |
| `QA-08-012` | `camera` fade 시간 | 같은 장면, 영상 녹화 | CAMERA fade time 1 2 1 | 나타남·유지·사라짐의 순서와 약 1·2·1초 구간 관측 | 페이드 종료 대기 |
| `QA-08-013` | `camera` fade 시간과 색상 | 같은 장면, 영상 녹화 | CAMERA fade time 1 2 1 color 0 0 255 | 파란 페이드와 세 시간 구간 모두 확인 | 페이드 종료 대기 |
| `QA-08-014` | `camera` fov_set 기본 | 서 있는 P의 초기 시야각과 표식 화면 저장 | CAMERA fov_set 50 | 화면의 가로 표식 간격이 기본 명령과 같은 방향으로 변함 | fov_clear |
| `QA-08-015` | `camera` fov_set easing | 같은 초기 화면 저장 | CAMERA fov_set 50 및 보간 2초 linear | 시야각이 약 2초 동안 점진적으로 전환됨 | fov_clear |
| `QA-08-016` | `camera` fov_clear 기본 | fov_set 50 적용 상태 | CAMERA fov_clear 기본 | 원래 설정의 시야각 복귀 | 시작 시야각 확인 |
| `QA-08-017` | `camera` fov_clear easing | fov_set 50 적용 상태, 영상 녹화 | CAMERA fov_clear 및 보간 2초 linear | 기본 시야각으로 점진 복귀 | 시작 시야각 확인 |

### 카메라 위치와 방향

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-018` | `camera` set default | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `default` | 사용자 지정 시작 설정과 프리셋 기본 화면을 비교해 기본 위치·회전을 확인 | CAMERA clear |
| `QA-08-019` | `camera` set pos | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `pos A` | A의 위치 표식과 일치 | CAMERA clear |
| `QA-08-020` | `camera` set rot | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `rot 0 90` | 90도 방향 표식으로 회전 | CAMERA clear |
| `QA-08-021` | `camera` set facing entity | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `facing entity M` | M의 위치를 향하고 명령 시점의 목표 방향과 일치 | CAMERA clear |
| `QA-08-022` | `camera` set facing position | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `facing position B` | 좌표 B 표식을 향함 | CAMERA clear |
| `QA-08-023` | `camera` set pos rot | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `pos A rot 0 90` | A로 이동하고 90도 방향을 향함 | CAMERA clear |
| `QA-08-024` | `camera` set pos facing entity | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `pos A facing entity M` | A에서 M을 향함 | CAMERA clear |
| `QA-08-025` | `camera` set pos facing position | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `pos A facing position B` | A에서 B를 향함 | CAMERA clear |
| `QA-08-026` | `camera` set view_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `view_offset 1 0` | 기본 화면에 비해 시점 기준 오프셋이 적용됨 | CAMERA clear |
| `QA-08-027` | `camera` set entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `entity_offset 0 1 0` | QA 대상 기준으로 위쪽 오프셋이 적용됨 | CAMERA clear |
| `QA-08-028` | `camera` set view_offset entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `view_offset 1 0 entity_offset 0 1 0` | 두 단독 시험과 비교해 두 오프셋이 함께 적용됨 | CAMERA clear |
| `QA-08-029` | `camera` set rot view_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `rot 0 90 view_offset 1 0` | 방향 표식과 시점 오프셋을 함께 확인 | CAMERA clear |
| `QA-08-030` | `camera` set rot entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `rot 0 90 entity_offset 0 1 0` | 방향 표식과 대상 오프셋을 함께 확인 | CAMERA clear |
| `QA-08-031` | `camera` set rot view_offset entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `rot 0 90 view_offset 1 0 entity_offset 0 1 0` | 방향 표식과 두 오프셋을 모두 확인 | CAMERA clear |

### 보간을 포함한 카메라 위치와 방향

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-032` | `camera` set ease default | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear default` | 사용자 지정 시작 설정과 프리셋 기본 화면을 비교해 기본 위치·회전을 확인. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-033` | `camera` set ease pos | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear pos A` | A의 위치 표식과 일치. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-034` | `camera` set ease rot | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear rot 0 90` | 90도 방향 표식으로 회전. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-035` | `camera` set ease facing entity | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear facing entity M` | M의 위치를 향하고 명령 시점의 목표 방향과 일치. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-036` | `camera` set ease facing position | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear facing position B` | 좌표 B 표식을 향함. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-037` | `camera` set ease pos rot | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear pos A rot 0 90` | A로 이동하고 90도 방향을 향함. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-038` | `camera` set ease pos facing entity | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear pos A facing entity M` | A에서 M을 향함. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-039` | `camera` set ease pos facing position | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear pos A facing position B` | A에서 B를 향함. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-040` | `camera` set ease view_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear view_offset 1 0` | 기본 화면에 비해 시점 기준 오프셋이 적용됨. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-041` | `camera` set ease entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear entity_offset 0 1 0` | QA 대상 기준으로 위쪽 오프셋이 적용됨. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-042` | `camera` set ease view_offset entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear view_offset 1 0 entity_offset 0 1 0` | 두 단독 시험과 비교해 두 오프셋이 함께 적용됨. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-043` | `camera` set ease rot view_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear rot 0 90 view_offset 1 0` | 방향 표식과 시점 오프셋을 함께 확인. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-044` | `camera` set ease rot entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear rot 0 90 entity_offset 0 1 0` | 방향 표식과 대상 오프셋을 함께 확인. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |
| `QA-08-045` | `camera` set ease rot view_offset entity_offset | P를 시험 프리셋 시작 상태에 두고 A·B·M 표식 확인 | CAMERA set P, 같은 시험 프리셋, `ease 2 linear rot 0 90 view_offset 1 0 entity_offset 0 1 0` | 방향 표식과 두 오프셋을 모두 확인. 시작부터 도착까지 점진적으로 전환되는지도 확인 | CAMERA clear |

### 흔들림·HUD·안개·입자·애니메이션

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-046` | `camerashake` 위치 흔들림 | P 고정 표식 관찰, Q 대조 | CAMERASHAKE P 0.5 3 positional | P 화면의 위치 흔들림. Q에는 변화 없음 | stop |
| `QA-08-047` | `camerashake` 회전 흔들림 | 같은 장면 | CAMERASHAKE P 0.5 3 rotational | P 화면에서 회전 흔들림이 관찰됨 | stop |
| `QA-08-048` | `camerashake` stop | P 흔들림을 10초로 시작 | CAMERASHAKE stop P | 남은 지속시간 전에 P 흔들림 종료 | 종료 확인 |
| `QA-08-049` | `hud` 일부 hide | P의 핫바·나머지 HUD 표시 확인 | HUD P hide hotbar | P의 핫바만 숨겨지고 다른 HUD는 유지 | HUD P reset hotbar |
| `QA-08-050` | `hud` 전체 hide | P와 Q의 기본 HUD 캡처 | HUD P hide all | P에서 제어 가능한 HUD 요소가 숨겨지고 Q는 유지 | HUD P reset all |
| `QA-08-051` | `hud` reset | P의 제어 가능한 HUD를 숨긴 상태 | HUD P reset all | 시작 HUD 구성에 맞춰 해당 요소 복원 | 복구 화면 확인 |
| `QA-08-052` | `fog` push | P의 기본 안개와 먼 거리 표식 기록 | FOG P push qa8:red qa8_a | QA 안개가 P에게 보이고 Q는 그대로 | remove qa8_a |
| `QA-08-053` | `fog` pop | qa8_a 빨강, qa8_a 파랑, qa8_b 녹색 순으로 push | FOG P pop qa8_a 후 remove qa8_b | 같은 ID의 최상단 파랑만 빠져 빨강이 다시 보임 | qa8_a와 qa8_b 모두 제거 |
| `QA-08-054` | `fog` remove | 054용으로 동일 ID 두 층과 다른 ID 녹색을 쌓음 | FOG P remove qa8_a 후 녹색 관찰, 이어 qa8_b 제거 | qa8_b가 먼저 유지되다가 제거 후 기본 안개로 돌아감 | 시험 안개 전체 제거 |
| `QA-08-055` | `particle` 현재 위치 | P가 A 표식 위, B는 멀리 둠 | PARTICLE minecraft:basic_flame_particle, 좌표 생략 | P의 실행 위치에 입자, B에는 없음 | 입자 소멸 대기 |
| `QA-08-056` | `particle` 지정 위치 | P는 A에 그대로 | PARTICLE minecraft:basic_flame_particle B | 입자는 B에 보이고 A에는 없음 | 입자 소멸 대기 |
| `QA-08-057` | `playanimation` 기본 | QA 애니메이션을 지원하는 M 하나와 대조 개체 준비 | PLAYANIMATION M, 등록된 qa8 동작, 선택 입력 생략 | M에서만 등록된 동작이 재생됨 | 동작 만료 또는 M 재생성 |
| `QA-08-058` | `playanimation` 상태·블렌드·종료·컨트롤러 옵션 | QA 팩에서 상태·컨트롤러 및 종료 조건을 확인 | PLAYANIMATION M, qa8 동작, next 상태, blend 0.5, 시험 종료 조건, QA 컨트롤러 | 상태 전환·블렌드·종료를 영상으로 기본 명령과 대조 | 컨트롤러 초기화 또는 M 재생성 |

### 소리와 음악

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-059` | `playsound` 기본 | P와 Q가 함께 시험 위치에 있고 음량 활성 | PLAYSOUND note.pling 대상 P | P의 클라이언트에서 재생되고 Q에서는 들리지 않음 | 해당 소리 정지 |
| `QA-08-060` | `playsound` 좌표·볼륨·피치·최소 볼륨 | P를 소리 원점 A 근처와 멀리 배치 | PLAYSOUND note.pling P A, 볼륨 0.8, 피치 1.5, 최소 볼륨 0.2 | 위치와 피치 차이 및 거리별 청취 여부를 기본과 비교 | 소리 정지, P 위치 복원 |
| `QA-08-061` | `stopsound` 지정한 소리 | P에게 길고 구분되는 QA 소리 두 개 재생 | STOPSOUND P 첫 번째 소리 ID | 첫 소리만 즉시 멈추고 둘째는 계속 들림 | 남은 QA 소리 정지 |
| `QA-08-062` | `stopsound` 전체 소리 | 같은 두 QA 소리 재생 | STOPSOUND P, 소리 생략 | 두 소리 모두 멈춤 | 재생 종료 확인 |
| `QA-08-063` | `music` play | 음악과 일반 소리 음량 켬, P 화면·음성 녹음 | MUSIC play QA 음악 A, 볼륨 1, 페이드 0 | A가 재생됨 | MUSIC stop |
| `QA-08-064` | `music` queue | A를 반복 없이 재생 중 | MUSIC queue 길이가 짧고 다른 QA 음악 B | A 종료 뒤 B가 시작됨 | MUSIC stop |
| `QA-08-065` | `music` stop | A가 들리는 상태, 별도 PLAYSOUND도 재생 | MUSIC stop, 페이드 0 | 음악이 멈추고 별도 효과음의 동작은 기본과 같음 | 효과음 정지 |
| `QA-08-066` | `music` volume | 같은 음악 재생 중 | MUSIC volume 0.2 후 1 | P의 녹음에서 볼륨 감소 후 복구 | 음악 정지, 볼륨 복원 |

### 입력 권한·조작 방식·조준 보조

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-08-067` | `inputpermission` set 제한 | P가 이동 가능하고 Q는 관찰 | INPUTPERMISSION set P movement disabled | P의 이동 키가 막히고 Q는 계속 이동 가능 | movement enabled |
| `QA-08-068` | `inputpermission` set 복원 | P 이동 제한 적용 상태 | INPUTPERMISSION set P movement enabled | 같은 조작으로 P가 다시 이동 | 시작 권한 복원 |
| `QA-08-069` | `inputpermission` query 상태 생략 | 이동을 막은 P와 허용된 Q | INPUTPERMISSION query 대상 P·Q, 상태 생략 | 두 대상의 이동 권한이 다르게 표시되며 기본 조회와 일치 | P·Q 권한 복원 |
| `QA-08-070` | `inputpermission` query 상태 명시 | 동일한 두 상태 준비 | INPUTPERMISSION query movement, enabled와 disabled를 각각 지정 | 기본의 조건별 결과·대상과 일치 | P·Q 권한 복원 |
| `QA-08-071` | `controlscheme` set | 지원 입력 장치로 P 기본 조작 기록 | CONTROLSCHEME set P, 게임에서 지원하는 QA 스킴 | 같은 입력의 행동 변화가 기본 명령과 일치 | CONTROLSCHEME clear |
| `QA-08-072` | `controlscheme` clear | QA 스킴 적용 상태 | CONTROLSCHEME clear P | 기본 조작으로 돌아감 | 시작 설정 확인 |
| `QA-08-073` | `aimassist` set 기본 | 지원 입력 장치·대상 M·기본 상태 준비 | AIMASSIST P set, 추가 옵션 생략 | 지원되는 조작에서 기본 명령과 같은 조준 반응 | AIMASSIST clear |
| `QA-08-074` | `aimassist` set 각도·범위·모드·프리셋 | 각도·거리 기준 안과 밖에 시험 대상 고정, QA 프리셋 등록 | AIMASSIST P set, 각도 30 20·거리 10·모드와 프리셋은 월드에서 지원하는 값 | 각도·거리 경계의 반응과 지정 값이 기본 명령과 일치 | AIMASSIST clear, 시험 대상 제거 |
| `QA-08-075` | `aimassist` clear | 조준 보조 적용 상태, 초기 화면 기록 | AIMASSIST P clear | 동일 입력에서 적용 효과가 사라져 기본 상태로 복귀 | 초기 조작 확인 |

#### 10·11번 묶음 시험 준비

| 케이스 | UsedThis 채팅 입력 | 준비와 비교 |
| --- | --- | --- |
| 067·068 | `qa8input 67 0`, `qa8input 68 0` | 같은 이동 키로 호스트의 이동 차단과 복원을 확인한다. 두 번째 플레이어에게 같은 조작을 요청해 영향 범위를 관찰한다. |
| 069 | `qa8input 69 0` | 호스트는 이동 제한, 두 번째 플레이어는 이동 허용 상태에서 상태 인수를 생략한다. |
| 070 | `qa8input 70 0`, `qa8input 70 1` | 같은 두 플레이어를 대상으로 `enabled`와 `disabled`를 따로 조회한다. |
| 071·072 | `qa8controls 71`, `qa8controls 72` | `minecraft:follow_orbit`에서 같은 방향 입력을 반복한다. `camera_relative` 적용과 기본 조작 복귀를 비교한다. |
| 073 | `qa8controls 73` | 같은 카메라와 입력 장치에서 조준 표시의 기본 반응을 확인한다. |
| 074 | `qa8controls 74` | 각도 30°·20°, 거리 10칸, `angle`, `minecraft:aim_assist_default`를 사용한다. 범위 안과 밖의 대상을 비교한다. |
| 075 | `qa8controls 75` | 조준 보조 적용 화면과 해제 화면에서 같은 대상에 같은 방향 입력을 준다. |

- [입력 권한 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_10_MAIN.ts)는 두 숫자를 받는다. 069·070 전 호스트와 두 번째 플레이어에게만 임시 태그 `cbx_qa8_input_pair`를 붙여 대상 수를 확인한다. 게임 기본 `/inputpermission query @a[tag=cbx_qa8_input_pair] movement`를 기준으로 상태 생략·명시 결과를 대조한다. 채팅 조회 결과와 브릿지 완료는 각각 기록한다. 시험 뒤 두 플레이어의 시작 권한을 복원하고 태그를 제거한다. 호스트 이동을 즉시 복원할 때에는 `/inputpermission set @s movement enabled`를 사용할 수 있다. [Microsoft Learn 입력 권한 명령](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/inputpermission?view=minecraft-bedrock-stable)
- [조작 방식·조준 보조 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_11_MAIN.ts)는 한 숫자를 받는다. 시험 전에 `/camera @s set minecraft:follow_orbit`를 적용한다. 조작 방식 전후에는 캐릭터 방향과 카메라 방향의 차이를 유지하고 같은 방향 키를 쓴다. 조준 보조 시험은 게임 기본 `/aimassist`로 먼저 조준 표시가 보이는 환경인지 확인한다. 074는 설치된 게임 데이터의 기본 프리셋을 명시하며, 기본 명령에서 해당 ID가 등록된 것을 확인한 뒤 진행한다. 각 시험 뒤 조작 방식·조준 보조를 해제하고 일반 카메라로 복귀한다. [Microsoft Learn 조작 방식](https://learn.microsoft.com/en-us/minecraft/creator/documents/controlschemes?view=minecraft-bedrock-stable) · [Microsoft Learn 조준 보조](https://learn.microsoft.com/en-us/minecraft/creator/documents/camerasystem/introtoaimassist?view=minecraft-bedrock-stable) · [기본 프리셋 ID](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/aimassistregistry?view=minecraft-bedrock-stable)

### 8단계 1번 묶음 실게임 결과 · 2026-12-15

`CBX QA`, 기존 `UsedThis`, Minecraft Education macOS 1.26.32와 안정 브릿지 v0.0.11에서 검증했다. 5건 모두 `P402H DONE`을 받았다. 카메라 시점은 게임 기본 명령과 같은 장소에서 대조했고 페이드는 녹화로 확인했다. 두 번째 관찰자는 접속하지 않았다.

| 케이스 | MakeCode 입력 | 판정 | 실제 화면과 원복 |
| --- | --- | --- | --- |
| `QA-08-001` | `qa8camera 1` | 조건부 통과 | 브릿지 DONE. 오버월드 시험 발판의 P 화면이 기본 /camera @s set minecraft:free와 같은 자유 시점으로 바뀌었다. 접속자 한 명으로 Q 화면 유지 여부는 미확인. 003에서 복귀 확인. |
| `QA-08-003` | `qa8camera 3` | 통과 | 자유 시점에서 브릿지 DONE 후 기본 clear의 화면과 동일하게 발판, 조준점, 손이 다시 표시됐다. 플레이어 위치는 시작과 같았다. |
| `QA-08-010` | `qa8camera 10` | 통과 | 브릿지 DONE. 녹화에서 화면이 검게 전환되고 같은 시점의 원래 장면으로 복귀했다. |
| `QA-08-011` | `qa8camera 11` | 통과 | 브릿지 DONE. 색상 값 255·0·0으로 실행한 뒤 녹화 화면이 빨갛게 표시됐고 같은 장면으로 복귀했다. |
| `QA-08-012` | `qa8camera 12` | 통과 | 브릿지 DONE. 영상 표본에서 약 1초 전환·2초 검정 유지·1초 복귀를 확인했다. 기본 /camera @s fade time 1 2 1 녹화에서도 같은 길이와 순서를 확인했다. |

- 페이드 영상은 `/private/tmp/cbx-qa0801/`에 있다. `012`의 길이는 전환·유지·복귀 구간별로 0.1초 간격의 영상 표본을 대조한 근삿값이다. 나머지 화면 및 실행 로그는 `/private/tmp/cbx-qa6026-030/stage8-*`에 있다.
- 실행 전 편집기 마지막 줄의 불필요한 문자 1개를 제거해 컴파일을 복구했다. 시험 코드는 앞서 확인한 저장본에서 복구했고 확장 소스는 변경하지 않았다.

### 8단계 2번 묶음 실게임 결과 · 2026-12-15

`CBX QA`, 기존 `UsedThis`, Minecraft Education macOS 1.26.32와 안정 브릿지 v0.0.11에서 5건을 검증했다. 같은 위치와 시선에서 `013 → 014 → 016 → 015 → 017` 순서로 실행했다. 브릿지 응답, 게임 기본 시야각 명령 및 실제 렌더링 화면을 대조했다.

| 케이스 | MakeCode 입력 | 판정 | 실제 화면과 원복 |
| --- | --- | --- | --- |
| `QA-08-013` | `qa8view 13` | 통과 | 브릿지 DONE. 파란색으로 약 1초 동안 전환해 약 2초 유지한 뒤 약 1초에 걸쳐 시작 장면으로 복귀했다. |
| `QA-08-014` | `qa8view 14` | 통과 | 브릿지 DONE. 같은 좌표와 방향에서 발판 모서리의 화면 위치가 이동했고, 50도로 지정한 기본 명령의 화면과 일치했다. |
| `QA-08-015` | `qa8view 15` | 통과 | 브릿지 DONE. 화면 표식이 약 2초에 걸쳐 점진적으로 이동했다. 최종 화면은 014의 50도 화면과 일치했다. |
| `QA-08-016` | `qa8view 16` | 통과 | 브릿지 DONE. 적용했던 50도가 해제됐고 발판 모서리가 시작 화면과 기본 명령 복귀 화면의 같은 위치로 돌아왔다. |
| `QA-08-017` | `qa8view 17` | 통과 | 브릿지 DONE. 50도에서 약 2초에 걸쳐 전환했고, 종료 화면이 시작 시야각과 일치했다. |

- 시간은 `/private/tmp/cbx-qa0802/`의 영상에서 0.1초 간격으로 표본을 뽑아 비교한 근삿값이다. 기본 명령과 MakeCode 응답 및 시작·종료 화면은 `/private/tmp/cbx-qa6026-030/stage8b-*`에 있다.
- 실행 전 편집기에 들어간 불필요한 문자를 확인해 검증된 JavaScript 저장본으로 복구했다. 복구 후 기존 프로젝트에서 실행 준비 메시지를 확인한 뒤 시험했다.

### 8단계 3번 묶음 실게임 결과 · 2026-12-16

`CBX QA`와 기존 `UsedThis`를 사용했다. Minecraft Education macOS 1.26.32, 확장 v0.0.30(릴리즈 기준 `57a70b8`), 안정 브릿지 v0.0.11 환경이며 Beta APIs는 이전 안정 QA 설정을 그대로 사용했다. `nl1`이 실행했고 `nl15`의 접속을 확인했다. [QA JavaScript](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_03_MAIN.ts)를 기존 코드에 추가하고 MakeCode를 한 번 실행했다.

시험용 갑옷 거치대 M은 `@e[tag=cbx_qa8_track_m,c=1]`로 선택했다. 호스트가 서 있는 오버월드 플랫폼에서 A `(17.5, 220, 52.5)`와 B `(21.5, 220, 52.5)`를 사용했다. 004·005의 양성 대조는 거치대를 따라갈 수 있는 `minecraft:follow_orbit`에서 실행했다. 006~008은 `minecraft:free`의 위치 `(17.5, 224, 59.5)`, 초기 회전 `20 180`에서 시작했다.

| 케이스 | UsedThis 입력과 생성 명령 | 게임 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-08-004` | `qa8track 4` · `camera @s attach_to_entity <M>` | 브릿지 DONE. follow_orbit에서 카메라가 거치대를 따라갔고 기본 명령과 같은 움직임을 확인했다. 기본 자유 시점과 3인칭에서는 추적 효과가 없었다. 게임 조회로 B 도착을 확인했다. 사용자는 두 번째 플레이어 화면에서 거치대가 4칸 순간이동한 뒤 원래 자리로 돌아오는 것을 확인했다. | 통과 |
| `QA-08-005` | `qa8track 5` · `camera @s detach_from_entity` | 브릿지 DONE. 부착을 풀고 거치대를 되돌렸을 때 플랫폼 모서리가 화면에서 같은 위치에 머물고 거치대만 이동했다. | 통과 |
| `QA-08-006` | `qa8track 6` · `camera @s target_entity <M>` | 브릿지 DONE. 거치대를 옮기자 시선이 회전해 거치대를 계속 화면 중앙에 뒀다. | 통과 |
| `QA-08-007` | `qa8track 7` · `camera @s target_entity <M> target_center_offset 0 1 0` | 브릿지 DONE. 기본 추적보다 1칸 위를 바라보는 화면이 기본 명령과 일치했고 이동 후에도 그 높이로 추적했다. | 통과 |
| `QA-08-008` | `qa8track 8` · `camera @s remove_target` | 브릿지 DONE. 거치대를 되돌려도 보는 방향이 유지되고 거치대가 화면 중앙에서 벗어났다. 마지막에 일반 시점과 시험 개체 제거를 확인했다. | 통과 |

- MakeCode 입력 5건 모두 브릿지에서 `P402H DONE` 및 `native_command` 완료 응답을 받았다. 직접 입력한 기본 명령은 프리셋 설정, 거치대 이동·좌표 조회, 부착 프리셋 비교, 오프셋 비교와 마지막 원복에 사용했다. 기본 명령 비교에서 부착 요청을 받아도 고정 `minecraft:free`나 `minecraft:third_person`은 카메라 이동이 관찰되지 않았고 `minecraft:follow_orbit`은 거치대를 따라갔다.
- `/camera @s clear` 뒤 일반 시점으로 돌아왔고, 전용 이름과 태그로 시험 개체를 제거한 뒤 `/testfor`에서 검색 결과가 없음을 확인했다. 캡처는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-entity-camera/`에 보관했다.
- 계측은 준비 중 시험 파일 기록부터 READY 캡처까지 약 42초, 실행은 사전 확인부터 최종 원복 캡처까지 약 6분 6초다. MakeCode 실행 1회, 게임 채팅 명령 입력 56회, 화면 캡처 40장, MakeCode 부착·분리 재시험 각 1회이며, 앱 포커스 확인에 걸려 실제 명령 전 중단된 시도 1회가 있었다. 분석·문서 작성의 별도 타이머와 사용량 수치는 확인 불가다.

### 8단계 4번 묶음 실게임 결과 · 2026-12-16

Minecraft Education macOS 1.26.32의 기존 `CBX QA`와 `UsedThis`, 확장 v0.0.30(릴리즈 기준 `57a70b8`), 안정 브릿지 v0.0.11에서 실행했다. `nl1`에게만 카메라를 적용했고 `nl15`가 월드에 접속해 있었다. 사용자가 `CBX Stage 08 Camera QA`와 `CBX Stage 08 Spline QA` v1.0.0을 차례로 활성화했다. 카메라 프리셋과 경로는 서로 다른 시험용 행동팩이며 `ProjectSrc/CBXStage08CameraQA/`와 `ProjectSrc/CBXStage08SplineQA/`에 소스와 .mcpack을 보관했다. 실험 설정은 바꾸지 않았다.

[시험 JavaScript](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_04_MAIN.ts)를 기존 코드 뒤에 추가했다. 블록 화면으로 전환한 뒤 JavaScript로 돌아와 채팅 입력 번호, `qa8:fixed`, `qa8:path`가 유지된 것을 확인했다. 입력에 해당하는 각각의 블록 모양은 화면에서 별도로 찾지 않았다.

| 케이스 | 시험 입력 | 기본 명령과 게임 결과 | 브릿지 및 판정 |
| --- | --- | --- | --- |
| `QA-08-002` | `qa8resource 2` · `camera @s set qa8:fixed default` | 팩 적용 전 기본 명령은 알 수 없는 프리셋을 반환했다. 적용 후 기본 명령과 MakeCode 모두 발판을 같은 높이와 방향의 고정 화면으로 표시했다. 프리셋은 `(17.5, 224, 59.5)`, 피치 20°·요 180°를 사용했다. `clear` 뒤 일반 시점으로 돌아왔다. | `P402H DONE`, `native_command` 완료. 통과. |
| `QA-08-009` | `qa8resource 9` · `camera @s play_spline qa8:path` | 자유 시점에서 두 방식의 6초 재생을 한 영상에 담았다. 시작 `(17.5, 224, 59.5)` → 중간 `(25.5, 226, 55.5)` → 끝 `(17.5, 225, 43.5)`에 지정된 시점으로 진행하면서 발판·강·지평선이 같은 순서로 바뀌었다. 재생 뒤 시작 전 자유 시점으로 돌아왔고, `clear` 뒤 일반 시점으로 복귀했다. | 팩 적용 뒤 `P402H DONE`, `native_command` 완료 및 화면 이동을 확인했다. 통과. |

- 경로가 등록되기 전에는 기본 명령이 카메라 지시를 보냈다는 메시지를, MakeCode가 브릿지 완료를 반환했지만 실제 화면은 움직이지 않았다. 등록 뒤에는 같은 입력에서 녹화로 화면 이동을 확인했다.
- 증거는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-camera-resources/`의 화면 11장과 46초 영상 1개다. 최초 사전 확인은 16:00, 프리셋 적용 뒤 기본 명령은 16:04, UsedThis 왕복은 16:06, MakeCode 프리셋 및 경로 미등록 대조는 16:07, 경로 등록 뒤 본시험과 원복은 16:12에 진행했다. 두 구간 사이에 팩 제작과 월드 재접속이 있었다. 사용자 조작 시간과 전체 조작 횟수, 사용량은 확인 불가다. MakeCode 경로는 팩 등록을 전후해 두 번 실행했다.

### 8단계 5번 묶음 실게임 결과 · 2026-12-15

`CBX QA`, 기존 `UsedThis`, Minecraft Education macOS 1.26.32와 안정 브릿지 v0.0.11에서 16건을 실행했다. 고정된 시작 카메라에서 A·B·M을 공유했다. M은 계획 좌표 아래에 바닥이 없어 지지 블록을 확인한 `(17.5, 220, 52.5)`에 두었다. B에는 별도 시각 표식을 두었다. 즉시 전환의 초기 캡처가 일부 완료 응답보다 빨라, 8건의 완료 화면을 다시 확보했다. 늦게 응답한 점진 전환은 별도로 다시 녹화했다.

| 케이스 | MakeCode 입력 | 판정 | 실제 화면과 원복 |
| --- | --- | --- | --- |
| `QA-08-018` | `qa8pose 18` | 통과 | 브릿지 DONE. 내장 자유 프리셋 기본 위치와 방향의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-019` | `qa8pose 19` | 통과 | 브릿지 DONE. A 위치의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-020` | `qa8pose 20` | 통과 | 브릿지 DONE. 피치 0°·요 90°의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-021` | `qa8pose 21` | 통과 | 브릿지 DONE. 갑옷 거치대 M을 향하는 시선의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-022` | `qa8pose 22` | 통과 | 브릿지 DONE. 좌표 B를 향하는 시선의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-023` | `qa8pose 23` | 통과 | 브릿지 DONE. A 위치와 피치 0°·요 90°의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-024` | `qa8pose 24` | 통과 | 브릿지 DONE. A 위치에서 갑옷 거치대 M을 향하는 시선의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-025` | `qa8pose 25` | 통과 | 브릿지 DONE. A 위치에서 좌표 B를 향하는 시선의 화면이 같은 시작점에서 게임 기본 명령으로 설정한 화면과 일치했다. |
| `QA-08-032` | `qa8pose 32` | 조건부 통과 | 브릿지 DONE과 기본값으로 향하는 카메라 이동을 확인했다. 녹화에서 전환 종료점이 기본 명령과 같은지는 확정하지 못했다. |
| `QA-08-033` | `qa8pose 33` | 통과 | 브릿지 DONE. 녹화에서 A 위치로 화면이 점진적으로 이동했고 종료 화면이 즉시 위치 시험과 일치했다. |
| `QA-08-034` | `qa8pose 34` | 통과 | 브릿지 DONE. 녹화에서 고정 위치의 방향이 점진적으로 바뀌었고 피치 0°·요 90°의 화면과 일치했다. |
| `QA-08-035` | `qa8pose 35` | 조건부 통과 | 브릿지 DONE과 개체 M 방향으로 변하는 장면은 확인했다. 전환이 완전히 끝난 시선이 기본 명령과 일치하는지는 확정하지 못했다. |
| `QA-08-036` | `qa8pose 36` | 통과 | 브릿지 DONE. 녹화에서 B가 점진적으로 화면 중심으로 이동했고 즉시 전환과 같은 방향으로 끝났다. |
| `QA-08-037` | `qa8pose 37` | 조건부 통과 | 요청을 게임에 입력했고 같은 위치·회전 조합은 즉시 전환에서 통과했다. 점진 전환의 완료 화면은 확보하지 못했다. |
| `QA-08-038` | `qa8pose 38` | 조건부 통과 | 요청을 게임에 입력했고 같은 위치·개체 조합은 즉시 전환에서 통과했다. 점진 전환의 완료 화면은 확보하지 못했다. |
| `QA-08-039` | `qa8pose 39` | 통과 | 브릿지 DONE. 녹화에서 위치와 방향이 점진적으로 바뀌었고 A에서 B를 향하는 화면이 즉시 전환과 일치했다. |

- 시험 영상과 화면 증거는 각각 `/private/tmp/cbx-qa0805/`와 `/private/tmp/cbx-qa6026-030/stage8e-*`에 있다. 영상은 프레임 사이의 장면 전환을 확인하는 데 사용했다. 밝기 변화와 비는 위치 및 방향 판정에서 제외했다.
- 일반 플레이어 시점으로 복귀했다. 시험용 갑옷 거치대 두 개와 임시 야간 투시 효과를 제거했고 두 시험 태그의 엔티티가 남아 있지 않음을 확인했다.

### 8단계 5번 묶음 재시험 · 2026-12-16

기존 `CBX QA`와 `UsedThis`를 사용했다. 각 케이스를 같은 시작 카메라에서 게임 기본 명령과 MakeCode로 실행했다. MakeCode 응답이 늦어지는 경우까지 담도록 케이스별로 11초간 녹화했다. 네 건 모두 브릿지 `P402H DONE`과 점진 전환의 중간·종료 화면을 확인했다.

| 케이스 | 최종 판정 | 확인 결과 |
| --- | --- | --- |
| `QA-08-032` | 통과 | 프리셋 기본 위치·방향으로 점진 전환했고 종료 화면이 같은 기본 명령과 일치했다. |
| `QA-08-035` | 통과 | 갑옷 거치대 M 쪽으로 시선이 점진적으로 회전했으며 최종 구도가 기본 명령과 일치했다. |
| `QA-08-037` | 통과 | A로 이동하면서 피치 0°·요 90° 방향으로 회전했고 종료 화면이 기본 명령과 일치했다. |
| `QA-08-038` | 통과 | 응답을 기다린 뒤 A로 이동하면서 M을 향하는 중간 프레임을 확보했다. 종료 화면이 기본 명령과 일치했다. |

- 앞선 12건과 합쳐 5번 묶음 16건이 모두 통과했다. 플레이어 시점으로 복귀했고 재시험용 갑옷 거치대가 제거된 것을 조회했다.
- 비교 프레임, 완료 응답 및 원복 화면은 작업공간의 `ProjectSrc/QA_Evidence/2026-12-16-stage08-camera/`에 보관했다. `strip-32.jpg`의 맨 오른쪽 열이 기본 명령이고, `strip-38.jpg`에는 늦게 시작된 038의 중간 프레임이 담겨 있다.

### 8단계 6번 묶음 실게임 결과 · 2026-12-16

`CBX QA`와 이미 실행 중이던 `UsedThis`에서 12건을 실행했다. 첫 시도에서 프리셋 재적용 뒤에도 이전 오프셋이 일부 남아, 본 검증에서는 매번 게임 기본 명령 `/camera @s set minecraft:follow_orbit rot 20 35 view_offset 0 0 entity_offset 0 0 0`으로 시작 화면을 고정했다. 같은 기준 화면에서 게임 기본 명령과 MakeCode를 별도로 실행했다.

| 케이스 | MakeCode 입력 | 판정 | 실제 화면 |
| --- | --- | --- | --- |
| `QA-08-026` | `qa8offset 26` | 통과 | 브릿지 DONE. 화면 중심이 가로로 이동했고 게임 기본 명령의 종료점과 일치했다. |
| `QA-08-027` | `qa8offset 27` | 통과 | 브릿지 DONE. 플레이어 기준점이 세로로 이동했고 게임 기본 명령의 종료점과 일치했다. |
| `QA-08-028` | `qa8offset 28` | 통과 | 브릿지 DONE. 가로와 세로 오프셋이 함께 적용됐고 게임 기본 명령의 종료점과 일치했다. |
| `QA-08-029` | `qa8offset 29` | 통과 | 브릿지 DONE. 피치 0°·요 90°와 가로 오프셋의 최종 화면이 게임 기본 명령과 일치했다. |
| `QA-08-030` | `qa8offset 30` | 통과 | 브릿지 DONE. 피치 0°·요 90°와 플레이어 기준점 오프셋의 최종 화면이 게임 기본 명령과 일치했다. |
| `QA-08-031` | `qa8offset 31` | 통과 | 브릿지 DONE. 회전과 두 오프셋이 함께 적용됐고 게임 기본 명령의 최종 화면과 일치했다. |
| `QA-08-040` | `qa8offset 40` | 통과 | 브릿지 DONE. 가로 위치가 약 2초 동안 점진적으로 이동했고 기본 명령의 종료점과 일치했다. |
| `QA-08-041` | `qa8offset 41` | 통과 | 브릿지 DONE. 세로 위치가 약 2초 동안 점진적으로 이동했고 기본 명령의 종료점과 일치했다. |
| `QA-08-042` | `qa8offset 42` | 통과 | 브릿지 DONE. 가로·세로 위치가 함께 점진적으로 이동했고 기본 명령의 종료점과 일치했다. |
| `QA-08-043` | `qa8offset 43` | 통과 | 첫 응답은 늦었고 17초 재녹화에서 브릿지 DONE과 회전·가로 오프셋의 중간 프레임을 확보했다. 기본 명령의 최종 화면과 일치했다. |
| `QA-08-044` | `qa8offset 44` | 통과 | 브릿지 DONE. 회전과 기준점 오프셋이 점진적으로 바뀌었고 기본 명령의 최종 화면과 일치했다. |
| `QA-08-045` | `qa8offset 45` | 통과 | 브릿지 DONE. 회전과 두 오프셋이 점진적으로 적용됐고 기본 명령의 최종 화면과 일치했다. |

- 즉시 전환은 시작·기본 명령·MakeCode 순서의 비교 화면으로 확인했다. 점진 전환은 11초 녹화에서 시작, 중간, 종료 화면을 확인했다. 비교 화면의 맨 오른쪽은 기본 명령의 종료점이다. 증거는 작업공간의 `ProjectSrc/QA_Evidence/2026-12-16-stage08-offsets/`에 보관했다.
- 마지막에 오프셋을 0으로 돌린 뒤 일반 플레이어 시점과 시작 위치를 확인했다.

### 8단계 7번 묶음 실게임 결과 · 2026-12-16

`CBX QA`와 기존 `UsedThis`에서 9건을 실행했다. 색상 QA 리소스 팩을 대상 월드에 활성화했다. 접속자는 한 명이었다. 흔들림은 녹화 화면의 발판 격자 움직임으로 확인했고, 안개는 야간 투시를 잠시 적용해 다시 대조했다.

| 케이스 | MakeCode 입력 | 판정 | 실제 화면 |
| --- | --- | --- | --- |
| `QA-08-046` | `qa8effects 46` | 조건부 통과 | 위치 흔들림이 약 3초간 관측됐고 브릿지 DONE을 받았다. 접속자가 한 명이어서 두 번째 플레이어의 화면은 확인하지 못했다. |
| `QA-08-047` | `qa8effects 47` | 통과 | 회전 흔들림이 약 3초간 관측됐고 브릿지 DONE 뒤 기준 화면을 회복했다. |
| `QA-08-048` | `qa8effects 48` | 통과 | 기본 명령으로 10초 흔들림을 시작하고 브릿지 중지 DONE을 받았다. 녹화의 6초 지점에 이미 바닥 격자의 움직임이 멈춰 예정 시간보다 일찍 종료됐다. |
| `QA-08-049` | `qa8effects 49` | 통과 | 브릿지 DONE 뒤 핫바가 사라졌고 조준점은 유지됐다. 기본 명령으로 핫바를 복원했다. |
| `QA-08-050` | `qa8effects 50` | 조건부 통과 | 브릿지 DONE 뒤 핫바와 조준점이 모두 사라졌다. 접속자가 한 명이어서 두 번째 플레이어의 HUD는 확인하지 못했다. |
| `QA-08-051` | `qa8effects 51` | 통과 | 숨겼던 핫바와 조준점이 브릿지 DONE 뒤 시작 화면처럼 복귀했다. |
| `QA-08-052` | `qa8effects 52` | 조건부 통과 | 빨간 안개가 나타났고 브릿지 DONE을 받았다. 접속자가 한 명이어서 두 번째 플레이어의 화면은 확인하지 못했다. |
| `QA-08-053` | `qa8effects 53` | 통과 | 브릿지 pop DONE 후 초록 qa8_b 층이 유지됐다. qa8_b를 제거하자 빨간 qa8_a 층이 다시 보였고 기본 명령으로 남은 qa8_a를 제거했다. |
| `QA-08-054` | `qa8effects 54` | 통과 | 브릿지 remove DONE 뒤 초록 qa8_b 층이 유지됐고 추가 qa8_a pop은 일치하는 안개를 찾지 못했다. qa8_b 제거 후 기본 화면으로 복귀했다. |

- 흔들림을 멈추고 HUD와 시험 안개를 복원했다. 야간 투시 효과를 제거했다. 재현용 리소스 팩은 `CBX QA`에 활성화된 상태다.
- 실행 응답, 흔들림 영상의 0.1초 간격 움직임 측정치, HUD·안개 화면은 작업공간의 `ProjectSrc/QA_Evidence/2026-12-16-stage08-effects/`에 있다.

### 8단계 두 플레이어 재시험 · 2026-12-16

`CBX QA`에 `nl1`과 `nl15`가 재시험 전후 모두 접속해 있었다. 모든 효과는 `nl1`을 대상으로 실행했다. 실행자 화면과 브릿지 완료 응답을 캡처했고, 두 번째 플레이어의 화면은 사용자가 관찰해 변화가 없었다고 보고했다.

| 케이스 | 최종 판정 | 확인 결과 |
| --- | --- | --- |
| `QA-08-001` | 통과 | nl1의 카메라가 자유 시점으로 바뀌었다. nl15는 기존 시점이 유지됐다고 보고했다. nl1 일반 시점 복귀를 확인했다. |
| `QA-08-046` | 통과 | nl1 화면에서 약 3초의 위치 흔들림을 확인했다. nl15는 화면에 흔들림이 없었다고 보고했다. |
| `QA-08-050` | 통과 | nl1의 핫바와 조준점이 숨겨졌고, nl15는 HUD가 유지됐다고 보고했다. nl1의 HUD 복귀를 확인했다. |
| `QA-08-052` | 통과 | nl1 화면에서 빨간 안개를 확인했다. nl15는 안개 변화가 없었다고 보고했다. 시험 안개를 제거했다. |

- 1번 묶음은 5건, 7번 묶음은 9건 모두 통과했다. `nl1`의 안개·HUD·카메라를 복원했다. 화면과 응답은 작업공간의 `ProjectSrc/QA_Evidence/2026-12-16-stage08-two-players/`에 보관했다.

### 8단계 8번 묶음 · QA-08-055 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`에서 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_08_MAIN.ts)의 `qa8visual 55`만 실행했다. 첫 영상에서는 아바타가 발밑을 가렸다. 재시험에서 `nl1`의 발밑 `(16.5, 220, 53.5)`을 가까이 보고 잠시 투명 효과를 적용했다.

기본 명령 `/particle minecraft:basic_flame_particle`과 MakeCode의 좌표 생략 입력 모두 실행자 발밑에서 불꽃이 나타나 사라졌다. 재시험 영상의 기본 명령 약 2.6초, MakeCode 약 8.1초 프레임에서 확인했다. MakeCode는 `P402H DONE`과 `native_command` 완료를 반환했다. **통과**로 판정하고 일반 시점 복귀와 투명 효과 제거를 확인했다. `056~058`은 이후에 검증한다.

영상과 확대 프레임, 로그는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-particle-055/`에 보관했다.

### 8단계 8번 묶음 · QA-08-056 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`에서 `qa8visual 56`을 실행했다. 호스트 위치 A는 `(16.5, 220, 53.5)`, 입자 위치 B는 `(21.5, 221, 52.5)`였다. 두 지점이 보이도록 자유 시점을 고정하고 같은 장면에서 기본 `/particle minecraft:basic_flame_particle 21.5 221 52.5`와 MakeCode를 녹화했다.

두 방식 모두 B에서만 불꽃이 나타났다가 사라졌고 A에는 불꽃이 보이지 않았다. 영상에서 기본 명령 약 3.3초, MakeCode 약 14초 프레임에 불꽃이 보인다. MakeCode의 `P402H DONE`과 `native_command` 완료를 확인해 **통과**로 판정했다. 호스트 위치를 유지했고 `/camera @s clear`로 일반 시점에 복귀했다. `057~058`은 실행하지 않았다.

영상·비교 프레임·로그는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-particle-056/`에 보관했다.

### 8단계 8번 묶음 · QA-08-057·058 실게임 결과 · 2026-12-16

기존 `CBX QA`, `UsedThis`, Minecraft Education macOS 1.26.32, 확장 v0.0.30과 안정 브릿지 v0.0.11에서 검증했다. 내장 알레이 춤 리소스를 사용했다. 발판 위 공기 45칸을 확인한 뒤 임시 유리 칸막이 안에 대상 알레이 `QA8_ANIM_M`과 대조 알레이 `QA8_ANIM_Q`를 같은 화면에 뒀다. 대상만 `cbx_qa8_anim_m` 태그로 지정하고 각 회차마다 새 대상으로 교체했다.

| 케이스 | 입력 | 관찰 | 판정 |
| --- | --- | --- | --- |
| `QA-08-057` | `qa8visual 57` · `animation.allay.dance` | 기본 명령과 MakeCode에서 대상 알레이의 기울고 도는 춤 자세를 확인했다. 대조 알레이는 평소 날갯짓을 유지했다. | 통과 |
| `QA-08-058` | `qa8visual 58` · 상태 `default`, 전환 `0.5`초, 종료 조건 `query.anim_time > 3.0`, 컨트롤러 `controller.animation.allay.dancing` | 같은 옵션을 넣은 기본 명령과 MakeCode에서 대상의 동작을 확인했다. 종료 조건을 `0.0`으로 바꾼 추가 기본 명령 대조까지 녹화했다. 녹화에서 상태 전환과 0.5초 블렌드, 3초 조건에 따른 정확한 종료 시점을 각각 판정하기 어려웠다. | 조건부 통과 |

기본 명령은 클라이언트에 애니메이션 요청을 전송했다고 표시했다. MakeCode 두 입력 모두 브릿지 `P402H DONE`과 `native_command` 완료를 받았다. 두 알레이와 유리 43개를 제거했다. 처음과 같은 공기 45칸을 대조하고 대상과 대조 알레이가 검색되지 않는 것을 확인한 뒤 일반 시점으로 돌아왔다.

녹화 3개와 비교 프레임·로그는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-allay-animation/`에 보관했다.

### 8단계 9번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`, Minecraft Education macOS 1.26.32, 확장 v0.0.30과 안정 브릿지 v0.0.11에서 실행했다. 음량 설정은 시험 중 그대로 뒀고 `nl1`의 게임 오디오를 녹음했다. `nl15`는 대상 지정 대조에 접속했다. [QA JavaScript](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_08_BATCH_09_MAIN.ts)의 채팅 이벤트는 두 숫자 인수를 받는다. 한 인수로 입력한 초기 실행은 MakeCode가 인수 개수 경고를 표시했고 브릿지 요청은 완료했다. 다음 시험에서는 변형 번호가 없는 경우에도 `0`을 붙인다.

| 케이스 | 입력 | 실행 및 관찰 | 판정 |
| --- | --- | --- | --- |
| `QA-08-059` | `qa8audio 59 · playsound note.pling @s` | 브릿지 완료. 호스트 녹음에서 본시험의 음을 확인했고 nl15만 대상으로 보낸 대조음은 호스트 녹음에 없었다. 사용자는 본시험에서 nl1이 효과음을 들었고 이어서 nl15가 대조음을 들었다고 확인했다. | 통과 |
| `QA-08-060` | `qa8audio 60 0 · 17.5 220 52.5 · 볼륨 0.8 · 피치 1.5 · 최소 볼륨 0.2` | 브릿지 완료. 기본 피치 약 370Hz, 옵션 입력 약 555Hz로 기본 명령과 일치했다. 1칸과 21칸에서 모두 들렸고 원거리 음이 더 작았다. 원거리 기본 명령에서 최소 볼륨 0은 전달 실패, 0.2는 재생됐다. 호스트를 시작 블록 중앙으로 되돌렸고 시험용 거치대가 남지 않은 것을 확인했다. | 통과 |
| `QA-08-061` | `qa8audio 90 1·90 2 뒤 qa8audio 61 · stopsound @s record.cat` | 브릿지 완료. 두 효과음을 먼저 재생하고 Cat을 정지했다. 남아 있던 Blocks 효과음은 91로 정지한 뒤 배경 수준으로 돌아왔다. | 통과 |
| `QA-08-062` | `qa8audio 90 1·90 2 뒤 qa8audio 62 · stopsound @s` | 브릿지 완료. 다시 겹쳐 재생한 두 효과음이 동시에 멈췄다. 전후 녹음의 16비트 진폭 평균 제곱근(RMS)은 약 806에서 0으로 내려갔다. | 통과 |
| `QA-08-063` | `qa8audio 63 0 · music play record.11 1 0 play_once` | 브릿지 완료. 기본 명령 대조와 같은 Record 11의 시작음을 호스트 녹음에서 확인했다. | 통과 |
| `QA-08-064` | `qa8audio 63 0 재생 중 qa8audio 64 0 · music queue record.cat 1 0 play_once` | 브릿지 완료. Record 11이 끝난 뒤 Cat이 시작됐다. 후기 녹음의 13.1초 지점에서 별도로 녹음한 Cat 첫 구간과 파형이 일치했으며 파형 상관계수는 0.88이었다. 마지막에 음악을 정지했다. | 통과 |
| `QA-08-065` | `qa8audio 63 0·90 2 뒤 qa8audio 65 0 · music stop 0` | 브릿지 완료. 기본 명령과 MakeCode 모두 음악 정지 뒤 Blocks 효과음이 계속 들렸고, 같은 소리 ID를 지정해 정지하자 배경 수준으로 돌아왔다. | 통과 |
| `QA-08-066` | `qa8audio 63 0 뒤 qa8audio 66 0·66 1 · music volume 0.2·1` | 브릿지 완료. 같은 음악을 재생 중 볼륨을 낮추자 녹음의 RMS가 약 325에서 77로 감소했고 1에서 약 326으로 회복했다. 음악을 정지했다. | 통과 |

- 게임 기본 명령은 059의 두 번째 플레이어 직접 재생, 060의 같은 옵션과 원거리 최소 볼륨 0, 065의 음악·효과음 분리 대조에 사용했다. 블록 결과에는 브릿지의 `P402H DONE`과 실제 녹음을 대조했다.
- 060의 복귀 표식은 선택자에 잡히지 않았다. 호스트를 시작 블록 중앙 (16.5, 220, 53.5)으로 직접 되돌렸고 해당 이름의 거치대가 검색되지 않는 것을 확인했다. 음악 볼륨은 1로 복원했고 음악과 시험 효과음은 정지했다.
- 증거는 `ProjectSrc/QA_Evidence/2026-12-16-stage08-audio/`에 있다. 녹음에서 오디오만 WAV로 추출해 보관했다. 최초 시험은 17:57에 시작했고 창 전환으로 녹화가 누락된 음악 구간은 따로 재시험했다. 사용량 수치와 전체 화면 조작 횟수는 확인 불가다.

### 8단계 10·11번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`, Minecraft Education macOS 1.26.32, 확장 v0.0.30, 안정 브릿지 v0.0.11에서 시험했다. `nl1`이 실행하고 `nl15`가 이동 권한 대조에 참여했다. `(19.5, 220, 44.5)`를 이동 시험의 시작 좌표로 사용했다. 두 플레이어만 임시 태그로 지정해 조회했고 시작 시 두 사람 모두 이동이 허용된 것을 확인했다.

| 케이스 | 시험 입력 | 확인 결과 |
| --- | --- | --- |
| `QA-08-067` | `qa8input 67 0 · movement disabled` | 브릿지 완료. 같은 W 입력에 nl1은 기준 좌표를 벗어나지 않았다. 기본 조회에서 nl15는 이동 허용 상태였고, 사용자가 nl15에서 계속 걸을 수 있었다고 확인했다. |
| `QA-08-068` | `qa8input 68 0 · movement enabled` | 브릿지 완료. 같은 W 입력으로 nl1이 기준 좌표를 벗어났고 기본 조회에서도 이동 허용을 확인했다. |
| `QA-08-069` | `qa8input 69 0 · 두 대상 · 상태 인수 생략` | 브릿지 조회에서 nl1 disabled, nl15 enabled를 반환했다. 기본 조회의 허용 1명·차단 1명과 일치했다. |
| `QA-08-070` | `qa8input 70 0 · 70 1 · enabled 및 disabled` | 브릿지 조회에서 enabled는 nl15만, disabled는 nl1만 일치했다. 기본 명령에서도 각 필터의 일치가 1명이었다. |
| `QA-08-071` | `qa8controls 71 · camera_relative` | 브릿지 완료. follow_orbit에서 같은 A 입력에 기본 상태에서는 서쪽으로 돌지 않았고, 기본 명령과 MakeCode 적용 뒤 모두 서쪽 방향 범위에 들어갔다. |
| `QA-08-072` | `qa8controls 72 · controlscheme clear` | 브릿지 완료. 해제 후 같은 A 입력에서 캐릭터가 서쪽으로 돌지 않는 기본 동작으로 돌아왔다. |
| `QA-08-073` | `qa8controls 73 · aimassist set · 옵션 생략` | 브릿지 완료. 근접 자유 시점에서 기본 명령과 MakeCode 모두 같은 참나무 원목에 조준 표시를 띄웠다. |
| `QA-08-074` | `qa8controls 74 · 30 20 10 angle minecraft:aim_assist_default` | 브릿지 완료. 기본 명령과 MakeCode 모두 가까운 거치대를 표시했다. 11칸 및 조준 방향 밖의 거치대에는 표시가 없었다. 먼 거치대를 8칸으로 옮기거나 옆 거치대 방향으로 돌면 표시가 나타났다. |
| `QA-08-075` | `qa8controls 75 · aimassist clear` | 브릿지 완료. 같은 위치와 방향에서 거치대의 조준 표시가 사라졌다. |

- 071·072는 `minecraft:follow_orbit`에서 같은 0.48초 A 입력을 사용했다. 서쪽 회전 여부는 기본 명령의 회전 범위 선택자로 확인했다.
- 조준 보조는 첫 시도에서 플레이어와 대상이 화면에서 겹쳤다. 가까운 자유 시점으로 바꾼 뒤 같은 키보드·마우스 환경에서 원목의 조준 표시와 거치대의 대상 표시를 확인했다. 074에서 거리와 수평 각도에 따른 대상 전환을 대조했다.
- 9건 모두 `P402H DONE`을 받았다. 069·070은 `query` 응답으로 이름과 상태를 확인했고 그 외는 `native_command` 응답과 실제 움직임 또는 화면 표시를 대조했다.
- 두 플레이어의 이동 허용을 다시 확인하고 임시 태그 2개, 거치대 3개, 원목 1개를 제거했다. 조작 방식·조준 보조·카메라를 해제하고 호스트를 시작 지점 `(16.5, 220, 53.5)`으로 되돌렸다.
- 준비 화면과 게임 실행을 포함해 약 21:27~21:34에 진행했다. 조준 보조는 같은 카메라에서 대상이 가려져 자유 시점에서 073~075를 다시 실행했고, 074·075의 경계 확인을 추가했다. 화면 조작·사용량의 전체 수치는 확인 불가다. 선택한 화면 증거 20장은 `ProjectSrc/QA_Evidence/2026-12-16-stage08-input-controls/`에 보관했다.

### 8단계 종료와 후속 재검증

75건을 판정했다. 통과 74건, 조건부 통과 1건이다. 남은 조건부 항목은 `QA-08-058`이다. 알레이 춤 옵션의 실행과 대상 동작은 확인했고 상태 전환, 0.5초 블렌드, 3초 종료 조건의 효과는 개별 확인이 필요하다. 12단계에서 짧은 비반복 동작과 명확하게 전환이 보이는 컨트롤러로 각 옵션을 하나씩 대조한다. [057·058 결과](#8단계-8번-묶음--qa-08-057058-실게임-결과--2026-12-16)

## 9단계. Education 명령·Agent·NPC 대화 · 46개

Agent 시험은 A에서 일정한 방향으로 시작하고 블록·레버·아이템은 지정한 정면 칸과 슬롯 1·2만 사용한다. NPC 버튼과 MakeCode의 직접 `agent` 실행을 비교한다. 가능한 경로에서 `@v`·`@c`가 각각 가리킨 개체도 기록한다. 표의 Agent 명령은 기존 블록과 같이 선택자를 직접 붙이지 않는다. 커맨드 블록과 사전 작성한 QA 함수는 지원 범위 확인용으로 따로 시도하고, 권한 오류는 실제 동작 실패와 구분한다. Code Builder는 알려진 QA 튜토리얼 링크 하나를 사용하고 자동 열기·잠금·시작 편집기·언어는 하나씩 바꾼다. 원래 UsedThis는 유지한다. NPC 시험은 기본 다이얼로그 경로와 런타임 미리보기의 결과를 따로 기록한다.

### 9단계 실행 묶음

| 순서 | 묶음 | QA-09 번호 | 건수 |
| --- | --- | --- | --- |
| 1 | Agent 생성·순간이동·이동·회전·레버 | `001~005` | 5 |
| 2 | Agent 공격·파괴·설치·경작 | `006~009` | 4 |
| 3 | Agent 수집·인벤토리 변경 | `010~014` | 5 |
| 4 | Agent 좌표·감지·인벤토리 조회 | `015~022` | 8 |
| 5 | Code Builder 이동·편집기 옵션·초기화 | `023~027` | 5 |
| 6 | 사진 촬영 | `028~030` | 3 |
| 7 | 능력·월드 편집 권한 | `031~038` | 8 |
| 8 | 기본 NPC 대화 | `039~042` | 4 |
| 9 | NPC 대화 미리보기 | `043·044·046` | 3 |

[1번 묶음 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_01_MAIN.ts)는 `qa9agent <번호> <변형>`으로 실행한다. 좌회전은 `4 0`, 우회전은 `4 1`, 그 외에는 변형 `0`을 사용한다. 기존 `CBX QA`와 `UsedThis`를 사용한다. `001`은 Agent가 없는 참여 계정이 있을 때 실행한다. 해당 계정이 없으면 `002~005`부터 진행한다. `002~005`의 시작 지점은 `A=(19, 220, 44)`로 정했고 실제 시험 전 바닥과 앞칸을 다시 확인한다. Agent의 기존 위치와 방향을 기록하고 같은 시작 상태에서 회전·이동을 비교한다.

`005`는 NPC 버튼과 MakeCode에서 같은 레버를 따로 실행한다. 실행 전후 레버·램프 상태와 작동한 경로를 남기고 레버를 초기 상태로 돌린다. `@v`·`@c` 확인은 지원되는 경로에서 소유 관계를 조회한다. 각 시험 뒤 Agent의 위치와 방향을 복원한다. Code Builder 초기화 시험에는 현재 프로젝트의 복원 수단 및 초기화 권한을 확인할 때까지 실행을 보류한다.

`qa9agent` 코드를 기존 `UsedThis`에 추가했다. 생성·순간이동·이동·좌우 회전·상호작용의 명령 문자열 6개를 직접 비교했다. 기존 Agent 회귀 스크립트는 시험용 환경에 `loops.runInBackground` 구현이 없어 브릿지 예약 검사에서 중단됐다. 실게임 결과는 아래에 기록했다.

### Agent 이동·행동

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-09-001` | `agent` create | Agent가 없는 참여 계정 P, Q의 소유 상태 기록 | AGENT create | P 소유 에이전트가 한 개 생성. 대조 Q에 변화 없음 | 새로 만든 시험 Agent만 확인 후 정리 |
| `QA-09-002` | `agent` tp | P의 에이전트 초기 위치 기록, A 비워 둠 | AGENT tp A | 에이전트가 A에 도착하며 P는 이동하지 않음 | 에이전트 시작 위치 복원 |
| `QA-09-003` | `agent` move | A에서 정면과 오른쪽에 거리 표식 배치 | AGENT move forward | 빈 앞칸으로 한 칸 이동 | A로 복귀 |
| `QA-09-004` | `agent` turn | A에 같은 방향으로 세움 | AGENT turn left 후 별도 시작 상태에서 right | 제자리에서 각각 좌·우로 회전 | 시작 방향 복원 |
| `QA-09-005` | `agent` interact | 앞칸 레버 끔, 램프로 연결 | AGENT interact forward, NPC 버튼과 MakeCode 각각 | 레버·램프가 바뀜. 경로별 실제 상태 비교 | 레버 다시 끔 |
| `QA-09-006` | `agent` attack | 앞칸에 시험 개체 한 마리와 빈 대조칸 | AGENT attack forward | 시험 개체에 피격 반응. 대조칸 변화 없음 | 시험 개체 제거 또는 초기 상태 복구 |
| `QA-09-007` | `agent` destroy | 앞칸에 시험용 돌 배치 | AGENT destroy forward | 지정 칸이 비고 주변 표식은 유지 | 돌 복원, 드롭 정리 |
| `QA-09-008` | `agent` place | 슬롯 1에 돌 5개, 앞칸 공기 | AGENT place 슬롯 1 forward | 앞칸에 돌 생기고 슬롯 1이 4개 | 블록 제거, 슬롯 복구 |
| `QA-09-009` | `agent` till | 앞칸 아래에 흙 배치, 아래 공간 고정 | AGENT till forward 또는 먼저 기본 입력으로 확인한 흙 방향 | 해당 흙이 경작지로 바뀜 | 흙 복원 |

### Agent 인벤토리·감지·조회

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-09-010` | `agent` collect | 근처에 돌 1개와 다른 아이템 1개 드롭, 슬롯 공간 확보 | AGENT collect minecraft:stone | 돌만 수집되고 대조 아이템은 남음 | 드롭 제거, 슬롯 복원 |
| `QA-09-011` | `agent` transfer | 슬롯 1 돌 5개, 슬롯 2 비어 있음 | AGENT transfer 1 2 2 | 슬롯 1이 3개, 슬롯 2가 2개 | 두 슬롯 복원 |
| `QA-09-012` | `agent` setitem | 슬롯 1이 비어 있음 | AGENT setitem 슬롯 1 minecraft:stone 수량 5 데이터 0 | 슬롯 1에 돌 5개 | 슬롯 1 비움 |
| `QA-09-013` | `agent` drop | 슬롯 1에 돌 5개, 앞칸 비움 | AGENT drop 슬롯 1 수량 2 forward | 앞쪽에 돌 2개가 드롭되고 슬롯에 3개가 남음 | 드롭 제거, 슬롯 복원 |
| `QA-09-014` | `agent` dropall | 슬롯 1·2에 서로 다른 아이템이 있음 | AGENT dropall forward | 두 종류 모두 드롭되고 시험 슬롯이 비어 있음 | 드롭 제거, 슬롯 복원 |
| `QA-09-015` | `agent` getposition | 에이전트를 좌표 A에 둠 | AGENT getposition | 노출된 좌표를 월드의 A와 대조하고 경로별 결과 전달 여부 기록 | 없음 |
| `QA-09-016` | `agent` detect | 앞칸 돌과 공기를 번갈아 준비 | AGENT detect forward | 두 상태의 결과가 구분됨 | 공기로 복원 |
| `QA-09-017` | `agent` detectredstone | 앞칸 시험 회로를 켬·끔으로 번갈아 준비 | AGENT detectredstone forward | 레드스톤 상태에 따라 결과가 구분됨 | 회로 끔 |
| `QA-09-018` | `agent` inspect | 앞칸 돌과 흙을 번갈아 배치 | AGENT inspect forward | 두 블록 종류가 구분되거나 기본과 같은 식별 값이 나옴 | 시험 블록 제거 |
| `QA-09-019` | `agent` inspectdata | 앞칸에 같은 블록의 데이터가 다른 두 대조 상태 준비 | AGENT inspectdata forward | 수신 값 또는 출력 제한을 기본 경로와 대조 | 시험 블록 제거 |
| `QA-09-020` | `agent` getitemcount | 슬롯 1에 돌 5개, 슬롯 2 비움 | AGENT getitemcount 1과 2 | 5와 0이 구분됨 | 슬롯 복원 |
| `QA-09-021` | `agent` getitemspace | 같은 돌을 5개 넣기 전후 | AGENT getitemspace 1 | 빈 슬롯 대비 남은 공간이 5만큼 감소하는지 기본과 대조 | 슬롯 복원 |
| `QA-09-022` | `agent` getitemdetail | 슬롯 1 돌 5개, 슬롯 2 비움 | AGENT getitemdetail 1과 2 | 있는 슬롯의 아이템 식별 및 제공 정보, 빈 슬롯 처리 기록 | 슬롯 복원 |

### Code Builder

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-09-023` | `codebuilder` navigate | QA 교육용 MakeCode 주소와 단일 대상 P 준비 | CODEBUILDER navigate P, QA 주소 | 허용 경로에서 지정 페이지로 이동하고 Q는 그대로 | QA용 시작 주소로 복귀 |
| `QA-09-024` | `codebuilder` autoOpen 분기 | 각 시도 전 QA 세션 reset, 편집기 닫음 | 같은 주소로 CODEBUILDER navigate autoOpen true와 false | true의 자동 열기와 false의 열기 전 상태를 구분해 기록 | QA 세션 초기화 |
| `QA-09-025` | `codebuilder` URL 튜토리얼 잠금 | 검증한 QA 튜토리얼 주소와 시작 화면 기록 | CODEBUILDER navigate에서 편집기 잠금 켬·끔 | lockedEditor 옵션별 MakeCode 홈 이동 가능 여부 대조 | QA 세션 초기화 |
| `QA-09-026` | `codebuilder` URL 시작 편집기 또는 언어 | 설정 없는 QA 세션, 같은 튜토리얼 분기 | CODEBUILDER navigate에서 시작 Blocks/JavaScript와 언어 한국어/영어를 한 항목씩 변경 | 시작 편집기와 실제 UI 언어를 각각 확인. URL 표시값도 보관 | QA 세션 초기화, 원래 언어 복원 |
| `QA-09-027` | `codebuilder` reset | QA 세션을 비기본 화면과 설정으로 진입 | CODEBUILDER reset P, 동일 주소에 옵션 없이 재진입 | QA 세션의 초기 화면과 설정으로 돌아가는지 비교 | 백업에서 QA 세션 복원 |

### 사진과 Education 설정

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-09-028` | `takepicture` 플레이어만 | P 사진 목록 수 기록, 고유한 표지판 앞에 배치 | TAKEPICTURE 대상 P, 카메라 관련 입력 생략 | P에 새 사진이 있고 표지판 구도로 확인 가능 | 시험 사진만 정리 |
| `QA-09-029` | `takepicture` 카메라 좌표 | P 위치 A, 고유 표식이 보이는 카메라 좌표 B | TAKEPICTURE P, 카메라 위치 B | 새 사진의 구도가 P 위치와 구분되는 B의 구도 | 시험 사진만 정리 |
| `QA-09-030` | `takepicture` 기존 카메라 대상 | 기존 시험 카메라 한 개, 별도 구도 표시 | TAKEPICTURE P, 기존 카메라 선택 | 캡처가 지정 카메라 구도와 일치 | 시험 사진·카메라 정리 |
| `QA-09-031` | `ability` 능력 지정 조회 | P의 mayfly 초기값을 기본 명령으로 기록 | ABILITY P mayfly, 값 생략 | 해당 능력 값만 기본과 일치 | 없음 |
| `QA-09-032` | `ability` 전체 조회 | P의 능력 목록 기준 캡처 | ABILITY P, 능력 생략 | 기본 조회에서 제공하는 능력 목록·값과 일치 | 없음 |
| `QA-09-033` | `ability` 능력 true 설정 | P 생존 모드, mayfly false, 바닥 가까이 | ABILITY P mayfly true | 조회값이 true로 바뀌고 시험 조작으로 비행 진입 | 안전하게 착지 후 원래 능력 복원 |
| `QA-09-034` | `ability` 능력 false 설정 | P 안전한 바닥에서 mayfly true | ABILITY P mayfly false | 조회값 false와 비행 진입 제한 확인 | 원래 능력 복원 |
| `QA-09-035` | `worldbuilder` 전환 및 원복 | 시작 World Builder 상태 기록, 제한 구역 준비 | WORLDBUILDER 한 번씩 두 번 | 토글 후 제한 구역 편집 가능 여부가 달라지고 두 번째에 원상태 | 시험 블록 제거 |
| `QA-09-036` | `immutableworld` 생략 | immutableworld 현재값과 Q의 일반 상태 기록 | IMMUTABLEWORLD 값 생략 | 생략 입력의 실제 상태 변화 또는 오류가 기본 명령과 같음 | 시작 플래그 복원 |
| `QA-09-037` | `immutableworld` true | Q는 World Builder 꺼짐, 제한 없는 QA 칸 준비 | IMMUTABLEWORLD true 후 Q가 배치와 파괴 시도 | Q가 시험 칸을 편집할 수 없음 | 시작 플래그와 시험 칸 복원 |
| `QA-09-038` | `immutableworld` false | immutableworld true, 같은 Q·시험 칸 | IMMUTABLEWORLD false 후 같은 조작 | Q가 시험 칸을 편집할 수 있음 | 시작 플래그와 시험 칸 복원 |

### NPC 대화와 미리보기

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-09-039` | `dialogue` open 기본 | NPC N의 기본 씬 제목 QA-A, P·Q 접속 | DIALOGUE open N P, 씬 생략 | P만 기본 QA-A 대화가 열림 | 대화 닫기 |
| `QA-09-040` | `dialogue` open 씬 지정 | QA-A와 QA-B 등록 | DIALOGUE open N P qa9_b | P에 QA-B 제목·대사 표시, Q 변화 없음 | 대화 닫기 |
| `QA-09-041` | `dialogue` change 기본 대상 | N 기본 QA-A, 별도 플레이어별 설정 없음 | DIALOGUE change N qa9_b, 대상 생략 후 N과 상호작용 | 기본 동작의 적용 대상과 표시 씬이 같은 기본 명령과 일치 | N 시작 씬으로 복원 |
| `QA-09-042` | `dialogue` change 선택 대상 | P·Q가 QA-A를 보는 시작 상태 | DIALOGUE change N qa9_b 대상 P 후 둘 다 N과 상호작용 | P에게 QA-B, Q에게 기존 QA-A | 기본·플레이어별 시작 씬 복원 |
| `QA-09-043` | `dialogue preview` 6개 버튼 | QA 다이얼로그 팩 로드, 버튼 1~6에 각기 다른 라벨 | PREVIEW OPEN qa9_a, 버튼 6개 선언 | 6개 모두 순서대로 보이고 6번도 선택 가능 | 폼 닫기, QA 씬 해제 |
| `QA-09-044` | `dialogue preview` 6번째로 씬 이동 | QA-A의 6번 버튼 목적지를 QA-B로 지정 | PREVIEW OPEN qa9_a 후 6번 선택 | QA-B 제목·본문 확인. 폼을 닫고 전용 점수가 0에서 1로 바뀌었는지 조회 | 폼 닫기, 시험 점수 목표 제거, QA 씬 해제 |
| `QA-09-046` | `dialogue preview` 같은 월드에서 수정 후 재실행 | QA-A 미리보기 종료, 이미 사용 중인 월드는 계속 열어 둠 | MakeCode에서 본문과 6번 목적지 수정 후 PREVIEW OPEN 재실행 | 새 본문 및 새 목적지가 같은 월드에서 반영 | 시험용 본문과 씬 상태 복원 |

### 9단계 1번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA` 월드의 `UsedThis`에서 Minecraft Education macOS 1.26.32 및 안정 브릿지 v0.0.11 환경으로 시험했다. 호스트는 `nl1`, 추가 접속자는 `nl15`였다. 5건 중 4건은 통과, 1건은 조건부 통과다. 이 첫 묶음을 마친 시점의 미검증은 41건이었다. 자동 검증으로 1건을 대체한 직후에는 40건이 남았다.

| 케이스 | 확인한 실행 경로 | 실제 월드 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-001` | `nl15`가 C 키로 Code Builder 열기, 게임 기본 조회 | 실행 전 `nl15`의 `@c`는 검색 결과가 없었고 이후 `nl15.Agent`를 찾았다. 기존 `nl1.Agent`도 유지됐다. MakeCode `qa9agent 1 0`은 Agent가 없는 상태에서 별도 확인이 필요하다. | 조건부 통과 |
| `QA-09-002` | MakeCode `qa9agent 2 0` | `nl1.Agent`가 A=(19, 220, 44)에 도착했고 호스트 위치는 그대로였다. | 통과 |
| `QA-09-003` | MakeCode `qa9agent 3 0` | A에서 북쪽으로 한 칸 이동해 (19, 220, 43)에 도착했다. | 통과 |
| `QA-09-004` | MakeCode `qa9agent 4 0`, `qa9agent 4 1` | 매번 A에서 북쪽으로 시작했다. 좌회전은 서쪽, 우회전은 동쪽이었고 좌표는 그대로였다. | 통과 |
| `QA-09-005` | MakeCode `qa9agent 5 0`과 NPC 버튼 | MakeCode에서 앞칸 레버가 켜지고 램프가 점등됐다. 같은 레버를 초기화한 뒤 NPC에서도 `/execute as @initiator at @s run agent interact forward`로 두 상태가 바뀌었다. NPC에 `/agent interact forward`만 넣었을 때는 둘 다 꺼진 상태였다. | 통과 |

`002~005`의 MakeCode 경로는 Agent를 직접 실행으로 지정한 [라우팅 코드](../src/preview/runtime_dispatcher.ts)와 실제 월드 결과를 대조했다. 이 묶음에서는 브릿지를 통한 Agent 실행을 시험하지 않았다. 호스트 채팅의 `@c`와 `@v`는 각각 `nl1.Agent`를 찾았다. NPC 비교는 World Builder를 끈 상태에서 버튼을 눌렀다. 레버 확인에는 방향과 켜짐 상태를 함께 지정한 `testforblock`을 사용했다.

호스트 Agent는 복귀 표식 위치 (10.5, 202, 27.5)와 기록한 북쪽 범위로 복구했다. 호스트도 시작 위치 (16.5, 220, 53.5)로 이동했다. 시험용 레버·램프·복귀 표식·NPC를 제거했고 World Builder를 껐다. 사용자가 소환한 `nl15.Agent`는 유지했다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-16-stage09-agent-motion`에 보관했다.

### 9단계 2번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`에서 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_02_MAIN.ts)를 실행했다. JavaScript에서 블록으로 전환한 뒤 JavaScript로 돌아와 게임에서 네 입력을 실행했다. MakeCode 직접 경로의 결과를 게임 기본 조회와 인벤토리에서 확인했다.

| 케이스 | 입력 | 실제 월드 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-006` | `qa9action 6` | 사전 피해를 받은 시험 돼지가 공격 직전에는 검색됐고 이후 사라졌다. 돼지고기 드롭을 확인했고 옆칸은 공기였다. | 통과 |
| `QA-09-007` | `qa9action 7` | 앞칸 (19, 220, 43)의 돌이 공기로 바뀌었다. 옆칸은 공기였다. 조약돌 드롭을 제거했다. | 통과 |
| `QA-09-008` | `qa9action 80`으로 돌 5개 준비 후 `qa9action 8` | 두 모드에서 돌이 배치됐다. 슬롯 1은 크리에이티브에서 5개를 유지했고, 서바이벌에서는 5개에서 4개로 줄었다. | 통과 |
| `QA-09-009` | `qa9action 9` | Agent와 같은 높이의 흙은 그대로였다. Agent를 y=221로 올리고 앞쪽 한 칸 아래에 흙을 둔 상태에서는 (19, 220, 43)이 경작지로 바뀌었다. | 통과 |

시험 드롭, 슬롯의 돌, 경작지, 유리 받침, 복귀 표식을 정리했다. 호스트는 시작 좌표 (16.5, 220, 53.5)와 크리에이티브 모드로 복원했다. Agent는 시작 좌표 (10.5, 202, 27.5)와 북쪽 방향 범위로 돌아갔다. 결과 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-16-stage09-agent-actions`에 보관했다. 9단계 누적은 실게임 통과 8건, 조건부 통과 1건, 자동 검증 1건이다. 실게임 미검증 36건 가운데 다음 묶음은 `QA-09-010~014`다.

### 9단계 3번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA`의 `UsedThis`에 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_03_MAIN.ts)를 적용했다. 블록 전환 뒤 JavaScript로 돌아와 실행했다. MakeCode 직접 경로의 결과를 Agent 인벤토리, 기본 `hasitem` 조회, 시험 드롭을 주운 뒤의 수량으로 대조했다.

| 케이스 | 입력 | 실제 월드 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-010` | `qa9inventory 10` · 돌 1개와 조약돌 1개 | Agent에 돌만 1개 들어갔고 바닥에는 조약돌만 남았다. | 통과 |
| `QA-09-011` | `qa9inventory 11` · 슬롯 1의 돌 5개 중 2개를 슬롯 2로 이동 | 서바이벌에서 슬롯별 기본 조회와 인벤토리 화면 모두 3개와 2개로 일치했다. | 통과 |
| `QA-09-012` | `qa9inventory 12` · 빈 슬롯 1에 돌 5개 | 인벤토리 화면에서 돌 5개를 확인했다. | 통과 |
| `QA-09-013` | `qa9inventory 13` · 슬롯 1의 돌 5개 중 2개를 앞에 드롭 | Agent에 3개가 남았다. 앞쪽 드롭을 주운 호스트에게 돌 2개가 들어왔다. | 통과 |
| `QA-09-014` | `qa9inventory 140`으로 준비한 뒤 `qa9inventory 14` | Agent에서 두 종류가 모두 제거됐다. 앞쪽 드롭을 주운 호스트에게 돌 5개와 조약돌 3개가 들어왔다. | 통과 |

초기 슬롯 이동 시도에서는 UI 상태가 달라 정확한 슬롯 분포를 판정하지 않았다. 서바이벌로 바꾸고 초기 수량을 다시 맞춘 뒤 기본 조회와 화면을 함께 확인했다. 마지막에 시험 드롭을 정리하고 양쪽 인벤토리의 시험 아이템 수량이 0임을 확인했다. 호스트의 시작 좌표와 크리에이티브 모드, Agent의 시작 좌표와 북쪽 방향 범위를 복원했다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-16-stage09-agent-inventory`에 보관했다. 9단계는 실게임 통과 13건, 조건부 통과 1건, 자동 검증 1건, 미검증 31건이다. 다음 묶음은 `QA-09-015~022`다.

### 9단계 4번 묶음 실게임 결과 · 2026-12-16

기존 `CBX QA`와 `UsedThis`에서 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_04_MAIN.ts)를 블록으로 전환한 뒤 JavaScript에서 실행했다. 공개 블록 호출과 동일 명령 문자열을 보내는 `qa9queryraw`를 비교했다. 원문 호출은 시험한 상태에서 모두 `success=true`를 반환했고 여덟 블록 모두 조회값을 채팅에 표시하지 않았다. 일반 채팅의 `/agent getposition`은 권한 오류가 났다.

| 케이스 | 대조 상태 | 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-015` | A=(19, 220, 44) | HUD와 게임 위치 조건에서 A를 확인했다. 블록의 좌표 반환·표시는 관찰되지 않았다. | 조건부 통과 |
| `QA-09-016` | 정면 공기·돌 | 감지값으로 두 상태를 구분할 수 없었다. | 실패 |
| `QA-09-017` | 정면 공기·레드스톤 블록 | 전원 여부를 구분할 값이 없었다. | 실패 |
| `QA-09-018` | 정면 돌·흙 | 블록 종류와 식별값이 나오지 않았다. | 실패 |
| `QA-09-019` | 같은 방향의 레버를 끔·켬 | 게임 기본 조회로 두 상태를 확인했다. 블록과 원문 호출 모두 데이터값을 제공하지 않는 제한을 기록했다. | 조건부 통과 |
| `QA-09-020` | 슬롯 1의 돌 5개·빈 슬롯 2 | 기본 슬롯 조회에서 5와 0을 확인했다. 블록은 수량을 표시하지 않았다. | 실패 |
| `QA-09-021` | 슬롯 1에 돌 5개를 넣기 전후 | 빈 공간 수량이 나오지 않았다. | 실패 |
| `QA-09-022` | 슬롯 1의 돌 5개·빈 슬롯 2 | 아이템 정보와 빈 슬롯 여부를 구분할 수 없었다. | 실패 |

현재 [직접 실행 코드](../custom.ts)는 `player.execute`에서 받은 성공 여부를 관찰하며, Agent 조회값을 별도로 반환하는 분기가 없다. 이 묶음의 판정은 MakeCode 블록에서 값을 확인할 수 있는지에 대한 것이다. 브릿지와 NPC의 값 전달은 이 묶음에서 검증하지 않았다. 시험용 레버·돌·복귀 표식을 제거했고 Agent를 시작 좌표 (10.5, 202, 27.5)와 북쪽 범위로 돌렸다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-16-stage09-agent-queries`에 보관했다. 9단계 누적은 실게임 통과 13건, 조건부 통과 3건, 실패 6건, 자동 검증 1건, 미검증 23건이다. 다음 묶음은 `QA-09-023~027`이다.

### 9단계 5번 묶음 중간 결과 · 2026-12-16

[Code Builder 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_05_MAIN.ts)를 기존 `UsedThis`에서 실행했다. 호스트 브릿지 응답과 `nl15` 화면의 사용자 관찰을 각각 기록했다. `023`은 `qa9cbnav 23 0` 뒤 브릿지 DONE(`q753452_1`)과 개인정보 단서 목록 만들기 튜토리얼 자동 열기를 확인했다. `024`는 `nl15`가 편집기를 닫은 뒤 `qa9cbnav 24 0`을 실행했다. 브릿지 DONE(`q753452_2`) 뒤 사용자가 C 키로 같은 튜토리얼을 열었다. 자동 열기 true는 `023`과 같은 명령 문자열이 생성됨을 비교해 결과를 재사용했다. 두 건 모두 통과다.

`025~027`은 실행하지 않았다. 다음 시작점은 `025` 잠금 끔·켬 비교다. 사용자는 마지막 확인 뒤 `nl15`의 시험 튜토리얼을 닫았다. `027` 초기화는 대상 세션의 복원 수단을 확인한 뒤 별도로 진행한다. 증거는 로컬 `ProjectSrc/QA_Evidence/2026-12-16-stage09-codebuilder`에 보관했다. 9단계 실게임 미검증은 21건이다.

### QA-09-025 튜토리얼 잠금 재시험 · 2026-12-17

`nl15`가 시험 세션을 각각 초기화한 뒤 같은 개인정보 단서 목록 만들기 튜토리얼로 진입했다. `qa9cbnav 25 0`의 브릿지 DONE은 `q290777_3`, `25 1`은 `q290777_4`였다. 대상 화면에서 잠금 끔은 MakeCode 홈으로 돌아갈 수 있었고, 잠금 켬은 돌아갈 수 없었다. **통과**다. 이전 초기화 없이 시도한 비교에서는 편집기 전환과 홈 이동을 혼용했다. 홈 및 튜토리얼 나가기 제한을 문서화한 [Microsoft MakeCode 잠금 옵션](https://github.com/Microsoft/pxt/blob/master/docs/writing-docs/tutorials/control-options.md#locked-editor)에 맞춰 홈 이동으로 재확인했다. Blocks·JavaScript의 시작 화면은 `026`에서 확인한다.

### QA-09-026 시작 편집기·표시 언어 실게임 결과 · 2026-12-17

`nl15` 시험 세션을 각 변형 전에 초기화하고 같은 튜토리얼로 열었다. `qa9cbnav 26 0·1`에서 지정한 Blocks·JavaScript가 시작 작업 공간으로 열렸다. `26 2·3`에서 지정한 한국어·영어가 편집기 메뉴에 표시됐다. 생성 URL에 편집기 접두사 `blocks`·`js`와 `lang=ko`·`lang=en`이 각 변형에 들어가는 것을 로컬에서 비교했다. 브릿지 DONE은 입력 순서대로 `q290777_5~8`이며 대상 화면 확인을 포함해 **통과**다.

### QA-09-027 Code Builder 초기화 실게임 결과 · 2026-12-17

영어 메뉴가 적용된 `nl15` 시험 세션에서 사용자가 초기화를 허용한 뒤 호스트가 `qa9cbreset`을 실행했다. 브릿지 DONE(`q290777_9`) 뒤 대상 메뉴가 다시 한국어였다. `qa9cbnav 23 0`으로 언어 옵션 없이 같은 튜토리얼에 진입했다. 브릿지 DONE(`q290777_10`) 뒤 대상에서 같은 튜토리얼과 한국어 편집기 메뉴를 확인했다. **통과**다.

Code Builder 5건이 모두 통과했다. `025~027`의 호스트 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage09-codebuilder`에 보관했다. 9단계 실게임 미검증은 18건이며 다음은 사진 촬영 `QA-09-028~030`이다.

### 9단계 6번 묶음 사진 촬영 실게임 결과 · 2026-12-17

기존 `CBX QA`에서 사용자가 실행한 `UsedThis`의 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_06_MAIN.ts)를 사용했다. 촬영 전 포트폴리오는 비어 있었다. 게임의 `/help takepicture`에서 세 문법을 확인했다. 표지판 대신 서로 다른 색의 양털을 임시 표식으로 배치했고, 브릿지 완료와 [포트폴리오](https://education.minecraft.net/en-us/trainings/tutorial-4-camera-and-portfolio)의 사진 수·구도를 각각 확인했다.

| 케이스 | 블록 입력 | 브릿지 완료와 사진 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-028` | `qa9photo 28` · 호스트만 지정 | `q457475_1`. 1장. 호스트 시점에서 빨간 표식이 보였다. | 통과 |
| `QA-09-029` | `qa9photo 29` · 좌표 (22, 222, 47) | `q457475_2`. 2장. 새 사진에 호스트 정면과 청록색 표식이 보였다. | 통과 |
| `QA-09-030` | `qa9photo 30` · `qa9_photo_camera` 태그가 붙은 삼각대 | `q457475_3`. 포트폴리오를 다시 열어 3장을 확인했다. 새 사진은 지정한 삼각대 쪽에서 보이는 호스트의 뒷면 구도였다. | 통과 |

삼각대 소환 명령은 구문 오류가 났다. 카메라 아이템을 바닥에 직접 설치하고 삼각대 한 개의 태그를 조회한 뒤 촬영했다. 촬영 뒤 태그가 붙은 삼각대는 남아 있지 않았다. 포트폴리오에서 시험 사진 3장을 제거해 빈 상태를 확인했고, 시험 아이템과 표식을 정리한 뒤 호스트를 시작 좌표로 복귀시켰다. 촬영 후 블록으로 전환했다가 JavaScript로 돌아와 세 분기와 좌표·태그 인수가 남아 있는 것을 확인했다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage09-takepicture`에 보관했다. 9단계 실게임 미검증은 15건이며 다음은 능력·월드 편집 권한 `QA-09-031~038`이다.

### 9단계 7번 묶음 능력·월드 편집 권한 결과 · 2026-12-17

기존 `CBX QA`와 `UsedThis`에서 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_07_MAIN.ts)를 실행했다. 호스트는 `nl1`, 두 번째 플레이어는 `nl15`였다. 브릿지 응답과 게임의 기본 조회, 실제 조작을 따로 확인했다.

| 케이스 | 입력 | 실제 결과 | 판정 |
| --- | --- | --- | --- |
| `QA-09-031` | `qa9perm 31` | 브릿지 DONE(`q657903_1`). 게임 기본 조회에서 `mayfly=false`가 나왔고 블록에서는 값이 표시되지 않았다. | 실패 |
| `QA-09-032` | `qa9perm 32` | 기본 `/ability @s`는 `mayfly, mute, worldbuilder` 목록을 표시했다. 블록은 `ABILITY_QUERY_INVALID`에서 중단됐다. | 실패 |
| `QA-09-033` | `qa9perm 33` | DONE(`q657903_2`), 기본 조회 `true`. 서바이벌에서 점프 두 번 입력으로 비행했고 y=220에서 y=229로 상승했다. | 통과 |
| `QA-09-034` | `qa9perm 34` | DONE(`q657903_3`), 기본 조회 `false`. 같은 입력을 반복한 뒤 지면 y=220에 있었다. | 통과 |
| `QA-09-035` | `qa9perm 35` 두 번 | DONE(`q657903_4·5`), 기본 조회가 `false → true → false`로 돌아왔다. 시작 상태에서는 DENY 위에 놓을 수 없었고 켜면 놓을 수 있었다. 다시 끄자 놓았던 블록을 부술 수 없었다. | 통과 |
| `QA-09-036` | `qa9perm 36` · 값 생략 | DONE(`q657903_6`). 클래스룸의 변경 불가 세계 설정은 `false`를 유지했다. 기본 `/immutableworld`도 `false`를 표시하고 상태를 유지했다. | 통과 |
| `QA-09-037` | `qa9perm 37` | DONE(`q657903_7`), 기본 조회 `true`. World Builder가 꺼진 `nl15`의 양털 배치와 파괴가 모두 막혔다는 사용자 보고를 게임 블록 조회로 확인했다. | 통과 |
| `QA-09-038` | `qa9perm 38` | DONE(`q657903_8`), 기본 조회 `false`. 같은 사용자의 두 동작이 가능했고, 게임 블록 조회로 노란 양털 배치와 빨간 양털 파괴를 확인했다. | 통과 |

블록 이름을 생략한 ABILITY 조회는 로컬 코드 검사에서 명령 생성까지 통과했지만 실게임 실행은 검증에서 막혔다. 런타임 입력값은 재현 시 별도 확인한다. 블록으로 전환한 뒤 JavaScript로 돌아와 시험 입력 8개와 능력 이름 생략이 유지된 것을 확인했다. 시험 뒤 양털과 DENY를 제거했고 `nl15`에게 추가한 시험 슬롯을 비웠다. 호스트 위치·크리에이티브 모드와 `mayfly=true`, `worldbuilder=false`, `immutableworld=false`를 복원했다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage09-permissions`에 보관했다. 실게임 미검증 7건 가운데 다음 묶음은 기본 NPC 대화 `QA-09-039~042`다.

### 9단계 8·9번 묶음 대화 실게임 결과 · 2026-12-17

기존 `CBX QA`에서 `UsedThis`의 [시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_09_BATCH_08_09_MAIN.ts)를 실행했다. 호스트는 `nl1`, 게스트는 `nl15`였다. 기본 대화는 안정 브릿지의 완료 응답과 각 플레이어의 대화창을 따로 확인했다. MakeCode 직접 실행 경로는 이 묶음에서 시험하지 않았다. 미리보기는 별도의 v1.3.1 수신기에서 화면과 선택 응답을 확인했다.

| 케이스 | 실제 결과 | 판정 |
| --- | --- | --- |
| `QA-09-039` | 안정 브릿지 DONE(q398517_1). 호스트에게 QA-A / 기본 NPC 대화가 열렸고 nl15는 자동 팝업이 없었다고 확인했다. | 통과 |
| `QA-09-040` | 안정 브릿지 DONE(q398517_2). 호스트에게 QA-B / 지정한 NPC 대화가 열렸고 nl15는 자동 팝업이 없었다고 확인했다. | 통과 |
| `QA-09-041` | 안정 브릿지 DONE(q398517_4). 호스트에는 자동 팝업이 없었다. NPC와 직접 상호작용했을 때 두 플레이어 모두 QA-B를 확인했다. nl15는 NPC 이름표도 QA-B로 바뀐 것을 확인했다. | 통과 |
| `QA-09-042` | 안정 브릿지 DONE(q398517_7). 호스트는 시작 시 QA-A를 보았고 대상 변경 후 NPC와 상호작용해 QA-B를 확인했다. nl15는 대상 변경 후 NPC와 상호작용해 QA-A를 확인했다. | 통과 |
| `QA-09-043` | 미리보기 수신기 PONG v1.3.1. 버튼 6개가 순서대로 표시됐고 6번을 선택할 수 있었다. SELECTED r218153681_1 6. | 통과 |
| `QA-09-044` | 점수 재시험에서 SELECTED r567197676_1 6 이후 QA-B / 원래 목적지가 열렸다. 폼을 닫고 조회한 점수는 0 → 0이었다. 동일 명령을 게임 채팅에서 직접 실행하자 1이 됐다. | 조건부 통과 |
| `QA-09-046` | 수정된 본문이 표시됐고 6번 선택 후 QA-C / 수정된 목적지가 열렸다. SELECTED r791401456_1 6. 시험 입력을 false로 되돌렸다. | 통과 |

`039`는 씬 팩을 활성화하기 전에도 기본 대화가 열렸다. 등록되지 않은 `qa9_b`를 직접 지정한 사전 점검에서는 잘못된 씬이라는 응답이 나왔다. [QA-A·QA-B 시험 씬](../tests/fixtures/dialogue/qa9_native.json)을 행동팩으로 등록해 기존 월드를 다시 열고 `039~042`를 시험했다. 시험용 행동팩은 기존 월드에서 활성 상태로 두었다. `046`의 본문·목적지 변경은 월드를 계속 열어 둔 상태에서 확인했다. World Builder를 잠시 켜 시험 NPC를 제거한 뒤 NPC 부재를 확인했다. 권한을 다시 끄고 호스트를 (16.5, 220, 53.5)로 돌려보냈다. MakeCode의 블록 화면에서 6번 버튼 명령과 씬 입력을 확인하고 JavaScript로 돌아왔다. 버튼 제한·씬 전환의 기존 자동 회귀를 현재 수신기 소스로 다시 실행해 통과했다. 증거는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage09-dialogue`에 보관했다.

`044`는 초기 채팅 표식 시험에 이어 독립 점수로 재시험했다. 선택과 씬 전환은 성공했고 점수 증가 명령은 미리보기에서 실행되지 않았다. 코드상 미리보기 전송에는 버튼 라벨과 다음 씬만 포함되며 수신기도 선택 응답과 씬 전환만 처리한다. 대조 시험 후 목표 `qa9_btn044`를 삭제했다. 명령 파일 변환과 기본 NPC 버튼의 명령 실행은 이번 판정 범위에서 별도로 둔다. 9단계는 통과 33건, 조건부 통과 4건, 실패 8건, 자동 검증 1건으로 판정했다.

### 9단계 기존 검증 반영

- `QA-09-045`는 [대화 미리보기 회귀 테스트](../tests/dev/live_dialogue_scenes_mock.cjs)로 대체한다. 현재 확장과 v1.3.1 수신 코드로 다시 실행했다. 버튼 7개를 선언하면 확장은 전송과 파일 생성을 차단했고, 확장 검사를 우회한 입력은 수신 코드도 `BUTTON_LIMIT`로 거절했다.
- `QA-09-043·044·046`은 실제 UI의 여섯 번째 선택, 씬 전환과 명령 표식, 같은 월드에서 편집 내용 갱신을 확인한다. 기존 대화 연구의 기본 NPC 씬과 이전 팩의 수신 캡처는 참고한다. Code Builder 연구에 나온 `navigate`·`reset` 예제는 입력값으로 재사용하고 실제 편집기 잠금·언어·개별 대상 효과는 해당 QA에서 확인한다.
- `QA-09-001`의 C 키 소환과 소유자 조회는 완료됐다. Agent가 없는 상태에서 MakeCode `create` 블록으로 소환하는 경로만 남겨 둔다. `002~005`는 이미 실게임 판정을 기록했다. 다른 Agent 하위 명령의 기존 NPC·채팅 결과는 동작 대조에 활용한다. MakeCode 블록 입력과 월드 상태가 같은 케이스로 남은 기록은 추가로 확인되지 않았다.

## 10단계. 세션·권한·연결·리소스 URI · 16개

P는 QA 호스트, Q는 권한을 바꿀 수 있는 시험 계정으로 둔다. 변경 전 각 등급·최대 인원·URI 목록을 적고 P는 모든 원복을 할 수 있는지 먼저 확인한다. WebSocket 연결은 QA용 로컬 서비스만 쓴다. 연결 변경은 현재 세션을 끊을 수 있으므로 다른 시험 뒤 기존 `CBX QA`에서 수행하고 세션 복귀를 확인한다. URI A·B는 자신이 관리하는 QA 주소로 준비한다. 실행 로그에는 접속 주소에 포함되는 인증 정보나 세션 값이 들어가지 않도록 한다.

### 권한과 세션

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-10-001` | `permission` set 등급 생략 | Q 초기 등급 기록, P는 관리자 유지 | PERMISSION set Q, 등급 생략 | 기본 /permission set과 조회 또는 상태 변화가 동일 | Q 등급 복원 |
| `QA-10-002` | `permission` set visitor | Q를 member로 준비하고 시험 블록 확보 | PERMISSION set Q visitor | 역할 표시와 Q의 시험 블록 상호작용 제한 확인 | Q 등급 복원 |
| `QA-10-003` | `permission` set member | Q를 visitor로 준비, 같은 시험 칸 | PERMISSION set Q member | 역할 표시가 member, 일반 상호작용 복귀 | Q 등급과 시험 블록 복원 |
| `QA-10-004` | `permission` set operator | Q를 member로 준비, P가 직접 원복 가능 | PERMISSION set Q operator | Q 등급 및 운영자만 가능한 읽기 명령 사용 여부 확인 | P가 즉시 Q 등급 복원 |
| `QA-10-005` | `op` 부여 | Q가 일반 사용자, P 권한 유지 | OP Q | Q에 운영자 권한 부여, Q의 운영자 읽기 명령으로 대조 | DEOP Q |
| `QA-10-006` | `deop` 회수 | Q를 시험용 운영자로 설정 | DEOP Q | Q가 기존 운영자 전용 읽기 동작을 수행할 수 없게 됨 | Q 초기 등급 복원 |
| `QA-10-007` | `kick` 지정 대상과 이유 | QA 호스트 P와 시험 계정 Q만 접속 | KICK Q, 이유 QA10-007 확인용 | Q만 이탈하고 수신 화면의 이유가 일치, 재접속 가능 | Q 재접속 및 위치 복원 |
| `QA-10-008` | `setmaxplayers` 슬롯 변경 | QA 월드의 현재 최대 인원 기록 | SETMAXPLAYERS를 현재 접속 수보다 큰 시험값으로 지정 | UI 또는 기본 /list의 최대 인원 값이 갱신 | 기존 최대 인원 복원 |

### WebSocket과 리소스 URI

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-10-009` | `wsserver` 블록의 연결 | 전용 QA 세션에서 로컬 WebSocket 대기, 기존 연결 기록 | WSSERVER 블록에 검증된 로컬 QA 서버 URI 입력 | 서버 로그에 해당 클라이언트의 연결 기록, 게임 표시도 보관 | QA 서버 연결 종료 후 이전 연결 복원 |
| `QA-10-010` | `wsserver` 기본 connect 별칭 비교 | 009와 동일한 초기 세션을 다시 준비 | 같은 URI에서 게임 기본 /connect 및 /wsserver를 각각 실행해 009와 비교 | 연결 성공·실패와 세션 응답이 각 경로에서 기록됨 | 시도마다 QA 연결 종료 후 이전 연결 복원 |
| `QA-10-011` | `resourceuri` 목록 | QA 기본 URI와 qa10_one 항목 준비 | RESOURCEURI 목록, 인수 생략 | 기본 명령과 등록된 이름·URI 대응 확인 | 시작 구성 복원 |
| `QA-10-012` | `resourceuri` clear | 기존 CBX QA에 시험용 URI만 존재하고 기본·이름별 전체 값을 기록함 | RESOURCEURI clear 후 목록과 메뉴 확인 | 기본 명령과 같은 범위가 비워짐 | 저장한 기본·이름별 URI 모두 복원 |
| `QA-10-013` | `resourceuri` default 조회 | 기본 QA URI를 미리 등록 | RESOURCEURI default, URI 생략 | 기존 값 출력 및 설정 상태 유지 | 없음 |
| `QA-10-014` | `resourceuri` default 설정 | 기본 QA URI A와 B를 확보 | RESOURCEURI default URI B 후 default 조회 | B로 바뀌고 기본 조회 및 메뉴에서도 일치 | A 복원 |
| `QA-10-015` | `resourceuri` named 조회 | qa10_one에 URI A, qa10_other에 URI B 등록 | RESOURCEURI named qa10_one, URI 생략 | qa10_one의 A가 조회되고 다른 항목 유지 | 없음 |
| `QA-10-016` | `resourceuri` named 설정 | 이름 qa10_one에 A, 대조 이름 qa10_other에 B | RESOURCEURI named qa10_one URI B 후 재조회 | qa10_one만 바뀌고 대조 이름의 설정 유지 | qa10_one을 A로 복원 |

### 10단계 기존 검증 반영과 공통 준비

[세션 명령 회귀 테스트](../tests/SESSION_COMMANDS_REGRESSION.cjs)로 생성 명령과 인수 생략을 재확인했다. 이전 기록의 Bedrock 권한 명령과 URI 문법은 준비에 활용한다. Education에서 실제 역할·접속·메뉴 상태까지 대조한 기록은 확인되지 않아 16건을 유지한다.

- `001~008`은 같은 두 플레이어와 시험 칸을 사용한다. 권한 동작별 결과와 원복을 기록하고 KICK은 다인 묶음의 마지막에 실행한다.
- `011~016`은 메뉴와 URI 초기값을 한 번 기록한다. 조회와 설정의 결과를 각 케이스에서 구분하고 CLEAR는 마지막에 실행한다. 전체 초기 상태를 복원할 수 있을 때 CLEAR를 실행한다.
- `009~010`은 마지막에 같은 로컬 서버와 준비 기록을 사용한다. 블록과 각 기본 명령의 연결 결과 및 종료를 각각 확인한다.

[10단계 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_10_MAIN.ts)는 다음 채팅 입력을 받는다. 각 명령을 한 번씩 실행하고 관찰 결과와 원복을 별도로 기록한다.

| 범위 | 시험 입력과 준비 |
| --- | --- |
| `001~008` | `qa10session <번호> 0`. 대상은 시험 계정 `nl15`다. `008`은 기존 최대 인원과 다른 값으로 `qa10session 8 <최대 인원>`을 실행한다. `007`은 플레이어가 필요한 시험의 마지막에 실행한다. |
| `011~016` | `qa10uri <번호>`. URI A와 B를 준비하고 코드의 B 예시 주소를 실제 시험값으로 확인한 뒤 설정 시험을 실행한다. 초기 URI와 이름을 모두 확보한 뒤 `012`를 마지막에 실행한다. |
| `009~010` | `qa10ws9`는 기본값 `ws://127.0.0.1:8765`로 연결을 요청한다. 로컬 서버를 준비한 뒤 `009`를 실행하고, `010`은 같은 주소를 기본 `/connect`와 `/wsserver`에 각각 직접 입력해 대조한다. |

### 10단계 권한·세션 중간 결과

`CBX QA`에서 `nl1`·`nl15` 두 플레이어가 접속했다. 두 사람은 운영자로 표시됐고 기본 KICK 오류가 `nl15`를 교사로 식별했다. 시험에서는 브릿지 응답, 게임 기본 명령, 실제 상태를 구분했다.

| 케이스 | 관찰 결과 | 판정 |
| --- | --- | --- |
| `QA-10-001` | 기본과 블록의 권한 생략에서 `nl15`는 운영자를 유지했다. 브릿지 `q569838_4`는 ZERO_RESULT였다. | 조건부 통과 |
| `QA-10-002~005` | 멤버·방문자로 시작하는 조건을 만들지 못했다. 002 사전 실행은 `q569838_2` ZERO_RESULT였고 운영자 상태를 유지했다. 003~005는 실행하지 않았다. | 미검증 |
| `QA-10-006` | 브릿지 `q569838_5` ZERO_RESULT. 기본 DEOP은 권한 수준이 너무 높다고 응답했다. | 미검증 |
| `QA-10-007` | 브릿지 `q569838_6` ZERO_RESULT. 기본 KICK은 교사를 제거할 수 없다고 응답했고 참여 코드를 갱신했다. 두 플레이어는 계속 접속했다. | 미검증 |
| `QA-10-008` | 블록은 `q569838_3` ZERO_RESULT 및 2/40 유지. 기본 SETMAXPLAYERS 8은 2/8로 변경했다. 기본 명령으로 40을 복원하고 2/40을 확인했다. | 실패 |

시험 표식은 제거했고 (18, 221, 44)가 공기인 것을 확인했다. 권한 변경·내보내기 재시험에는 호스트가 역할을 변경하고 일시적으로 내보낼 수 있는 테스트 계정이 필요하다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage10-session`에 보관했다.

### 10단계 WebSocket·리소스 URI 실게임 결과

기존 `CBX QA`와 `UsedThis`에서 게임 응답, 브릿지 처리, 실제 메뉴·브라우저 주소와 수신기 기록을 대조했다. 아래 URI 시험은 `localhost`에 지정한 시험 주소로 진행했다.

| 케이스 | 관찰 결과 | 판정 |
| --- | --- | --- |
| `QA-10-009` | 안정 브릿지 q569838_14 ZERO_RESULT. 10초 관찰 동안 로컬 서버에 WebSocket 연결 요청이 없었다. 대조 클라이언트와 기본 명령은 같은 수신기에 도달했다. | 실패 |
| `QA-10-010` | 두 별칭 모두 서버에서 HTTP 101이 기록됐다. 시험 수신기는 Minecraft 세션 프로토콜을 구현하지 않고 짧은 대기 후 연결을 닫았다. 게임은 둘 다 연결할 수 없다고 표시했다. 이 케이스는 브릿지를 거치지 않았다. /list에서 두 플레이어의 접속을 확인했다. | 조건부 통과 |
| `QA-10-011` | 안정 브릿지 q569838_10 DONE 후 메뉴 링크가 사라졌다. 게임 기본 /resourceuri도 삭제를 보고했다. 조회 블록 라벨과 실제 동작이 다르다. | 실패 |
| `QA-10-012` | 안정 브릿지 q569838_13 DONE. 시험 링크가 있던 메뉴에서 clear 실행 후 링크가 사라졌다. 기본 /resourceuri clear의 삭제 동작과 일치했다. | 통과 |
| `QA-10-013` | 안정 브릿지 q569838_8 DONE. 메뉴의 기본 링크가 사라졌고 값 출력은 없었다. 게임 기본 /resourceuri default도 빈 URI 설정을 보고했다. | 실패 |
| `QA-10-014` | 안정 브릿지 q569838_9 DONE. 재시험에서 메뉴의 기본 링크를 열자 브라우저 주소가 B였다. 링크 대상 주소를 확인했으며 콘텐츠 응답은 시험 범위에 포함하지 않았다. | 통과 |
| `QA-10-015` | 안정 브릿지 q569838_11 DONE. 메뉴에 qa10_one 이름이 남았지만 링크가 비활성화됐고 값 출력은 없었다. 기본 명령도 빈 URI를 설정했다. | 실패 |
| `QA-10-016` | 안정 브릿지 q264036_1 DONE. 메뉴의 활성 링크가 qa10_other에서 qa10_one으로 바뀌었고 브라우저 대상 주소가 B였다. 두 이름이 별도 저장돼 유지되는지는 확인하지 못했다. | 조건부 통과 |

최초 사전 확인 때 조회로 예상한 기본 `/resourceuri`가 기존 링크를 지웠다고 응답했다. 직전 값을 확보하지 못했으므로 기존 URI 복원 여부는 확인할 수 없다. 이후 추가한 시험 링크는 제거했고 메뉴에 리소스 링크가 없는 것을 확인했다. 임시 로컬 WebSocket 수신기를 종료했다. 증거는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage10-uri-ws`에 보관했다.

`/resourceuri`, `/resourceuri default`, `/resourceuri named <이름>`을 운영 설정의 상태 조회에 사용하지 않는다. 기본 명령도 링크를 변경한다. 12단계에서 블록 라벨과 실제 의미를 맞춘 뒤 등록·생략·초기화 동작을 재검증한다. 10단계 미판정은 `002~007` 여섯 건이다.

## 11단계. GameTest·스크립트·실행 차단 · 27개

전용 QA 팩에 통과·실패·장시간 실행 테스트 `qa11:pass`, `qa11:fail`, `qa11:long`과 태그 `qa11_batch`, 이벤트 수신기 `qa11:known`을 준비한다. 반복 실행 횟수와 이벤트 원문은 시험 스크립트의 카운터·로그로 기록한다. 디버거는 같은 장치의 루프백 주소로만 연결하고 실제 지원되는 기본값·포트를 사용한다. RELOAD 차단과 RAW 전체 줄 주석은 기존 자동 회귀를 사용한다. RAW 정상·오류는 실게임에서 확인한다.

### GameTest

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-11-001` | `gametest` clearall | 기존 CBX QA에서 삭제 대상이 시험 구조뿐인지 확인하고 시작 화면 기록 | GAMETEST clearall | 지워지는 시험 구조의 범위가 같은 기본 명령과 일치 | 시험 구조 복구 |
| `QA-11-002` | `gametest` create 기본 | 전용 빈 시험 구역, 이름 qa11:created 미사용 | GAMETEST create qa11:created, 크기 생략 | 생성 구조의 크기와 이름을 같은 기본 명령과 대조 | 시험 구조 제거 |
| `QA-11-003` | `gametest` create 크기 지정 | 다른 빈 구역과 미사용 이름 준비 | GAMETEST create qa11:sized 너비 5·높이 3·깊이 7 | 구조 범위가 5×3×7이며 대조 구조 그대로 | 시험 구조 제거 |
| `QA-11-004` | `gametest` pos | 배치된 시험 구조의 원점 기록, P가 표시 블록을 바라봄 | GAMETEST pos | 보고한 상대 좌표를 실제 원점과 기본 결과에 대조 | 위치 복원 |
| `QA-11-005` | `gametest` run | qa11:pass가 등록됨 | GAMETEST run qa11:pass, 회전 생략 | 완주 표식 1회와 성공 출력 | 구조·카운터 초기화 |
| `QA-11-006` | `gametest` run 반복 | 비대칭 표식 구조를 사용하는 qa11:pass 준비 | GAMETEST run 반복 qa11:pass, 실패 중단 false, 3회, 회전 1 | 실행 기록 3회, 회전 방향이 기본과 일치 | 구조·카운터 초기화 |
| `QA-11-007` | `gametest` run 실패 시 중단 | 처음부터 실패하는 qa11:fail, 카운터 0 | 같은 테스트를 실패 중단 true와 false로 각 3회 요청 | true는 첫 실패 후 멈추고 false는 요청 반복을 진행하는지 기본과 대조 | 구조·카운터 초기화 |
| `QA-11-008` | `gametest` runset | qa11_batch 태그에 테스트 2개, 대조 태그에 1개 | GAMETEST runset qa11_batch, 회전 0 | 지정 묶음만 실행 | 구조·카운터 초기화 |
| `QA-11-009` | `gametest` runsetuntilfail | 실패 케이스가 포함된 qa11_batch 준비 | GAMETEST runsetuntilfail qa11_batch, 회전 0 | 시험 세트의 실패 검출 후 종료, 실제 횟수와 기본 출력 기록 | 진행 중이면 stopall 후 구조·카운터 초기화 |
| `QA-11-010` | `gametest` runthese | P 주변에 배치된 시험 구조 2개, 먼 곳에 대조 구조 1개 | GAMETEST runthese | 가까운 실행 대상과 횟수가 기본 결과와 같음 | 구조·카운터 초기화 |
| `QA-11-011` | `gametest` runthis | P가 특정 배치 시험 구조 안 또는 바로 옆에 있고 대조 구조도 주변에 있음 | GAMETEST runthis | 기본이 선택하는 단일 대상과 일치 | 구조·카운터 초기화 |
| `QA-11-012` | `gametest` stopall | qa11:long이 완료 전인 것을 표식으로 확인 | GAMETEST stopall | 진행 중인 테스트가 중단되고 이후 완료 표식 없음 | 구조·카운터 초기화 |

### 스크립트 디버거·진단·이벤트

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-11-013` | `script` debugger connect 기본·직접 지정 | QA 전용 디버거와 설정의 기본 로컬 주소·포트 기록 | SCRIPT debugger connect 기본 후 종료, 이어 loopback 호스트·포트 지정 | 디버거 로그에서 각 회차 연결 상태 확인. 기본 설정 미지원 시 환경 조건 기록 | 회차마다 연결 종료 |
| `QA-11-014` | `script` debugger listen | 로컬에서 비어 있는 QA 포트 확보 | SCRIPT debugger listen 해당 포트 후 같은 장치의 QA 디버거 연결 | 포트 대기 상태와 실제 디버거 연결을 확인 | debugger close |
| `QA-11-015` | `script` debugger close | 로컬 디버거가 연결된 상태 | SCRIPT debugger close | 활성 연결이나 대기가 종료되고 로그에 남음 | 종료 확인 |
| `QA-11-016` | `script` diagnostics startcapture | 진단이 꺼진 QA 스크립트 환경 | SCRIPT diagnostics startcapture 후 고정 부하 실행 | 진단 시작 응답과 시험 부하 시작 시각 기록 | 016만 시험하면 stopcapture |
| `QA-11-017` | `script` diagnostics stopcapture | 016과 같은 캡처 실행 중 | SCRIPT diagnostics stopcapture | 종료 응답 및 제공되는 캡처 위치·파일명 기록 | QA 캡처 보관 또는 정리 |
| `QA-11-018` | `script` profiler start | 프로파일러 꺼짐, 일정한 시험 부하 준비 | SCRIPT profiler start 후 같은 부하 실행 | 시작 응답 또는 상태 변화 확인 | 018만 시험하면 profiler stop |
| `QA-11-019` | `script` profiler stop | 018과 같은 프로파일러 동작 상태 | SCRIPT profiler stop | 세션 종료와 제공되는 보고서·파일명 기록 | QA 프로파일 보관 또는 정리 |
| `QA-11-020` | `scriptevent` 수신기 있는 ID | qa11:known만 처리하는 수신 스크립트와 카운터 0 | SCRIPTEVENT qa11:known QA11-020 | 수신기에서 ID·내용을 1회 기록 | 수신 카운터 초기화 |
| `QA-11-021` | `scriptevent` 메시지 전달 | 같은 수신기 준비 | SCRIPTEVENT qa11:known `시험 메시지 한글  2칸` | 알려진 입력의 공백·한글을 수신 로그와 비교하고 기본 입력과 대조 | 수신 로그 위치 표시 후 카운터 초기화 |
| `QA-11-022` | `scriptevent` 수신기 없는 ID | qa11:unknown 처리 분기가 없고 known은 정상 | SCRIPTEVENT qa11:unknown QA11-022 후 별도 known 양성 대조 | unknown으로 애플리케이션 동작 없음. known은 한 번 반응 | 수신 카운터 초기화 |

### 실행 차단과 RAW

| 케이스 | 명령과 분기 | 시작 상태 | 블록 입력 | 예상 결과 | 원복 |
| --- | --- | --- | --- | --- | --- |
| `QA-11-025` | `raw command` 허용된 간단 명령 | P가 결과 채팅을 볼 수 있는 상태 | RAW say QA11-025 | 고유 표식 한 줄 표시 | 없음 |
| `QA-11-026` | `raw command` 구문 오류 | 변경 대상이 없는 시험 구역, 앞뒤 SAY 표식 준비 | RAW setblock invalid | 구문 오류 또는 진단을 기록하고 월드 변화 없음. 뒤 표식은 별도 기록 | 없음 |

### 11단계 기존 검증 반영

- `QA-11-023·024`는 [기존 RELOAD 회귀 테스트](../tests/SESSION_COMMANDS_REGRESSION.cjs)로 대체한다. 기본·전체 옵션 모두 명령이 생성되거나 실행 목록에 추가되지 않았다. 블록 왕복 표시가 바뀔 경우 편집기에서 확인한다.
- `QA-11-027`은 [기존 RAW 주석 회귀 테스트](../tests/dev/chunk_functionfile_runtime_mock.cjs)로 대체한다. 로컬 브릿지 수신 코드와 모의 Minecraft에서 전체 줄 주석이 제외되고 후속 SAY만 한 번 실행됐다. SAY 본문의 `#`은 보존됐다.
- `QA-11-001~022·025·026` 24건은 유지한다. GameTest와 Script 문자열 검증은 확인했으나 GameTest 회귀의 통합 구간은 모의 환경에 `loops.runInBackground`가 없어 멈췄다. Agent 회귀에서도 같은 제약이 있었다. [기존 ScriptEvent 실게임 전송 기록](LINK_PROBE_INGAME_2026-11-16_KO.md)은 내부 브릿지 이벤트를 확인했으므로 공개 SCRIPTEVENT 블록의 ID·메시지 수신 시험에서 참고한다. 진단 시작·종료, 프로파일러 시작·종료, 정상·오류 RAW는 각각 공통 준비를 사용하고 결과는 케이스별로 기록한다.

### 11단계 RAW·스크립트 실게임 결과

기존 `CBX QA` 및 `UsedThis`에 [11단계 시험 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_STAGE_11_MAIN.ts)를 기존 시험 코드와 함께 적용했다. 블록으로 전환 후 JavaScript로 돌아와 채팅 입력 네 가지와 RAW 오류 입력을 확인했다. GameTest와 Script 구문은 게임 도움말에 표시됐다.

| 케이스 | 관찰 결과 | 판정 |
| --- | --- | --- |
| `QA-11-016` | 안정 브릿지 q485454_5 ZERO_RESULT. 기본 /script diagnostics startcapture는 시작을 알렸다. 뒤에 기본 stopcapture로 종료했다. | 실패 |
| `QA-11-017` | 안정 브릿지 q485454_9 ZERO_RESULT. 이어 기본 stopcapture가 종료와 diagnostics_2026-12-17_16-32-58.mcstats 저장을 알렸다. | 실패 |
| `QA-11-018` | 안정 브릿지 q485454_7 ZERO_RESULT. 기본 /script profiler start는 시작을 알렸다. 뒤에 기본 profiler stop으로 종료했다. | 실패 |
| `QA-11-019` | 안정 브릿지 q485454_10 ZERO_RESULT. 이어 기본 profiler stop이 종료와 profile_2026-12-17_16-33-17.jsr.2.0.cpuprofile 저장을 알렸다. | 실패 |
| `QA-11-025` | 안정 브릿지 q485454_1 DONE. 게임 채팅에 QA11-025가 한 번 나왔다. | 통과 |
| `QA-11-026` | 브릿지 q485454_3에서 인수 구문 오류가 났고 완료 단계는 0이었다. 독립 요청 q485454_2와 q485454_4에서 앞뒤 표식이 각각 한 번 나왔다. 시험 칸은 공기였다. | 통과 |

기본 명령으로 연 진단과 프로파일러는 각각 기본 명령으로 종료했다. 파일명은 게임 응답에서 확인했다. 파일 내용을 열어 검증하지 않았다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다.

GameTest는 `qa11` 등록과 시험 구조를 확보하고 Education에서 모듈을 불러올 수 있는지 확인한 뒤 실행한다. 게임 도움말은 명령이 목록에 있다는 증거다. GameTest API 등록과 구조 실행 조건은 별도로 확인한다. [Microsoft GameTest 안내](https://learn.microsoft.com/en-us/minecraft/creator/documents/gametestbuildyourfirstgametest?view=minecraft-bedrock-stable)

### 11단계 ScriptEvent 실게임 결과

기존 `CBX QA`에 [시험 수신기](../tests/fixtures/stage11/script-events/scripts/main.js) v1.0.0을 활성화했다. 같은 저장소에 연결된 `UsedThis`를 실행했고, 기본 `/scriptevent qa11:known QA11-READY`가 수신기 #1에 기록되는 것을 먼저 확인했다.

| 케이스 | 관찰 결과 | 판정 |
| --- | --- | --- |
| `QA-11-020` | 안정 브릿지 q508113_1 DONE. 기본 양성 대조 #1 직후 수신기 #2에 ID와 메시지 QA11-020이 한 번 기록됐다. | 통과 |
| `QA-11-021` | 안정 브릿지 q508113_2 DONE. 블록 수신 #3과 기본 명령 수신 #4의 한글, 13글자, 한글 뒤 연속 공백 두 칸이 일치했다. | 통과 |
| `QA-11-022` | 안정 브릿지 q508113_3 DONE 뒤 수신기 작업이 없었고 횟수는 #4를 유지했다. 양성 대조 q508113_4 DONE에만 반응해 #5 QA11-022-CONTROL이 한 번 기록됐다. | 통과 |

카운터는 수신기 실행 중 메모리에만 유지된다. 원복할 월드의 점수나 블록은 없었고 시험용 수신기 행동팩은 활성 상태로 남겼다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다. 11단계 미판정 15건은 GameTest 12건과 스크립트 디버거 3건이다.

### 11단계 GameTest 중간 결과

기존 `CBX QA`에서 기본 `/gametest`를 실행했고, GameTest 구조가 없는 상태의 POS와 미등록 `qa11:pass`는 각각 구조·시험을 찾을 수 없다고 응답했다. 게임 채팅에서 직접 실행한 CREATE는 시험 구조를 만들었다.

| 케이스 | 관찰 결과 | 판정 |
| --- | --- | --- |
| `QA-11-002` | 안정 브릿지 q679105_1 ZERO_RESULT 뒤 실제 qa11:created를 기본 pos로 확인했다. 같은 방향·높이의 기본 명령에서도 대조 구조가 생성됐으나 지정한 비교 구간의 블록 배열은 일치하지 않았다. | 조건부 통과 |
| `QA-11-003` | 안정 브릿지 q584068_5 ZERO_RESULT 뒤 실제 qa11:sized를 확인했다. 5×3×7을 준 기본 명령의 대조 구조와 비교 구간의 블록 배열이 일치했다. 구조 블록 내부 크기 속성을 직접 읽지는 않았다. | 조건부 통과 |
| `QA-11-004` | 기본 gametest pos가 상대 좌표 0, 1, 0을 표시했다. 안정 브릿지 q584068_2 DONE 뒤 블록은 좌표 값을 표시하지 않았다. | 실패 |

시험 전에 공기였던 두 구역만 각각 되돌렸다. 블록 비교 표식 `QA11GT_BLOCK_AREA_RESTORED`와 `QA11GT_NATIVE_AREA_RESTORED`를 확인했고 호스트를 (16.5, 220, 53.5)로 돌려보냈다. 시험 구조 외 기존 구조까지 삭제할 수 있는 CLEARALL은 실행하지 않았다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다.

[GameTest 시험 행동팩 소스](../tests/fixtures/stage11/gametest/manifest.json)는 `qa11:pass`, `qa11:fail`, `qa11:long` 및 비대칭 구조를 포함한다. `ProjectSrc/CBXStage11GameTestQA_v1.0.0.mcpack`으로 묶었으며 Education에서의 설치·모듈 로딩은 미검증이다. 남은 GameTest는 `001·005~012`다.

### QA-11-005 단일 실행 시도

사용자 요청으로 기존 UsedThis에서 `qa11gt 5 0`을 한 번 실행했다. 안정 브릿지 `q402043_1`은 ZERO_RESULT를 반환했고 START·SUCCESS 표식은 나타나지 않았다. 이전 기본 명령은 `qa11:pass` 미등록을 보고했다. 현재 시험 등록과 팩 활성화를 확인하지 못했으므로 미검증을 유지한다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11/qa11gt005-result.jpg`에 보관했다.

### 베타 GameTest 보류와 디버거 실행 준비

사용자 요청으로 베타 모듈이 필요한 GameTest 등록·실행 시험은 현재 QA에서 보류한다. 기존 생성·좌표 판정은 유지한다. 10단계 002~007도 학생 시험 계정 부재로 보류한다.

디버거 013의 기본·명시 연결을 시도했으나 채팅 입력만 남고 브릿지 응답은 없었다. UsedThis의 오류 패널에서 `TypeError: Expected type string but received type number`와 inline 173·37을 확인했다. 이 시도는 실행 성공·실패 판정의 근거로 사용하지 않는다. 기존 시험 코드는 로컬 `/private/tmp/cbx-codebuilder-qa/debug-current-source.ts`로 보관했다. 디버거 시험을 계속하려면 MakeCode 실행 오류를 해결하고 실제 Minecraft 디버거 수신 환경을 준비해야 한다.

사용자가 지정한 베타 월드 `CBX Integration Beta QA 030`에 진단판 v1.0.1을 활성화했다. 활성 팩 목록에는 같은 팩의 v1.0.0 항목도 남았다. 접속 직후 REGISTERED를 확인했다. 005 입력에서 베타 브릿지 `q809408_1` DONE 및 `pass START` 1회가 나왔다. GameTest는 기대한 금 블록을 찾지 못해 실패했다. 구조와 기대 좌표를 확인한 뒤 성공 사례를 재시험한다. 임시 시험 구역 정리는 남았다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11/gt101-005-beta.jpg`에 보관했다.

### GameTest 베타 시험 환경

사용자가 지정한 `CBX Integration Beta QA 030`에서 Beta APIs, 베타 브릿지와 `CBX Stage 11 GameTest QA` v1.0.2를 사용한다. 패키지는 `ProjectSrc/CBXStage11GameTestQA_v1.0.2.mcpack`이며, 월드를 열고 `/scriptevent qa11gt:status check`에서 `REGISTERED v1.0.2`를 확인하면 시험을 시작할 수 있다.

v1.0.1에서 005는 시작했으나 구조 파일의 금 블록 확인에서 실패했다. v1.0.2의 성공 시험은 실행 중 비대칭 위치에 다이아몬드 블록을 설치하고 그 블록을 확인한다. 006은 두 상대 좌표를 월드 좌표로 변환한 차이(`ROTATION dx=… dz=…`)로 회전 방향을 기본 명령과 비교한다. 이 구성으로 실행 결과와 정적 구조 파일의 금 블록 배치 상태를 분리할 수 있다.

- 기존 구조와 떨어진 빈 시험 구역을 사용한다. 베타 월드의 이전 005 시험 구역에는 구조와 발판이 남아 있다.
- 먼저 게임 기본 `/gametest run qa11:pass`를 격리된 구역에서 실행해 시험 팩 자체가 `START`, `ROTATION`, `SUCCESS`를 각각 한 번 표시하는지 확인한다. 블록 005는 별도로 실행한다.
- 006~009는 START 횟수, 회전 벡터와 실패 이후 실행 여부를 기록한다. 010·011은 가까운 두 구조와 먼 대조 구조를 먼저 배치한다. 012는 `long START` 직후 중단을 실행하고 400틱 동안 SUCCESS가 없음을 확인한다.
- 001 전체 정리는 삭제 대상이 시험 구조뿐임을 확인한 뒤 진행한다. 격리 구역을 정리할 때는 실제 생성 범위를 먼저 확인한다.

### QA-11-005 v1.0.2 재시험 통과

`CBX Integration Beta QA 030`의 v1.0.2가 최초 접속 및 상태 조회에서 등록을 보고했다. 빈 구역 두 곳을 확인하고 기본 명령은 (14.5, 240, 26.5), MakeCode `qa11gt 5 0`은 (44.5, 240, 26.5)에서 실행했다. 각 실행에서 START·SUCCESS가 한 번씩 나왔으며 게임도 통과를 보고했다. 회전 벡터는 두 결과 모두 `dx=1 dz=2`였다. 베타 브릿지는 `q558475_1` DONE을 반환했다. 시험 구조는 해당 구역에 남겨 두었다. 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다.

### GameTest 006~012 검증과 재개 지점

`CBX Integration Beta QA 030`의 GameTest QA v1.0.2에서 기본 명령과 UsedThis의 MakeCode 블록 실행을 비교했다. 브릿지 완료 응답과 게임의 실행 횟수·결과를 각각 확인했다.

- 006~009 통과. 반복 3회와 회전, 실패 시 중단 켬·끔, 태그 묶음과 실패 시 묶음 중단의 결과가 기본 명령과 일치했다.
- 012 통과. 중단하지 않은 대조는 `long SUCCESS`를 보고했다. 두 번째 실행은 `long START` 뒤 블록의 베타 브릿지 `q558475_8 DONE`이 나왔고, 이후 게임 시간 200157~200672의 515틱 동안 SUCCESS가 없었다.
- 010·011 통과. x≈314 구역에서 기본 명령과 블록의 runthese는 가까운 pass·fail 두 건만 실행했고, runthis는 배치된 pass 한 건만 선택했다. 멀리 떨어진 long은 재실행되지 않았다. 호스트는 (10.74, 202, 27.50)으로 복귀했다. 이 시험 직후에는 구조를 남겼고 001에서 정리했다.
- 캡처는 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다. 실행 입력과 요청 ID는 체크리스트에 기록했다.

### GameTest 001 전체 정리

사용자가 월드 백업을 확보한 후 같은 베타 월드의 x≈314 구역에서 실행했다. 기본 명령 전에는 `runthese`로 인근 pass·fail 구조 2건을 확인했다. `/gametest clearall` 후 구조물이 화면에서 사라졌고 `runthese`도 반경 200 안에서 구조물 블록을 찾지 못했다. 같은 두 구조를 다시 배치한 뒤 UsedThis에서 `qa11gt 1 0`을 실행했다. 베타 브릿지 `q307009_1 DONE`과 같은 게임 결과를 확인했다. 비교한 구역 밖의 삭제 범위는 판정하지 않았다.

001은 통과다. 시험 월드는 정리된 상태로 남겼으며 캡처 네 장은 로컬 `ProjectSrc/QA_Evidence/2026-12-17-stage11`에 보관했다. GameTest 12건은 통과 9건, 조건부 통과 2건, 실패 1건이다.

## 12단계. 실패 재현과 최종 판정

### 실패를 같은 시작 상태에서 재현

1. 체크리스트의 실패·조건부 통과·미검증 행을 모은다. 화면에 영향이 남는 실패, 데이터나 권한 변경 실패, 뒤 명령을 막는 실패를 먼저 확인한다. 당시 확장 SHA와 팩·실험 설정을 맞추고 케이스의 원복 절차를 적용해 시작 상태로 복원한다.
2. 블록 하나와 최소 입력으로 첫 재현을 한다. 게임 기본 명령을 같은 대상·위치·권한에서 실행해 대조한다. 두 번째 케이스에서는 실패 입력 앞뒤에 `say QA12-before`, `say QA12-after` 또는 독립 카운터를 붙여 앞 단계와 후속 명령이 어디까지 실행되는지 본다.
3. 처음 차이가 생긴 지점을 블록 왕복, 생성 명령의 인수·순서, 브릿지 준비, 전송·응답, 실제 상태·출력 중 하나로 기록한다. 실패나 무응답은 같은 조건에서 세 번 시도하고 매번 시간과 게임 상태를 남긴다. 월드나 연결을 새로 열었으면 첫 실행과 반복 실행을 따로 남긴다. 문제가 여러 개면 입력을 하나씩 고정해 서로 다른 재현으로 남긴다.
4. 베타 기능, 다인, 전용 실행 경로가 의심되면 환경 하나만 바꾼다. 안정판↔베타판, P 혼자↔P·Q, MakeCode↔허용된 기본 경로를 짝지어 비교한다. 환경을 맞출 수 없는 경우 필요한 준비나 권한, 현재 확보한 관찰과 남은 작업을 기록한다.
5. 수정본은 SHA·팩 버전을 새로 적는다. 재현 입력을 다시 실행하고 같은 블록의 인수 생략·명시, 정상·오류 또는 전후 명령 실행 중 인접한 분기를 함께 확인한다.

| 재현 항목 | 다시 넣을 입력과 확인할 증거 |
| --- | --- |
| 2단계 WEATHER 지속시간 | `QA-02-026`에서 블록 단위가 틱으로 표시되는지 확인한다. 입력 `600`의 생성 명령은 `weather rain 600`이며, `/time query gametime`으로 실제 지속시간을 대조한다. |
| 2단계 MOBEVENT 조회 출력 | 앞서 성공한 이벤트 ID 하나에 설정과 값 생략 조회를 같은 상태에서 실행한다. 채팅 출력·확장 응답·이벤트 상태를 비교한다. |
| 2·6단계 PLAYERWAYPOINTS | 게임 기본 명령으로 `off`와 `everyone`을 대조한 뒤 안정판과 베타판에서 설정·조회 결과를 각각 기록한다. 시험 뒤 원래 규칙으로 복원한다. |
| 3단계 STRUCTURE LOAD 옵션 검증 | `QA-03-022`·`023`·`025`에서 검증 반환과 브릿지 요청 여부를 기록한다. 회전·반전을 고정하고 뒤쪽 옵션을 하나씩 생략해 재현 조건을 좁힌다. 수정 후에는 명시한 `false`·`0` 유지, 브릿지 완료와 실제 배치를 확인하고 `QA-03-021`·`024`도 다시 시험한다. [3단계 실게임 기록](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#structure-실게임-결과--2026-12-10) |
| 3단계 PLACE 배치 실패 | `QA-03-027`의 `place feature minecraft:undecorated_jungle_tree_feature -1006 92 -965`부터 재현한다. 각 시도 전에 잔디 거치대와 빈 상부 공간을 복원하고 같은 플레이어와 차원에서 채팅(`/` 포함), 행동팩의 직접 `player.runCommand()`(`/` 생략), MakeCode 블록을 차례로 비교한다. 생성·수신된 명령 문자열, 실행 주체의 권한, 예외 또는 `successCount`, 실제 줄기 배치를 기록한다. 직접 호출에서도 재현되면 스크립트 실행 경로를 확인하고, 직접 호출이 성공하면 MakeCode가 생성해 전달한 문자열과 실행 조건을 대조한다. 이후 `QA-03-028`~`030`을 재시험하고 배치에 성공하면 지그소 보존·엔티티 포함·물 채움을 비교한다. [3단계 실게임 기록](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#place-실게임-결과--2026-12-10) |
| 4단계 TP 자기→엔티티 | `QA-04-010`의 `tp @e[tag=qa04m] false`를 재현한다. 이동 대상 생략 상태에서 엔티티 목적지와 충돌 검사 값이 함께 지정되면 실행자 `@s`를 포함하는 형태를 검증한다. `false`·`true`의 실제 이동 결과를 비교하고 좌표 목적지, 명시한 타인 대상, 충돌 검사 생략형도 재시험한다. `EXECUTE RUN`도 같은 TP 생성 로직을 사용하므로 `execute as <시험 대상> at @s run tp @s @e[tag=qa04m] false`에서 EXECUTE가 선택한 대상만 이동하는지 확인한다. 과거 브릿지 검증의 명시형 좌표 이동은 `execute rotated 90 0 run tp @s ^ ^ ^1`이었다. [4단계 실게임 기록](EDUCATION_COMMAND_RUNTIME_QA_STAGE_04_PLAN_KO.md#소환과-이동-실게임-결과--2026-12-11) · [과거 브릿지 시험](VERIFICATION_NATIVE_API_2026-11-11_KO.md#판정-범위) |
| 4단계 EVENT 개체 유형 생략 | `QA-04-029`·`030`에서 태그된 새끼 소와 `minecraft:ageable_grow_up`·`qa4:missing`을 사용한다. 개체 유형 입력을 접은 경우와 `minecraft:cow`를 명시한 경우를 각각 독립 실행해 검증 반환, 브릿지 요청·응답, 외형과 다음 채팅 이벤트 실행 여부를 비교한다. [4단계 실게임 기록](EDUCATION_COMMAND_RUNTIME_QA_STAGE_04_PLAN_KO.md#제거탑승피해이벤트-실게임-결과--2026-12-11) |
| 4단계 TP 충돌 검사 | `QA-04-010`에서 이동 대상을 생략하고 엔티티 목적지와 충돌 검사 값을 입력한다. 생성 명령에 실행자 `@s`가 포함되는지, 좌표가 실제로 목적지로 바뀌는지 확인한다. 충돌 검사 생략형을 대조하고 위치를 원복한다. |
| 5단계 EXECUTE 점수 조건 | `QA-05-022·023`에서 가짜 점수 이름 `"#a"`·`"#b"`가 따옴표에 둘러싸인 생성 명령을 기록한다. 비교와 범위 검사 각각에서 if·unless의 참·거짓과 카운터를 게임 기본 명령과 대조한다. |
| 5단계 중첩 EXECUTE와 공통 전송 지연 | 참·거짓 중첩 조건 각각에 실행 횟수와 앞뒤 표식을 남긴다. 같은 세션에서 별도 묶음으로 SAY 1줄과 26줄을 전송해 시간과 누락 여부를 비교한다. 조건 평가, 응답 코드, 명령 실행, 지연은 각각 기록한다. |
| 6단계 PACKSTACK 재검증 | 이전 양쪽 브릿지에서 68개가 반환된 기록은 실행 경로의 증거로 연결한다. 동일 옵션의 기본 명령과 목록·개수 대조는 6단계 006~011로 판정한다. |
| 7단계 TICKINGAREA 조회 채팅 | `QA-07-006~009`의 현재 차원·전체 차원 목록과 이름·좌표 기준 preload 조회를 같은 시험 영역에서 대조한다. API로 읽은 값은 요청자에게만 브릿지 채팅으로 표시한다. 명령으로 만든 영역의 값을 읽을 수 없으면 해당 기본 조회 명령을 안내하고 조회 불가로 기록한다. 브릿지 완료 응답과 실제 값 표시를 별도로 판정하고, 값이 비어 있는 경우와 조회 불가를 구분한다. |
| 8단계 알레이 애니메이션 옵션 | `QA-08-058`에서 동작과 브릿지 완료를 이미 확인했다. 짧은 비반복 애니메이션과 화면에 구분되는 상태를 써서 상태 전환, 블렌드 0초·0.5초, 종료 조건 꺼짐·켜짐을 한 항목씩 기본 명령과 대조한다. |
| 9단계 대화 미리보기 버튼 명령 | `QA-09-044`용 목표 `qa9_btn044`를 만들고 점수 보유자 `qa9test`를 0으로 설정한다. 6번 버튼에 `scoreboard players add qa9test qa9_btn044 1`과 QA-B 전환을 함께 선언한다. 버튼을 한 번 누르고 QA-B를 확인한 뒤 폼을 닫고 `/scoreboard players list qa9test`로 조회한다. 0은 미실행, 1은 한 번 실행, 2 이상은 중복 실행으로 기록한다. 시험이 끝나면 목표를 제거한다. 현재 버전에서 0 → 0을 재현했고 직접 실행 대조는 1이었다. 미리보기 명령 실행을 수정한 뒤 같은 입력으로 재검증한다. |
| 10단계 최대 인원 변경 | `QA-10-008`에서 블록, 기본 명령, 브릿지 응답 및 `/list`를 각각 비교한다. 40에서 8로 바뀌는지 확인하고 40으로 복원한다. |
| 10단계 WebSocket과 URI | 009는 로컬 수신기 도달 여부를 기본 별칭과 다시 대조한다. 010은 Minecraft 세션을 지원하는 수신기로 연결 완료를 확인한다. 011·013·015는 시험용 링크를 등록한 뒤 조회 미지원 또는 URI 누락 안내, 브릿지 미전송, 메뉴의 링크 유지를 확인한다. 012·014·016은 명시적인 전체 초기화와 URI 지정 설정을 각각 재검증한다. 새 링크 비우기 블록은 기본·이름별 대상에서 따로 실행하고 메뉴 상태를 확인한 뒤 시험 링크를 복원한다. |
| 11단계 스크립트 진단·프로파일러 | 016~019의 시작과 종료를 각각 보존한다. 기본 명령에서 생성된 진단·프로파일 파일 응답과 브릿지 ZERO_RESULT를 대조하고, 수정 후 시작·종료를 별도 재시험한다. |
| 9단계 ABILITY 조회 | `QA-09-031`의 지정 조회는 기본 명령의 실제 값을 확장 결과와 비교한다. `QA-09-032`는 이름 생략 입력이 실게임에서 빈 문자열로 들어오는지 확인하고 검증 오류와 목록 반환을 각각 재현한다. |
| 9단계 Agent 조회 결과 전달 | `QA-09-015~022`의 좌표, 두 블록 상태, 채운 슬롯과 빈 슬롯을 재현한다. 명령 성공 플래그와 실제 결과값을 따로 기록한다. 조회 가능한 API를 확인한 뒤 MakeCode에서 값과 오류를 표시하거나 전달하는 경로를 검증한다. [4번 묶음 실게임 결과](#9단계-4번-묶음-실게임-결과--2026-12-16) |
| 9단계 다이얼로그 미리보기 | 이전 6번 버튼 전환·7개 차단 기록의 버전, 경로, 팩이 일치하는지 확인한다. 같은 월드에서 수정 후 재실행은 046 결과를 따로 남긴다. |

### 조회 결과의 채팅 표시와 MakeCode 반환

| 사용 흐름 | 처리와 검증 |
| --- | --- |
| 일반 명령 블록의 조회 | `list`, `tickingarea list`, `locate`처럼 사람이 확인하는 결과는 브릿지가 요청자 채팅에 표시한다. 값이 없으면 빈 결과를, 값을 읽을 수 없으면 조회 불가와 가능한 기본 조회 명령을 표시한다. |
| 모던 EXECUTE의 게임 조건 | `execute if score`, `if block`, `unless entity`처럼 게임 명령에 포함된 조건은 브릿지가 보낸 명령을 게임에서 평가한다. MakeCode는 기존 실행 응답을 받는다. |
| 모던 EXECUTE의 RUN에 조회 명령 | 게임 조건을 만족한 실행 문맥에서 조회하고 결과를 요청자 채팅에 표시한다. 거짓 조건에서는 실행과 조회 메시지를 모두 건너뛰는지 대조한다. |
| MakeCode에서 읽어 쓰는 조회 | 별도 값 반환 블록이나 MakeCode 조건·계산에서 실제로 소비하는 값만 기존 조회 응답 경로로 돌려준다. 실제 `0`·`false`, 빈 결과, 조회 불가를 구분한다. |

### 통합 브릿지 구현과 검증 순서

교육용 배포는 기존 안정 브릿지와 다이얼로그 미리보기를 하나의 행동팩으로 제공한다. 기준 환경은 Minecraft Education 1.26.32, `@minecraft/server` 2.8.0, `@minecraft/server-ui` 2.0.0이다. UI 리소스팩은 별도 파일로 배포한다. 같은 소스로 베타 빌드를 검증하며, GameTest 등록용 팩은 QA 월드에서 사용한다.

| 순서 | 작업 | 완료 기준 |
| --- | --- | --- |
| 1 | 로컬에서 수정한 RESOURCEURI, TP, WEATHER, EXECUTE 점수 조건을 기존 확장 회귀로 확인하고 UsedThis에서 재검증할 입력을 고정한다. | 관련 기존 회귀를 재사용한다. 실게임 판정은 수정본에서 해당 케이스를 실행한 뒤 갱신한다. |
| 2 | 안정 브릿지 빌드에 다이얼로그 수신기를 포함한다. 기존 실행·조회·미리보기 이벤트를 유지하고 기존 진단을 재사용해 각 수신기의 준비 상태와 팩 버전을 확인한다. 확장이 버튼 명령을 보내면 수신기가 기존 검증·실행 처리를 호출하고 완료 후 씬을 전환한다. | 기존 브릿지 동작을 대표 실행·조회로 대조한다. `QA-09-044`에서 한 번 선택하면 점수는 정확히 1, 다음 씬은 QA-B다. 명령 오류가 발생하면 실패 위치를 표시하고 이미 실행된 명령은 자동 재시도하지 않는다. |
| 3 | 확장의 조회 분류와 행동팩의 채팅 렌더링을 연결한다. 첫 묶음은 TICKINGAREA 006~009와 LOCATE 027~031이다. 단독 블록과 EXECUTE의 RUN 모두 같은 조회 경로를 사용한다. | API에서 실제 읽은 값, 빈 결과·대상 없음, 조회 불가를 채팅에서 구분한다. EXECUTE의 참·거짓, 실행자·위치·차원 변경, 후속 명령을 대조한다. 해당 문맥에서 값을 읽을 수 없으면 기본 확인 방법을 안내한다. |
| 4 | MOBEVENT, ABILITY, GAMERULE 열거값·누락 규칙, Agent 조회, GAMETEST POS, PACKSTACK 상세의 값 출처를 각각 확인한다. | 현재 Education API나 검증된 실행 경로에서 값을 얻을 수 있는 항목은 채팅 표시를 추가한다. ABILITY 전체 조회의 입력 검증과 베타 PLAYERWAYPOINTS 설정·조회 판정은 각각 기록한다. 명시적인 MakeCode 값 반환 블록은 기존 응답 경로를 사용한다. |
| 5 | STRUCTURE LOAD 옵션, EVENT 유형 생략, SCHEDULE 이름 취소의 전송 전 문제와 PLACE, SETMAXPLAYERS, WSSERVER, 스크립트 진단·프로파일러의 실행 차이를 재현한다. | 확장 검증, 수신 응답, 실제 월드 결과에서 처음 차이가 생긴 지점을 기록하고 해당 경로만 보완한다. 수정 범위의 회귀와 실게임 케이스를 다시 실행한다. |

#### 통합 빌드 v0.0.12 로컬 검증

- `ProjectSrc/CBXExecuteBridge`의 안정판과 베타판 v0.0.12에 기존 실행·조회 수신기와 다이얼로그 수신기를 묶었다. 각 변형의 v0.0.11 UUID와 Script API 의존성을 보존하고 `@minecraft/server-ui` 2.0.0을 추가했다. 실게임에서는 확장의 수정본과 해당 월드용 통합 팩을 함께 사용한다. NPC 스타일 화면에 기존 UI 리소스팩 v1.0.1을 적용한다.
- 로컬 모의 테스트에서 버튼 선택 순서대로 명령이 실행되고 씬이 열리는 것을 확인했다. 점수 증가 명령 1회, 명령 실패 시 씬 전환 중단, 버튼 수 제한을 확인했다. 실제 NPC 대화 파일의 출력도 확인했다. 폼 미리보기에서 NPC 전용 `@initiator`를 요구하는 명령은 실행할 수 없다.
- TICKINGAREA 목록·preload 조회와 LOCATE를 채팅 조회로 연결했다. 명령으로 만든 TICKINGAREA, 구조물 검색 좌표, 위치나 차원이 바뀔 수 있는 EXECUTE 문맥의 바이옴 검색은 조회 불가와 기본 명령을 안내한다. 단독 바이옴 검색은 사용 가능한 API의 좌표를 채팅에 표시한다. 기존 명시적 좌표 반환 경로도 유지한다. 모의 테스트는 조건 거짓일 때 표시 생략과 조회 불가 뒤 후속 명령 실행을 확인했다.
- 실게임 QA는 기존 UsedThis와 해당 안정·베타 QA 월드에서 진행한다. 첫 확인은 수신기 준비 상태, 대표 모던 EXECUTE, `QA-09-044`, TICKINGAREA 조회와 LOCATE다. 판정과 증거는 실게임 확인 뒤 갱신한다.

#### v0.0.12 실게임 QA 실행 계획

[상세 실행 절차와 통합 시험 코드](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md)를 사용한다. 이번 재검증 묶음은 [v0.0.12 마감과 다음 작업](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#v0012-재검증-마감과-다음-작업)에 기록했다.

- 기존 안정 QA 맵과 `UsedThis`를 사용한다. 확장 `e1bfb52` 또는 해당 수정이 들어간 커밋, PXT 0.0.30, Education 버전, 안정 행동팩 v0.0.12, 대화 UI 리소스팩 v1.0.1, Beta APIs 끔을 한 번 기록한다. JavaScript에 필요한 기존 시험 함수를 확인하고 블록으로 전환해 입력과 단위를 대조한다. JavaScript로 돌아온 뒤 같은 호출이 유지되는지 확인한다.
- 첫 세 묶음은 호스트 한 명으로 실행한다. 묶음마다 공통 준비를 재사용하고 케이스별 실행과 결과를 기록한다. 다음 시험에 필요하지 않은 시험용 목표·영역·링크를 원복한다.

| 묶음 | 실행 순서 | 통과 기준과 원복 |
| --- | --- | --- |
| 1. 수신기와 기존 동작 | 게임 채팅에서 `/scriptevent cbxp4o2h:ping qa12`, `/scriptevent cbxq4:ping qa12`, `/scriptevent cbxlivedialogue:ping qa12`를 차례로 입력한다. UsedThis에서 `execute if entity @s run say QA12_EXECUTE_OK`에 해당하는 모던 EXECUTE 블록과 접속자 조회를 각각 한 번 실행한다. | 실행·조회 PING과 대화 PONG v0.0.12를 확인한다. EXECUTE 표식이 한 번 표시되고 접속자 목록은 기본 `/list`와 일치한다. 수신기 응답이 없거나 버전이 다르면 활성 팩과 확장 커밋부터 확인한다. |
| 2. 대화 버튼 명령 | `QA-09-044`에서 점수 목표 `qa9_btn044`의 `qa9test`를 0으로 두고 `qa9dialoguepreview 44`로 대화를 연다. 6번을 한 번 누르고 QA-B를 닫은 뒤 점수를 조회한다. 정상 사례가 끝나면 명령 실패와 대화 취소를 각각 대조한다. | NPC 스타일 UI에서 6개 버튼이 보이고 정상 선택에서 QA-B와 점수 1을 확인한다. 실패 시 해당 명령 위치가 표시되고 다음 씬이 열리지 않는다. 취소 시 점수는 그대로다. 시험용 목표를 제거한다. |
| 3. 조회 채팅 | `qa7area 6~9`, `qa6search 27·28`, `qa6search 29 1·2`, `qa6search 31`을 개별 실행한다. 모던 EXECUTE의 참·거짓과 위치·차원 변경 변형에서 같은 조회를 실행하고 마지막 SAY를 대조한다. | API 값이 있으면 실제 값을, 값에 접근할 수 없으면 정확한 기본 명령을 표시한다. 거짓 조건은 조회 메시지를 건너뛰고, 조회 불가가 후속 명령을 막지 않는다. 명령으로 만든 TICKINGAREA 영역은 조회 후 유지되는지 확인하고 시험 영역만 정리한다. 수신자 분리 확인이 필요할 때 두 번째 플레이어를 참여시킨다. |
| 4. 확장 수정분 재검증 | `QA-05-022·023`의 `qa5if`·`qa5unless`, `QA-04-010`의 `qa4 10`, `QA-02-026`의 `wqrain`, `QA-10-011~016`의 `qa10uri`를 사용한다. 링크 비우기 블록은 기본·이름별 대상을 추가 대조한다. | 점수 이름 인용 후 참·거짓과 카운터가 일치하고, TP는 대상 위치로 이동하며, WEATHER의 600 입력은 600틱이다. URI 조회·공란에서 시험 링크가 유지되고 명시적 설정·비우기·초기화마다 예상 상태를 확인한다. URI 초기화 전에는 QA용 링크만 등록됐는지 확인한다. 위치·날씨·시험용 링크를 정리한다. |
| 5. 베타 비교 | 안정 묶음이 끝난 뒤 기존 베타 QA 맵에서 베타 행동팩 v0.0.12, Beta APIs 켬을 확인한다. `qa6search 27`의 채팅 표시와 `qa6search 30`의 기존 좌표 반환을 같은 출발점에서 비교한다. PLAYERWAYPOINTS 설정·조회 비교는 별도 재현으로 기록한다. | 지원되는 좌표 출력과 기존 값 반환을 따로 확인한다. 베타 월드의 관찰값으로 안정판 기능을 판정하지 않는다. 설정을 변경한 케이스는 시작값으로 복원한다. |

각 묶음 뒤 체크리스트에 기존 QA ID, 사용한 입력, 브릿지 응답, 채팅 또는 월드 상태, 원복을 남긴다. 정상 흐름은 대표 캡처를 남기고 실패 지점과 재개 ID는 별도로 기록한다.

### 대표 통합 흐름

| 흐름 | 시험 입력과 확인할 결과 | 원복 |
| --- | --- | --- |
| 조회값으로 후속 실행 | P에 시험 태그와 점수 7 기록 → 목록·값 조회 → 모던 EXECUTE 조건으로 표식 1회 및 순서 확인 | 태그·점수·표식 제거 |
| 무응답과 실행 결과 대조 | 브릿지 준비 → 단일 SAY → SAY 26개에서 처음과 마지막 표식 확인 → 거짓 조건 뒤 표식만 이어서 대조 | 시험 카운터 초기화 |
| 함수 예약과 화면 효과 | 2초 예약의 시험 함수에서 표식과 효과 실행 → 예약 한 건을 취소하고 표식이 없음을 확인 | 남은 예약과 효과 정리 |
| NPC 전환과 실행 경로 | 같은 QA 월드에서 폼의 6번 버튼으로 씬 이동 → 본문 변경 후 재실행 → 별도 NPC 버튼의 Agent 레버 동작을 MakeCode와 대조 | 레버·씬·프로젝트 복원 |
| 이벤트와 차단 | RAW SAY → 등록된 SCRIPTEVENT → 차단된 RELOAD 블록 → 마지막 SAY. 수신 횟수, 팩의 유지, 마지막 표식의 결과 확인 | 수신 카운터 초기화 |

### 시간 기록과 종료 조건

- 브릿지는 클라이언트 실행 시작, 준비 완료 표시, 명령 전송, 응답 수신, 실제 상태 확인 시각을 기록한다. 준비 지연과 전송·응답 지연을 구분한다. 조회 요청·결과 읽기 사이 대기 시간도 기록한다. 시각을 직접 확인할 수 없는 구간은 관찰 범위를 함께 적는다. 실게임 전수 검증을 마칠 때 기준값을 확정하고, 이후 같은 조건의 최적화 결과와 비교한다.
- 결과 한 건에 **케이스 ID, 날짜/시각, 확장 SHA·PXT 버전, Education 버전·OS, 월드·차원·좌표, 활성 팩 및 Beta APIs, 실행자·대상·실행 경로, 시작 상태, 실제 블록 입력과 생성 명령, 기본 명령 대조 결과, 응답·게임 결과, 증거 경로, 원복 결과**를 기록한다.
- 최종 보고에는 2~11단계의 통과·조건부 통과·실패·미검증 집계, 안정판과 베타판의 지원 범위, 수정할 항목, 재현 입력, 재시험과 남은 환경 조건을 넣는다. 기존 증거는 확장·게임·팩·실험 기능·실행 경로가 같은 항목에만 연결한다. 6~11단계의 227개 케이스가 체크리스트에서 빠짐없이 집계되면 해당 범위의 판정을 마감한다.

### DIALOGUE OPEN의 연결 NPC 표시 실게임 QA

`CBX QA`의 기존 `UsedThis`에서 확장 `676bf17`, 안정판 브릿지 v0.0.24, 대화 UI 리소스팩 v1.0.2로 시험했다. 활성 월드의 리소스팩 연결이 v1.0.2인지 확인했고, 브릿지 수신기는 `PONG v0.0.24`로 응답했다.

| 입력 | 브릿지 응답과 실제 화면 | 판정 |
| --- | --- | --- |
| `qa24npc 1` | `r27193619_4`에서 `RECEIVED → OPEN_REQUESTED → SELECTED → OPEN_REQUESTED → CLOSED`. `QA24Guide`가 PREVIEW 아래에 표시되고 다음 장면에서도 유지됐다. | 통과 |
| `qa24npc 2` | `r27193619_3`에서 미리보기와 다음 장면이 열리고 두 화면 모두 `minecraft:armor_stand`가 표시됐다. ID가 단어 중간에서 줄바꿈되고 카드 폭을 벗어났다. | 기능 통과, UI 보완 |
| `qa24npc 3` | `r27193619_1`에서 NPC를 지정하지 않은 미리보기가 열렸으며 이름 줄이 비어 있었다. | 통과 |

- 첫 NPC 시험 `r27193619_2`의 `NPC_TARGET_REQUIRES_ONE_ENTITY`는 시험 태그 뒤에 여분의 문자가 붙은 상태에서 발생했다. 정확한 태그를 추가하고 기본 `/testfor`와 `/execute as … run tag @s list`로 대조한 뒤 재시험했다.
- 일부 요청의 화면 표시까지 지연이 관찰됐다. 구간별 시간은 측정하지 않았다. 이번 범위는 JavaScript 실행과 실게임 표시이며 커스텀 엔티티 ID와 정적 외부 씬은 별도로 시험하지 않았다.
- `UsedThis`에는 시험 핸들러를 남겼다. 시험 거치대는 제거했다. 시험 NPC `QA24Guide`는 제거 명령에 응답하지 않아 월드에 남았다.

#### 긴 이름과 지연 진단 재시험

안정판 브릿지 v0.0.25와 대화 UI v1.0.3을 `CBX QA`에 적용한다. 기존 `UsedThis`의 `qa24npc 1~3`을 재사용한다. 새 월드나 프로젝트는 필요하지 않다. `qa24npc 1`은 `cbxqa24_named` 태그가 붙은 NPC, `qa24npc 2`는 `cbxqa24_id` 태그가 붙은 엔티티가 각각 한 개 필요하다.

- `/scriptevent cbxlivedialogue:timing on`으로 켠 뒤 각 요청을 한 번씩 보낸다. 요청 ID별 `OPEN_REQUESTED`의 `begin`, `commit`, `ready`, `show`를 기록한다. `commit−begin`은 조각 수신, `ready−commit`은 데이터 처리와 대상 조회, `show−ready`는 첫 창 열기 시도까지의 대기다. 창이 실제로 화면에 보인 시점도 따로 기록한다. 콘텐츠 로그의 같은 요청 ID에서 `UserBusy`와 재시도 횟수를 확인한다. 채팅을 바로 닫는 경우와 잠시 열어 두는 경우를 대조한다. 종료 후 `/scriptevent cbxlivedialogue:timing off`로 끈다.
- 짧은 이름, 긴 한글·영문 이름, 이름 없는 엔티티 ID의 표시를 대조한다. 카드 안에서 최대 두 줄이어야 하며 긴 표시에는 말줄임표가 있어야 한다. 다음 장면에서도 같은 이름 표시가 유지되는지 확인한다.
- 로컬 회귀에서 줄바꿈과 말줄임, 다음 장면으로의 표시 유지, 진단 켬·끔, `UserBusy` 재시도를 확인했다. 기존 30틱 대기는 유지했으며 새 팩의 실제 화면 너비와 지연은 실게임에서 확인한다.

##### CBX TEST 실게임 결과

사용자가 준비한 `CBX TEST`에서 Education 1.26.32와 기존 `UsedThis`로 진행했다. 처음에 두 활성 팩 목록이 비어 있었고 스크립트 이벤트 전송 안내만 나왔다. 월드를 저장하고 안정판 브릿지 v0.0.25와 대화 UI v1.0.3을 연결했다. 재진입 후 설정 파일에서 두 버전을 확인했고 브릿지가 `PONG v0.0.25`로 응답했다.

| 요청 | 화면 결과 | BEGIN → COMMIT → READY → 첫 SHOW |
| --- | --- | --- |
| `qa24npc 3` · `r933173539_1` | NPC 이름 줄이 비어 있는 미리보기 | 8454 → 8470 → 8470 → 8500 |
| `qa24npc 1` · `r933173539_2` | 이름 붙인 거치대의 `마을 안내원 / 테스트 긴…`이 카드 안에 표시되고 다음 장면에서도 유지 | 8971 → 8986 → 8986 → 9016 |
| `qa24npc 1` · `r933173539_3` | 이름 붙인 거치대의 `Forest / Welcome…`이 카드 안에 표시 | 11444 → 11460 → 11460 → 11490 |
| `qa24npc 2` · `r933173539_4` | 입력 55초 후에도 창이 없었다. 약 65초 시점에 채팅을 열어 `BEGIN`을 확인했다. 이후 `BUSY_TIMEOUT`으로 종료됐다. | 14593 → 14607 → 14607 → 14637 |
| `qa24npc 2` · `r933173539_5` | 채팅을 다시 열지 않고 재시험했다. 입력 약 0.6초 시점에 `BEGIN`, 약 8.2초 시점에 `minecraft: / armor_s…`를 카드 안에서 확인했다. | 15012 → 15025 → 15025 → 15055 |

다섯 요청 모두 조각 수신에 13~16틱, 수신 완료부터 대상 확인까지 같은 틱, 준비 완료부터 첫 열기 시도까지 30틱이었다. NPC 미지정 요청은 채팅 입력 뒤 30초 시점까지 화면이 보이지 않았고, 약 60초 시점에 화면을 확인했다. 그 사이 다른 시험 준비로 채팅을 열고 닫았다. 긴 이름 두 건의 화면은 채팅 입력 후 약 8~9초 시점의 캡처에서 확인했으며 실제 표시 순간은 확인하지 못했다. 첫 ID 요청은 약 7초 시점까지 HUD에 입력만 보였고 `BEGIN`이 보이지 않았다. 약 65초 시점의 채팅 기록에는 `BEGIN`까지 있었으나 실제 수신 순간은 확인하지 못했다. 채팅을 연 채 상태를 확인한 동안 폼 재시도는 `BUSY_TIMEOUT`에 도달했다. 시험용 거치대 세 개를 제거하고 `TIMING off`를 확인했다.

##### 첫 수신 이전 지연 재현

같은 `CBX TEST`, `UsedThis`, 브릿지 v0.0.25 및 UI v1.0.3에서 월드와 팩을 교체하지 않고 이어서 시험했다. 요청마다 한 번만 입력했고 확인 시각은 화면 캡처를 마친 시점의 근삿값이다.

| 입력 | 실시간 화면 관찰 | 브릿지 기록 |
| --- | --- | --- |
| 게임 기본 채팅 `/scriptevent cbxlivedialogue:probe qa25_resume` | 입력 후 약 0.5초 안에 `RECEIVED`, 약 12.4초 시점에는 시험 팝업이 보였다. | `RECEIVED → OPEN_REQUESTED → CLOSED` |
| `qa24npc 3` · `r933173539_6` | 약 11.5초 시점에 미리보기 화면이 보였다. | 208377 → 208386 → 208386 → 208416, 첫 수신부터 첫 열기 시도까지 39틱 |
| 같은 `qa24npc 3` · `r933173539_7` | 약 30초에도 창이 없었고, 약 45초의 전체 채팅 기록에도 입력만 있었다. 약 56초에 `BEGIN`과 `RECEIVED`, 약 67초 시점에 창을 확인했다. | 210212 → 210223 → 210223 → 210253, 첫 수신부터 첫 열기 시도까지 41틱 |

느린 케이스는 `BEGIN` 이전 구간부터 지연됐다. 첫 수신 뒤 조각 집계는 11틱이며 고정 대기는 30틱이었다. 다음 분리 시험은 MakeCode의 채팅 핸들러 시작, 대화 데이터 직렬화 완료, 첫 `player.execute` 호출 직전을 기록해 브릿지의 `BEGIN` 도착과 대조한다. 기본 팝업 한 건은 경로 비교용이며 전체 표시 속도를 대표하지 않는다. 팝업을 모두 닫고 `TIMING off`를 확인했다.

사용자도 게임 채팅에서 직접 브릿지 명령을 입력했을 때 즉시 응답했다고 확인했다. 활성 팩 확인과 직접 명령 대조는 완료로 기록한다. 대화 기능과 이름 표시는 실게임 검증을 마쳤다. MakeCode를 거치는 요청의 첫 수신 전 간헐 지연은 원인과 네트워크 영향이 미확정인 상태로 남긴다. 재발 시 기존 `UsedThis`에서 `player.say` 한 건과 `player.execute`를 통한 브릿지 `ping` 한 건만 먼저 대조한다. 이번 마감에서 실행 코드와 팩은 변경하지 않았다.
