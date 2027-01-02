# EXECUTE RUN QA 통합 원장 및 구현 후보 확정 (2026-12-29 KST)

## 0. 기준 및 상태

- 확장자 기준: `crosschang/command_block_coding` `fa38739a5fbd3f7c29dbaaebdd92a52701dee081`, PXT `0.0.45`. 앞선 QA 요청서의 0.0.44에서 사용자 버전 변경 0.0.45가 반영된 상태이며 그 사이 명령 소스 변경은 없다.
- 신규 QA 원본: 별도 비공개 QA 보관소의 `CBX-v0.0.45-EXECUTE-RUN-READONLY-QA-KO.md`, 커밋 `c09564399c09eec1b370710527b15003e8fb8304`. 원본과 요청 ID 등은 해당 보관소에서 유지한다. 본 문서는 공개 확장자용 기술 결과 요약이며 계정명·내부 경로·팩 소스를 복제하지 않는다.
- 최신 QA: 기존 CBX QA / UsedThis, 한 명, 확장 0.0.45, 대화 수신기 PONG 0.0.28 및 PACKSTACK에 통합 DEV 0.0.28 표시. 정확한 Education 빌드 및 적용 팩 해시, 확장 커밋 SHA의 인게임 독립 확인은 기록에 없음.
- 이전 증거: Education macOS 1.26.32 및 각 당시 확장·브릿지 버전. 최신 환경 전체에 자동 승격하지 않는다.
- 이번 작업은 과거·신규 결과의 합본과 후보 선별이다. **소스, 행동팩, PXT 버전, 기존 원장, 릴리즈 변경 없음. 신규 인게임 시험 미실행.**
- LANG/DIALOGUE, I06 및 initiator 통합 검증은 별도 작업이다.

## 1. 판정 규칙

N0 = 바닐라 단독 명령. N1 = 바닐라 `execute ... run` 직접 실행. C = 기존 MakeCode C자형 또는 모던 EXECUTE의 실제 브릿지 실행(각 원본 경로 명기). S = 조건·실행 문맥·조회 출력 대조. 모의/정적 검증은 실게임과 별도.

기존 [구현 전 QA 요청서](EXECUTE_RUN_PREIMPLEMENTATION_RUNTIME_QA_KO.md)의 요구를 유지하면서 이미 확인한 입력·경로를 다시 검증할 대상으로 중복 계산하지 않는다.

후보 그룹:
- **A / 확정**: N1 및 C에서 동일 의미의 대표 입력과 실제 결과를 확인. 명시한 조합에 한해서 구현 후보로 확정한다. 공유 조립값의 다른 하위 옵션에 PASS를 확대하지 않는다.
- **B / 우선 후보(보완 게이트)**: 실제 scoped C 실행 또는 과거 모던 EXECUTE 효과는 확보했으나 N1 독립 대조, 최신 대표 회귀 등이 남음. 설계 재사용 대상으로 확정하되 누락된 짧은 검증을 완료한 뒤 구현 범위를 확정한다.
- **L / 제한 후보**: 바닐라 RUN과 기존 조회 안내 경로 확인, 실제 값 반환은 불가/제한. 기존 한계가 보존되는 설계 후보이며 실제값 조회가 완료됐다는 뜻이 아님. 정식 연결 및 필요한 범위 확인 후 구현.
- **H / 보류**: RUN 경로 실증 부족, 불일치 또는 위험한 동작. 이미 확인한 단독 COMMAND 결과는 유지하며 필요한 RUN만 재검증.
- **X / 제외**: 기존 실행 제한 또는 의도적 차단.

여기서 후보 확정은 블록 설계·구현 준비의 판정이며, 신규 원블록의 PXT 연결·실행 QA나 릴리즈 완료 판정이 아니다.

## 2. 일반 명령 RUN 후보 14개 통합 표

14는 [전수 조사](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md)에서 제안한 조립값 단위 수다. 각 행 내부의 여러 옵션은 하위 사례이지 별도 블록 수가 아니다.

| 후보 / 요청 ID | 이전 QA 및 후속 근거 | 신규 0.0.45 QA | 통합 판정 / 확정 범위 및 남은 게이트 |
|---|---|---|---|
| WEATHER query / RQ01 | QA-06-023~026: 안정판 UNAVAILABLE·OBSERVED·SAVED, 베타 CURRENT 각각 통과. 공통 안정/베타 코드는 v0.0.15·0.0.20에서도 유지. | N0/N1 맑음; C 무조건·참은 수동 확인 안내/읽기 실패, 거짓은 안내 없음. 이전 관측/저장 상태와 동일한 준비 조건 아님. | L. 현재값·관측값·저장값·조회 불가를 구분하는 기존 설계 유지. 대표 현재 RUN은 안내 경로만 입증. 최신 OBSERVED/SAVED 조건과 참·거짓 바닐라 대조 남음. |
| INPUTPERMISSION query / RQ02 | QA-08-069/070: 두 플레이어 movement, 필터 생략·enabled·disabled 단독 조회 실제 결과 PASS. | N0 movement 활성 1/비활성 0; C 참에서 enabled, 거짓에서 없음. N1 독립 대조와 필터 옵션 미실행. | B. movement 상태 생략의 scoped C 실제 조회 확보. N1 동일 입력 및 enabled/disabled 대표 대조만 추가. 다른 권한 종류는 실증 범위 아님. |
| TESTFOR 통합 / RQ03a–c | QA-05-001~005: 엔티티 유/무, 블록 ID·상태 일치/불일치, 영역 all/masked 단독 브릿지 PASS. | a/b: N0 및 C 참 일치, 거짓 미충족. c: N1 all 일치; C 참 일치, 거짓 미충족, JS↔Blocks 뒤 참 재실행 일치. 실제 대상 부재/상태 불일치·masked는 신규 C 미실행. | A. 공통 TESTFOR 조립값의 `testforblocks ... all` 일치 대표 조합 확정. a/b의 N1 및 실제 불일치/상태/마스크 scoped 대조는 남은 옵션 검증. 거짓 조건 미충족은 실제 블록 불일치 증거가 아님. |
| LIST / RQ04 | QA-06-004/005: 단독 채팅 명단 및 MakeCode 값 경로, 두 명→한 명 일치. | N0/N1 무조건·참에서 한 명/동일 이름, 거짓 실패; C 무조건·참 같은 명단, 거짓 미표시. | A. 단일 실행자·대상 범위의 명단 조회 확정. 과거 두 명 단독 증거 유지; 최신 scoped 다인·수신자 분리만 추가. |
| PACKSTACK / RQ05 | QA-06-006~011: server/client × 3개 상세 옵션 단독 개수 PASS; 이름·UUID·버전은 기본 게임 명령으로 확인. | N0 server 14개, C 참 `실행 결과 합계 1개` + 상세 수동 안내, 거짓 0/조건 미충족. | H. 1은 팩 총수가 아님. 최신 단독 C 밖 PACKSTACK vs 바닐라 RUN vs scoped C를 같은 팩 구성/옵션으로 대조해 차이 지점 확인. 상세값 반환을 새로 약속하지 않음. |
| TICKINGAREA add / RA01 | QA-07-003~005: 직사각형·원, preload 생략/true/false 단독 실제 목록·상태 PASS. | 임시 영역 1개 추가는 바닐라 단독 진단 준비; RUN add 미시험. | H. 기존 AST·일반 블록 유지. 대표 named add의 N1/C 및 실제 목록만 우선, 형상·옵션 확장 검증 별도. |
| TICKINGAREA remove / RA02 | QA-07-012/013: 이름/좌표 단독 제거 PASS, 대조 영역 유지. | 진단용 임시 영역 바닐라 단독 제거·0개 원복; RUN remove 미시험. | H. 대표 이름·좌표 RUN과 대조 영역 유지 확인 필요. |
| TICKINGAREA remove_all / RA05 | QA-07-014: 단독 실행은 시험 오버월드 두 영역만 제거, 네더 영역 유지. | 미시험. | H. 시도 범위는 현재 실행 차원이라는 기존 관찰만 유지. 사용자 승인된 폐기 복제본/시험 영역만 존재할 때 RUN 대조. 원본에서 금지. |
| TICKINGAREA list / RA03 | QA-07-006/007 조건부; v0.0.12 조회 4건 중 현재/전체 차원 조회 불가·원래 명령 안내 확인. | N0 현재/전체 빈 목록. N1 전체 목록 0개일 때 상위 오류, 임시 영역 1개일 때 목록/1개 및 오류 없음, 제거 후 오류 재현. C 단독/참 안내, 거짓 안내 없음, 참 후속 LIST/SAY 및 거짓 미표시 확인. | L. 기존 안내 및 EXECUTE 순서 유지 확정. 실제 목록 반환 불가, 0개를 접근 불가와 혼동 금지. SESSION_KNOWN은 4절의 별도 확장자 설계 후보이며 아직 정식 구현/실게임 미검증. |
| TICKINGAREA preload 조회/설정 / RA04 | QA-07-008/009 단독 조회 조건부, v0.0.12 이름/좌표 안내 확인; QA-07-010/011 이름·좌표 true/false 단독 설정 PASS. | 신규 RUN preload 미시험. | H. 조회와 설정 효과를 각각 대조한 후 공통 조립값으로 추가. SESSION_KNOWN은 명시적 성공 설정만 추적. |
| SCHEDULE delay add / RS01 | QA-07-015~017 단위 생략/T/S 발화 구간 확인, 정확한 틱 미측정; QA-07-018 D 단독 발화 대조 PASS, QA-07-019~021 기본/replace/append 단독 실행 횟수 확인. | N0 40T append 1회, N1 2S 기본 모드 1회, C 2S 기본 모드 1회 실제 읽기 전용 함수 실행. 정확한 틱/동시 예약 정책 미확인. | A. `2S` 기본 모드 RUN 실행 후보 확정. 다른 단위/정책은 단독 증거를 재사용하며 RUN 대표 추가 대조. |
| SCHEDULE cancel(시간/영역/전체 함수 예약) / RS02 | QA-07-022/023/027 단독 취소 실제 효과 확인. | 미시험. | H. 아래 이름+함수 취소와 다른 AST 분기. 대기 예약을 만들고 취소하지 않은 대조군과 비교하는 RUN 시험 필요. |
| SCHEDULE area add / RS03 | QA-07-024/025 직사각형·원형 단독 후 실제 로드 발화 PASS, QA-07-026 이름 예약은 이미 로드 상태로 조건부. | 미시험. | H. 대표 직사각형/원/이름 RUN 실행과 대기→로드 전환 확인. |
| SCHEDULE area clear named / RS04 | QA-07-028 최초 함수 생략 Validator FAIL; 후속 종합 문서에서 이름만 취소 통과라고 언급, 상세 증거 미확보. QA-07-029 최초 대기취소 불충분 → 12-20 동일 이름+함수만 실제 취소 PASS. 12-21 `qa18sch` 및 v0.0.20 `qa19run 13` 모던 EXECUTE도 A/B 0/0→0/1→1/1 PASS, 원복. | 미시험. | B. **과거 실제 RUN 지원이 입증된 이름+함수 명시형**을 우선 후보로 확정. 최신 브릿지 대표 회귀 및 독립 N1 대조만 추가. 함수 생략은 최초 실패와 후속 요약의 차이를 보존하고 별도 증거/대기취소 재검증. |

### 후보 합계 (일반 14개)

| 그룹 | 수 | 범위 |
|---|---:|---|
| A 확정 | 3 | LIST, TESTFOR 통합(현재 확정 분기 all), SCHEDULE delay add(2S 기본) |
| B 우선 후보 | 2 | INPUTPERMISSION query, SCHEDULE area clear named(이름+함수) |
| L 제한 후보 | 2 | WEATHER query, TICKINGAREA list |
| H 보류 | 7 | PACKSTACK, TICKINGAREA add/remove/remove_all/preload, SCHEDULE cancel/area add |
| 합계 | 14 | A/B/L 합계 7개 후보이며 신규 블록 7개가 이미 구현됐다는 의미가 아님. |

