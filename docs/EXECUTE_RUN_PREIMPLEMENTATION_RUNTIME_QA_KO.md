# 누락 RUN 블록 및 하위 동작 — 구현 전 인게임 QA 요청서

작성일: 2026-12-29 (KST)  
상태: **시험 요청 / 인게임 미실행**  
확장자 기준: `ea5ab2141ab8c72a8e7b6d3b91c815f729cb0472`의 `pxt.json` v0.0.44  
행동팩: 기존 CBX Bridge v0.0.28 유지(실제 적용 버전·SHA는 QA 담당자가 확인).  
대상: Minecraft Education, CBX QA 월드의 복제본, MakeCode `UsedThis`의 시험용 복제본.

## 1. 목적 및 변경 금지

[RUN 전수 조사](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md)에서 확인한 현재 공개 RUN 값 84개를 기준으로, 누락 후보 14개(조회 5개·영역/예약 9개) 및 기존 교육용 명령의 하위 동작을 실제 실행으로 확인한다. 기존 COMMAND 블록이 작동했다는 근거만으로 EXECUTE RUN 지원을 확정하지 않는다.

- 이번에는 신규 RUN 값·블록·AST·Compiler·Validator·Bridge·행동팩·리소스팩을 수정하지 않는다. PXT 버전 및 릴리즈도 변경하지 않는다.
- QA 담당자는 실제 Education 버전(기존 대화의 26.34는 예상 환경이지 확인 결과가 아님), OS, 적용 확장자 버전/커밋, 행동팩 버전/파일 해시 확인 가능 여부, 참여 인원 및 시험 월드를 기록한다. Bedrock 일반판/Preview 결과는 Education 결과와 분리한다.
- LANG 언어 연결 및 라이브 DIALOGUE의 initiator 결속 회귀는 독립 작업으로 남긴다. 이번 RUN QA가 그 문제를 해결했다는 뜻이 아니다.
- 사용자의 원본 월드·수업·다른 앱은 건드리지 않는다. 원본 프로젝트와 월드 백업 후 복제본에서 진행하고, 기존 이벤트·시작 블록·인벤토리·게임 설정을 보존한다. 복제 또는 복원이 불가능하면 해당 변경 시험 BLOCKED. 사용자 승인 없는 전체 제거·프로젝트 초기화 금지.

## 2. 모든 사례 공통 절차

아래 명령은 **현재 확장자 Compiler의 출력 형태**에 따라 작성한 후보이며 Education에서의 지원을 미리 보장하지 않는다. 실제 좌표·이름·함수 ID·URL 등은 안전한 시험용 값으로 치환한 뒤 기록한다. 꺾쇠로 표시된 자리 표시자나 대괄호로 설명한 선택 인수를 문자 그대로 입력하지 않는다.

