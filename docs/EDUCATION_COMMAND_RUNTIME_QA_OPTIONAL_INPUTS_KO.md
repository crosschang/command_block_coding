# 선택 입력 수정 재검증

Dive에서 기존 `CBX QA` 월드와 `UsedThis`만 사용한다. 확장 버전 `0.0.31`과 커밋 `9cab029`의 변경이 반영됐는지 확인한다. 안정 브릿지와 리소스팩은 현재 설정을 사용한다. 기존 `qa12` 시험 코드가 있으면 유지한다.

1. `UsedThis`의 JavaScript에서 `qaoptready`를 검색한다. 없으면 [재검증 코드](../tests/EDUCATION_COMMAND_RUNTIME_QA_OPTIONAL_INPUTS_MAIN.ts)를 끝에 한 번 추가한다.
2. JavaScript → 블록 → JavaScript로 전환한다. EVENT의 개체 유형, SCHEDULE의 함수 이름, ABILITY의 능력 이름이 생략형과 빈칸형에서 어떻게 표시되는지 확인한다. 왕복 후 빈 문자열이 생략형으로 바뀌거나 회색 JavaScript 블록이 나타나면 실제 코드나 블록 모양을 기록한다. 두 형식이 하나로 바뀌면 실제 빈 문자열 경로는 별도 표시하고, 필요하면 왕복 결과를 기록한 뒤 JavaScript에서 그 호출만 복원해 실행한다.
3. 실행 후 게임 채팅에 `qaoptready`를 입력해 `QAOPT_READY`를 확인한다. 각 입력은 한 번만 실행하고, 15초 안에 응답이 없으면 최대 120초까지 관찰한다. 자동 재전송 없이 요청 ID, 최종 ACK, `RETURN` 표식, 게임에서 보인 결과를 기록한다. 요청 ID가 없으면 전송 여부를 미확인으로 남긴다.

## 1. EVENT · QA-04-029·030

기존 A 구역 `8 220 30`이 비어 있는지 확인한다. 각 입력 전에 다른 개체와 겹치지 않는 곳에 시험용 새끼 소를 한 마리 준비한다. 같은 이름의 소가 이미 있으면 대상 식별부터 확인한다.

```text
/summon minecraft:cow 8 220 30 0 0 minecraft:entity_born QAOPTCalf
/tag @e[type=cow,name=QAOPTCalf,x=8,y=220,z=30,r=2,c=1] add qaopt_calf
/testfor @e[type=cow,tag=qaopt_calf]
```

| 채팅 입력 | 개체 유형 | 기대 결과 |
| --- | --- | --- |
| `qaoptevent 1` | 생략 | 성장 이벤트 적용, 성체 확인 및 `RETURN` |
| `qaoptevent 2` | 빈 문자열 | 성장 이벤트 적용, 성체 확인 및 `RETURN` |
| `qaoptevent 3` | 생략 | 없는 이벤트에 대한 `ZERO_RESULT`, 새끼 유지 및 `RETURN` |
| `qaoptevent 4` | 빈 문자열 | 없는 이벤트에 대한 `ZERO_RESULT`, 새끼 유지 및 `RETURN` |

한 건씩 외형을 확인하고 `/kill @e[type=cow,name=QAOPTCalf,tag=qaopt_calf]`로 시험 개체만 제거한다. 다음 건에는 새로 소환한 새끼 소를 쓴다.

## 2. ABILITY · QA-09-032

`/ability @s`로 기본 채팅의 능력 목록을 확보한다. `qaoptability 1`은 생략형이고 `qaoptability 2`는 빈 문자열이다. 각 입력에서 `ABILITY_QUERY_INVALID` 재발 여부, 브릿지 응답과 `RETURN`, 확장에서 실제 목록을 표시했는지를 기록한다. 게임 기본 명령의 목록과 확장의 출력은 따로 기록한다. 조회만 실행하므로 원복할 상태가 없다.

## 3. SCHEDULE · QA-07-028