A 3개를 1차 개발 대상으로 확정한다. B 2개는 중복된 전수 시험 없이 위의 보완 게이트만 끝낸 뒤 같은 구현 묶음에 편입할 수 있다. L 2개는 실제 조회값과 안내·세션 기록의 차이를 유지하는 설계로 분리한다. H는 현재 증거 없이 RUN을 노출하지 않는다. 공통 입력의 옵션이 기존 조립값을 통해 보이는 경우에도 개별 옵션의 판정 범위를 유지하고 미검증을 PASS로 표시하지 않는다.

## 3. 교육 명령 및 개발용 GameTest 후속 원장

| 명령 | 이전 기록 / 최신 결과 | 후보 결정 |
|---|---|---|
| ABILITY mute/worldbuilder 설정 | 기존 mayfly 단독 설정·SESSION_KNOWN 결과 및 12-26 mayfly RUN 실증. 다른 두 능력 RUN 설정은 확인되지 않음. | H. 기존 mayfly RUN 유지. mute/worldbuilder의 true/false 실제 RUN 효과와 복원 확인. |
| ABILITY 지정/전체 조회 | 12-20 베타 전체 조회 DONE, 값 미표시; 안정 v0.0.15에서 필터 없는 @s의 mayfly SESSION_KNOWN unknown→true→false와 기본 명령 대조 PASS. 최신 지정 N0 mute=false, 전체 N1 능력명 목록; C는 값/안내 미관찰, 요청 진단 미계측. | H(조회 연결 문제). 현재 `noticeUnavailableQueryOutput`/성공 설정 추적 재사용 검토, C 단일 요청 진단 후 참·거짓·소유자 범위 및 실제 표시 대조. SESSION_KNOWN을 현재 권한으로 간주하지 않음. |
| AGENT 이동/행동 12종 및 create | QA-09-001~014 단독 이동/행동 증거, create는 조건부. INTERACT는 이미 추가됐으며 NPC `execute as @initiator ... run agent interact forward` 실제 효과 증거. | H. 다른 13개 동작에 기존 INTERACT나 일반 COMMAND의 성공을 확대하지 않음. 대표 실제 NPC/바닐라 RUN 및 C 경로만 확인 후 하위 동작 추가. |
| AGENT 조회 8종 | 12-20 `qa9agentqa` 재시험으로 7종 PASS, `inspectdata` 보완 및 커밋 91b0823에서 x/z/y=1/2/0 대조 PASS → **8종 단독 실게임 PASS**. 구 원장의 초기 실패 기록은 보존. 최신 getposition N0/N1 권한 오류, C 조회 미관찰. | H(실행 경로 및 소유권). 기존 MakeCode Agent API의 단독 조회 경로 재사용. 같은 Agent로 단독/C를 비교하고 다른 실행자·거짓 조건에서 잘못된 에이전트의 값을 표시하지 않는지 검증. |
| IMMUTABLEWORLD 생략 조회 | QA-09-036~038 일반, 기존 true/false RUN 실증; 생략 RUN 미확인. | H. 조회인지 변경인지 실제 상태 전후 비교, 기존 RUN Boolean 유지. 전역 설정 복제본에서만 시험. |
| CODEBUILDER NAVIGATE 옵션 | 과거 일반 QA-09-023~027, 6월 사용자 보고 및 기존 RUN 대상/autoOpen/URL. 추가 URL lock/editor/lang 옵션과 autoOpen=false RUN 효과 미확인. | H. 기존 URL 생성 방식 유지, 승인한 격리된 프로젝트에서만 추가 옵션 검증. RESET 기존 RUN은 별도 승인 없이는 시험하지 않음. |
| GAMETEST CREATE/POS | 초기 QA-11-002~004 CREATE 조건부·POS 미표시. 후속 v0.0.20 `qa19edge 2`(조항 없는 POS), `qa19pos 4`(위치/회전 조합 POS) 기본/브릿지 좌표 일치. v0.0.21 `qa21deep 3` 3층 EXECUTE CREATE 실제 구조 등록 후 단독 POS 일치, 하늘 조회 불가 정상. | **개발자용 별도 후보 2개 동작.** 이미 실증된 POS 조합 및 중첩 CREATE에 한정. 등록된 시험 구조/전용 환경 및 최신 대표 회귀 필요. 일반 수업용 14개 수에 포함하지 않음. |
| GAMETEST 나머지 8종 | QA-11-001,005~012 베타 전용 단독/기본 명령 증거(반복/실패 중단/집합/중단·정리). 직접 RUN 효과 미확인. | H. 초기 실패 기록의 후속 CREATE/POS 결과를 다른 동작의 RUN PASS로 확대하지 않음. 별도 개발용 등록 환경에서만 시험하고 stopall/clearall 원본 금지. |

이미 공개된 교육용 RUN은 그대로 유지한다. TAKEPICTURE/RESOURCEURI 명시적 설정·clear, REMOVE, WORLDBUILDER, AGENT INTERACT, CODEBUILDER 기본형, ABILITY mayfly, IMMUTABLEWORLD 설정 등의 기존 증거는 [교육 RUN 근거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md) 기준이다. RESOURCEURI Show, ExportOnly/GameChatOnly 8종, RELOAD 및 주석은 X이며 RAW로 우회하지 않는다.

## 4. TICKINGAREA SESSION_KNOWN 설계 후보 (행동팩 변경 금지)

과거 문서에서는 실제 명령으로 만든 영역의 현재값 접근 불가 및 원래 명령 안내를 확정했다. TICKINGAREA 자체의 SESSION_KNOWN 구현/합의 기록은 확인되지 않았으므로 이번 검토의 신규 설계 후보로 표시한다. ABILITY/MOBEVENT의 검증된 SESSION_KNOWN 판정과 별개다.

0.0.28 배포 후보의 수신 함수와 최신 확장 소스를 검토했다(팩 파일 해시 확인은 저장소 배포 후보에 한정). 한 개 typed 조회의 동작은:
- 참/조건 없음: 수신기가 기존 기본 명령 안내를 표시하고 READBACK_UNAVAILABLE(10).
- 거짓: 기존 수신기의 실행 문맥 검사 후 출력 없음, DONE(2).
- 실제 변경 명령: 양의 successCount에서 정상 완료; ZERO_RESULT(9)는 성공 미확인(조건 실패로 단정하지 않음), 오류/타임아웃은 결과 불확실.
- 확장 `MCFunctionOrderedPreview.submitChunk`에는 이미 단일 native_command의 DONE 뒤 `observeSessionBooleanSetting` 호출 지점이 있다. 단순 함수 정의/값 생성에서는 갱신하면 안 된다.

앞선 별도 가능성 검토에서는 실제 배포 후보 함수의 외부 API를 모의하여 7건, 확장자 측 최소 기록 시험 모델 4건을 통과했다(합계 11/11). 정식 Extension 회귀/실게임이 아니고 저장소 프로덕션 구현은 없다.

안전한 첫 적용 조건:
1. 단일 검증된 typed AST의 실제 ACK와 요청 ID를 사용한다. 기존 팩과 query scope 메타데이터 유지. 조회에서 단일 typed TICKINGAREA만 READBACK_UNAVAILABLE이면 부가 세션 기록을 표시하고 거짓 DONE이면 추가 출력하지 않는다. 기존 기본 명령 안내는 그대로 둔다.
2. 명시적 차원과 이름이 확정 가능한 성공한 ADD/REMOVE/PRELOAD/REMOVE_ALL의 기록만 갱신한다. 차원을 확인할 수 없는 경우 차원 미확인/기록 불가로 분리하며 묵시적으로 overworld를 지정하지 않는다. 현재 값 조회로 표현하지 않는다. 이름 없는 자동 생성 영역, 좌표 기반 제거, 상대·로컬 좌표, 여러 실행자/동적 차원은 해석이 입증되기 전까지 추정하지 않는다.
3. 현재 차원 LIST는 차원을 확인한 기록만, all-dimensions는 차원별 알려진 기록과 미확인 범위를 구분한다. 기록이 비어도 월드에 영역이 없다는 뜻이 아니다. PRELOAD 생략값은 명시적 설정의 성공을 확인할 때만 표시한다(과거 기본 false 관찰을 모든 실행으로 확대하지 않음).
4. ZERO_RESULT/ERROR/TIMEOUT 등은 성공 갱신하지 않는다. 부분 효과 또는 외부 변경 가능성은 미확인/오래된 성공 기록으로 표시한다. RAW·외부 게임 채팅·다른 행동팩·FunctionFile 묶음 효과를 완전 추적한다고 주장하지 않는다. 집계 ACK만으로 개별 변경 성공을 추정하지 않는다. 세션 새 시작 시 기록 범위 재설정.
5. 한영일 안내, 실제 `.mcfunction` 명령/AST·Compiler 의미, 기존 COMMAND와 RUN 형태, 기본값·생략 옵션 보존. 실제값과 마지막 성공 설정값을 구분한다.

이 설계 후보를 TICKINGAREA list 제한 후보와 연계하되, ADD/REMOVE/PRELOAD의 RUN 실행 증거 확보 및 정식 확장자 구현/정적·모의 검증 후 별도 인게임 QA 공지한다.

## 5. 다음 작업 및 최소 QA

1. **1차 구현 후보 A 3개:** 기존 일반 명령의 typed AST 생성 함수를 재사용하여 LIST, TESTFOR 통합, SCHEDULE delay add의 RUN 값 설계를 진행한다. 확인된 대표 분기와 기존 옵션을 보존하고 미검증 옵션을 명시. RUN 값 생성 자체는 실행하지 않으며 별도 신규 원블록의 JS↔Blocks·실행 QA 필요.
2. **B 2개 보완:** INPUTPERMISSION movement N1 및 필터 대조, SCHEDULE 이름+함수 명시형 N1/최신 대표 scoped C 실제 취소 대조. 이전 각 조합 전수 QA를 처음부터 반복하지 않는다.
3. **L 2개:** WEATHER의 기존 출처 상태 재사용, TICKINGAREA 조회 안내 및 SESSION_KNOWN 안전 구현 검토/정식 구현. 실제 읽기 가능 여부와 출력 안내 분리. PACKSTACK 개수 불일치는 별도 H 진단.
4. **나머지 H:** 영역/예약의 누락 RUN 대표 동작 및 교육 하위 동작의 실행 문맥 검증만 추가한다. GameTest 두 동작은 별도 개발용 후보라는 점을 유지하고 전용 월드 없으면 보류. 위험한 전체 제거/초기화는 원본 금지.
5. **검증:** 기존 AST/Validator/Compiler, canonical 명령 문자열, typed 값의 무실행, JS↔Blocks, 선택 인수 생략, KO/EN/JA 블록 표시와 도움말, 기존 RUN ID, Registry/도구상자 성능, Core PowerShell 전체 검사. 기존 행동팩 유지. 인게임 QA 단계에서는 먼저 사용자에게 알리고 새 시험 결과를 별도 원장에 기록한다.
6. LANG/DIALOGUE 번역 연결 및 initiator I06 등 별도 QA와 수정 단계는 따로 진행한다. 이 합본은 해당 작업을 마감하지 않는다.

## 6. 근거 및 정정 사항