1. **N0 (바닐라 단독)**: 게임 채팅에서 해당 명령을 실행하고 원래 효과/조회값을 확인한다. 실행 권한, 차원, 실행 전 상태를 기록한다. 부작용이 있는 명령은 반드시 시험 fixture(재현용 임시 데이터)를 준비한다.
2. **N1 (바닐라 RUN)**: 동일한 조건에서 `/execute as @s at @s run <명령>`으로 실행한다. 예: `/execute as @s at @s run list`. 채팅과 달리 커맨드 블록에서 `@s`가 플레이어가 아닐 수 있으므로 별도로 재현하는 경우 시험 플레이어를 명시하여 `as`와 `at`을 지정한다. 원래 상태를 복원한 뒤 N0와 대조한다.
3. **C (기존 MakeCode C자형 RUN)**: 시험용 채팅 이벤트 내에서 EXECUTE C자형 → AS 자기 자신 → AT 자기 자신 → RUN C자형에 해당 **일반 COMMAND 블록**을 넣고 동일 인수를 설정한다. 기존 API는 `ExecuteC.execute`, `ExecuteC.asEntity`, `ExecuteC.atEntity`, `ExecuteC.runC`이다. 새 원블록용 RUN 값은 만들지 않는다. 생성 문자열(가능하면 기존 Preview로 확인), 브릿지 요청/응답 및 게임 실제 결과를 모두 확인한다. 기존 C자형 RUN 내에서 해당 블록을 사용할 수 없거나 비실행 진단이 나타나면 우회 구현하지 않고 기록한다.
4. **S (스코프/대조군)**: 적어도 조회 5종에서 동일한 RUN을 참 조건과 거짓 조건으로 비교한다. 예: `/execute as @s at @s if entity @s run <명령>` 대 `/execute as @s at @s unless entity @s run <명령>`. C자형에서도 대응되는 조건을 사용하고 거짓일 때 실제 조회·실행이 일어나지 않는지 확인한다. 두 시험 플레이어가 준비되면 AS/AT/차원을 바꿔 데이터의 조회 대상·결과 수신자가 섞이지 않는지 확인한다. 한 명뿐이면 멀티플레이 미검증으로 남긴다.
5. **판정**: N0/N1/C/S를 각각 PASS, FAIL, MIXED(부분 확인), BLOCKED(환경·권한·선행조건 부족), NOT_RUN으로 기록한다. DONE/RECEIVED/명령 수락/컴파일 성공만으로 실제 효과 PASS 처리하지 않는다. 조회에서는 실제 값(정확성·출처·범위)을 분리하며 거짓 조건에 응답이 없는 경우 실행 결과와 UI 응답을 구분한다. 오류·타임아웃은 로그와 캡처 보존, 안전 상태 확인 후 1회 재검증하며 중복 실행 가능성이 있는 예약·변경 작업을 무조건 재시도하지 않는다.
6. N0 실패 시 명령 문법/버전/권한/fixture 문제를 먼저 확인하고 N1 결과와 혼동하지 않는다. N1 PASS/C FAIL이면 MakeCode/Bridge 제약으로 분류하고 구현 보류. N1 및 C의 실제 결과가 확인된 조합만 신규 typed RUN(명령 의미를 가진 연결 값) 후보로 확정한다. C가 구조적으로 지원하지 않으면 N1 증거만 보존하여 별도 검토한다.

## 3. 1차: 조회 RUN 후보 5종 / I12 범위 조회 회귀

우선 읽기 전용 시험을 진행한 뒤 필요한 fixture나 게임 설정 변경 사례로 이동한다. TESTFOR 세 종류는 하나의 공통 조립 값 후보이며, 검증은 개별 인수 조합으로 수행한다.

| ID | N0 명령/입력 조합 (N1/C 동일 의미) | 확인할 실제 결과 및 대조 |
|---|---|---|
| RQ01 | `weather query` | 실제 날씨를 N0와 비교. 원장 QA-06-023~026의 UNAVAILABLE/OBSERVED/SAVED 및 베타 CURRENT를 각각 기록. 관찰·저장된 추정값은 현재 실제값 반환과 동일하지 않음. 가능한 경우 자연스러운 날씨 차이 또는 복제본에서 원상복구 가능한 상태 대조. |
| RQ02a–c | `inputpermission query @s camera`, 뒤에 `enabled` 또는 `disabled` | 현재 카메라 권한 및 필터 일치/불일치를 확인. 이동 등 다른 권한도 대표 대조 1종. 권한 변경이 필요하면 시험 참가자만·원상복구 가능한 경우에 한함. |
| RQ03a | `testfor @e[tag=cbxqa_run_present]` | 고유 태그가 붙은 시험 엔티티 존재/부재. 다른 플레이어·기존 엔티티는 대상으로 삼지 않음. |
| RQ03b | `testforblock <xyz> minecraft:stone` | 시험 위치 일치/불일치; 추가로 실제 설치한 상태 블록의 상태 지정/생략 및 값 불일치. 예전 SETBLOCK blockstate 실증에 등장한 지원 상태를 사용하고 정확한 문법 기록. |
| RQ03c | `testforblocks <begin> <end> <destination>` 및 `all`, `masked` | 작은 시험 영역 두 개로 동일 영역/1블록 차이/공기 마스크 차이를 구분. 생략 기본 동작도 따로 기록. |
| RQ04 | `list` | 접속자 수/명단을 실제 참여자와 대조. 다인 환경에서 입장·퇴장 변화. |
| RQ05a–f | `packstack server`, `packstack client` 각각 기본, `verbose`, `verbose exclude-vanilla` | 실제 팩 개수, 명령 성공 여부 및 상세 정보(이름·UUID·버전)의 가용성을 분리. 기존 브릿지의 개수 PASS를 상세값 PASS로 확대 금지. 팩 구성 변경 금지. |