`qaoptschedule 1`은 함수 인수 생략형이고 `qaoptschedule 2`는 빈 문자열이다. 검증 오류 `SCHEDULE_FUNCTION_INVALID`가 사라지고 요청이 들어가는지 확인한다. 예약이 실제로 대기 중일 때만 취소 효과를 판정한다.

- 효과 검증에는 기존 `CBX Stage 07 QA v1.0.0` 팩의 `qa7/mark_a`, `qa7/mark_b`, `cbx_qa7_runs`를 재사용한다. 다른 틱 영역과 겹치지 않는 별도의 먼 청크에서 대상 `qaopt_a`와 대조 `qaopt_b`를 준비한다. 같은 위치에 두 영역을 만들지 않는다.
- 기존 7단계 절차에 따라 기본 명령으로 두 이름에 각각 A·B 함수를 예약한다. 취소 직전 `/scoreboard players list A`와 `/scoreboard players list B`에서 둘 다 0이며 표식이 안 나온 것을 확인한다. 이미 실행됐다면 그 입력의 취소 효과는 보류한다.
- 각 변형을 독립적으로 준비해 한 번 실행한 뒤 두 청크를 로드한다. A=0·B=1이면 통과다. 팩이나 대기 상태를 확보하지 못하면 이 항목은 전송 검증까지만 수행한다. 예약 없이 나온 `ZERO_RESULT`는 취소 효과를 입증하지 않는다.
- 시험에 추가한 이름의 예약과 틱 영역만 정리한다. 기존 점수판이나 팩 설정이 있었다면 값을 복원하고, 이번에 만든 목표만 제거한다.

| 채팅 입력 | 블록 왕복 | 요청 ID · 응답 | 반환 표식 | 게임 결과 · 원복 |
| --- | --- | --- | --- | --- |
| 각 입력을 한 줄씩 기록 | 생략·빈칸 표시 | 또는 미확인 | 있음·없음 | 외형·출력·A/B 및 원복 |

## 2026-12-19 실게임 결과

출처는 Dive 결과 파일 `CBX_Optional_Inputs_QA_2026-12-19.rtf`다. `CBX QA`의 `UsedThis`에서 코드를 한 번 추가해 JS → 블록 → JS 왕복과 `QAOPT_READY`를 확인했다. 왕복한 JS에서 생략과 빈 문자열이 유지됐다. 블록별 입력 모양은 미확인이다. 각 입력은 1회 실행했고 15초 이내에 결과를 관찰했다.

| 입력 | 요청 및 최종 응답 | 실제 결과 |
| --- | --- | --- |
| `qaoptevent 1` | `q393376_1`, `ACK_DONE`, `RETURN` | 생략형에서 새끼 소가 성체로 성장. 시험 개체 제거. 통과. |
| `qaoptevent 2` | `q393376_2`, `ACK_DONE`, `RETURN` | 빈칸형에서 새끼 소가 성체로 성장. 시험 개체 제거. 통과. |
| `qaoptevent 3` | `q393376_3`, `ACK_ZERO_RESULT`, `RETURN` | 생략형에서 없는 이벤트를 적용하지 않았고 새끼 외형 유지. 시험 개체 제거. 통과. |
| `qaoptevent 4` | `q393376_4`, `ACK_ZERO_RESULT`, `RETURN` | 빈칸형에서 없는 이벤트를 적용하지 않았고 새끼 외형 유지. 시험 개체 제거. 통과. |
| `qaoptability 1` | `ABILITY_QUERY_INVALID`, 요청 ID 없음, `RETURN` | 생략형 검증 차단. 실패. |
| `qaoptability 2` | `q393376_5`, `ACK_DONE`, `RETURN` | 빈칸형 실행 성공. 확장 채팅의 능력 목록 표시는 미충족. 기본 `/ability @s`에서 `mayfly`, `mute`, `worldbuilder` 확인. |
| `qaoptschedule 1` | `SCHEDULE_FUNCTION_INVALID`, 요청 ID 없음, `RETURN` | 준비 시 A=B=0. 로드 후 A=1·B=1로 생략형 취소 실패. |
| `qaoptschedule 2` | `q163920_1`, `ACK_DONE`, `RETURN` | 별도 예약 준비 시 A=B=0. 로드 후 A=0·B=1로 빈칸형 취소 통과. |