- [RUN 전수 조사](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md), [구현 전 QA 요청서](EXECUTE_RUN_PREIMPLEMENTATION_RUNTIME_QA_KO.md), [교육 RUN 증거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md)
- [원본 CSV 원장](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv)
- [QA 6~12단계 상세: LIST/PACKSTACK](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L38), [날씨](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L124), [영역/예약](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L259), [INPUTPERMISSION](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L681), [조회 처리 원칙](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L1172)
- [v0.0.12 조회 안내 검증](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#L110)
- [후속 ABILITY 단독 SESSION_KNOWN](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L453), [AGENT 8건 보완](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L481), [SCHEDULE 선택 취소](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L508), [모던 EXECUTE 선택 취소](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L726), [v0.0.20 POS 및 선택 취소](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L832), [v0.0.21 중첩 CREATE](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L893)
- 현재 소스: [query adapter](../src/preview/query_adapter.ts), [ordered ACK](../src/preview/ordered_preview.ts), [조회 분류](../src/preview/runtime_dispatcher.ts), [Compiler](../src/compiler/compiler.ts), [C자형 캡처](../src/blocks/execute_shape_namespaces.ts), [영역/예약 일반 블록](../src/blocks/area_schedule_blocks.ts).

이 문서가 2026-12-29 조사 문서의 후보별 판정을 보완한다. CSV의 초기 실패와 이후 상세 문서의 재시험 성공은 서로 덮어쓰지 않는다. 특히 AGENT 단독 조회 8종, SCHEDULE 이름+함수 RUN, GameTest POS/중첩 CREATE의 후속 증거가 종전 조사에서 충분히 반영되지 않았으므로 이 합본에서 정정했다. 이후 결과가 추가될 때는 이 문서의 후보별 범위를 갱신하고 원본 QA 기록을 보존한다.

## 7. 베타 Script API 성공 기록 보강 (2026-12-29)

이전 시험의 베타 API는 당시 환경의 실증이며, 최신 0.0.28 안정판이나 최신 scoped RUN의 성공과 동일하지 않다. 특히 API 호출 가능 여부, DONE(요청 완료), 실제 값/상태 대조, EXECUTE 문맥을 별도 판정한다.

| 기능 및 당시 환경 | 확인된 성공과 한계 | 현재 후보에 반영 |
|---|---|---|
| WEATHER, QA-06-026, Education macOS 1.26.32, 베타 브릿지 0.0.11 (12-15) | `getWeather`로 맑음/비 CURRENT 실제값을 기본 명령과 대조. 당시 단독 조회. 안정판의 OBSERVED/SAVED/UNAVAILABLE은 별도 증거. | L 유지. 현재 0.0.28의 scoped RUN 실제값 확인이 남아 있음. 기존 출처 구분과 API 유무에 따른 fallback 유지. |
| LOCATE BIOME, 베타 0.0.11/0.0.12 및 0.0.22 | `findClosestBiome` / `calculateClosestBiomeFromSeed` 경로의 단독 채팅·MakeCode 좌표 결과가 기본 명령과 대조됨. 초기 QA-06-030에서는 도착 지점의 실제 biome은 독립 확인하지 않음. | 기존 RUN 유지. 신규 scoped 좌표 실제 반환 및 위치/차원 대조 미확인. 구조물 검색까지 성공으로 확대하지 않음. |
| GAMERULE playerWaypoints, 베타 0.0.12/0.0.13/0.0.22 | 0.0.12 단독 읽기 성공, 설정 초기 실패; 0.0.13 `world.gameRules.playerWaypoints` 양방향 설정·조회 대조 성공, 0.0.22 읽기 재확인. | 기존 GAMERULE 경로 유지. 다른 API나 실행 문맥의 신규 PASS가 아님. |
| GAMETEST CREATE/POS, 베타 0.0.13~0.0.15, 후속 0.0.20/0.0.21 | 0.0.13 POS 출력 없음; 0.0.14 CREATE 실제 설치 후 successCount=0으로 등록 실패; 0.0.15 등록 보완 후 POS 상대 좌표 (0,1,0), (4,1,0), (0,1,6), ray (4,3,4) 실제 대조 성공. 등록 없음/범위 밖은 조회 불가 처리. 0.0.20 scoped POS 및 0.0.21 중첩 CREATE 후속 검증은 3절의 별도 개발자용 후보 증거. | 개발용 POS/중첩 CREATE 후보 유지. 다른 GameTest 하위 동작과 최신 안정판 전체 지원으로 확대하지 않음. QA-11-001/005~012의 기본 베타 명령 시험은 직접 Script API 성공과 별도. |

**성공으로 승격하지 않는 항목:** ABILITY/MOBEVENT 베타 0.0.13 조회는 DONE이지만 값 미표시. TICKINGAREA는 실제 명령 생성 영역 목록을 베타 API로 읽은 성공 증거 없음(베타 TickingAreaManager 범위와 바닐라 명령 영역 구분), SESSION_KNOWN은 실제 조회가 아닌 확장 측 성공 기록 후보로 유지. PACKSTACK 상세 실제값 반환의 베타 성공 증거 없음. AGENT 8종은 단독 MakeCode Agent API 성공이며 베타 Script API 성공으로 분류하지 않는다.

0.0.20의 안정/베타 팩 공통 스크립트는 동일하고 manifest의 서버 API 의존성은 2.8.0/2.9.0-beta로 분리됐던 기록이 있다. 현재 유지하는 0.0.28 배포 후보는 안정 2.8.0이며 기존 API 유무 검사 경로를 그대로 유지한다. 이번 비교는 새 베타 팩의 설치·빌드·실게임 시험이 아니다.

근거: [QA 6~12단계 날씨](EDUCATION_COMMAND_RUNTIME_QA_STAGES_06_TO_12_PLAN_KO.md#L182), [브릿지 0.0.12](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#L162), [베타 비교](EDUCATION_COMMAND_RUNTIME_QA_BRIDGE_012_KO.md#L207), [GameTest 초기·후속](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L361), [API 성공 보완](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L402), [0.0.20](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L870), [0.0.22](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L954). 이전 판정 원장 및 실패 자료는 보존한다.

## 8. 1차 구현 갱신 및 신규 원블록 인게임 QA 게이트

기준은 원장 작성 커밋 813c97a593c382edef68516155ad28226486d27c, PXT 0.0.45 유지. A 3종만 구현한다. 일반 COMMAND와 RUN의 AST 생성 함수를 공유하고, 기존 Compiler/Validator/Preview/행동팩은 변경하지 않았다. RUN 생성은 실행이 아니다. 신규 파일, manifest 변경, 행동팩 변경, 릴리즈 없음.

| 신규 RUN 함수 (MCFunctionExecuteRun) | 그룹 / 연결 | 실게임 확인 범위 |
|---|---|---|
| listPlayers() | COMMAND → EXECUTE → RUN · 스코어보드·태그·조회 | 명단 무조건/참, 거짓 무표시, 기존 단독 LIST 대조. |
| testFor(check) | 같은 그룹, 기존 TESTFOR 조립값 및 엔티티 체크 기본 shadow | 확정 all 일치부터; entity/block/blocks, 상태, masked, 실제 불일치, 조건 거짓 별도 판정. |
| scheduleDelayAdd(functionId,time,unit,mode?) | COMMAND → EXECUTE → RUN · 함수·자동화 | 기존 기본값 lesson/init, 20, 시간 단위 및 생략/replace/append 유지. 실증 대표 2S 기본 모드만 우선 검증. 가용한 읽기 전용 시험 함수 사용. |

정적·모의 검사:
- Node 24 소스 기반 `tests/dev/typed_run_name_regression.cjs`: 23개 일반/RUN AST·컴파일·중첩 대조 통과(신규 10개), RUN 값 생성 자체 무실행 및 Validator, KO/JA 라벨·도움말·placeholder 확인, visible RUN 87개.
- `tests/EXECUTE_SHAPES_DIALOGUE_RUN_REGRESSION.cjs`: 기존 Command 통합 도구상자 기준으로 오래된 ExecuteOne namespace 기대값만 정정, 17/17 통과.
- `tests/dev/dialogue_initiator_binding_regression.cjs`: selector, 중첩, literal/필터, snapshot, 언어와 canonical NPC 출력 회귀 통과.
- 실제 PXT 도구상자 검사 기대값은 414→417, EXECUTE 118→121, RUN 84→87로 갱신. 현재 환경에는 PXT/TypeScript/PowerShell이 없어 실제 PXT 컴파일·Core PowerShell 전체 검사 미실행. 별도 B4 registry 테스트 7/16(실패 9개: 테스트 fixture/생성기 기존 경로 문제), MakeCode link probe는 누락 fixture로 미완료; 이 실행은 완전 원격 체크아웃이 아닌 검증된 코드 사본에서 시행했으므로 원격 전체 검사 결과로 보지 않는다. Registry 변경 없음.
- 실제 게임 신규 원블록, JS↔Blocks, 확장 적용 SHA, 표기 및 동작은 미검증. B/L/H 후보와 교육/GameTest 후보는 기존 게이트 유지.

### 인게임 QA (다음 단계, 사용자 공지 후)

기존 CBX QA 월드와 UsedThis 프로젝트만 사용. 기존 행동팩 0.0.28 유지. 현재 확장 소스가 적용됐는지 확인하고, 사용자 코드 보존. PXT 버전은 사용자가 직접 관리한다. 새 월드나 프로젝트를 만들지 않는다. 설치된 시험 함수 및 안전한 시험 구역을 확인하고 쓰기 동작 없는 기존 함수만 사용한다.

1. EXECUTE 원블록 RUN의 LIST/TESTFOR/SCHEDULE 3종이 올바른 하위 그룹에 표시되는지, 한영일 설명/기본 shadow/선택 인수 및 JS↔Blocks 왕복의 함수와 값 보존을 확인한다. RUN 값만 연결/생성했을 때 명령이 실행되지 않는지도 확인한다.
2. LIST의 단독·N1·새 원블록 무조건/참/거짓 실행으로 이름과 명수 출력, 거짓에서 출력 없음 대조. 다인 시험은 별도.
3. TESTFORBLOCKS all 일치 대표 시험을 먼저 하고 entity 유무, ID 및 상태 불일치, masked를 실제 비교 결과와 구분해 기록한다. 거짓 조건에서 미실행과 실제 검사 불일치를 구분한다.
4. SCHEDULE 2S 기본 모드로 읽기 전용 확인용 함수 1회 발화, 거짓 조건에서 0회. 현재 팩에 실제 함수가 없는 경우 미검증 처리(팩을 새로 만들지 않음). 다른 단위/예약 정책은 대표 옵션의 JS↔Blocks 보존과 실제 실행을 따로 표시한다.
5. 위 A의 결과와 B 보완 게이트(RQ02 movement N1/필터, RS04 이름+함수 N1/최신 scoped 취소 효과)를 기록한다. 기존 원복 방침 및 안정판/베타/실행 경로 분리 준수. 이후 B 구현, L 설계/구현, H 검증으로 순차 진행한다.


## 9. 1차 인게임 결과 및 2차 구현 갱신 (2026-12-29)

근거: 비공개 QA 보관소 커밋 `6a82e5c4ade3fd87e2637681de11c1843bcade1f`의 `EXECUTE_RUN_PHASE1_INGAME_QA_RESULT_KO.md`와 준비 문서/시험 코드. 원본 기록은 별도 보관하고 계정명 및 팩 소스를 공개하지 않는다. 기존 CBX QA/UsedThis, 보고된 확장 0.0.45, 1인. 실제 로드 SHA, Education 빌드·OS, 활성 팩 실게임 해시/종류, 차원·절대좌표, 전송 ID 미확인. 최신 확장 소스 기준 `70d427c8ca8f9a0ef1be9702c6db2662094bf1a1`의 사용자 변경 PXT 0.0.46 유지.

| 항목 | 1차 실제 결과 및 후속 판정 |
|---|---|
| A-U01 | 한국어 신규 LIST/TESTFOR/SCHEDULE 연결 및 JS 값 보존 PASS. 개별 도움말 미확인, EN/JA NOT_RUN. |
| A-R01 LIST | N0/N1 및 원블록 무조건·참에서 실제 1인 명단, 거짓에서 새 명단 없음 PASS. 다인 NOT_RUN. |
| A-R02 TESTFOR | 엔티티 존재/부재, 블록 ID 일치/불일치, 상태 명시/생략/불일치, masked PASS. all 실제 동일/불일치 확인; 거짓과 실제 불일치 공통 표시 때문에 조건-미실행 판별 MIXED. scan 생략은 EXECUTE_VALIDATION/RUN blocked FAIL. 시험 3칸 원복 PASS. |
| A-R03 SCHEDULE delay add | 2S 기본 모드 N0/N1 각각 1회, 원블록 무조건·참·거짓 1/1/0회 PASS. 정확한 발화 시간, 다른 단위 및 append/replace 미확인. |
| B-RQ02 INPUTPERMISSION query | movement가 활성인 1인에서 N0/N1/C, 생략/enabled/disabled 필터 실제 대조 PASS. N1의 disabled 불일치는 상위 0명 실패, C 거짓의 ‘없음’은 매치 없음과 조건 건너뜀의 구별 불가. 실제 비활성 계정·다인·다른 권한 NOT_RUN. 이 대표 범위에서 typed RUN 추가 확정. |
| B-RS04 SCHEDULE area clear named | QA 점수 목표 부재로 N0/N1/C 전부 BLOCKED. 과거 이름+함수 실증을 지우지 않되 최신 회귀 PASS 아님. 새 RUN 보류. |
| L WEATHER | 이전 scoped 안내 경로와 과거 베타 CURRENT/안정 OBSERVED/SAVED/UNAVAILABLE 증거 유지. 기존 WEATHER 조회 typed RUN 값 추가 허용(안내 경로), 최신 scoped 실제값 미확인. |
| L TICKINGAREA | 현재 값 조회 불가와 기존 안내 유지. 아래 안전한 SESSION_KNOWN 게이트를 통과하기 전 신규 RUN 노출과 세션 기록 기능 구현 보류. |

### 9.1 수정 및 구현

- TESTFORBLOCKS: 선택 enum 기본값 표현식 `scan.defl=Command.TestForScanChoice.All` 제거. 기존 enum의 All 첫 항목 및 Masked 유지, adapter에서 `undefined`를 숫자 변환 전에 보존. 사용자가 명시한 NaN/잘못된 값은 Validator에서 계속 오류 처리. 소스에서 의심 원인 제거 및 생략/명시 단위 테스트 통과, **실제 PXT 문제 원인 및 게임 수정 성공은 아직 확정 아님**.
- INPUTPERMISSION query: 일반 COMMAND와 `MCFunctionBlocks.createInputPermissionQueryCommand` 공유. `MCFunctionExecuteRun.inputPermissionQuery(target,permission,state?)`는 기존 권한/상태 enum, 기본 self shadow, 생략 필터 유지. 실제 검증 범위는 movement 활성·필터 대조 한정. 다른 권한을 보여 주는 것은 기존 입력 재사용이며 실게임 PASS 확대가 아니다.
- WEATHER query: 일반 COMMAND와 `MCFunctionBlocks.createWeatherQueryCommand` 공유. `MCFunctionExecuteRun.weatherQuery()`는 typed WeatherQuery이며 기존 scoped query metadata/receiver 사용. 현재/관측/저장/조회불가 출처를 그대로 둔다. 과거 베타 성공을 현재 안정판의 CURRENT로 주장하지 않는다.
- 신규 2개 RUN의 배치는 EXECUTE 하위 플레이어·이동 및 월드·환경 그룹. KO/EN/JA 라벨·도움말, 고유 blockId와 기존 API 보존. RUN 값은 연결용이고 단독 실행 없음. 새 PXT 소스 파일·manifest·버전·행동팩 변경 없음.

### 9.2 예약 취소 QA 대체 방법 (행동팩 변경 없음)

현재 0.0.28 배포 후보의 로컬 아카이브를 읽기 전용 조사했다(게임에 설치된 실제 해시와 별도). `qa7/mark_a`, `qa7/mark_b`는 해당 후보에 없었으며, 조회용 `cbxp4o2f/check` 및 식별 메시지·점수 조회만 수행하는 `cbxp4sb/report`가 포함되어 있다. 기존 함수와 전용 목표 부재를 해결하기 위해 새 팩을 만들거나 기존 점수를 설치/수정하지 않는다. 각 함수가 실제 설치됐으며 직접 단독 호출에서 구별되는 출력이 1회 발생하는지 확인한 경우에만 이 두 함수를 대조 fixture로 이용한다. 실제 미로드 영역 두 곳 및 대기 예약을 안전하게 확보할 수 없다면 BLOCKED 유지. [2차 QA 요청서](EXECUTE_RUN_PHASE2_INGAME_QA_REQUEST_KO.md)의 B-RS04를 따른다.

### 9.3 TICKINGAREA SESSION_KNOWN 구현 검토

0.0.28 배포 후보의 기존 조회 처리와 현재 확장자 ACK 경로를 대조했다. 목록은 실제 바닐라 영역을 읽지 못하며 조회 안내 후 READBACK_UNAVAILABLE(10), 거짓 조건에서는 안내 없이 DONE(2). 일반 조회는 `query`, typed 실행은 `native_command` 경로이며 현재 `observeSessionBooleanSetting`은 단일 native_command DONE에만 호출된다. 단순히 DONE을 기록하는 보완은 불충분하다.

- 명시적 차원으로 한정되지 않은 standalone/동적 EXECUTE, 좌표 제거/자동 이름, 다중 실행자, 함수 묶음 ACK에서는 영역별 차원 및 개별 성공을 단정할 수 없다. 실제 차원 미확인 레코드는 기존 영역 없음으로 표시하지 않는다.
- 첫 지원 범위는 명확한 단일 실행자·명시 차원·고유 이름의 명령 성공 ACK에 한정한다. 명시적인 named add/remove/preload true/false의 실제 상태 대조부터 하고, 관련 결과를 별도 기록한 뒤 차원+이름 키 기반 세션 저장소를 설계한다. remove_all은 기존 월드에서 실행하지 않는다.
- 전송 ID/성공 상태와 일치한 경우에만 갱신한다. 목록은 단일 typed TICKINGAREA 요청에 READBACK_UNAVAILABLE이 있을 때만 추가 부가정보를 표시한다. 거짓 DONE은 추가 표시 없음. ERROR/ZERO_RESULT/timeout/외부 변경은 최신 실제값이 아니며 기존 성공 기록을 stale/불확실로 분리한다.
- 실제값 조회를 SESSION_KNOWN으로 대체해서 PASS 처리하지 않는다. 기존 안내 및 canonical command는 유지한다. 명시 차원·성공 ACK·대조군 효과가 충족된 후 별도 소스 구현 및 회귀 검증을 한다. 이번 커밋은 **검토와 최소 인게임 시험 정의만 포함**하며 행동팩·Preview 상태 추적 구현·새 TICKINGAREA RUN은 변경하지 않는다.

### 9.4 2차 검사

- Node 24 소스 기반 일반/RUN AST·컴파일·중첩 대조 27개, 생략 상태/오류 유지, typed 일반 및 중첩 query payload 8개, KO/JA 라벨/도움말·placeholder 및 공개 RUN 89개 기대값 검증 통과.
- Execute/Dialogue 구조 17/17 및 initiator 기존 회귀 통과. 새 RUN 값의 단독 무실행 확인. PXT 실제 flyout 기대값 COMMAND 419, EXECUTE 123, RUN 89로 갱신(실제 PXT 컴파일·인게임 미실행). Node 모의 fixture에는 TypeScript namespace enum 연결을 위한 보완이 있으며 실제 게임/Script API의 대체 테스트가 아니다.
- Core PowerShell과 PXT 전체 검사는 현재 작업 환경에서 해당 런타임·도구를 사용할 수 없어 미실행. 이전 B4/fixture 문제는 해결했다고 주장하지 않는다.
- 행동팩과 PXT 0.0.46 유지. 다음 단계는 [2차 인게임 QA 요청서](EXECUTE_RUN_PHASE2_INGAME_QA_REQUEST_KO.md)의 시험이다. 기존 예약 취소/SESSION_KNOWN 조건 충족 여부 및 LANG/DIALOGUE는 별도 보존한다.

## 10. 2차 인게임 QA 통합 및 3차 구현 (2026-12-29)

근거: 별도 QA 보관소의 `dc345cdfbac3631a9cfe02344598ce57c8b0107b`, `EXECUTE_RUN_PHASE2_INGAME_QA_RESULT_KO.md`. 기존 CBX QA/UsedThis, 보고된 macOS Code Builder URL gameVersion=1.26.32·확장 0.0.46·단일 호스트. 표시 버전과 실제 로드 SHA, 설치 팩의 해시, 각 실행의 nonce/ACK 원문은 별도 확인되지 않았다. 이전 베타와 안정판의 결과는 각각 보존한다.

| 대상 | 2차 결과와 판정 범위 | 3차 결정 |
|---|---|---|
| TESTFORBLOCKS | 상태 인수 생략으로 실제 일치 및 불일치 확인, JS↔Blocks↔JS 성공. 명시 all/masked는 이번 회차 미재시험(과거 증거 유지). | 2차 수정 유지. 전체 조합 PASS로 확대하지 않음. |
| INPUTPERMISSION query | 활성 movement에 대해 필터 생략/enabled/disabled 대조, 신규 원블록. 거짓 출력의 없음은 해석에 주의. 비활성 및 기타 permission, 다인 미확인. | 기존 RUN 유지, 나머지는 별도 QA. |
| WEATHER query | 비 상태 실제 확인. 참 조건에서 기존 바닐라 조회 안내 및 readback 실패, 거짓 조건에서 추가 출력 없음. 현재값 반환은 확인하지 못함. | 조회 제한 유지. 이전 베타 CURRENT 사례와 현재 안정판 안내를 혼동하지 않음. |
| SCHEDULE 이름+함수 취소 | 대기 A/check, A/report, B/check에서 기존 C형 취소 후 A/check=0, A/report=1, B/check=1. 시험 예약 원복. 독립 N0/N1 및 요청 ID·신규 원블록은 미확인. QA-07-029, qa18sch, qa19run 13의 이전 선택 취소 효과와 일치. | 이름·함수를 **모두 명시**하는 RUN 후보 구현. 이름만 취소하거나 다른 SCHEDULE 분기는 추가하지 않음. |
| TICKINGAREA list | all-dimensions 참에서 기존 안내, 거짓 무표시. BEGIN/RETURN만으로 실제 ACK를 확정하지 못함. | 제한적 RUN 후보 구현. 현재값 조회가 아니라 기존 안내 + ACK로 확인한 세션 기록 표시 단계. |
| TICKINGAREA add/preload/remove | 이름 지정 영역의 add, preload true/false, remove를 실제 바닐라 대조 명령으로 관찰. RETURN 전에 조회하면 이전 상태가 보일 수 있음. 실제 실행 경로·차원 절·ID·ACK 원문은 미확인. | named 대표 동작은 구현 후보로 채택. 기존 영역·선택 인수 재사용. 좌표·원형·이름 생략 등 다른 RUN 조합은 미검증. |

### 10.1 구현

- `MCFunctionExecuteRun.scheduleAreaClearNamed(name,functionId)` 및 `tickingAreaAddRegion`, `tickingAreaRemove`, `tickingAreaPreload`, `tickingAreaList` 5개. 기존 일반 COMMAND와 공통 AST 생성 경로, 고유한 blockId, 기존 기본 shadow·선택 인수 생략 유지. SCHEDULE RUN만 빈 함수 입력을 canonical Validator의 ERROR로 전달해 넓은 취소를 막는다. 기존 일반 COMMAND의 함수 생략 문법은 보존한다.
- `src/preview/ticking_area_session.ts` 추가 및 pxt.json.files 등록. PXT 버전은 사용자가 올려 둔 0.0.47 그대로 유지. Compiler·Validator·query wire format·행동팩 변경 없음.
- 명시 차원+단일 실행 범위의 typed named ADD(절대 좌표)/PRELOAD true/false/REMOVE를 1개 native_command 및 nonce 일치 DONE(2)일 때만 기록/갱신/삭제한다. 차원·이름을 키로 사용하며 생략된 preload는 unknown으로 저장한다. 실행 가능 여부 확인과 실제 영속 상태는 별도다.
- 단일 typed list/preload 조회의 READBACK_UNAVAILABLE(10)에서만 기존 바닐라 조회 안내 뒤에 SESSION_KNOWN 추가. DONE(거짓 조건 등을 포함), ZERO_RESULT, 오류, timeout 등에 새로운 기록이나 조회 성공을 표시하지 않는다. 현 차원 조회는 명시 차원 필요, 모든 차원 조회는 확인된 기록만 표시. 영역의 현재 존재/개수 또는 현재 preload 값을 단정하지 않는다.
- 명확하지 않은 변경 시도·legacy/direct 경로·Raw/function/예약/opaque batch는 관련 기록을 불확실로 표시한다. 좌표 참조, 미지 차원, 자동 이름, 다중·중첩 실행/묶음 ACK는 개별 새 기록을 생성하지 않는다. 외부 바닐라 명령, 다른 학생의 명령, 예약/버튼/함수 내부의 지연 변경은 전수 관측하지 못하므로 언제나 실제값이 아닌 기록으로 표기한다. 최대 64개 기억/최근 12개 표시, 진단 모드에서 이전 ACK ID를 확인할 수 있다. 세션 종료 뒤 영구 저장하지 않는다.

### 10.2 검증

- Node 24 `tests/dev/typed_run_name_regression.cjs`: 42개 일반/RUN AST·중첩 문자열 대조, 16개 query payload, 필수 예약 ID 누락 시 Validator 오류 및 미전송, 94개 RUN 공개 함수/신규 한·일 label/help·placeholder, 기존 selector/initiator 회귀 PASS. 실제 ordered submit 코드와 가상 scoreboard 수신기 대조로 동일 nonce/DONE, 불일치, ZERO_RESULT/ERROR/timeout/전송 실패, 거짓 쿼리 DONE 무표시, 차원 분리, 명시값·생략 구분, 불확실 기록, prepared/function preview 배제 검증. 수신기/게임 자체는 모의 대상이다.
- Execute/Dialogue 구조 17/17, 기존 initiator binding·snapshot·language·canonical NPC 회귀 PASS.
- 실제 PXT 탐색 검사 기대값 COMMAND 424, EXECUTE 128, RUN 94로 갱신. TypeScript/PXT 실행 환경 부재로 실제 toolbox 생성, 전체 블록 현지화 검사와 Education RUN TypeScript 검사 미실행(모듈 부재), PowerShell Core 전체 재생성 검사 미실행. 검증된 파일 사본에서 실행한 결과이며 전체 원격 checkout/PXT typecheck를 대체하지 않는다.
- [3차 인게임 QA 요청서](EXECUTE_RUN_PHASE3_INGAME_QA_REQUEST_KO.md)에서 실제 팩 0.0.28과 현재 확장 적용 여부, 신규 원블록, 선택 취소 실제 효과, 차원별 SESSION_KNOWN/false 조건, 한영일/왕복을 확인한다. 이후 H 후보(SCHEDULE 다른 분기, remove_all, PACKSTACK 등)의 기존 보류를 유지한다. 별도 LANG/DIALOGUE 언어 연결 문제는 이번 변경 범위 밖이며 미해결 원장으로 유지한다.


## 11. 3차 인게임 QA 통합 및 후속 검증 범위 (2026-12-29)

근거: 비공개 QA 보관소 커밋 `ad113612ada53824e27720306c2a1401407f81ea`의 `EXECUTE_RUN_PHASE3_INGAME_QA_RESULT_KO.md`와 `EXECUTE_RUN_PHASE3_INGAME_QA_MAIN.ts`. 기존 CBX QA/UsedThis 및 macOS 단일 호스트, Code Builder URL gameVersion=1.26.32, 확장 표시 v0.0.48. 공개 Extension 저장소의 0.0.48 커밋 `2ea0294e6fe5a619a1535d4025785d6957d2f5f4`의 pxt.json 및 3차 구현 포함 여부 확인. 게임이 실제 로드한 파일 해시와 활성 브릿지 팩 버전·해시, 안정/베타 여부는 별도 미확인이다. 이전 제공 행동팩 0.0.28 유지 방침과 실제 설치 확인은 구분한다.

### 11.1 TICKINGAREA 대표 실게임 결과

| ID | 관찰된 결과 및 독립 대조 | 판정 |
|---|---|---|
| C01 | 전체 차원 목록 query: ACK 10, 기본 게임 명령 안내 및 확인 기록 없음 표시. 별도 바닐라 전체 목록에서 실제 틱 영역 없음 확인. | PASS. 현재값 조회가 아닌 안내+이력. |
| C02 | 명시 overworld의 절대 사각형 named ADD preload=true: ACK 2, 바닐라 전체 목록에 QA 영역·좌표·preload 표시. 후속 ACK 10 목록에 추가 요청 ID 및 true 기록 확인. | PASS. |
| C03 | 명시 차원의 named PRELOAD false→true: 각각 ACK 2, 바닐라 조회에서 사전 불러오기 0→1개 대조. 후속 RUN 조회는 각각 ACK 10 및 정확한 변경 요청 ID/값 표시. | PASS. |
| C04 | list 및 named preload query 각각 참 조건: ACK 10 및 안내+이력. 거짓 조건: ACK 2, 안내·이력 모두 없음. 4건 모두 poll=1. | PASS. 거짓 DONE을 실제 조회 성공으로 판정하지 않음. |
| C05 | 같은 이름을 overworld/nether에 각각 추가: ACK 2. 바닐라 목록에서 2개 확인. 네더 조회는 네더 기록만, 전체는 두 차원 레코드 및 각각의 ID 표시. | PASS. |
| C06 | overworld name REMOVE ACK 2 후 바닐라 및 세션 목록에서 overworld만 제거, nether 레코드 및 기존 ID 유지. 마지막 네더 제거 후 실제 목록 없음. | PASS. |
| C07 | named ADD의 preload 생략 ACK 2 → 바닐라에서는 사전 불러오기 지정 0, 이력은 unknown. 좌표 기반 preload query는 원래 명령 안내 및 기록 없음, 명시 차원 없는 execute as @s list는 범위 불명 안내. 각 조회 ACK 10. | 실행한 대표 3가지 PASS. 단독 현재 차원, 상대 좌표, 원형, 다중, 중첩, 자동 이름 등은 NOT_RUN. |
| C08 | 존재하지 않는 이름 REMOVE 및 거짓 조건 named REMOVE 각각 ACK 9 (ZERO_RESULT, cause=UNCONFIRMED). 후속 ACK 10 목록에서 신규 성공 ID는 없고 기존 성공 기록만 불확실(stale) 표시. 바닐라 목록에서 대조 영역 및 preload 유지. | 대표 PASS. 실제 timeout·통신 오류는 관찰되지 않아 NOT_RUN. |

모든 시험 영역은 이름을 지정해 개별 제거했고 각 묶음 뒤 바닐라 전체 차원 목록에서 틱 영역 없음으로 원복 확인. C01/C05 일부 자동 승인 검토 시간 초과 때문에 읽기 전용 채팅 조회만 다시 준비하였으며 브릿지 변경 명령을 재전송하지 않았다. 개체의 tick_world 영역은 시험 영역과 분리하였다.

ACK 2는 해당 변경 응답, ACK 10은 실제값 readback 불가, ACK 9는 성공 수 0이며 원인 미확정이다. 각각 입력 문맥과 바닐라 독립 대조로 판정하였다. 세션 이력과 실제 현재값을 동일 PASS로 합치지 않는다. 이번 구현의 명시 차원+단일 실행+named/절대 사각형 대표 범위 및 보수적 추적을 유지한다. 외부 명령, 다인, 비동기 함수 내부 변경의 전수 관측이나 안정/베타 전체 지원을 주장하지 않는다.

### 11.2 나머지 게이트 및 다음 작업

| 항목 | 3차 증거 | 후속 |
|---|---|---|
| A01–A03 | 기존 UsedThis에 시험 코드 추가 후 JS→Blocks→JS. 신규 SCHEDULE 3개 호출 및 TICKINGAREA 12개 호출을 검색 확인, 5종 RUN 연결 및 생략/참/거짓 표현 대표 변환 확인. | 부분 PASS. 직접 toolbox 그룹·선택 입력 조작·왕복 후 각 인수 개별 대조는 미검증. |
| A04 | 한영일 label/help/Preview 안내의 전수 화면 검증 없음. | NOT_RUN. 에디터 언어와 Preview notice 언어를 분리해서 검증. |
| A05 | 빈 함수 입력과 정상 함수의 블록 표현 구분은 관찰. 실제 빈 입력의 오류 및 미전송, RUN 값 자체 무실행은 미실행. | NOT_RUN(실행). 우선 후속. |
| B01 | 2차 C자형 선택 취소의 A/check=0, A/report=1, B/check=1 결과 재사용. | 기존 경로 PASS 유지, 신규 RUN 실행과 합치지 않음. |
| B02–B04 | 기존 `cbxph3schedule` 이벤트로 정상/참/거짓/빈 함수 입력 준비. 신규 원블록 취소 실제 발화 및 독립 N0/N1 대조 미실행. | NOT_RUN. 새 원블록 및 기존 native 대조를 따로 판정. |

**결정:** TICKINGAREA 4종 RUN 및 SESSION_KNOWN을 위 대표 범위에서 실게임 검증 완료로 채택한다. 기능 실패가 발견되지 않은 상태이므로 행동팩·AST·Compiler·Preview를 재수정하지 않고, 확인된 C01–C08 대표 시험을 반복하지 않는다. 미검증 변형의 표기는 유지한다. 후속 [SCHEDULE·UI 집중 QA 요청서](EXECUTE_RUN_PHASE3_REMAINING_QA_REQUEST_KO.md)에서 A01–A05의 미검증 범위 및 B02–B04를 완료 또는 근거 있게 BLOCKED 처리한 뒤, 나머지 RUN 후보를 기존 문헌/안정·베타 QA 및 실제 지원 범위로 확정한다. 별도 LANG/DIALOGUE 언어 연결 문제 및 Core PowerShell 전체 재생성/PXT 통합 검사는 이후 작업이며 아직 완료로 표시하지 않는다.

이번 갱신은 QA 문서만 수정한다. 사용자 변경 PXT 0.0.48, 94개 공개 RUN 기대값, 기존 확장 소스와 행동팩 유지. 새 실제 QA/컴파일/모의 실행을 수행했다고 기록하지 않는다.

## 12. 3차 후속 결과 통합과 남은 일반 RUN 사전 검증 (2026-12-29)

근거: 별도 QA 보관소의 `aa1c24d5107ddde917cc0cbcf11b3ddd6a4fa9c6`에 보존된 `EXECUTE_RUN_PHASE3_INGAME_QA_RESULT_KO.md`. 현재 Extension 기준 `fc7eca816efc3fa9cd6c9b60fa36ea795281aaec`, pxt.json 실제 0.0.48. 보고된 기존 CBX QA/UsedThis 및 표시 버전 기준이며 설치 팩 해시, 로드 SHA, 안정/베타 구분은 독립 재확인되지 않았다.

| 항목 | 최신 후속 결과 | 최종 적용 범위 |
|---|---|---|
| A01–A03 | SCHEDULE 이름+함수 동시 표시, TICKINGAREA 4종 및 참조 연결, 대표 JS↔Blocks 값 보존 확인 | 관찰 범위 PASS. 원형/상대좌표는 팔레트만 확인, 해당 조합 왕복 미검증. |
| A04 | KO/EN/JA 신규 5종 기본 라벨·도움말 PASS(Dive 순차 화면 보고) | 선택 입력 문구/Preview 안내 언어, UsedThis 전체 코드 보존 및 일본어→한국어 복원 미확인. LANG/DIALOGUE 언어 연결 시험과 별개. |
| A05a | 값 생성 후 미연결, 신규 ID/CHUNK 없음 | 미전송 PASS. 실제 예약 보존 대조는 A05b와 별개. |
| A05b | 빈 함수명 EXECUTE_VALIDATION 차단/미전송. 후속 대기 예약 A/check·A/report·B/check=1·1·1(Dive 보고) | 검증 차단 및 실제 예약 보존 PASS(후속 화면 보고 범위). |
| B02 | q731420_35 ACK=2, A/check·A/report·B/check=0·1·1 | 선택 취소 원블록 PASS. |
| B03 | q731420_36 ACK=9, 1·1·1 | 거짓 조건에서 실행 예약 보존 PASS. |
| B04 | O0 q731420_37 ACK=2, N0/N1 각각 지정 예약 1개 제거, 세 경로 모두 0·1·1(Dive 보고) | 기존 일반/기본 명령 대조 PASS(보고 범위). 명령 원문 전체를 독립 확보한 것은 아니며 범용 schedule clear/다른 scope의 증거로 확대하지 않음. |
| 원복 | 시험 영역만 이름으로 제거, 전체 차원 목록에 영역 없음 보고 | 해당 시험 정리 PASS. |

### 12.1 나머지 일반 RUN 후보

현재 일반 후보 중 전용 RUN을 추가하지 않은 네 묶음은 아래와 같다. 이미 통과한 94개 원블록과 기존 COMMAND/C자형을 변경하지 않는다.

| 우선 | ID·명령 | 소스 확인 / 과거 실게임 근거 | 현재 결정 |
|---|---|---|---|
| 1 | RQ05 PACKSTACK | server/client와 기본/verbose/exclude-vanilla 일반 AST가 존재. QA-06-006~011 기존 단독 개수와 실제 기본 명령 대조. 최근 N0 server 14팩인 구성의 scoped C 참 응답은 실행 결과 합계 1; 이는 팩 개수가 아니다. | H: N0/N1/일반/참·거짓 C를 같은 구성으로 확인. 실제 개수와 successCount를 혼동하지 않음. |
| 2 | RS03 SCHEDULE area add | box/circle/named 기존 AST. QA-07-024/025 단독 영역 로드 발화, QA-07-026 이름형의 이미 로드된 조건부 사례. | H: 각 형태의 RUN 대기→로드 발화 및 거짓 조건 대조. |
| 3 | RS02 SCHEDULE cancel | Delay/Area/All 각 함수 단위의 AST. QA-07-022/023/027 기존 단독 경로에서 취소 효과가 관찰됨. | H: scope 분리·유지 대조, 독립 native RUN과 C RUN 효과 필요. |
| 4 | RA05 TICKINGAREA remove_all | QA-07-014 단독에서 오버월드 시험 영역 두 개 제거·네더 대조군 유지. | H: 사용자 별도 승인과 시험 영역만 존재한다는 보장이 없으면 실제 일괄 삭제 금지. SESSION_KNOWN은 관련 기록의 불확실성만 보수적으로 표시. |

SCHEDULE 이름만 취소(함수 생략) 변형은 일반 COMMAND의 기존 AST를 보존하되, 이미 지원한 RUN의 필수 함수 입력을 완화하지 않는다. QA-07-028의 과거 제한 및 최신 이름+함수 성공을 이름만 취소 성공으로 오인하지 않는다. 개발용 GAMETEST와 Education 전용 하위 동작, 관리자/채팅 전용 및 내보내기 전용 항목은 이 네 묶음에서 별도 관리한다.

### 12.2 소스 기반 사전 검사와 작업 게이트

- 기존 Node 24 fixture 확장: 일반 AST→Compiler/Validator 16가지(기본 PACKSTACK 생략/명시 구별 시나리오 포함), 실제 ExecuteC 캡처와 참/거짓 조건 문자열 32가지, PACKSTACK standalone/scoped query metadata 24가지 시나리오, 잘못된 취소 scope·함수·영역 5가지 차단 PASS. 기존 Command의 비실행/모의 dispatch 경계, canonical AST와 실제 ExecuteC 로직을 사용하되 게임 조건의 참·거짓 평가는 수행하지 않는다.
- 가상 scoreboard/ACK 수신기를 이용한 remove_all 차원별 stale 처리 및 범위 미확인 시 전체 불확실 처리 PASS. 실제 삭제/현재 세계 상태를 증명하지 않는다. 기존 42개 AST 대조, TICKINGAREA 기록 게이트, 94개 공개 RUN, 한·일 도움말/placeholder, 구조 테스트 17/17, initiator 회귀 PASS.
- 기존 소스 파일 사본의 해당 소스·fixture blob SHA와 remote manifest를 확인하여 검사했다. PXT 타입 검사/Blockly/실제 게임, Core PowerShell 전체 재생성 미실행. 공개 API·기존 명령 AST/Compiler/Validator·행동팩 및 pxt.json은 변경하지 않는다. 따라서 새 사용자용 RUN은 아직 0개이다.
- [4차 사전 인게임 QA 요청서](EXECUTE_RUN_PHASE4_PREIMPLEMENTATION_QA_REQUEST_KO.md): 기존 C자형으로 후보를 먼저 확인. PASS가 있는 최소 범위만 이후 전용 RUN으로 추가하고, 판정이 불충분한 나머지를 미검증 또는 제한으로 명시한다. 테스트/문서만 변경하므로 Extension 재릴리즈 및 팩 교체 불필요.

## 13. 4차 인게임 QA 통합 및 일반 RUN 4종 구현 결정 (2026-12-30)

근거: 별도 QA 보관소 `7902a206fb85f3172b1702069d0fd5dbb937c514`의 `EXECUTE_RUN_PHASE4_PACKSTACK_QA_RESULT_KO.md` (blob `7e5a485d9c70ca4f3ccc48ca139696e71c2c4f8e`). 요청서 `cef2b8c`, 기존 CBX QA / UsedThis, macOS, 표시/보고 기준 Extension 0.0.48, Code Builder URL gameVersion=1.26.32. 기본 명령에서 CBX Runtime Unified DEV 0.0.28 및 CBX Classroom Dialogue UI 1.0.4 확인. 실제 로드 SHA, 팩 해시, Beta APIs 및 전체 접속자 수 미확인. 기존 시험 결과와 수집 환경을 유지한다.

| 후보 | 실제 검증 결과 | 구현 확정 범위 |
|---|---|---|
| RQ05 PACKSTACK | P01~06, N0/N1 참·거짓/O0/C+/C− 총 36경로. 기본 명령 실제 목록/상세 및 N1 조건 대조 정상. O0 독립 집계 일치: server=14, client=18, server exclude-vanilla=11, client exclude-vanilla=13. verbose의 O0 67/71은 독립 집계하지 않음. C+는 6옵션 모두 ACK=10, 실행 결과 합계 1(팩 수 아님); C− ACK=10, 0 또는 조건 불충족 안내, 새 팩 정보 없음. 전체 P MIXED(조회 상세/개수 제한). | 바닐라 EXECUTE RUN 문법·조건 적용 확인에 근거해 typed RUN 1종(서버/클라이언트, 기본/상세/기본 팩 제외) 추가. Preview는 기존 안내/전송 유지, 실제 팩 수·상세 반환 기능의 성공으로 확대하지 않음. |
| RS03 SCHEDULE area add | A01~03의 N0/N1/O0/C+/C− 15경로 PASS. 박스와 원형 및 미등록 이름은 실행 전 check/report 0/0, 로드 후 참 1/1, 거짓 0/1. C+ q336481_1/5/8 DONE, C− q336481_2/6/9 ZERO_RESULT. 이름 지정 영역으로 예약 후 생성 시 발화 확인. | 기존 박스·원형·이름 영역 입력과 함수 ID를 재사용한 RUN 1종. 상대 좌표, 다른 반경, 모든 차원/다인은 이번 범위 밖. |
| RS02 SCHEDULE cancel | S01~03 N0/N1/C+와 S04 각 취소 범위 C−, 12경로 PASS. A(delay)/A(area)/B(delay)/B(area)는 지연 0/1/1/1, 영역 1/0/1/1, 지정 함수 전체 0/0/1/1, 각 거짓 1/1/1/1. 최초 N1 S01/N0 S03 시간 초과 제출 안 됨(NOT_RUN), 별도 재준비 후 PASS. 진단 ACK와 실제 발화 대조. | 일반 COMMAND의 취소 범위와 공통 AST 어댑터를 공유하는 RUN 1종. 취소 범위는 지정 함수에 한정. 함수명 생략/잘못된 값은 차단하며 이름만 취소 RUN으로 확장하지 않음. |
| RA05 TICKINGAREA remove_all | 별도 승인 후 N0/N1/C+는 오버월드 2→0·네더 1 유지; C−는 2/1 유지. C+ q578305_10 DONE, C− q578305_14 ZERO_RESULT. 매회 시험 영역 원복 0/10. | 명시 실행 문맥의 전체 영역 제거 RUN 1종. 엔티티 tick_world 및 SESSION_KNOWN 실게임은 미검증. 기존 이력의 보수적 불확실 표시 유지(현재 월드 목록으로 단정하지 않음). |

기존 4차 임시 시험 코드의 일부가 UsedThis에 남아 있다는 보고가 있다. P단계 이벤트 제거는 다음 편집기 재진입 시 확인, S단계 기존 일반 블록의 scope/함수명 왕복 확인, A/T 신규 원블록 왕복은 미확인. 원복된 시험 월드 기록을 보존하며 다른 월드/프로젝트의 손실 없는 상태까지 PASS로 확대하지 않는다.

사용자 승인에 따라 위 네 묶음을 구현한다. PACKSTACK은 실제 명령 실행 지원을 기준으로 포함하며, Preview readback 불가를 유지한다. 새 원블록 검증은 기존 사전 C자형/N1 결과와 별개다.

### 13.1 구현 및 사전 검사

- `MCFunctionExecuteRun.packStack(stackType,details?)`, `scheduleAreaAdd(area,functionId)`, `scheduleCancel(scope,functionId)`, `tickingAreaRemoveAll()` 추가. 값 자체는 실행하지 않으며 ExecuteOne 및 기존 대화 명령 입력과 같은 canonical AST 경로를 사용한다.
- PACKSTACK와 SCHEDULE 함수별 취소의 기존 일반 COMMAND를 공통 `MCFunctionBlocks` 생성 어댑터로 재사용. 기존 enum, blockId, shadow, optional PACKSTACK details 생략, SCHEDULE 필수 함수 ID 및 잘못된 scope 차단 유지. 기존 SCHEDULE 이름+함수 RUN과 일반 COMMAND의 이름만 취소 의미를 보존한다.
- 기존 12개 RUN 그룹을 유지하고 PACKSTACK용 `RUN - Server and Administration` 그룹 1개를 활성화(일반 COMMAND의 서버·관리와 대응). PXT 상위 카테고리 추가 없음. KO/JA 라벨·도움말·그룹, 영문 원본, 기존 옵션 현지화 재사용. 공개 RUN 94→98, PXT 탐색 검사의 기대 COMMAND 424→428, EXECUTE 128→132 및 RUN 그룹 12→13. 실제 PXT toolbox 생성은 미실행.
- Node 24 실제 소스 기반 검사: 기존 42개 AST 대조와 16 query payload, 16개 일반 AST·32개 C자형·24개 PACKSTACK query 시나리오 및 5개 C 오류 차단, 신규 15개 일반/RUN AST 대조(기존 이름만 취소는 제외), 30개 원블록/중첩 생성·실행 경계, PACKSTACK 16개 scoped payload 시나리오, 잘못된 취소 scope·함수·영역·팩 옵션 10개 전송 차단 PASS. 실제 게임 대신 dispatch/ACK 경계 모의. remove_all의 차원별/미지 범위 보수적 stale, 기존 SESSION_KNOWN 게이트, 전체 98개 공개 RUN 및 추가 KO/JA placeholder·도움말·그룹 검사 PASS. EXECUTE/DIALOGUE 구조 17/17, initiator 및 LANG snapshot/canonical NPC 회귀 PASS.
- Compiler·Validator·Preview 프로토콜, 세션 추적, 기존 행동팩 0.0.28 및 `pxt.json` 0.0.48 그대로 유지. 신규 PXT 등록 파일 없음. 해당 파일 단위 원격 SHA를 확인한 사본에서 실행; 전체 체크아웃/실제 PXT 타입검사·도구상자·전체 현지화/PowerShell 재생성 검사는 도구 부재로 미실행.
- **다음 단계:** [4차 신규 원블록 인게임 QA](EXECUTE_RUN_PHASE4_INGAME_QA_REQUEST_KO.md). 실제 PASS 범위만 신규 원블록에 적용되었는지 확인한다. 전용 RUN 없는 GAMETEST 개발용과 교육 명령 하위 동작, 이름만 취소 및 LANG/DIALOGUE 언어 연결은 별도 후속 작업으로 남긴다.

## 14. 4차 신규 원블록 및 현지화·입력 차단 최종 QA 통합 (2026-12-30)

근거(별도 QA 보관소):
- `597aba00b6ea2e6c8778205e1930b70ae69556e0`, `EXECUTE_RUN_PHASE4_INGAME_QA_RESULT_KO.md` (blob `3fae9ee1cb2e6efd458052c8d5d4c25956835777`).
- `f9c3586967761e0d2a807c21e88c249ef6c32673`, `EXECUTE_RUN_PHASE4_LOCALIZATION_INVALID_INPUT_QA_RESULT_KO.md` (blob `cd729565b05d0276768780bf43fcb7db378427f4`).
- 구현 `dca657a`, 사용자 버전 변경 커밋 `19c00b6564a0732f167f5e22c79283e99c04f02c` (pxt.json 0.0.49). 기존 macOS CBX QA / UsedThis, 호스트 nl1, Code Builder 게임 버전 표시 1.26.32. 최종 보완 QA에서는 행동팩 수신기 ping에 PONG v0.0.28 확인. 실제 로드 SHA, 설치 팩 해시·안정/베타·전체 접속자 수는 미확인.

### 14.1 실제 신규 원블록 결과

| 항목 | 실게임 증거 및 판정 |
|---|---|
| R01 PACKSTACK | 서버/클라이언트 × 기본/verbose/exclude-vanilla 참 6건(q867759_1~6), 기본 서버/클라이언트 거짓 2건(q867759_7~8), READBACK_UNAVAILABLE. 참에서 실행 결과 합계 1 및 상세 게임 채팅 안내, 거짓에서 0 또는 조건 미충족 안내. 팩 수 및 목록 미반환으로 MIXED 유지. 이전 기본 명령 대조와 이번 원블록 경로를 구분. |
| R02 SCHEDULE 영역 예약 | q445486_37~40: 박스·원형·이름 지정 참에서 로드 전 0/0 → 후 A/B 1/1, 박스 거짓 0/1. 네 대표 원블록 모두 PASS, 원형/이름 거짓 원블록은 이번에 미실행(기존 C자형 증거 유지). |
| R03 SCHEDULE 함수 예약 취소 | 최종 A(delay)/A(area)/B(delay)/B(area): 지연 0/1/1/1(q445486_26), 영역 1/0/1/1(q445486_21), 지정 함수 전체 0/0/1/1(q445486_31), 지연 거짓 1/1/1/1(q445486_36). 네 사례 PASS. q445486_16의 최초 영역 취소는 Dive 중단 뒤 발화 시점 구별 불가로 보류, 영역/예약 정리 후 별도 재시험 PASS. 영역/전체 거짓 원블록은 미실행. |
| R04 TICKINGAREA 전체 제거 | 첫 시도 입력 무응답, 이름으로 영역 원복. 재시험 q445486_1 거짓은 오버월드/네더 2/1 유지, q445486_2 참은 0/1, 두 건 PASS. 네더 대조 영역 이름 제거 후 0/10. 엔티티 tick_world 및 세션 기록은 이 실게임 시험에서 미검증. |
| U01/U02 표시/왕복 | 신규 RUN 4종, 그룹/기존 C자형 표시; cbxph4finalui의 실행 효과 없는 값 11개 왕복. PACKSTACK 옵션 생략/명시 Default·Verbose·VerboseWithoutVanilla, SCHEDULE 세 영역/세 취소 범위/함수 ID, TICKINGAREA 차원 절이 보존. 대표 범위 PASS. 전체 98종 실화면 전수 검사 아님. |
| U03 현지화 | 별도 기존 Chrome MakeCode 화면의 실제 마우스 오버 신규 RUN 도움말 KO/EN/JA 4종씩 12/12 PASS. 라벨·선택지 기존 편집기 결과 보존, 함수 ID/명령 영문 유지 확인. 영어 건축·탐험 그룹 실표시 및 접기/펼치기 버튼 추가 hover 문구 미확인. 일반 PACKSTACK 일본어 도움말 별도 FAIL(§14.2). |
| U04 연결 전 값 및 오류 차단 | 597aba0의 미연결 RUN 값 4종 무실행 대표 증거 유지. f9c3586의 I01~I08 모두 실제 ExecuteOne 실행 요청 후 Validator 도달, EXECUTE_VALIDATION 및 세부 코드, 신규 요청 ID·CHUNK_BEGIN/ACCEPT 없음, 시험 함수 실행/예약 추가·취소/관찰된 월드 변화 없음 8/8 PASS. 대기열 독립 조회는 미실행, 틱 영역 전후 등록 없음; 예약 전수 보존으로 확대하지 않음. |

최종 QA에서 시험 코드 제거 및 한국어 복원 확인. UsedThis 1,226줄은 들여쓰기/함수 선언 2곳의 공백 차이를 제외하고 동일하다고 보고됨. 실제 로드 SHA 미확인 및 화면 범위 제한은 유지한다. QA 측의 릴리스 소스 command_navigation_regression, block_localization_regression PASS, Node 26 환경에서 TypeScript 5.9.3 임시 변환으로 typed_run_name_regression PASS 기록을 보존한다. 이번 수정 후 별도 실행 결과는 아래에 구분한다.

### 14.2 발견한 문구 문제와 수정

- 일반 `Command.packStack` 일본어 도움말이 Preview에서 실제 팩 개수를 제공한다고 읽히는 문구로 FAIL. 최신 소스 대조 결과 KO 및 EN JSDoc도 같은 단정이 있었다. 세 언어에서 "제한된 개수/실행 결과이며 실제 목록·개수 확인은 게임 채팅"으로 수정한다. 정상 확인된 `MCFunctionExecuteRun.packStack` 도움말, 쿼리 wire, 실제 팩 개수 반환 경로는 변경하지 않는다.
- QA에서 한국어 환경의 `EXECUTE_VALIDATION` 설명이 영어 고정임을 확인. 원블록/일반 Command.execute의 루트 오류 두 가지(`EXECUTE_VALIDATION`, `EXECUTE_CYCLE`)를 기존 `MCFunctionNotice.text`로 현지화한다. 오류 코드·영어 원문·검증 순서 및 전송 차단을 유지한다. Preview 안내 언어는 기존 `Preview.setNoticeLanguage(MCFunctionNotice.Language...)` 설정을 따르며 에디터 언어 자동 연동 또는 LANG/DIALOGUE 번역 연결을 새로 구현한 것이 아니다. C자형의 PROJECT 구조 오류 및 개별 Validator 진단 메시지는 이번 변경 범위 밖이며 원본 기록을 유지한다.

### 14.3 수정 후 확인

- Node 24 실제 소스 기반 `typed_run_name_regression.cjs`: 일반 PACKSTACK KO/EN/JA 도움말, 실제 notice_language 구현을 사용한 두 오류 × 세 언어의 정확한 표시와 미전송, 기존 98개 RUN, 42개 AST·16개 일반 query, 4차 15개 AST·30 원블록/중첩·16 scoped payload·10 invalid 게이트, 기존 C자형/SESSION_KNOWN/selector PASS.
- EXECUTE/DIALOGUE 구조 17/17 및 initiator/언어 snapshot/canonical export 회귀 PASS. 해당 파일별 원격 SHA 확인 사본 기준. 이번 작업환경에서 PXT/TypeScript 전체 검사 및 PowerShell 재생성은 도구 부재로 미실행; 이전 릴리스의 QA 검사를 새 수정본 실제 화면 PASS로 확대하지 않는다.
- PXT 0.0.49, 행동팩 0.0.28, 기존 블록 ID/등록 파일/AST/Compiler/Validator 유지. 공개 RUN 98개 유지. 별도의 릴리스/배포는 하지 않는다.

**결정:** 14개 일반 추가 후보 모두 구현 완료, 신규 원블록의 요청된 대표 기능·값 보존·도움말 및 입력 차단 QA 완료(known MIXED와 미검증 범위 유지). 남은 작업은 수정한 안내 문구의 [최소 화면 재확인](EXECUTE_RUN_PHASE4_NOTICE_FIX_QA_REQUEST_KO.md)이다. 이미 검증한 예약 및 일괄 제거를 반복하지 않는다. 일반 RUN 단계 종료와 교육용 하위 동작/GAMETEST 조사, LANG/DIALOGUE 후속 작업은 이 최소 확인 결과와 별개로 구분한다.

## 15. 일반 RUN 단계 종료 결정 및 교육용 하위 동작 조사 (2026-12-30)

- 사용자 승인: 최종 수정 `5eddd7b`의 도움말/이름 등 연결 문자열 관련 최소 화면 재확인은 생략한다(실행하지 않음, NOT_RUN / 사용자 승인 WAIVED). §14.3의 정적 검사 및 `f9c3586`의 실제 QA 범위는 유지한다. 수정본 화면 PASS로 변경하지 않는다. 일반 RUN 추가 후보 14/14 구현, 전체 공개 98종(교육 11종 포함) 유지. PACKSTACK 실제 목록/개수 MIXED와 기타 미검증 범위는 유지한다. 이번 일반 RUN 마무리 단계는 종료한다.
- 교육용 §3과 실게임 QA-09-001~038, 12-20 상세 재시험, 12-26~27 RUN 실증, 최신 AgentAction/Compiler/공개 RUN API를 대조했다. AGENT 나머지 12개 이동·행동은 일반 직접 PASS, CREATE는 조건부, 조회 8종은 단독 Agent API 후속 PASS(초기 실패 보존). 모두 신규 RUN 효과/값 반환으로 승격할 증거는 미확인. ABILITY mute/worldbuilder 설정/조회, IMMUTABLEWORLD 생략 조회, CODEBUILDER 추가 옵션도 기존 실행 경로의 성공과 구분한다.
- [교육용 추가 전 집중 QA](EDUCATION_EXECUTE_RUN_REMAINING_QA_REQUEST_KO.md) 준비. A: AGENT 실제 동작 및 능력 설정, B: 조회와 학생 소유권, C: CODEBUILDER 옵션. 우선 A단계만 요청하고 가능한 대표 C자형 경로도 구분 확인한다. 실제 효과가 입증된 동작만 다음 구현 후보로 확정한다. 기존 AGENT INTERACT ID, 공개 RUN 11종, RESOURCEURI Show 차단, 행동팩 0.0.28 및 PXT 0.0.49 유지. 신규 소스/블록 구현 없음; 인게임 QA는 미수행이다. GAMETEST 및 LANG/DIALOGUE 후속 작업은 별도 범위다.

## 16. Education 후속 QA 통합 (2027-01-02)

[시험 ID와 판정 기준](EDUCATION_EXECUTE_RUN_REMAINING_QA_REQUEST_KO.md) · 확장 기준 789956e, PXT 0.0.49. 이전 §15는 조사 당시 상태다. 아래 결과는 기존 경로의 증거이며 새 원블록의 실게임 결과는 별도 기록한다.

| 시험 | 확인한 경로와 결과 | 공개 RUN 결정 |
|---|---|---|
| A00~A05 | NPC에서 실행자를 대화 참여자로 지정. INTERACT, MOVE(두 소유자), TURN 좌우 후 이동, TP, ATTACK, DESTROY 효과 PASS | 기존 INTERACT ID 보존. 나머지 5개 추가 |
| A06~A12 | NPC에서 PLACE(모드별 소비 차이), TILL, 선택 COLLECT, TRANSFER, SETITEM, DROP, DROPALL PASS | 7개 추가. 0.0.28 C자형 대조는 A09, A10만 PASS. 돌 data=0 필터 일치 및 거짓 조건 미실행 확인 |
| A13 | 소유 Agent가 없던 참가자의 생성·소유권·정리 후속 PASS | CREATE 추가. 기존 Agent 삭제를 시험 조건으로 삼지 않음 |
| A14a/b, A15a/b | 채팅에서 수행한 EXECUTE RUN으로 mute 채팅 차단·해제 및 worldbuilder DENY 위 설치·파괴 허용·차단 PASS | 설정만 추가. 기존 mayfly와 WORLDBUILDER 토글 유지 |
| B01~B11 | 0.0.28의 C자형 경로에서 요청 완료와 실제 조회값 표시가 달랐음. 보충 시험 포함 11종 값 표시 FAIL | 과거 실패 유지. 단독 MakeCode API, 비교 결과와 세션 기록은 별개 |
| B01, B06, B08 재검증 | 0.0.29 D01~D06, D08 PASS. 기존 블록에서 위치·회전, 슬롯 수량·상세를 요청자 채팅에 표시. 아홉 Agent 요청과 대조 세 건 중 완료 11건, 예상한 거짓 조건 1건. 서로 다른 소유자 결과를 한 요청에서 구분 | EXECUTE용 조회 3종 추가. 변수 반환, 정적 파일, NPC 및 라이브 대화에서의 결과 표시 미검증 |
| D05, D07 제한 | 두 기기 요청은 5틱 차이. 전 건 수신·완료가 같은 틱이고 첫 확인에서 응답. 전체 대기 시간 미측정으로 D07 MIXED | 동시 처리, 시간 초과·복구 및 비정상 응답은 통합팩 실게임 후속. 진단팩 1.0.2의 27칸·복구 시험은 별도 |
| B02~05, B07, B09~11 | DETECT, DETECTREDSTONE, INSPECT, INSPECTDATA, GETITEMSPACE, 권한 개별·전체 조회, IMMUTABLEWORLD 현재값 미확보 | 보류. SESSION_KNOWN을 현재값으로 표시하지 않음 |
| C01~04 | CODEBUILDER 자동 열기, 잠금, 편집기, 언어 옵션의 RUN 비교 미확인 | 기본 NAVIGATE, RESET 유지 |

A단계는 기존 INTERACT와 각 권한의 참·거짓을 포함해 총 18건 PASS. 이번 구현 후보 18개는 AGENT 행동·생성 13개, ABILITY 설정 2개, 조회 3개를 센 값이다.

근거는 별도 QA 보관소의 A/B 결과(d45bd42, 343dca0, 6988a45, 7e0b882), 보충 결과(4979719), 독립 진단(ebfec3d), 통합 결과(a8249dc)다. 마지막 시험은 Education 1.26.32.0의 CBX TEST에서 실행했다. 호스트 UsedThis의 v0.0.49 참조는 확인했지만 양쪽 캐시의 커밋은 미확인이다. 후속 검증은 저장소 규칙의 CBX QA에서 진행한다.

## 17. Education 전용 RUN 구현과 오프라인 확인 (2027-01-02)

- [원블록 13개 및 하위 동작 18개](RUN_BLOCK_AND_SUBACTION_INVENTORY_KO.md) 추가. 기존 PXT 파일에 반영했다. PXT 버전 0.0.49, 행동팩 0.0.29, 일반 COMMAND·C자형, 이전 공개 ID 유지.
- Node 24의 `node tests/dev/typed_run_name_regression.cjs`에서 일반 명령과 RUN의 AST 24쌍(기존 상호작용 포함), if/unless C자형과 원블록의 전송 데이터 48쌍, 잘못된 입력 20건의 전송 차단, 두 소유자 조회 명령 조립, 그룹과 번역 항목을 확인했다. 기존 대화 회귀 검사도 통과했다.
- 비공개 0.0.29 배포본의 스크립트로 오프라인 모의 검사 40건 통과. 위치·수량·상세 각각의 참·거짓 원블록 요청 6건은 C자형의 전송 데이터와 일치했다. 나머지 모의 사례는 통합팩 자체 회귀 검사다. 실게임 성능·권한·게임 상태 변화를 측정한 결과가 아니다.
- [신규 인게임 QA](EDUCATION_RUN_ONE_BLOCK_QA_KO.md) 대기. 실제 PXT 편집기 빌드, 도구상자, JS 왕복 및 새 블록 게임 실행은 NOT_RUN.

## 18. Education 원블록 실게임 결과 통합 (2027-01-02)

§17은 구현 직후 기록이다. 이후 확장 v0.0.50(717e430, 00f3cfd 포함), Education 1.26.32, 통합 행동팩 0.0.29, UI 1.0.4 조합으로 기존 UsedThis에서 검증했다. 사용자 승인 예외로 CBX TEST에서 진행했다. 근거는 별도 QA 저장소의 5edb57d(본시험)와 c3e40ed(추가 시험)다. 기존 결과를 덮어쓰지 않는다.

| 범위 | 본시험과 후속 결과 | 적용 한계 |
|---|---|---|
| E01 편집기 | 한국어 13블록과 선택지 확인. JS → 블록 → JS에서 본시험 26개, 후속 8개 함수 본문 보존 | 순서·공백 제외. 영·일 화면과 세 언어 전체 도움말 NOT_RUN. 신규 Agent 자동완성 FAIL 유지 |
| E02 위치·수량·상세 | 각각 본인 결과만 수신. 두 소유자 일괄 조회에서 사과 2개와 EMPTY를 구별. 조건 거짓에서 조회값 미출력 | 채팅 출력. 두 기기 처리 중첩과 실제 대기 시간 미측정 |
| A01~03, A05~12 | 이동·회전·TP, 설치·파괴·경작·수집·이동·설정·버리기·전체 버리기 PASS | 이 경로에서 설치의 서바이벌 소비량과 SETITEM 저장 데이터 독립 판독은 미확인 |
| A04 공격 | 본시험 MIXED 보존. 표적 위치를 확인한 뒤 닭 제거와 드롭 관찰로 공격 기능 PASS 채택. 후속 재실행 없음 | 옆과 뒤 두 칸 높이 차단. 사방 울타리와 거치대 피해량은 미확인 |
| A13 생성 | 본시험 BLOCKED → 후속 PASS. 본인 Agent 제거 후 약 14초 간격으로 부재 두 번 확인. 편집기 재개 없이 ercreate 한 번으로 재생성 | 플레이어별 @c로 소유권과 상대 좌표 유지 확인. 일반 엔티티 선택자만으로 양쪽을 확인할 수 없었다. 내부 개체 ID 미측정 |
| A14 mute | 본시험 자기 채팅 해제 MIXED 유지. 운영자가 다른 참가자에게 true → false를 원블록으로 적용해 차단·재개 PASS. 거짓 조건에서 false 유지 | 참가자 화면은 사용자 확인. 직접 복구 명령 미사용. 자기 채팅이 막힌 상태에서 본인 함수 호출은 여전히 제한됨 |
| A15 worldbuilder | true/false 각각 DENY 위 설치·파괴 대조 PASS | 호스트 권한 시험 |
| E04 오류 차단 | 잘못된 슬롯·수량·데이터 5건 모두 전송 전에 차단. 기존 C자형 조회 PASS | 직접 채팅 이벤트 경로. 기존 INTERACT와 mayfly는 조립·왕복 대조 |

본시험 56건(완료 52, 예상한 실행 0건 4), 후속 13건(완료 12, 예상한 실행 0건 1). 실제 효과는 별도 관찰로 판정했다. 후속 종료 시 두 사람의 mute는 false, 두 Agent의 블록 좌표 복귀 및 태그 없음, 호스트 27칸 비움과 코드 복원을 확인했다. 재생성된 Agent의 상하 시선은 달랐다. 참가자 전체 인벤토리·회전은 미측정이다.

**결정** — 하위 동작 18개는 위 경로에서 기능 검증을 마친다. 편집기 자동완성은 [별도 조사 및 QA](MAKECODE_COMPLETION_AUDIT_KO.md)로 추적한다. 과거의 미확인 조건을 일괄 PASS로 변경하지 않는다.

## 19. Agent 조회 5종 실게임 대조 (2027-01-02)

별도 QA 기록 1ab9d50. Education 1.26.32.0, Mac, 기존 CBX TEST(사용자 승인 예외), UsedThis 표시 v0.0.50, Agent Query Lab 1.0.0 단독 및 UI 1.0.4. 실제 확장 SHA는 미확인이다. 두 팩이 응답했던 최초 상태에서는 시험을 보류했다. 단일 응답 확인 후 단독 MakeCode와 C자형 EXECUTE의 요청자 채팅을 비교했다. §16의 기존 통합팩 결과와 구분한다.

| 시험 | 이번 실측 | 적용 판단 |
|---|---|---|
| S1~4 / B07 GETITEMSPACE | 1번·27번에서 빈칸 64, 돌 5개 59, 돌 64개 0, 달걀 5개 11, 활 1개 0으로 각각 일치. 거짓 조건은 ACK 9 및 미출력, 참 조건은 ACK 2 및 0 한 건 | 단일 소유자 PASS. 구현 후보. 중간 슬롯과 특수 아이템 전수 검증은 하지 않음 |
| B02 DETECT | 공기·돌 일치. 꺼진 레버에서 단독 false, Lab nonAir=true | MIXED. 공기 여부만으로 판정 불가 |
| B03 DETECTREDSTONE | 레드스톤 블록 15, 레버 꺼짐 0·켜짐 15는 단독 불리언과 대응. 공기·돌은 단독 false, Lab NA | MIXED. 수치 없음과 실제 0을 구분 |
| B04 INSPECT | 공기·돌·흙 식별은 일치. 단독 숫자 0·1·3과 Lab 문자열 ID의 형식이 다름 | MIXED. 숫자 대응은 별도 검증 |
| B05 INSPECTDATA | 참나무 원목 X/Z/Y 1/2/0 일치. 흙·켜진 레버는 단독 0·8, Lab NA | 요청한 원목 축 범위 PASS. 일반 데이터 대응 미확인 |
| D1 / M1 | 네 방위의 정면 및 북향 기준 뒤·좌·우·아래 좌표와 대상 일치. 호스트 한 명 | D1 PASS. M1 다중 소유자 및 동시 호출 NOT_RUN |

17개 함수의 JS ↔ Blocks 왕복을 확인했다. 수신·완료가 같은 틱이었고 전체 지연은 미측정이다. 임시 코드·블록과 시험 슬롯 복원, 위치·수평 방향 복귀, 태그 없음 및 0.0.29 단일 응답을 확인했다. 상하 각도는 변동했다. 시험팩 전용 결과로, 신규 RUN 원블록·변수 반환·0.0.29 탑재·다른 버전 호환은 판정하지 않는다.

### 후속 조사와 비교 기준

- [기존 상수 원본](../registry/source/makecode/native_ids_2.2.14.json)과 [생성된 목록](../src/registry/makecode_native_pilot.generated.ts)을 대조했다. MakeCode 2.2.14의 블록 767개 중 매핑된 764개가 일치했고, 칠판 3개는 제외했다. 문자열 ID 761개 중 515개는 단일 숫자 후보(65536 미만), 243개는 더 큰 단일 상수, 3개는 복수 후보다. brown_mushroom_block(99·917603), stonecutter_block(245·708), tall_grass(65567·131247)는 ID만으로 결정하지 않는다. 단일 숫자도 [Agent inspect](https://minecraft.makecode.com/reference/agent/inspect)의 실측 전에는 후보로만 기록한다. 기존 GIVE·SETBLOCK 변환은 그대로 유지한다.
- [MakeCode detect](https://minecraft.makecode.com/reference/agent/detect)는 파괴 가능한 블록과 레드스톤을 구분한다. 레버 반례로 공기 여부만 사용하는 규칙은 배제했다. [광선 검사](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/dimension?view=minecraft-bedrock-stable#getblockfromray)의 [통과 가능 블록 포함 여부](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/blockraycastoptions?view=minecraft-bedrock-stable)를 바꿔 감지 결과와 대조한다. 중심선이 이웃에 닿는지와 파괴 가능 여부가 같은 규칙인지는 미확인이다.
- [Block](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/block?view=minecraft-bedrock-stable)의 isSolid는 사전 공개 항목이라 안정판 판정 기준에서 제외했다. getRedstonePower()의 undefined는 수치 미제공으로 기록한다. 전력이 0인 상태 및 읽기 예외와 구분한다. [상태 원문](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/blockpermutation?view=minecraft-bedrock-stable#getallstates)의 open_bit·redstone_signal과 실제 단독 감지는 따로 기록한다. 레버의 0·8은 down_east_west 방향만 대조했다. 위 Bedrock API 설명은 Education 실측을 대체하지 않는다.