기존 원장: QA-06-023~026, QA-08-069~070, QA-05-001~005, QA-06-004~011. 이전 조회 회귀 I12는 이 표의 S 및 C 결과로 재확인한다. I11 LANG/NEXT 등은 이번 판정에 섞지 않는다.

## 4. 2차: TICKINGAREA 5종

격리된 복제 월드에만 임시 이름 `cbxqa_run_<고유값>`/좌표를 사용. 기존 영역과 겹치지 않도록 하며 슬롯 여유 및 원래 목록을 먼저 확인한다. 각 경로별로 영역 생성과 제거를 완료한 뒤 동일한 초기 상태에서 다음 경로를 실행한다. 표의 선택 조합은 각각 별도 하위 사례로 식별한다.

| ID | 명령 형태 및 변형 | 합격 기준 |
|---|---|---|
| RA01 | `tickingarea add <from> <to> <name> true`, `tickingarea add circle <center> 1 <name> false` | 직사각형/원 각각 생성, 이름·preload 기본/명시 true/false의 유효 조합 비교. 목록, 실제 이름·위치·설정 대조. 자동 이름은 생성된 이름 확인 후 정리. |
| RA02 | `tickingarea remove <name>`, `tickingarea remove <position>` | 방금 만든 이름/좌표로 해당 영역만 제거. 없는 시험 이름은 실패 또는 없음으로 기록. |
| RA03 | `tickingarea list`, `tickingarea list all-dimensions` | 현재 차원과 전체 차원의 목록·개수 비교. 다른 차원 fixture가 있을 때만 차원 구분 PASS. |
| RA04 | `tickingarea preload <name-or-position>` 및 `true`, `false` | 이름/좌표별 상태 생략 조회와 설정 후 실제 상태를 바닐라 값으로 대조. DONE만으로 조회 PASS 금지. |
| RA05 | `tickingarea remove_all` | **전역 삭제: 사용자 승인된 폐기 가능한 복제본에 기존 영역이 없고 시험 영역만 존재할 때만 실행.** 모든 시험 영역 제거 확인. 이 조건을 충족하지 못하면 BLOCKED. |

근거: QA-07-003~014. 기존 영역을 하나씩 복원해야 하는 원본 월드에서 RA05를 실행하지 않는다.

## 5. 2차: SCHEDULE 4종

행동팩은 유지해야 하므로 이미 설치된 무해한 시험용 함수만 사용한다. 예를 들어 실행 시 시험 전용 점수/표식이 1회 증가하는 기존 함수. 해당 함수 ID와 실제 효과를 먼저 단독 확인하고, 없다면 BLOCKED로 기록한다. 기존 수업·운영 함수 예약을 변경하거나 새 행동팩을 빌드하지 않는다. 모든 예약은 고유 시험 함수·격리 영역으로 한정한다.

| ID | 명령 형태 및 변형 | 합격 기준 |
|---|---|---|
| RS01 | `schedule delay add <function> 40`, `40T`, `2S`, `1D`; 기본/append/replace | 기본/단위별 명령 수락 및 발화 시점·횟수 비교. 서로 다른 두 예약으로 append/replace 효과 검증. 1D는 실제 기다려 발화를 확인할 수 없으면 수락/발화 분리하여 MIXED. 시간 측정 환경과 실제 틱/경과시간 구분. |
| RS02 | `schedule delay clear <function>`, `schedule on_area_loaded clear function <function>`, `schedule clear <function>` | 대기 중인 예약을 취소하고 해당 시간/영역 조건 이후에도 증가하지 않음 확인. 취소하지 않은 대조군은 실행되어야 함. 영역/시간/전체 취소가 의도하지 않은 예약에 영향을 주지 않는지 시험 함수 범위로 대조. |
| RS03 | `schedule on_area_loaded add <from> <to> <function>`, `... add circle <center> 1 <function>`, `... add tickingarea <name> <function>` | 직사각형·원·이름 각각 진짜 영역 로드 후 1회 발화. 이미 로드된 영역의 결과를 별도 기록. 실제 대기 상태를 만들 수 없으면 즉시 발화 관찰만 기록하고 대기 검증 BLOCKED. |
| RS04 | `schedule on_area_loaded clear tickingarea <name> <function>`, `schedule on_area_loaded clear tickingarea <name>` | 시험 영역 내 함수 명시/생략 취소. 생략 시 해당 영역의 여러 시험 예약만 제거되는지 대조. 실제 발화 조건 이후 미발화 확인. |