이번 시험은 SCHEDULE과 ABILITY의 **생략형 실패**를 재현했다. 두 블록의 공개 함수에서 인수를 넘기지 않았을 때 검증기에 도달하는 값부터 확인한다. 빈 문자열은 수정된 정규화 분기를 거쳤고, 브릿지 응답과 SCHEDULE의 게임 결과도 확인됐다. ABILITY의 목록 표시와 블록 입력 모양은 별도 확인 항목으로 유지한다.

원복 후 시험 틱 영역은 0/10, 기존 목표의 A/B는 0/0이었다. 호스트 위치를 복원했고 임시 Stage 07 팩을 다시 비활성화했다. 소 제거로 생긴 드롭은 보고 시점에 남아 있었다. 팩 제거 과정에서 로컬 사본 `CBX QA (1)`이 생겨 기존 월드만 사용한다는 규칙에서 이탈했다. OneDrive 업로드는 400 오류 5회가 발생해 클라우드 최신 상태는 미확인이다.

### 생략형 실패 원인

`scheduleAreaClearNamed`의 `functionId.defl="lesson/init"`과 `abilityQuery`의 `ability.defl="mayfly"`가 원인이다. 공식 PXT의 주석 파서는 두 `.defl` 값을 명시적 기본 인수로 등록한다. 공개 함수 선언에 TypeScript 초기값이 없으면 PXT는 생략한 자리에 `parseInt`로 계산한 값을 채운다. 두 문자열은 숫자로 바뀌지 않아 `NaN`으로 전달된다. 확장은 이를 존재하는 잘못된 인수로 판단해 각각 `SCHEDULE_FUNCTION_INVALID`, `ABILITY_QUERY_INVALID`를 반환한다. [PXT 주석 파서](https://github.com/microsoft/pxt/blob/master/pxtlib/shared/commentattrs.ts#L104) · [PXT 컴파일러 기본 인수 처리](https://github.com/microsoft/pxt/blob/master/pxtcompiler/emitter/emitter.ts#L2350)

공식 PXT 파서와 컴파일러의 기본값 변환 규칙을 사용해 두 공개 함수 호출을 로컬에서 재현했다. `NaN` 입력은 게임 보고와 같은 검증 오류를 냈다. 명시적 빈 문자열과 `undefined`는 각각 `schedule on_area_loaded clear tickingarea qaopt_a`와 `ability @s`를 생성했다. 기본값을 빈 문자열로 바꾸는 경우에는 PXT의 확인한 경로에서 `undefined`가 전달됐다. 두 선택 칸의 `.defl`을 빈 문자열로 수정했다. 로컬 회귀 시험에서는 생략형·빈칸형·유효한 이름을 지정한 입력의 명령 생성과 잘못된 이름의 거절을 확인했다. Education에서는 `qaoptschedule 1`과 `qaoptability 1`을 다시 실행하고 유효한 이름을 지정한 대조 입력을 추가로 확인한다.

### PXT 0.0.32 생략형 재시험

확장 수정 커밋은 `ae7b268`이다. Dive 화면에서 두 블록의 선택 칸이 접혀 있었고, JS 왕복 후에도 인수 생략이 유지됐다. `qaoptready`에 `QAOPT_READY`가 표시됐다.

| 입력 | 응답 및 판정 |
| --- | --- |
| `qaoptability 1` | `q443000_1`, `DONE`, `ACK_DONE`, `RETURN`. `ABILITY_QUERY_INVALID`가 재발하지 않아 생략형 실행은 통과했다. 기본 `/ability @s`는 `mayfly`, `mute`, `worldbuilder`를 표시했으며 확장에서는 목록이 표시되지 않았다. |
| `qaoptschedule 1` | `q443000_2`, `ZERO_RESULT`, `ACK_ZERO_RESULT`, `RETURN`. `SCHEDULE_FUNCTION_INVALID`가 재발하지 않아 생략형 전송은 통과했다. `qa7/mark_a`와 `qa7/mark_b`가 없어 대기 예약을 준비하지 못했으며 A·B는 각각 0이었다. 생략형의 실제 취소 효과는 미판정이다. 이전 시험에서 빈칸형의 실제 취소는 확인했다. |

이번 시험에서 시험용 예약·영역·점수와 팩 상태는 바뀌지 않았고 월드 사본도 생성되지 않았다. 다음 효과 검증은 기존 QA 월드에서 두 시험 함수를 사용할 수 있을 때 `qaoptschedule 1` 한 건으로 진행한다. 취소 전 대기 예약 두 건과 A=0·B=0, 로드 후 A=0·B=1을 확인한다.

### 생략형 취소 효과 시험 및 B 중복 실행

Dive가 A·B 예약을 각각 한 번 등록했고 게임이 두 등록을 수락했다. 시작 점수는 A=0·B=0이었다. `qaoptschedule 1` 요청 `q691722_1`의 `DONE`, `P402D_ACK_DONE` (`native_command`, `poll=1`), `QAOPT_SCHEDULE_1_RETURN`을 확인했다.

로드 후 `QA7 MARK A`는 없었고 `QA7 MARK B`와 서버의 B 함수 실행 완료 메시지는 각각 두 번 표시됐다. 점수는 A=0·B=2였다. 팩의 `qa7/mark_b`는 실행할 때마다 B를 1 올린다. A의 취소 효과는 확인됐고 B가 한 번이어야 한다는 전체 통과 기준은 충족하지 못했다. B의 중복 원인은 미확인이다. 시험 후 두 이름의 남은 예약 없음, 틱 영역 0/10, 점수 A=0·B=0을 확인했다. 팩 설정은 유지됐다.

재시험 전 두 시험 함수에만 범위를 한정해 `/schedule clear qa7/mark_a`와 `/schedule clear qa7/mark_b`를 실행하고 결과를 기록한다. 새 예약을 한 건씩 등록하고 `qaoptschedule 1`을 한 번 실행한다. A 영역을 먼저 로드해 점수를 확인하고, 그 뒤 B 영역을 로드해 점수와 표식을 다시 확인한다. B가 다시 두 번 실행되면 동일한 준비와 로드 순서에서 게임 기본 `/schedule on_area_loaded clear tickingarea qaopt_a`를 별도로 대조한다.

### 생략형 취소 효과 재시험 통과

Dive 재시험에서 시작 전 `/schedule clear`를 두 시험 함수에 각각 실행했으며 제거된 예약은 없었다. A 영역을 먼저 로드한 뒤 A=0·B=0, B 영역을 로드한 뒤 A=0·B=1을 확인했다. 생략형에서 A 예약만 취소되고 B가 정확히 한 번 실행되어 `QA-07-028`의 취소 효과를 통과로 판정한다. B 중복이 재현되지 않아 기본 명령 대조는 생략했다. 틱 영역 제거와 점수 원복을 완료했다.

사용자는 첫 시험 전에 `/schedule on_area_loaded add tickingarea qaopt_a qa7/mark_a`와 `/schedule on_area_loaded add tickingarea qaopt_b qa7/mark_b`를 각각 실행한 뒤 월드를 나갔다가 다시 열었다고 확인했다. 첫 시험에서 같은 예약을 다시 등록하기 전에 기존 예약은 확인하지 않았다. 재입장 후 기존 예약이 유지됐다면 같은 이름의 A 예약은 함께 취소되고 B 예약은 두 번 실행될 수 있어 A=0·B=2 관찰과 일치한다. 재입장 직후 큐 상태는 미확인이다. 이후 재시험에서 제거된 예약이 없었다는 결과는 첫 시험의 실행과 정리 이후 상태다.