근거: QA-07-015~029. 과거 QA-07-028의 함수 생략 Validator 오류는 최신 소스에서 생략 허용 여부와 실제 경로 결과를 구분하여 재확인한다. 취소는 충분한 대기시간을 확보하고 타이밍을 기록한다. 완료 후 해당 시험 함수의 잔여 예약과 임시 tickingarea를 제거한다. 확인되지 않는 잔여 예약이 있으면 작업 중단 및 사용자 보고.

## 6. 3차: 기존 교육용 RUN의 누락 하위 동작

### 6.1 AGENT — 21개 후보 (INTERACT는 기존 RUN 대조군)

에이전트 소유자가 분명한 시험 플레이어 1명부터 시작한다. 다른 소유자의 상태·인벤토리에는 접근하지 않는다. 시험용 에이전트와 작은 격리 건축/농사/레드스톤 fixture를 사용하고 초기 위치·회전·슬롯·블록 상태를 기록한다. N0/N1/C에서 동등한 입력으로 비교한다. C에서 각 일반 COMMAND 블록 또는 일반 action 선택기를 사용한다.

| ID | 후보 명령 | 실제 결과 |
|---|---|---|
| RE01 | `agent move forward` | 한 칸 이동, 방향 토큰과 실제 좌표 |
| RE02 | `agent turn left` | 회전, 이어지는 이동 방향 |
| RE03 | `agent tp <xyz>` | 지정 위치 도착 |
| RE04 | `agent attack forward` | 승인된 시험 대상에 실제 공격 효과 |
| RE05 | `agent destroy forward` | 지정 시험 블록만 파괴 |
| RE06 | `agent place 1 forward` | 시험 슬롯의 블록 설치 및 개수 |
| RE07 | `agent till forward` | 시험 흙 상태 변화 |
| RE08 | `agent collect minecraft:stone` | 떨어진 시험 물품 수거 및 개수 |
| RE09 | `agent transfer 1 1 2` | 1번 슬롯에서 2번 슬롯으로 1개 이동 |
| RE10 | `agent setitem 1 minecraft:stone 3 0` | 슬롯/ID/개수/data 보존 |
| RE11 | `agent drop 1 1 forward` | 슬롯 감소 및 시험 아이템 1개 드롭 |
| RE12 | `agent dropall forward` | 시험용 인벤토리만 비워지고 아이템 배출 |
| RE13 | `agent create` | 아직 에이전트가 없는 시험 계정에서 실제 생성/소유 확인. 기존 에이전트가 있는 계정은 이 사례 BLOCKED. |
| RE14 | `agent getposition` | 독립 관찰 위치와 조회 좌표 일치 |
| RE15 | `agent detect forward` | 시험 블록 유/무의 참·거짓 |
| RE16 | `agent detectredstone forward` | 레드스톤 전원 상태 on/off |
| RE17 | `agent inspect forward` | 앞의 알려진 블록 정보 |
| RE18 | `agent inspectdata forward` | 앞 블록의 알려진 data/관찰 정보 |
| RE19 | `agent getitemcount 1` | 빈 슬롯/알려진 개수 |
| RE20 | `agent getitemspace 1` | 빈 슬롯/부분 적재/가득 참 |
| RE21 | `agent getitemdetail 1` | 알려진 아이템·빈 슬롯 및 실제 상세 반환 |
| RC01 (대조군) | `agent interact forward` | 레버/램프 동작. 기존 NPC RUN 증거와 새로운 바닐라 채팅·C자형 경로 구분. |

대표 방향 외 다른 방향은 해당 명령에 허용되는 옵션을 확인해 별도 기록한다. 반환값이 없는 조회는 이동/행동이 예상대로 된다는 이유로 PASS 처리하지 않는다. 다인 환경은 소유자 A/B·실행 주체·효과를 분리하고 다른 학생 에이전트를 조작하지 않는지 추가 검증한다. 근거: QA-09-001~022, 기존 NPC INTERACT 실증. 과거 조회 실패/조건부를 성공으로 덮어쓰지 않는다.

### 6.2 ABILITY / IMMUTABLEWORLD / CODEBUILDER

| ID | 명령/옵션 | 실제 판정 |
|---|---|---|
| RE22a–d | `ability @s mute true/false`, `ability @s worldbuilder true/false` (각 값 별도 실행) | 시험 참가자만 상태 변화, 원상복구. 권한/월드빌더 설정으로 인한 불일치를 구분. 기존 mayfly는 필요 시 대조군. 다른 학생 권한 변경 금지. |
| RE23a–b | `ability @s mute` 등 특정 능력 조회, `ability @s` 전체 조회 | 실제 반환값 vs 사전 확인 상태. 단순 DONE/오류 없음 ≠ 조회 PASS. 전체 생략과 지정 능력 분리. |
| RE24 | `immutableworld` | 상태를 조회하는지, 변경하는지 N0/N1/C 각각 실행 전후 확인. 전역 설정이므로 복제본에서만 허용. 원래 상태 복원. |
| RE25a–b | `codebuilder navigate @s true <approved-url>`, `false` | 실제 승인된 시험 튜토리얼 URL 사용. true/false의 열기/접속 상태 차이와 대상 플레이어 확인. 타인 프로젝트 변경 금지. |
| RE26 | NAVIGATE 잠금 preserve/on/off | 기존 일반 블록 옵션 사용. Compiler는 URL query의 lockedEditor=1 삽입/제거로 처리함. 실제 편집기 잠금/해제 효과 대조(새 명령 인수로 붙이지 않음). |
| RE27 | NAVIGATE 편집기 preserve/blocks/js/py | 일반 블록 옵션 사용, 기존 `#tutorial:` URL 조각에 편집기 접두사를 바꾸는 방식으로 Compiler가 출력함. 적합한 승인된 URL일 때만 실행하여 실제 시작 편집기 확인. |
| RE28 | NAVIGATE 언어 preserve/ko/en | 기존 일반 블록 옵션 사용(Compiler URL query lang=ko/en). 실제 표시 언어와 URL 대조. 이것은 별도 LANG/DIALOGUE 번역 연결 문제가 아님. |

CODEBUILDER RESET은 이미 구현된 RUN이므로 본 신규 후보 시험에서는 제외한다. 사용자 명시 승인·일회성 프로젝트 복제·복원 가능성을 갖춘 별도 QA에서만 고려한다. 근거: QA-09-023~027, 031~038 및 [교육 RUN 근거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md).

## 7. 별도: GAMETEST 개발자용

일반 수업 월드에서 실행하지 않는다. 지원하는 별도 개발 월드와 이미 설치된 시험용 GameTest 정의가 있을 때만 N0/N1/C를 비교한다. 새로운 팩·정의가 필요하면 이번 작업은 BLOCKED. 후보는 현재 Compiler의 10개 AST 동작이다.

| ID | 명령 형태 | 확인 |
|---|---|---|
| GT01 | `gametest create <test-name> <width> <height> <depth>` | 폐기 가능한 격리 월드에서만 크기/생성 확인. 옵션 생략은 별도. |
| GT02 | `gametest run <test-name>` (선택 rotationSteps) | 설치된 시험 정의 실제 실행 및 결과 |
| GT03 | `gametest run <test-name> <stopOnFailure> <repeatCount>` (선택 rotationSteps) | 제한된 횟수·중단 설정 및 결과 |
| GT04 | `gametest runset <tag>` (선택 rotationSteps) | 승인된 시험 집합만 실행 |
| GT05 | `gametest runsetuntilfail <tag>` (선택 rotationSteps) | 자연 종료 가능한 시험 정의, 명확한 중단 수단이 있을 때만. 무한 실행 위험이면 BLOCKED. |
| GT06 | `gametest runthis` | 선택한 시험 구조의 실제 실행 |
| GT07 | `gametest runthese` | 격리된 시험 구조의 실행 범위 |
| GT08 | `gametest pos` | 위치 반환의 정확성 |
| GT09 | `gametest stopall` | 승인된 전용 복제본에서 시험 실행만 중단 |
| GT10 | `gametest clearall` | 승인된 전용 복제본에서 시험 구조만 제거 |

QA-11-001~012의 기존 조건·실패 기록을 보존한다. GT09/GT10은 원본 또는 공유 월드에서 금지한다.

## 8. 의도적 미노출 — 시험 및 구현 제외

- RESOURCEURI Show: 과거 조회 의도와 달리 URL 삭제/비활성화가 관찰되어 Validator에서 차단. 임의 생략/조회 형태를 바닐라나 브릿지로 재시도하지 않는다. 기존 명시적 설정/대상 비우기/clear 범위는 유지한다.
- KICK, OP/DEOP, PERMISSION SET: ExportOnly.
- SETMAXPLAYERS, CONNECT/WSSERVER, SCRIPT diagnostics/debugger/profiler: GameChatOnly.
- RELOAD는 비실행 처리 유지. RAW COMMAND로 제한을 우회하지 않는다.
- 기존 RUN 값을 제공하는 명령의 전체 재검증은 본 후보 시험 범위가 아니다. 필요한 대조군만 실시.

## 9. 결과 기록과 구현 진행 기준

사례 ID별로 아래 양식을 사용한다(변형별 행 추가). 예시는 빈 양식이며 결과가 아니다.

| 사례/변형 | N0 | N1 | C | S | 실행 전·후 실제 값 / 조회 출처 | 오류/로그/캡처 | 복원 | 신규 RUN 후보 판정 |
|---|---|---|---|---|---|---|---|---|
| RQ01 | NOT_RUN | NOT_RUN | NOT_RUN | NOT_RUN | — | — | — | 대기 |

추가 기록:
- 실제 사용한 명령(생략 여부 포함), 생성 명령 문자열, 인수/선택자/좌표/실행 주체/차원, 적용 버전, 실행 시각, 요청 ID(관찰 가능한 경우), 원본 증거 경로.
- 각 단계 차이 및 실패 원인 가설(확정 근거와 분리). N0만 PASS, N1만 PASS, C 효과 PASS·조회 반환 불가, 응답 지연 등 별도 표기.
- 기존 시험 프로젝트 및 월드 복제본의 임시 이벤트/fixture 제거, 설정·권한·inventory·영역·예약 복원 확인. 원본이 변경되지 않았는지 기록.
- 결과 문서 권장명: `EXECUTE_RUN_PREIMPLEMENTATION_RUNTIME_QA_RESULT_KO.md`. 신규 typed RUN 확정 후보 / 추가 검증 / 제외 목록과 합계를 구분해 보고한다. 행동팩 소스, 비공개 URL·계정 정보·월드 전체는 공개 저장소에 올리지 않는다.

**다음 개발 단계:** 확인된 조합에 한하여 기존 COMMAND의 AST·Block Adapter·Validator·Compiler를 재사용해 RUN 조립값을 추가한다. 조회 제한 및 선택 인수 생략 유지, 기존 블록 ID와 기본값 보존, KO/EN/JA 설명·도움말, JS↔Blocks, 값 자체의 무실행, 정적/모의 검증 후 별도 인게임 QA 공지. LANG 문제는 별도 변경과 검증으로 다룬다. 본 요청서 작성 시점에는 어떤 신규 인게임 결과도 PASS로 기록하지 않았다.

## 근거

- [전수 조사 및 제외 기준](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md)
- [Education 실제 실행 QA 원장](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv), [교육 명령 RUN 증거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md), [RUN 보완 검증](RUN_REPORTER_COMPLETION_QA_KO.md)
- 기준 코드: [Compiler](../src/compiler/compiler.ts), [기존 C자형 연결](../src/blocks/execute_shape_namespaces.ts), [영역/예약](../src/blocks/area_schedule_blocks.ts), [TESTFOR](../src/blocks/world_search_blocks.ts), [AGENT](../src/blocks/agent_blocks.ts), [세션 명령](../src/blocks/session_command_blocks.ts), [GameTest](../commands/gametest.ts), [실행 경로](../src/preview/runtime_dispatcher.ts)
